# global-legislation-datoms

世界の法令・法案を query 可能な共通 EDN に投影する公開契約です。**2 つの層**があります:

| 層 | 何を答えるか | 件数 |
|---|---|---|
| **catalog** | どの法域にどんな一次ソースがあり、どのライセンスか | 567 entity |
| **corpus** | 個々の法令そのもの、その全文の所在、**法令間の依存関係** | 95,194 法令 / 646,468 辺 / 全文 3.43 GB |

**この repository は法令の全文を 1 バイトも持ちません。**全文は出所ごとの DataLad dataset（下記）にあり、各 `:law` entity は `:law.text/sha256` でそれを名指しします。`data/quality-report.edn` の `:quality/text-bytes-held-here` は **0 を上限とする gate** で、この分離が壊れたら CI が落ちます。

## ファイル

- `schema/legislation.edn` — Datascript schema（catalog + corpus）
- `data/datascript-tx.edn` — catalog 層。`d/db-with` に直接渡せる 567 entity
- `data/corpus/<dataset>/{laws,relations}-NNN.edn` — corpus 層。source ごと・20,000 entity ごとにシャード
- `data/corpus/manifest.edn` — シャード一覧（path / sha256 / 件数）と source 別カバレッジ
- `data/world-legislation.kotoba.edn` — catalog 層の Kotoba 互換 `[e a v tx :add]` EAVT
- `data/provenance.edn` / `data/quality-report.edn` — 根拠 doc・件数・決定的な品質レポート
- `coverage/registry.edn` — 法域ごとの family coverage と安全な結合キー
- `connections/actors.edn` — actor／他リポジトリごとの read-only 接続契約
- `adapters/read_only.cljk` — 公開済み query だけを実行する consumer adapter
- `queries/examples.edn` — 検証済みの公開 query（依存グラフの再帰的な遡行を含む）
- `adapters/sparql.cljc` / `adapters/sql.cljc` — catalog の読み取り専用表示（SPARQL-subset・SQL-subset）
- `bin/query-display.cljc` — 表示ランナー（`nbb bin/query-display.cljc (sparql|sql) <query>`）
- `test/display_contract.cljc` — 表示の契約テスト（`nbb test/display_contract.cljc`）

## 表示（読み取り専用、catalog のみ）

catalog 層（`data/datascript-tx.edn`、568 entity）を SPARQL-subset と
SQL-subset で表示できます。corpus 層（95k 法令）は対象外です——表示のため
に全文のダウンロードを要求してはなりません。

```sh
nbb bin/query-display.cljc sparql 'SELECT ?id ?name WHERE { ?e <ls:id> ?id . ?e <ls:name> ?name . ?e <ls:jurisdiction> "JPN" }'
nbb bin/query-display.cljc sql "SELECT id, name FROM sources WHERE jurisdiction = 'JPN'"
```

どちらも単一の読み取りです。書き込み、`SERVICE`、`FROM`/`NAMED`、
`UNION`、`OPTIONAL`、`FILTER`、集計、property path、サブクエリ、`JOIN`、
`OR`、`LIKE` は拒否されます。述語・表・列は公開済みの固定集合だけで、
`LIMIT` は 1〜200（既定 100）。上限超過は黙って切らず拒否します。
**これは完全な SPARQL/SQL ではありません**——応答に互換の主張はなく、
契約は `test/display_contract.cljc` が決めます。

## corpus 層 — 全文の所在と依存グラフ（ADR-2608041800）

全文は 4 つの locked DataLad dataset にあり、`raw/` は git-annex → Backblaze B2、`index/` だけが git 本体にあります。この repository が読むのは `index/` だけです——**投影の再構築に 2.46 GB のダウンロードを要求してはならない**ので。

| dataset | 法域 | 法令 | うち全文あり | 依存辺 |
|---|---|---|---|---|
| `etzhayyim/jp.go.e-gov.elaws` | JPN | 9,536 | **9,523**（残り 13 は上流が 404） | 7,793 |
| `etzhayyim/eu.europa.eur-lex` | EU | 64,237 | 1,114（現行指令全件） | **524,077** |
| `etzhayyim/uk.gov.legislation` | GBR | 3,267 | **3,267**（UKPGA 全件） | 103,333 |
| `etzhayyim/gov.govinfo.bulkdata` | USA | 18,154 | 18,066 | 11,265 |
| **計** | | **95,194** | **31,970** | **646,468** |

全文は合計 **3,425,189,407 バイト**。辺のうち 370,551 は相手もこの投影内にあり（`:law.rel/resolved? true`）、残り 275,917 は外を指しています——**それを落とさないのが正しい**（廃止された相手を指す辺こそ意味がある）。

**カバレッジは 4 法域であって「全世界」ではありません。** 198 法域の議会・最高裁の台帳は catalog 層に既にあるので、次の法域を足す作業は `bin/build-corpus.cljk` の `datasets` に 1 行足すことに縮んでいます。各 dataset が取っていないもの（EU の規則本文、UK の UKSI と委譲立法、US の第118議会以前と US Code、JP の判例）は、各 dataset の `raw/source-catalog.edn` の `:catalog/known-gaps` に**名指しで**記録してあります——不在から推測させないために。

### 依存辺

辺は `:law.rel/{from,to,kind}` を持つ独立 entity で、端点は **string** です（`:db.type/ref` ではない）。辺は日常的に「この投影に無い法令」を指す——何十年も前に吸収された改正法や、廃止されたこと自体が記録する価値のある法令——ので、ref にするとそういう辺は transact に失敗するか空 entity を黙って生成します。`:law.rel/resolved?` が「相手がこの投影にいるか」を述べるので、消費者が推測する必要はありません。

種別: `amends` / `repeals` / `implicitly-repeals` / `based-on` / `completes` / `corrects` / `codified-as` / `cites` / `became-law` / `identical-measure` / `companion-measure` / `procedurally-related` / `related-measure`。

**すべて上流が構造化データとして述べている事実だけ**で、本文の自然言語解析による推定は入れていません。

### 使い方

```clojure
(require '[adapters.read-only :as ro] '[clojure.edn :as edn] '[datascript.core :as d])
(def schema  (edn/read-string (slurp "schema/legislation.edn")))
(def queries (:queries (edn/read-string (slurp "queries/examples.edn"))))

;; catalog だけ（軽い）
(def db (d/db-with (d/empty-db schema) (edn/read-string (slurp "data/datascript-tx.edn"))))

;; 必要な法域の corpus だけ足す（全部で 95k 法令 + 646k 辺なので明示的に選ぶ）
(def jp (ro/load-corpus db "data/corpus/manifest.edn" "jp.go.e-gov.elaws"))

(ro/query jp {:queries queries} :what-amends "jp-elaws:325AC0000000131")
(ro/text-locator jp "jp-elaws:321CONSTITUTION")
;; => {:law.text/dataset "jp.go.e-gov.elaws" :law.text/path "raw/laws/321CONSTITUTION.json"
;;     :law.text/sha256 "c10f73..." :law.text/bytes 81725}
```

全文が要るときは、その dataset を clone して `datalad get <path>` し、`:law.text/sha256` で照合します。

### CID manifest — 投影ファイルの Yataverse 識別子

`data/`（`data/corpus/` と `data/seed/` を含む配下全部）と `schema/` のコミット済みファイルごとに、`storage/cid-manifest.edn` が `:path` / `:bytes` / `:sha256`（hex）/ `:cid` の行を持ちます。`:cid` は CIDv1・codec `raw`（0x55）・multihash sha2-256・multibase base32 小文字（パディングなし、`b` 接頭辞）で、中身は `0x01 0x55 0x12 0x20 || sha256(ファイル)` です。これは単一 raw ブロックの識別子であり、そのサイズのブロックが何らかのネットワークで受け入れられるか・取得できるかについては何も述べません。何もアップロード・pin・fetch しません。

```bash
nbb bin/verify-cid-manifest.cljk   # 全行を再計算 + 行の陳腐化・欠落・未登録ファイルを検出したら失敗
nbb test/cid_manifest_contract.cljk  # 上の独立した再検証 + フィクスチャでの正・負コントロール
```

検証スクリプト内の純粋関数 `cid-of-digest-hex` は hex の sha256 をその CID に変換します。corpus の `:law.text/sha256` 値が何件整形式（64 hex 文字）で CID 化可能か・何件そうでないかも報告だけします（失敗にはしません）。法令本文そのものはこの repository に無いので、そこから導いた CID はアドレスであって、バイトがどこかに存在する証拠ではありません。corpus に CID 属性は足さず、`data/` は再生成しません。

### JP 法令本文の Yataverse 登録（AWAI-3317）

出典: e-Gov 法令検索（`laws.e-gov.go.jp`、デジタル庁）の法令API v2（`GET /api/2/law_data/<id>`）から 2026-11-22（UTC）に取得した法令本文。法令本文は著作権法第13条により著作権の対象外ですが、同サイトの利用規約に従い出典を表示します（サイト表記は公共データ利用規約（第1.0版）、dataset 側の記録は政府標準利用規約（第2.0版）＝ CC BY 4.0 互換）。取得は 1 件ずつ順に 1.2 秒以上の間隔で、429/5xx は間隔を延ばして送り直しました。

`storage/law-text-cids.edn` が 1 法令 1 行で、取得 bytes の sha256 → CID（CIDv1・raw・sha2-256・base32。第 1 波と同じ形）に加え、annex の key（`:annex-sha256`）、取得日時、e-Gov の版 id（`:revision-id`）、照合区分を持ちます。区分は一致 8,445・改正（新しい版の条文）896・直列化（annex と同じ版のはずが bytes が違う。古い bytes は比べられないので同じ中身だとは言わない）181・annex に無い追加分 13。404 の 1 件（`421CO0000000116`）は上げず `:unavailable` に記録しました。receipt は `storage/yataverse-receipts/` に CAR ごと（storeClass 1、retentionUntil 0）。

### 刑事責任の原則オントロジー（JUN-1550）

問い「刑法はなぜ結果だけで判断せず、故意・過失（内心）を考慮するようになったか」を、法令カタログに結び付いたオントロジーとして整理したもの。正本は `ontology/criminal-liability.edn`（時代 7・概念/原則/理論 18・移行の理由 6・思想家 6・条文 9）。`bin/build-criminal-liability-spec.cljk` が、Yataverse の `ontology build` 入力 `ontology/criminal-liability.yataverse-spec.json`（object type 6・connector 6・join 7・fact 49）を生成します。

- 法令の行（刑法・旧刑法・日本国憲法）は手で書かず、`data/corpus/jp.go.e-gov.elaws/laws-000.edn` と `storage/law-text-cids.edn` の `:match` 行から写します。条文は `provision_law` join で `:law/key` に、法令は `text_cid` で Yataverse 上の本文に結び付きます。
- 条文の文言は e-Gov 法令API v2 で 2026-12-05 に確かめた版（刑法 `140AC0000000045_20260521_507AC0000000039`）。旧刑法は e-Gov に存続条文の断片しかないため、条文は引用していません。
- 学説の要約は一般的な整理で、法的助言ではありません。各行の `basis` に根拠を書いています。
- `test/criminal_liability_contract.cljk`（CI で実行）が、生成物が最新であること、Yataverse の build 規則（id の形、connector 登録、属性の過不足）、join の参照切れ・置換関係の循環がないこと、中心の主張（責任主義が結果責任を置き換える、刑法38条1項が責任主義を表す など）を確かめ、負の対照で検査が実際に失敗することも確かめます。

Yataverse での構築と検証（network-awai/app-itonami-yataverse から）:

```sh
yataverse ontology build ontology/criminal-liability.yataverse-spec.json -o criminal-liability.car
yataverse ontology verify criminal-liability.car
yataverse ontology sql criminal-liability.car --query "SELECT code, name, supersedes FROM cl_doctrine ORDER BY code"
yataverse ontology view criminal-liability.car --format html -o criminal-liability.html
```

Yataverse への publish（`car-put`）は外部への書き込みなので、別途承認を得てから行います。

### canonical-URI sample check（AWAI-3807）

corpus の正準 URI（`:law/url`、95,194 件）が、コミット済みの sha256 アドレスつき entry path（`data/corpus/*/laws-*.edn`。各 shard の sha256 は `data/corpus/manifest.edn` に pin）に解決することを、固定サンプルで確かめます。全文の再取得はしません。

```bash
nbb bin/verify-canonical-uri-sample.cljk          # sample の照合（seed 3807、25 件）
nbb bin/verify-canonical-uri-sample.cljk /tmp/xy  # temp copy の tree に対する照合（負コントロール用）
```

サンプル（seed + 25 件の URI・shard・key の表）はスクリプト内に記録され、実行のたびに seed から再導出して一致を確かめます。毎回 sample の件数と seed、一致件数、そして「sample only（サンプル外については何も述べない）」を表示します。サンプル内に無い entry の有無・正しさについては何も述べません。サンプル拡大は別 issue です。

測定入力（2026-11-22 実測）: `data/` 50 files / 195,884,229 bytes（`data/corpus/` 43 files + 他 7）。root に LICENSE / NOTICE はありません（per-source の属性のみ）。

出典と取得日: 全文の所在は `sources.lock.edn` に lock された 4 DataLad dataset（`etzhayyim/jp.go.e-gov.elaws`、`etzhayyim/eu.europa.eur-lex`、`etzhayyim/uk.gov.legislation`、`etzhayyim/gov.govinfo.bulkdata`。lock as-of 2026-08-04）。この検査はコミット済み投影だけを読み、新しい live 取得はしません。全文バイトの照合は外部 dataset の側の仕事で、ここでは locator（dataset・path／archive+entry・sha256・bytes）の整形式と dataset の lock 一致だけを見ます。本文を持たない法令（EU の大半など）は欠落ではなく既知の範囲として数えます。

キー綴り（`:law/url`、`:law/key`、`:law.text/*`）は収集第 2 波の energy repo 側の属性名 crosswalk（O1）と共有なので、依存として記録します（待ちません）。

License: この repo で作った部分（`bin/verify-canonical-uri-sample.cljk`）の license は権利者の決定待ちです。LICENSE ファイルは足しません。`data/` は各出典の条件のままです。

### iso3166-family roster（AWAI-3822）

`cloud-itonami` の iso3166-family member（`cloud-itonami-iso3166-*` repo）が、legislation catalog のどの jurisdiction entry（198 件）に対応するかを、dated な対応表 `coverage/iso3166-family-roster.edn` に一 member 一行で記録します。以後の join が推測で対応付けないための表です。ingest ではなく照合だけなので、新しい live 取得はこの表を作る 1 回の日付つき listing だけで、それも毎回新しい receipt＋新しい roster 版になります（in-place の silent update はしません）。

```bash
nbb bin/verify-iso3166-family-roster.cljk          # 対応表の再計算（family 件数・catalog 件数・matched・remainder を表示）
nbb bin/verify-iso3166-family-roster.cljk /tmp/xy  # temp copy の tree に対する照合（負コントロール用）
```

測定入力（2026-11-22 実測）: family 225 件（listing 日 2026-11-21T22:58:17Z、query `gh repo list cloud-itonami --limit 4000 --json name,visibility`、family は 225 件とも public。org 全体 1859 件のうち private 93 件は表に出さない）/ catalog `:jurisdiction` 198 件（national 189 + supranational 3 + 国際裁判所 6）/ matched 221 件 / remainder 4 件（`dnk`・`eri`・`ner`・`nld`。いずれも catalog に jurisdiction entry が無い catalog gap で、`:no-counterpart` に理由つき）。uncovered member（receipt に載っているのに対応表の行が無い）は 0 件が期待値で、あれば build が壊れます（by design）。family 件数 225 は issue の事前値（kotoba-lang 158 + network-awai 67 からの移行）と一致しました（移行の内訳自体はこの listing では検証せず、述べたものとして記録します）。

出典と取得日: family の一覧は上の query の GitHub REST API listing（取得日 2026-11-21T22:58:17Z、UTC。`--limit 1000` の 2 回の take は family を一軒も含まなかったため置き換え。receipt の `:receipt/take-note` に記録）。catalog 件数は `data/datascript-tx.edn` の再計算（sha256 も receipt に記録）。ISO の国名は ISO の著作物なので表に持ちません。持つのは 2 文字・3 文字の code（`USA`、`JPN`、`EU`、`UN` など）だけで、名前が必要な場合は UN M49 の名前を使い出典を書きます（この表では名前を使わないので M49 の取得はしていません）。`cloud-itonami-iso3166-usa-epa` のような agency/topic 付き sub-repo は base 国の jurisdiction に対応付け、`:scope :sub-repo` と明記します（sub-repo 自体が jurisdiction だという主張ではありません）。

roster と receipt は、これからも verifier の隣（`coverage/`）に置きます（2026-12-25 決定、AWAI-3832）。語彙の置き場（D6: `kotoba-lang/kotoba-lang` の `lang/compat/kotoba/`）へは移しません。roster は用語の定義ではなく、repo と catalog の entry を突き合わせた日付つきの表で、検査が catalog と一緒に読むためです。判断の記録は `awai-3832.iso3166-roster-home`（`design-default@2026-12-18.2`、残す 133 点、移す 64 点）。

License: この repo で作った部分（`bin/verify-iso3166-family-roster.cljk`、`coverage/iso3166-family-roster.edn`、`coverage/iso3166-family-receipt-*.edn`、この節）の license は権利者の決定待ちです。LICENSE ファイルは足しません。`data/` は各出典の条件のままです。

## 現在の coverage(2026-07-10)

| entity | 件数 | 備考 |
|---|---|---|
| `:legal-source` | 34 | ADR-2605262800 + hanrei が名指しした法域のソースのカタログ。wave-1(sensor実装対象) 5件 |
| `:legislature` | 186 | ooyake `world-legislatures.edn` から機械的にミラー |
| `:court` | 144 | ooyake `world-courts.edn` から機械的にミラー(最高裁/憲法裁) |
| `:jurisdiction` | 198 | 上記3種の union、国名は ooyake の country registry から解決 |
| ライセンス | Tier-A 21 / Tier-B 13 / **unspecified 0** | 15件の unspecified を実地の著作権法根拠で全格付け済み(下記) |
| hanrei の8国際裁判所 | **8/8** | ICJ/ICC/ECHR/CJEU/IACHR/ACHPR/ITLOS/WTO AB 全件 `:legal-source/hanrei-court-code` でタグ済み |

## スコープ(重要)

この repo は `global-energy-datoms` と同じ「-datoms」パターン(schema + tx + kotoba EAVT + provenance + quality-report + coverage + connections + read-only adapter)を踏襲しますが、**入力データの性質が2階層あります**:

1. **`data/seed/{legal-sources,prohibited-sources,hanrei-coverage}.edn`** — 手作業で編纂した catalog。`global-energy-datoms` と違い、この「世界の法律・法案の全文コーパス」対象領域には、機械的にパースできる既存の DataLad raw dataset がまだ存在しません(`ADR-2605262800` は R0 = ADR + sensor scaffold のみ)。各行は根拠ドキュメントを明示的に引用します:
   - `data/seed/legal-sources.edn` — `:doc/adr-2605262800`(法域別ソース一覧 + Tier-A/B/C ライセンス格付け)、`:doc/kotodama-py-legal-sensors-readme`(`kotoba-lang/kotodama-py` の wave-1 5-anchor 表)、`:doc/hanrei-claude-md`(e-Gov・官報・courts.go.jp の実URL)、`:doc/hanrei-actor-manifest`(hanrei の「8 international courts」列挙)。
   - `data/seed/prohibited-sources.edn` — 同上ドキュメントが明記する ingestion 禁止ベンダー(Westlaw / LexisNexis / Bloomberg Law / Wolters Kluwer)。
   - `data/seed/hanrei-coverage.edn` — hanrei 自身が報告する集計 coverage(法域ごとの legal-system 内訳はここには複製しない。集計値のみ on-record)。
2. **`:legislature` / `:court` / `:jurisdiction`** — `bin/build.cljk` が `etzhayyim/com-etzhayyim-ooyake`(sibling repo, `sources.lock.edn` で revision 固定)の `world-legislatures.edn` / `world-courts.edn` / `world-countries.edn`+`seed.edn`+`g20.edn` を直接パースして生成。**手打ちの行は一つもありません** — `global-energy-datoms` が World Bank/OWID/UN SDG を機械的に投影するのと同じ sibling-repo パターンです。legal-source(34件)より遥かに広い198法域分の「実在する議会・最高裁」を、legal-source を将来拡張する際の候補台帳として提供します。**legislature/court の存在は統治機構の実在確認であって、その法域の法律・判例テキストの一次ソースURL・ライセンスが判明していることを意味しません**(そこは今も legal-source 34件のみ)。

### ライセンス格付けの2段階の確信度

`:legal-source/license-provenance` は `:legal-source/url-provenance` と同じ区別を持ちます:

- `:doc-literal` — monorepo 内のドキュメントにライセンス文字列がそのまま書かれている(wave-1 5件 + fr-legifrance の "Étalab")。
- `:general-legal-knowledge` — 各国の著作権法上の「国の公式著作物は著作権の対象外」条項(日本著作権法13条・独UrhG§5・伊法633/1941第5条・韓国著作権法7条・伯法9.610/98第8条・米17 U.S.C.§105・中国著作権法第5条)や、国際機関の著作権ポリシー(UN/WIPO/HCCH/CoE/ICC — reuse-permitted-with-attribution が通例で、無条件 public domain ではない)から判定。**`:doc-literal` より確信度が低い主張であり、必ず `:legal-source/license-basis` に具体的な法的根拠を書く**(`bin/verify-seed-provenance.cljk` が両フィールドの対応を強制)。

`data/quality-report.edn` の `:quality/ingested-full-text` は常に `0` に固定されます。これは「catalog(登録層)」と「corpus(全文層)」を混同しないための不変条件です。

## Rebuild

```bash
kbb --backend sci bin/verify-seed-provenance.cljk   # legal-source各行が許可済みdocを引用 + license-basis対応 + 禁止ベンダーでないか
kbb --backend sci bin/verify-ci-lock.cljk           # sources.lock.edn と CI workflow の revision 一致
kbb --backend sci bin/build.cljk [source-root]      # data/seed/*.edn + ooyake(sibling) → datascript-tx.edn / world-legislation.kotoba.edn / provenance.edn
kbb --backend sci bin/build-quality-report.cljk     # data/quality-report.edn
kbb -M test/query_contract.cljk        # Datascript query/coverage 不変条件
```

`source-root` 省略時は `..`(= このリポジトリが `orgs/etzhayyim/global-legislation-datoms` として checkout されている west 環境で、sibling の `orgs/etzhayyim/com-etzhayyim-ooyake` を直接参照)。CI は `sources.lock.edn` の revision で ooyake を `.sources/com-etzhayyim-ooyake` に checkout し、`bin/build.cljk .sources` で走らせる。

新しい法域・ソースを追加する通常の変更は `data/seed/*.edn` を編集する PR で、`:legal-source/provenance-doc` に実在する monorepo ドキュメントを引く。CI (`.github/workflows/contract.yml`) がそれを機械的に強制する。ooyake 側の登録が増えれば `:legislature`/`:court`/`:jurisdiction` は次回 rebuild で自動的に追従する(手動の追記は不要)。

## 詳細

- `docs/ci-design.md` — CI が何を検証するか(seed provenance / CI lock / ビルド差分 / query contract)。
- `maturity/scorecard.edn` — R2 としての達成/未達基準。全文コーパス化は明示的に対象外(`:full-text-corpus :status :explicitly-out-of-scope`)。

### ZB18-R1 負の対照・法務隔離・整合整備

License: この節と追加スクリプトの license は権利者の決定待ちです。LICENSE ファイルは足しません。`data/` は各出典の条件のままです。

この repo は `vis=public` かつ root に `LICENSE` が無い（権利者決定待ち）ため、公開バンドル/配布は fail-closed です:

```bash
node bin/verify-distribution-gate.mjs          # 実 repo では LICENSE 不在 + pending ファイル隔離で exit 1 が正
node test/distribution_gate_contract.mjs       # 一時コピーで LICENSE 配置 + pending 解消時のみ通過を確認
nbb bin/verify-law-text-cids.cljk              # storage/law-text-cids.edn の sha256→CID 再計算 + CAR receipt 形状
nbb test/law_text_cids_contract.cljk           # NG01: bytes/sha256/CID 改竄 fixture が law-id・CID 名指しで失敗
nbb bin/verify-relations-shape.cljk <relations-*.edn>  # NG04: :rel/kind・:rel/to 欠落を外部エッジと混同せず拒否
node test/negative_controls_contract.mjs       # NG03 未知 jurisdiction / NG04 / NG05 不正 ELI の負の対照
clojure -M test/corpus_contract.cljk           # SG01: EU/UK/US を含む per-source 構造アサーション
```

- NG03: `bin/build.cljk` は未知 jurisdiction code を supranational fallback 名で通さず、code 名指しで失敗します。
- NG05: `bin/verify-eli-coverage.cljk` は `http(s)://data.europa.eu/eli/...` 形式でない `:law/eli` を law key 名指しで拒否します。
- BR01: `sources.lock.edn` と inert な `.github/workflows/contract.yml` は旧 `etzhayyim/com-etzhayyim-ooyake` 名（現 `kotoba-lang/ooyake` への rename redirect で解決）を pin しています。再 lock は rebuild + 生成データ再コミットを伴う別 PR とし、この PR では `contract.yml` を変更しません。
