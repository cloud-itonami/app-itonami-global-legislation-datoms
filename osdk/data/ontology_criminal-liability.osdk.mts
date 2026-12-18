// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: ontology/criminal-liability.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "ontology/criminal-liability.edn",
  "sourceSha256": "a38f1fb554dc3dca4cad000cd1ce636844dc76babf221156b3811e7022b8d0ad",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "OntologyCriminalLiabilityRecord",
  "OntologyCriminalLiabilityErasItem",
  "OntologyCriminalLiabilityDoctrinesItem",
  "OntologyCriminalLiabilityRationalesItem",
  "OntologyCriminalLiabilityThinkersItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":article",
    "keyKind": "keyword",
    "localName": "article",
    "osdkProperty": "article",
    "occurrences": 9
  },
  {
    "ednKey": ":basis",
    "keyKind": "keyword",
    "localName": "basis",
    "osdkProperty": "basis",
    "occurrences": 18
  },
  {
    "ednKey": ":code",
    "keyKind": "keyword",
    "localName": "code",
    "osdkProperty": "code",
    "occurrences": 46
  },
  {
    "ednKey": ":contribution",
    "keyKind": "keyword",
    "localName": "contribution",
    "osdkProperty": "contribution",
    "occurrences": 6
  },
  {
    "ednKey": ":doctrine",
    "keyKind": "keyword",
    "localName": "doctrine",
    "osdkProperty": "doctrine",
    "occurrences": 6
  },
  {
    "ednKey": ":doctrines",
    "keyKind": "keyword",
    "localName": "doctrines",
    "osdkProperty": "doctrines",
    "occurrences": 1
  },
  {
    "ednKey": ":embodies",
    "keyKind": "keyword",
    "localName": "embodies",
    "osdkProperty": "embodies",
    "occurrences": 9
  },
  {
    "ednKey": ":era",
    "keyKind": "keyword",
    "localName": "era",
    "osdkProperty": "era",
    "occurrences": 24
  },
  {
    "ednKey": ":eras",
    "keyKind": "keyword",
    "localName": "eras",
    "osdkProperty": "eras",
    "occurrences": 1
  },
  {
    "ednKey": ":kind",
    "keyKind": "keyword",
    "localName": "kind",
    "osdkProperty": "kind",
    "occurrences": 18
  },
  {
    "ednKey": ":law-key",
    "keyKind": "keyword",
    "localName": "law-key",
    "osdkProperty": "lawKey",
    "occurrences": 9
  },
  {
    "ednKey": ":law-keys",
    "keyKind": "keyword",
    "localName": "law-keys",
    "osdkProperty": "lawKeys",
    "occurrences": 1
  },
  {
    "ednKey": ":name",
    "keyKind": "keyword",
    "localName": "name",
    "osdkProperty": "name",
    "occurrences": 37
  },
  {
    "ednKey": ":name-en",
    "keyKind": "keyword",
    "localName": "name-en",
    "osdkProperty": "nameEn",
    "occurrences": 18
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 9
  },
  {
    "ednKey": ":ontology/base-iri",
    "keyKind": "keyword",
    "namespace": "ontology",
    "localName": "base-iri",
    "osdkProperty": "ontologyBaseIri",
    "occurrences": 1
  },
  {
    "ednKey": ":ontology/created-at",
    "keyKind": "keyword",
    "namespace": "ontology",
    "localName": "created-at",
    "osdkProperty": "ontologyCreatedAt",
    "occurrences": 1
  },
  {
    "ednKey": ":ontology/id",
    "keyKind": "keyword",
    "namespace": "ontology",
    "localName": "id",
    "osdkProperty": "ontologyId",
    "occurrences": 1
  },
  {
    "ednKey": ":ontology/question",
    "keyKind": "keyword",
    "namespace": "ontology",
    "localName": "question",
    "osdkProperty": "ontologyQuestion",
    "occurrences": 1
  },
  {
    "ednKey": ":order",
    "keyKind": "keyword",
    "localName": "order",
    "osdkProperty": "order",
    "occurrences": 7
  },
  {
    "ednKey": ":provisions",
    "keyKind": "keyword",
    "localName": "provisions",
    "osdkProperty": "provisions",
    "occurrences": 1
  },
  {
    "ednKey": ":rationales",
    "keyKind": "keyword",
    "localName": "rationales",
    "osdkProperty": "rationales",
    "occurrences": 1
  },
  {
    "ednKey": ":summary",
    "keyKind": "keyword",
    "localName": "summary",
    "osdkProperty": "summary",
    "occurrences": 31
  },
  {
    "ednKey": ":supersedes",
    "keyKind": "keyword",
    "localName": "supersedes",
    "osdkProperty": "supersedes",
    "occurrences": 18
  },
  {
    "ednKey": ":supports",
    "keyKind": "keyword",
    "localName": "supports",
    "osdkProperty": "supports",
    "occurrences": 6
  },
  {
    "ednKey": ":text",
    "keyKind": "keyword",
    "localName": "text",
    "osdkProperty": "text",
    "occurrences": 9
  },
  {
    "ednKey": ":thinkers",
    "keyKind": "keyword",
    "localName": "thinkers",
    "osdkProperty": "thinkers",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "OntologyCriminalLiabilityRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#root",
      "ontologyId": "criminal-liability-2026-12-05",
      "ontologyBaseIri": "https://yataverse.com/ontology/criminal-liability#",
      "ontologyCreatedAt": "2026-12-05T00:00:00Z",
      "ontologyQuestion": "刑法はなぜ結果のみで判断せず、故意・過失（内心）を考慮するようになったか",
      "eras": "[{\":code\":\"archaic\",\":order\":\"1\",\":name\":\"古代・中世初期（ゲルマン法など）\",\":summary\":\"刑罰は被害者側の復讐と賠償の手続き。目的は損害の回復と報復の鎮静で、加害者の内心は問われない。\"},{\":code\":\"roman-canon\",\":order\":\"2\",\":name\":\"ローマ法・教会法\",\":summary\":\"ローマ法が故意（dolus）と過失（culpa）を区別し、教会法が罪の本質を意思に置いた。中世以降の刑法に流入。\"},{\":code\":\"enlightenment\",\":order\":\"3\",\":name\":\"啓蒙期（18世紀〜19世紀初頭）\",\":summary\":\"恣意的・残虐な刑罰への批判。刑罰を合理的な制度として再構成し、国家刑罰権を限定する。\"},{\":code\":\"schools\",\":order\":\"4\",\":name\":\"学派の争い（19世紀後半〜20世紀初頭）\",\":summary\":\"行為と責任に応じた刑を説く古典学派と、行為者の危険性と社会防衛を説く近代学派の対立。\"},{\":code\":\"normative\",\":order\":\"5\",\":name\":\"規範的責任論の時代（20世紀）\",\":summary\":\"責任を、他の行為を選べたのに違法な行為を選んだことへの非難可能性として捉え直す。\"},{\":code\":\"jp-meiji\",\":order\":\"6\",\":name\":\"日本：近代刑法の継受（明治）\",\":summary\":\"1880年の旧刑法（フランス法系）を経て、1907年に現行刑法（ドイツ法系）を制定。\"},{\":code\":\"jp-postwar\",\":order\":\"7\",\":name\":\"日本：戦後憲法下\",\":summary\":\"日本国憲法が思想・良心の自由と適正手続を保障。刑法学では結果無価値論と行為無価値論が対立。\"}]",
      "doctrines": "[{\":code\":\"erfolgshaftung\",\":name\":\"結果責任\",\":name-en\":\"Liability for result (Erfolgshaftung)\",\":kind\":\"liability-model\",\":era\":\"archaic\",\":supersedes\":\"none\",\":summary\":\"結果を生じさせた者は、故意か事故かを問わず責任を負う。\",\":basis\":\"法制史の一般的整理\"},{\":code\":\"liability-of-things\",\":name\":\"物・動物への処罰\",\":name-en\":\"Animal trials and deodand\",\":kind\":\"practice\",\":era\":\"archaic\",\":supersedes\":\"none\",\":summary\":\"人を死なせた動物や物を裁き、没収する。結果を生んだもの自体を処罰する発想。\",\":basis\":\"中世欧州の動物裁判、英国の deodand（1846年廃止）\"},{\":code\":\"dolus-culpa\",\":name\":\"故意と過失の区別\",\":name-en\":\"Dolus / culpa\",\":kind\":\"theory\",\":era\":\"roman-canon\",\":supersedes\":\"none\",\":summary\":\"同じ結果でも、意図した場合と不注意の場合で扱いを分ける。\",\":basis\":\"ローマ法\"},{\":code\":\"sin-as-will\",\":name\":\"罪の本質を意思に置く思想\",\":name-en\":\"Sin as an act of will\",\":kind\":\"theory\",\":era\":\"roman-canon\",\":supersedes\":\"none\",\":summary\":\"罪は外に表れた結果ではなく、内面の意思の問題であるとする。\",\":basis\":\"キリスト教の教会法・道徳神学\"},{\":code\":\"act-principle\",\":name\":\"行為主義\",\":name-en\":\"No punishment for thought alone\",\":kind\":\"principle\",\":era\":\"roman-canon\",\":supersedes\":\"none\",\":summary\":\"思想や意図だけでは処罰しない。処罰には外部に表れた行為が要る。内心の自由の刑法上の表れ。\",\":basis\":\"cogitationis poenam nemo patitur（学説彙纂 D.48.19.18、ウルピアヌス）\"},{\":code\":\"legality\",\":name\":\"罪刑法定主義\",\":name-en\":\"Nullum crimen sine lege\",\":kind\":\"principle\",\":era\":\"enlightenment\",\":supersedes\":\"none\",\":summary\":\"何が犯罪で、どの刑を科すかを、あらかじめ法律で定める。国家刑罰権の恣意を防ぐ。\",\":basis\":\"ベッカリーア、フォイエルバッハ\"},{\":code\":\"culpability-principle\",\":name\":\"責任主義\",\":name-en\":\"Nulla poena sine culpa\",\":kind\":\"principle\",\":era\":\"enlightenment\",\":supersedes\":\"erfolgshaftung\",\":summary\":\"故意または過失がなく、行為者を非難できない場合は処罰しない。結果責任を置き換えた中心原則。\",\":basis\":\"近代刑法学の通説、刑法38条1項\"},{\":code\":\"psychological-coercion\",\":name\":\"心理強制説\",\":name-en\":\"Psychological coercion theory\",\":kind\":\"theory\",\":era\":\"enlightenment\",\":supersedes\":\"none\",\":summary\":\"刑罰の予告が犯罪の誘惑に対する心理的な対抗動機として働く。選択できる行為者を前提にする。\",\":basis\":\"フォイエルバッハ\"},{\":code\":\"classical-school\",\":name\":\"古典学派\",\":name-en\":\"Classical school\",\":kind\":\"theory\",\":era\":\"schools\",\":supersedes\":\"none\",\":summary\":\"自由意思を持つ行為者が行った行為と責任の大きさに応じて刑を科す（行為主義・応報）。\",\":basis\":\"刑法学史の一般的整理\"},{\":code\":\"modern-school\",\":name\":\"近代学派\",\":name-en\":\"Modern (positivist) school\",\":kind\":\"theory\",\":era\":\"schools\",\":supersedes\":\"none\",\":summary\":\"刑罰の目的を社会防衛と改善に置き、行為者の危険性に着目する（行為者主義）。\",\":basis\":\"リスト（マールブルク綱領、1882年）\"},{\":code\":\"psychological-culpability\",\":name\":\"心理的責任論\",\":name-en\":\"Psychological theory of culpability\",\":kind\":\"theory\",\":era\":\"schools\",\":supersedes\":\"none\",\":summary\":\"責任を、行為者と結果の間の心理的関係（故意・過失）そのものとみる。\",\":basis\":\"19世紀ドイツ刑法学\"},{\":code\":\"normative-culpability\",\":name\":\"規範的責任論\",\":name-en\":\"Normative theory of culpability\",\":kind\":\"theory\",\":era\":\"normative\",\":supersedes\":\"psychological-culpability\",\":summary\":\"責任を非難可能性とみる。故意・過失があっても、適法な行為を期待できなければ責任を否定しうる。\",\":basis\":\"フランク（1907年）\"},{\":code\":\"expectability\",\":name\":\"期待可能性\",\":name-en\":\"Zumutbarkeit\",\":kind\":\"theory\",\":era\":\"normative\",\":supersedes\":\"none\",\":summary\":\"行為の当時、行為者に適法な行為を期待できたか。できなければ責任が阻却・減少される。\",\":basis\":\"フロイデンタール（1922年）ほか\"},{\":code\":\"responsibility-capacity\",\":name\":\"責任能力\",\":name-en\":\"Criminal capacity\",\":kind\":\"principle\",\":era\":\"jp-meiji\",\":supersedes\":\"none\",\":summary\":\"是非を弁別し、それに従って行動する能力。これを欠く者の行為は非難できず、罰しない。\",\":basis\":\"刑法39条・41条\"},{\":code\":\"result-aggravated-crime\",\":name\":\"結果的加重犯\",\":name-en\":\"Result-qualified offence\",\":kind\":\"vestige\",\":era\":\"jp-meiji\",\":supersedes\":\"none\",\":summary\":\"基本犯から重い結果が生じたとき重く罰する。判例は重い結果の予見可能性を要しないとし、結果責任の名残と批判される。\",\":basis\":\"刑法205条ほか、最判昭和32年2月26日\"},{\":code\":\"result-disvalue\",\":name\":\"結果無価値論\",\":name-en\":\"Erfolgsunwert\",\":kind\":\"theory\",\":era\":\"jp-postwar\",\":supersedes\":\"none\",\":summary\":\"違法性の中心を法益侵害・危険という結果に置く。結果は今も違法と量刑の重要な要素。\",\":basis\":\"日本の刑法学説\"},{\":code\":\"act-disvalue\",\":name\":\"行為無価値論\",\":name-en\":\"Handlungsunwert\",\":kind\":\"theory\",\":era\":\"jp-postwar\",\":supersedes\":\"none\",\":summary\":\"違法性の判断に、行為の態様や行為者の主観（故意など）も含める。\",\":basis\":\"日本の刑法学説\"},{\":code\":\"freedom-of-thought\",\":name\":\"思想・良心の自由\",\":name-en\":\"Freedom of thought and conscience\",\":kind\":\"constitutional-right\",\":era\":\"jp-postwar\",\":supersedes\":\"none\",\":summary\":\"内心にとどまる限り、国家はこれを処罰も強制もできない。行為主義を憲法が裏付ける。\",\":basis\":\"日本国憲法19条\"}]",
      "rationales": "[{\":code\":\"deterrence-needs-choice\",\":name\":\"予防効果は選択可能性を前提とする\",\":supports\":\"culpability-principle\",\":summary\":\"刑罰で将来の犯罪を防ぐには、行為者がやるかやめるかを選べなければならない。避けられない事故を罰しても誰の行動も変わらない。\"},{\":code\":\"limit-state-power\",\":name\":\"国家刑罰権の制限\",\":supports\":\"legality\",\":summary\":\"結果だけで罰せるなら、国家は偶然の不運でも人を処罰できる。要件を法律と主観に結び付けて歯止めをかける。\"},{\":code\":\"blameworthiness\",\":name\":\"非難可能性\",\":supports\":\"normative-culpability\",\":summary\":\"刑罰は、他の行為を選べた者への非難としてのみ正当化される。\"},{\":code\":\"moral-luck\",\":name\":\"偶然による不公平の排除\",\":supports\":\"culpability-principle\",\":summary\":\"同じ不注意でも、たまたま人がいたかで結果は変わる。結果だけで裁けば運が刑を決める。\"},{\":code\":\"will-is-the-wrong\",\":name\":\"悪は意思に宿る\",\":supports\":\"sin-as-will\",\":summary\":\"道徳的な非難の対象は外形ではなく、それを選んだ意思である。\"},{\":code\":\"inner-sphere\",\":name\":\"内心領域の不可侵\",\":supports\":\"act-principle\",\":summary\":\"考えは外から確かめられず、罰すれば思想統制になる。処罰は外に表れた行為に限る。\"}]",
      "thinkers": "[{\":code\":\"ulpian\",\":name\":\"ウルピアヌス\",\":era\":\"roman-canon\",\":doctrine\":\"act-principle\",\":contribution\":\"「何人も思考のゆえに罰せられない」（学説彙纂 D.48.19.18）\"},{\":code\":\"beccaria\",\":name\":\"チェーザレ・ベッカリーア\",\":era\":\"enlightenment\",\":doctrine\":\"legality\",\":contribution\":\"『犯罪と刑罰』（1764年）。恣意的・残虐な刑罰を批判\"},{\":code\":\"feuerbach\",\":name\":\"P.J.A. フォイエルバッハ\",\":era\":\"enlightenment\",\":doctrine\":\"psychological-coercion\",\":contribution\":\"心理強制説と罪刑法定主義の定式化（1801年の教科書）、バイエルン刑法典（1813年）\"},{\":code\":\"liszt\",\":name\":\"フランツ・フォン・リスト\",\":era\":\"schools\",\":doctrine\":\"modern-school\",\":contribution\":\"マールブルク綱領（1882年）。目的刑論と行為者への着目\"},{\":code\":\"frank\",\":name\":\"ラインハルト・フランク\",\":era\":\"normative\",\":doctrine\":\"normative-culpability\",\":contribution\":\"「責任概念の構成について」（1907年）\"},{\":code\":\"freudenthal\",\":name\":\"ベルトホルト・フロイデンタール\",\":era\":\"normative\",\":doctrine\":\"expectability\",\":contribution\":\"期待可能性の理論（1922年）\"}]",
      "provisions": "[{\":code\":\"keiho-38-1\",\":law-key\":\"jp-elaws:140AC0000000045\",\":article\":\"38条1項\",\":embodies\":\"culpability-principle\",\":text\":\"罪を犯す意思がない行為は、罰しない。ただし、法律に特別の規定がある場合は、この限りでない。\",\":note\":\"本文が故意犯処罰の原則、ただし書が過失犯などの特別規定。\"},{\":code\":\"keiho-38-2\",\":law-key\":\"jp-elaws:140AC0000000045\",\":article\":\"38条2項\",\":embodies\":\"culpability-principle\",\":text\":\"重い罪に当たるべき行為をしたのに、行為の時にその重い罪に当たることとなる事実を知らなかった者は、その重い罪によって処断することはできない。\",\":note\":\"認識していない重い事実で処断しない。\"},{\":code\":\"keiho-39\",\":law-key\":\"jp-elaws:140AC0000000045\",\":article\":\"39条\",\":embodies\":\"responsibility-capacity\",\":text\":\"心神喪失者の行為は、罰しない。２心神耗弱者の行為は、その刑を減軽する。\",\":note\":\"結果があっても、非難できない者は罰しない。\"},{\":code\":\"keiho-41\",\":law-key\":\"jp-elaws:140AC0000000045\",\":article\":\"41条\",\":embodies\":\"responsibility-capacity\",\":text\":\"十四歳に満たない者の行為は、罰しない。\",\":note\":\"責任年齢。\"},{\":code\":\"keiho-43\",\":law-key\":\"jp-elaws:140AC0000000045\",\":article\":\"43条\",\":embodies\":\"result-disvalue\",\":text\":\"犯罪の実行に着手してこれを遂げなかった者は、その刑を減軽することができる。ただし、自己の意思により犯罪を中止したときは、その刑を減軽し、又は免除する。\",\":note\":\"結果の有無が刑の重さに影響する。ただし書の中止犯は行為者の意思も考慮する。\"},{\":code\":\"keiho-205\",\":law-key\":\"jp-elaws:140AC0000000045\",\":article\":\"205条\",\":embodies\":\"result-aggravated-crime\",\":text\":\"身体を傷害し、よって人を死亡させた者は、三年以上の有期拘禁刑に処する。\",\":note\":\"傷害致死。死の結果について故意を要しない結果的加重犯。\"},{\":code\":\"keiho-211\",\":law-key\":\"jp-elaws:140AC0000000045\",\":article\":\"211条\",\":embodies\":\"dolus-culpa\",\":text\":\"業務上必要な注意を怠り、よって人を死傷させた者は、五年以下の拘禁刑又は百万円以下の罰金に処する。重大な過失により人を死傷させた者も、同様とする。\",\":note\":\"同じ死傷結果でも、過失犯は故意犯よりはるかに軽い。\"},{\":code\":\"kenpo-19\",\":law-key\":\"jp-elaws:321CONSTITUTION\",\":article\":\"19条\",\":embodies\":\"freedom-of-thought\",\":text\":\"思想及び良心の自由は、これを侵してはならない。\",\":note\":\"内心にとどまる限り処罰しないことの憲法上の根拠。\"},{\":code\":\"kenpo-31\",\":law-key\":\"jp-elaws:321CONSTITUTION\",\":article\":\"31条\",\":embodies\":\"legality\",\":text\":\"何人も、法律の定める手続によらなければ、その生命若しくは自由を奪はれ、又はその他の刑罰を科せられない。\",\":note\":\"罪刑法定主義の憲法上の根拠とされる。\"}]",
      "lawKeys": "[\"jp-elaws:113DF0000000036\",\"jp-elaws:140AC0000000045\",\"jp-elaws:321CONSTITUTION\"]"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityErasItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:eras[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "古代・中世初期（ゲルマン法など）",
      "code": "archaic",
      "order": "1",
      "name": "古代・中世初期（ゲルマン法など）",
      "summary": "刑罰は被害者側の復讐と賠償の手続き。目的は損害の回復と報復の鎮静で、加害者の内心は問われない。"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityErasItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:eras[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "ローマ法・教会法",
      "code": "roman-canon",
      "order": "2",
      "name": "ローマ法・教会法",
      "summary": "ローマ法が故意（dolus）と過失（culpa）を区別し、教会法が罪の本質を意思に置いた。中世以降の刑法に流入。"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityErasItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:eras[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "啓蒙期（18世紀〜19世紀初頭）",
      "code": "enlightenment",
      "order": "3",
      "name": "啓蒙期（18世紀〜19世紀初頭）",
      "summary": "恣意的・残虐な刑罰への批判。刑罰を合理的な制度として再構成し、国家刑罰権を限定する。"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityErasItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:eras[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "学派の争い（19世紀後半〜20世紀初頭）",
      "code": "schools",
      "order": "4",
      "name": "学派の争い（19世紀後半〜20世紀初頭）",
      "summary": "行為と責任に応じた刑を説く古典学派と、行為者の危険性と社会防衛を説く近代学派の対立。"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityErasItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:eras[4]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "規範的責任論の時代（20世紀）",
      "code": "normative",
      "order": "5",
      "name": "規範的責任論の時代（20世紀）",
      "summary": "責任を、他の行為を選べたのに違法な行為を選んだことへの非難可能性として捉え直す。"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityErasItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:eras[5]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "日本：近代刑法の継受（明治）",
      "code": "jp-meiji",
      "order": "6",
      "name": "日本：近代刑法の継受（明治）",
      "summary": "1880年の旧刑法（フランス法系）を経て、1907年に現行刑法（ドイツ法系）を制定。"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityErasItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:eras[6]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "日本：戦後憲法下",
      "code": "jp-postwar",
      "order": "7",
      "name": "日本：戦後憲法下",
      "summary": "日本国憲法が思想・良心の自由と適正手続を保障。刑法学では結果無価値論と行為無価値論が対立。"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "結果責任",
      "code": "erfolgshaftung",
      "name": "結果責任",
      "nameEn": "Liability for result (Erfolgshaftung)",
      "kind": "liability-model",
      "era": "archaic",
      "supersedes": "none",
      "summary": "結果を生じさせた者は、故意か事故かを問わず責任を負う。",
      "basis": "法制史の一般的整理"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "物・動物への処罰",
      "code": "liability-of-things",
      "name": "物・動物への処罰",
      "nameEn": "Animal trials and deodand",
      "kind": "practice",
      "era": "archaic",
      "supersedes": "none",
      "summary": "人を死なせた動物や物を裁き、没収する。結果を生んだもの自体を処罰する発想。",
      "basis": "中世欧州の動物裁判、英国の deodand（1846年廃止）"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "故意と過失の区別",
      "code": "dolus-culpa",
      "name": "故意と過失の区別",
      "nameEn": "Dolus / culpa",
      "kind": "theory",
      "era": "roman-canon",
      "supersedes": "none",
      "summary": "同じ結果でも、意図した場合と不注意の場合で扱いを分ける。",
      "basis": "ローマ法"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "罪の本質を意思に置く思想",
      "code": "sin-as-will",
      "name": "罪の本質を意思に置く思想",
      "nameEn": "Sin as an act of will",
      "kind": "theory",
      "era": "roman-canon",
      "supersedes": "none",
      "summary": "罪は外に表れた結果ではなく、内面の意思の問題であるとする。",
      "basis": "キリスト教の教会法・道徳神学"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[4]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "行為主義",
      "code": "act-principle",
      "name": "行為主義",
      "nameEn": "No punishment for thought alone",
      "kind": "principle",
      "era": "roman-canon",
      "supersedes": "none",
      "summary": "思想や意図だけでは処罰しない。処罰には外部に表れた行為が要る。内心の自由の刑法上の表れ。",
      "basis": "cogitationis poenam nemo patitur（学説彙纂 D.48.19.18、ウルピアヌス）"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[5]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "罪刑法定主義",
      "code": "legality",
      "name": "罪刑法定主義",
      "nameEn": "Nullum crimen sine lege",
      "kind": "principle",
      "era": "enlightenment",
      "supersedes": "none",
      "summary": "何が犯罪で、どの刑を科すかを、あらかじめ法律で定める。国家刑罰権の恣意を防ぐ。",
      "basis": "ベッカリーア、フォイエルバッハ"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[6]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "責任主義",
      "code": "culpability-principle",
      "name": "責任主義",
      "nameEn": "Nulla poena sine culpa",
      "kind": "principle",
      "era": "enlightenment",
      "supersedes": "erfolgshaftung",
      "summary": "故意または過失がなく、行為者を非難できない場合は処罰しない。結果責任を置き換えた中心原則。",
      "basis": "近代刑法学の通説、刑法38条1項"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[7]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "心理強制説",
      "code": "psychological-coercion",
      "name": "心理強制説",
      "nameEn": "Psychological coercion theory",
      "kind": "theory",
      "era": "enlightenment",
      "supersedes": "none",
      "summary": "刑罰の予告が犯罪の誘惑に対する心理的な対抗動機として働く。選択できる行為者を前提にする。",
      "basis": "フォイエルバッハ"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[8]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "古典学派",
      "code": "classical-school",
      "name": "古典学派",
      "nameEn": "Classical school",
      "kind": "theory",
      "era": "schools",
      "supersedes": "none",
      "summary": "自由意思を持つ行為者が行った行為と責任の大きさに応じて刑を科す（行為主義・応報）。",
      "basis": "刑法学史の一般的整理"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[9]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "近代学派",
      "code": "modern-school",
      "name": "近代学派",
      "nameEn": "Modern (positivist) school",
      "kind": "theory",
      "era": "schools",
      "supersedes": "none",
      "summary": "刑罰の目的を社会防衛と改善に置き、行為者の危険性に着目する（行為者主義）。",
      "basis": "リスト（マールブルク綱領、1882年）"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[10]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "心理的責任論",
      "code": "psychological-culpability",
      "name": "心理的責任論",
      "nameEn": "Psychological theory of culpability",
      "kind": "theory",
      "era": "schools",
      "supersedes": "none",
      "summary": "責任を、行為者と結果の間の心理的関係（故意・過失）そのものとみる。",
      "basis": "19世紀ドイツ刑法学"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[11]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "規範的責任論",
      "code": "normative-culpability",
      "name": "規範的責任論",
      "nameEn": "Normative theory of culpability",
      "kind": "theory",
      "era": "normative",
      "supersedes": "psychological-culpability",
      "summary": "責任を非難可能性とみる。故意・過失があっても、適法な行為を期待できなければ責任を否定しうる。",
      "basis": "フランク（1907年）"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[12]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "期待可能性",
      "code": "expectability",
      "name": "期待可能性",
      "nameEn": "Zumutbarkeit",
      "kind": "theory",
      "era": "normative",
      "supersedes": "none",
      "summary": "行為の当時、行為者に適法な行為を期待できたか。できなければ責任が阻却・減少される。",
      "basis": "フロイデンタール（1922年）ほか"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[13]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "責任能力",
      "code": "responsibility-capacity",
      "name": "責任能力",
      "nameEn": "Criminal capacity",
      "kind": "principle",
      "era": "jp-meiji",
      "supersedes": "none",
      "summary": "是非を弁別し、それに従って行動する能力。これを欠く者の行為は非難できず、罰しない。",
      "basis": "刑法39条・41条"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[14]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "結果的加重犯",
      "code": "result-aggravated-crime",
      "name": "結果的加重犯",
      "nameEn": "Result-qualified offence",
      "kind": "vestige",
      "era": "jp-meiji",
      "supersedes": "none",
      "summary": "基本犯から重い結果が生じたとき重く罰する。判例は重い結果の予見可能性を要しないとし、結果責任の名残と批判される。",
      "basis": "刑法205条ほか、最判昭和32年2月26日"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[15]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "結果無価値論",
      "code": "result-disvalue",
      "name": "結果無価値論",
      "nameEn": "Erfolgsunwert",
      "kind": "theory",
      "era": "jp-postwar",
      "supersedes": "none",
      "summary": "違法性の中心を法益侵害・危険という結果に置く。結果は今も違法と量刑の重要な要素。",
      "basis": "日本の刑法学説"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[16]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "行為無価値論",
      "code": "act-disvalue",
      "name": "行為無価値論",
      "nameEn": "Handlungsunwert",
      "kind": "theory",
      "era": "jp-postwar",
      "supersedes": "none",
      "summary": "違法性の判断に、行為の態様や行為者の主観（故意など）も含める。",
      "basis": "日本の刑法学説"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityDoctrinesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:doctrines[17]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "思想・良心の自由",
      "code": "freedom-of-thought",
      "name": "思想・良心の自由",
      "nameEn": "Freedom of thought and conscience",
      "kind": "constitutional-right",
      "era": "jp-postwar",
      "supersedes": "none",
      "summary": "内心にとどまる限り、国家はこれを処罰も強制もできない。行為主義を憲法が裏付ける。",
      "basis": "日本国憲法19条"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityRationalesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:rationales[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "予防効果は選択可能性を前提とする",
      "code": "deterrence-needs-choice",
      "name": "予防効果は選択可能性を前提とする",
      "supports": "culpability-principle",
      "summary": "刑罰で将来の犯罪を防ぐには、行為者がやるかやめるかを選べなければならない。避けられない事故を罰しても誰の行動も変わらない。"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityRationalesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:rationales[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "国家刑罰権の制限",
      "code": "limit-state-power",
      "name": "国家刑罰権の制限",
      "supports": "legality",
      "summary": "結果だけで罰せるなら、国家は偶然の不運でも人を処罰できる。要件を法律と主観に結び付けて歯止めをかける。"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityRationalesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:rationales[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "非難可能性",
      "code": "blameworthiness",
      "name": "非難可能性",
      "supports": "normative-culpability",
      "summary": "刑罰は、他の行為を選べた者への非難としてのみ正当化される。"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityRationalesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:rationales[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "偶然による不公平の排除",
      "code": "moral-luck",
      "name": "偶然による不公平の排除",
      "supports": "culpability-principle",
      "summary": "同じ不注意でも、たまたま人がいたかで結果は変わる。結果だけで裁けば運が刑を決める。"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityRationalesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:rationales[4]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "悪は意思に宿る",
      "code": "will-is-the-wrong",
      "name": "悪は意思に宿る",
      "supports": "sin-as-will",
      "summary": "道徳的な非難の対象は外形ではなく、それを選んだ意思である。"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityRationalesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:rationales[5]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "内心領域の不可侵",
      "code": "inner-sphere",
      "name": "内心領域の不可侵",
      "supports": "act-principle",
      "summary": "考えは外から確かめられず、罰すれば思想統制になる。処罰は外に表れた行為に限る。"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityThinkersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:thinkers[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "ウルピアヌス",
      "code": "ulpian",
      "name": "ウルピアヌス",
      "era": "roman-canon",
      "doctrine": "act-principle",
      "contribution": "「何人も思考のゆえに罰せられない」（学説彙纂 D.48.19.18）"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityThinkersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:thinkers[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "チェーザレ・ベッカリーア",
      "code": "beccaria",
      "name": "チェーザレ・ベッカリーア",
      "era": "enlightenment",
      "doctrine": "legality",
      "contribution": "『犯罪と刑罰』（1764年）。恣意的・残虐な刑罰を批判"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityThinkersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:thinkers[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "P.J.A. フォイエルバッハ",
      "code": "feuerbach",
      "name": "P.J.A. フォイエルバッハ",
      "era": "enlightenment",
      "doctrine": "psychological-coercion",
      "contribution": "心理強制説と罪刑法定主義の定式化（1801年の教科書）、バイエルン刑法典（1813年）"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityThinkersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:thinkers[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "フランツ・フォン・リスト",
      "code": "liszt",
      "name": "フランツ・フォン・リスト",
      "era": "schools",
      "doctrine": "modern-school",
      "contribution": "マールブルク綱領（1882年）。目的刑論と行為者への着目"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityThinkersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:thinkers[4]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "ラインハルト・フランク",
      "code": "frank",
      "name": "ラインハルト・フランク",
      "era": "normative",
      "doctrine": "normative-culpability",
      "contribution": "「責任概念の構成について」（1907年）"
    }
  },
  {
    "objectApiName": "OntologyCriminalLiabilityThinkersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn#:thinkers[5]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::ontology/criminal-liability.edn",
      "title": "ベルトホルト・フロイデンタール",
      "code": "freudenthal",
      "name": "ベルトホルト・フロイデンタール",
      "era": "normative",
      "doctrine": "expectability",
      "contribution": "期待可能性の理論（1922年）"
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "map",
    "entries": [
      [
        {
          "$edn": "kw",
          "ns": "ontology",
          "name": "id"
        },
        "criminal-liability-2026-12-05"
      ],
      [
        {
          "$edn": "kw",
          "ns": "ontology",
          "name": "base-iri"
        },
        "https://yataverse.com/ontology/criminal-liability#"
      ],
      [
        {
          "$edn": "kw",
          "ns": "ontology",
          "name": "created-at"
        },
        "2026-12-05T00:00:00Z"
      ],
      [
        {
          "$edn": "kw",
          "ns": "ontology",
          "name": "question"
        },
        "刑法はなぜ結果のみで判断せず、故意・過失（内心）を考慮するようになったか"
      ],
      [
        {
          "$edn": "kw",
          "name": "eras"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "archaic"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "order"
                  },
                  "1"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "古代・中世初期（ゲルマン法など）"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "刑罰は被害者側の復讐と賠償の手続き。目的は損害の回復と報復の鎮静で、加害者の内心は問われない。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "roman-canon"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "order"
                  },
                  "2"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "ローマ法・教会法"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "ローマ法が故意（dolus）と過失（culpa）を区別し、教会法が罪の本質を意思に置いた。中世以降の刑法に流入。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "enlightenment"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "order"
                  },
                  "3"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "啓蒙期（18世紀〜19世紀初頭）"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "恣意的・残虐な刑罰への批判。刑罰を合理的な制度として再構成し、国家刑罰権を限定する。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "schools"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "order"
                  },
                  "4"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "学派の争い（19世紀後半〜20世紀初頭）"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "行為と責任に応じた刑を説く古典学派と、行為者の危険性と社会防衛を説く近代学派の対立。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "normative"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "order"
                  },
                  "5"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "規範的責任論の時代（20世紀）"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "責任を、他の行為を選べたのに違法な行為を選んだことへの非難可能性として捉え直す。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "jp-meiji"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "order"
                  },
                  "6"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "日本：近代刑法の継受（明治）"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "1880年の旧刑法（フランス法系）を経て、1907年に現行刑法（ドイツ法系）を制定。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "jp-postwar"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "order"
                  },
                  "7"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "日本：戦後憲法下"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "日本国憲法が思想・良心の自由と適正手続を保障。刑法学では結果無価値論と行為無価値論が対立。"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "doctrines"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "erfolgshaftung"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "結果責任"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "Liability for result (Erfolgshaftung)"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "liability-model"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "archaic"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "none"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "結果を生じさせた者は、故意か事故かを問わず責任を負う。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "法制史の一般的整理"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "liability-of-things"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "物・動物への処罰"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "Animal trials and deodand"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "practice"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "archaic"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "none"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "人を死なせた動物や物を裁き、没収する。結果を生んだもの自体を処罰する発想。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "中世欧州の動物裁判、英国の deodand（1846年廃止）"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "dolus-culpa"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "故意と過失の区別"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "Dolus / culpa"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "theory"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "roman-canon"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "none"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "同じ結果でも、意図した場合と不注意の場合で扱いを分ける。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "ローマ法"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "sin-as-will"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "罪の本質を意思に置く思想"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "Sin as an act of will"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "theory"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "roman-canon"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "none"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "罪は外に表れた結果ではなく、内面の意思の問題であるとする。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "キリスト教の教会法・道徳神学"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "act-principle"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "行為主義"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "No punishment for thought alone"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "principle"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "roman-canon"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "none"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "思想や意図だけでは処罰しない。処罰には外部に表れた行為が要る。内心の自由の刑法上の表れ。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "cogitationis poenam nemo patitur（学説彙纂 D.48.19.18、ウルピアヌス）"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "legality"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "罪刑法定主義"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "Nullum crimen sine lege"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "principle"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "enlightenment"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "none"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "何が犯罪で、どの刑を科すかを、あらかじめ法律で定める。国家刑罰権の恣意を防ぐ。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "ベッカリーア、フォイエルバッハ"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "culpability-principle"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "責任主義"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "Nulla poena sine culpa"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "principle"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "enlightenment"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "erfolgshaftung"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "故意または過失がなく、行為者を非難できない場合は処罰しない。結果責任を置き換えた中心原則。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "近代刑法学の通説、刑法38条1項"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "psychological-coercion"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "心理強制説"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "Psychological coercion theory"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "theory"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "enlightenment"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "none"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "刑罰の予告が犯罪の誘惑に対する心理的な対抗動機として働く。選択できる行為者を前提にする。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "フォイエルバッハ"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "classical-school"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "古典学派"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "Classical school"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "theory"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "schools"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "none"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "自由意思を持つ行為者が行った行為と責任の大きさに応じて刑を科す（行為主義・応報）。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "刑法学史の一般的整理"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "modern-school"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "近代学派"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "Modern (positivist) school"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "theory"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "schools"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "none"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "刑罰の目的を社会防衛と改善に置き、行為者の危険性に着目する（行為者主義）。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "リスト（マールブルク綱領、1882年）"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "psychological-culpability"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "心理的責任論"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "Psychological theory of culpability"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "theory"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "schools"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "none"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "責任を、行為者と結果の間の心理的関係（故意・過失）そのものとみる。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "19世紀ドイツ刑法学"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "normative-culpability"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "規範的責任論"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "Normative theory of culpability"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "theory"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "normative"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "psychological-culpability"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "責任を非難可能性とみる。故意・過失があっても、適法な行為を期待できなければ責任を否定しうる。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "フランク（1907年）"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "expectability"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "期待可能性"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "Zumutbarkeit"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "theory"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "normative"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "none"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "行為の当時、行為者に適法な行為を期待できたか。できなければ責任が阻却・減少される。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "フロイデンタール（1922年）ほか"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "responsibility-capacity"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "責任能力"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "Criminal capacity"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "principle"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "jp-meiji"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "none"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "是非を弁別し、それに従って行動する能力。これを欠く者の行為は非難できず、罰しない。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "刑法39条・41条"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "result-aggravated-crime"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "結果的加重犯"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "Result-qualified offence"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "vestige"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "jp-meiji"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "none"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "基本犯から重い結果が生じたとき重く罰する。判例は重い結果の予見可能性を要しないとし、結果責任の名残と批判される。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "刑法205条ほか、最判昭和32年2月26日"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "result-disvalue"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "結果無価値論"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "Erfolgsunwert"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "theory"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "jp-postwar"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "none"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "違法性の中心を法益侵害・危険という結果に置く。結果は今も違法と量刑の重要な要素。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "日本の刑法学説"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "act-disvalue"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "行為無価値論"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "Handlungsunwert"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "theory"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "jp-postwar"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "none"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "違法性の判断に、行為の態様や行為者の主観（故意など）も含める。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "日本の刑法学説"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "freedom-of-thought"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "思想・良心の自由"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name-en"
                  },
                  "Freedom of thought and conscience"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind"
                  },
                  "constitutional-right"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "jp-postwar"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supersedes"
                  },
                  "none"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "内心にとどまる限り、国家はこれを処罰も強制もできない。行為主義を憲法が裏付ける。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "basis"
                  },
                  "日本国憲法19条"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "rationales"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "deterrence-needs-choice"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "予防効果は選択可能性を前提とする"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supports"
                  },
                  "culpability-principle"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "刑罰で将来の犯罪を防ぐには、行為者がやるかやめるかを選べなければならない。避けられない事故を罰しても誰の行動も変わらない。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "limit-state-power"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "国家刑罰権の制限"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supports"
                  },
                  "legality"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "結果だけで罰せるなら、国家は偶然の不運でも人を処罰できる。要件を法律と主観に結び付けて歯止めをかける。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "blameworthiness"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "非難可能性"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supports"
                  },
                  "normative-culpability"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "刑罰は、他の行為を選べた者への非難としてのみ正当化される。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "moral-luck"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "偶然による不公平の排除"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supports"
                  },
                  "culpability-principle"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "同じ不注意でも、たまたま人がいたかで結果は変わる。結果だけで裁けば運が刑を決める。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "will-is-the-wrong"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "悪は意思に宿る"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supports"
                  },
                  "sin-as-will"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "道徳的な非難の対象は外形ではなく、それを選んだ意思である。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "inner-sphere"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "内心領域の不可侵"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "supports"
                  },
                  "act-principle"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "summary"
                  },
                  "考えは外から確かめられず、罰すれば思想統制になる。処罰は外に表れた行為に限る。"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "thinkers"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "ulpian"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "ウルピアヌス"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "roman-canon"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "doctrine"
                  },
                  "act-principle"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "contribution"
                  },
                  "「何人も思考のゆえに罰せられない」（学説彙纂 D.48.19.18）"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "beccaria"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "チェーザレ・ベッカリーア"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "enlightenment"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "doctrine"
                  },
                  "legality"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "contribution"
                  },
                  "『犯罪と刑罰』（1764年）。恣意的・残虐な刑罰を批判"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "feuerbach"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "P.J.A. フォイエルバッハ"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "enlightenment"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "doctrine"
                  },
                  "psychological-coercion"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "contribution"
                  },
                  "心理強制説と罪刑法定主義の定式化（1801年の教科書）、バイエルン刑法典（1813年）"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "liszt"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "フランツ・フォン・リスト"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "schools"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "doctrine"
                  },
                  "modern-school"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "contribution"
                  },
                  "マールブルク綱領（1882年）。目的刑論と行為者への着目"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "frank"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "ラインハルト・フランク"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "normative"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "doctrine"
                  },
                  "normative-culpability"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "contribution"
                  },
                  "「責任概念の構成について」（1907年）"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "freudenthal"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "name"
                  },
                  "ベルトホルト・フロイデンタール"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "era"
                  },
                  "normative"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "doctrine"
                  },
                  "expectability"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "contribution"
                  },
                  "期待可能性の理論（1922年）"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "provisions"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "keiho-38-1"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "law-key"
                  },
                  "jp-elaws:140AC0000000045"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "article"
                  },
                  "38条1項"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "embodies"
                  },
                  "culpability-principle"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "text"
                  },
                  "罪を犯す意思がない行為は、罰しない。ただし、法律に特別の規定がある場合は、この限りでない。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "本文が故意犯処罰の原則、ただし書が過失犯などの特別規定。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "keiho-38-2"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "law-key"
                  },
                  "jp-elaws:140AC0000000045"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "article"
                  },
                  "38条2項"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "embodies"
                  },
                  "culpability-principle"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "text"
                  },
                  "重い罪に当たるべき行為をしたのに、行為の時にその重い罪に当たることとなる事実を知らなかった者は、その重い罪によって処断することはできない。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "認識していない重い事実で処断しない。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "keiho-39"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "law-key"
                  },
                  "jp-elaws:140AC0000000045"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "article"
                  },
                  "39条"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "embodies"
                  },
                  "responsibility-capacity"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "text"
                  },
                  "心神喪失者の行為は、罰しない。２心神耗弱者の行為は、その刑を減軽する。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "結果があっても、非難できない者は罰しない。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "keiho-41"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "law-key"
                  },
                  "jp-elaws:140AC0000000045"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "article"
                  },
                  "41条"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "embodies"
                  },
                  "responsibility-capacity"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "text"
                  },
                  "十四歳に満たない者の行為は、罰しない。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "責任年齢。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "keiho-43"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "law-key"
                  },
                  "jp-elaws:140AC0000000045"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "article"
                  },
                  "43条"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "embodies"
                  },
                  "result-disvalue"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "text"
                  },
                  "犯罪の実行に着手してこれを遂げなかった者は、その刑を減軽することができる。ただし、自己の意思により犯罪を中止したときは、その刑を減軽し、又は免除する。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "結果の有無が刑の重さに影響する。ただし書の中止犯は行為者の意思も考慮する。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "keiho-205"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "law-key"
                  },
                  "jp-elaws:140AC0000000045"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "article"
                  },
                  "205条"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "embodies"
                  },
                  "result-aggravated-crime"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "text"
                  },
                  "身体を傷害し、よって人を死亡させた者は、三年以上の有期拘禁刑に処する。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "傷害致死。死の結果について故意を要しない結果的加重犯。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "keiho-211"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "law-key"
                  },
                  "jp-elaws:140AC0000000045"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "article"
                  },
                  "211条"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "embodies"
                  },
                  "dolus-culpa"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "text"
                  },
                  "業務上必要な注意を怠り、よって人を死傷させた者は、五年以下の拘禁刑又は百万円以下の罰金に処する。重大な過失により人を死傷させた者も、同様とする。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "同じ死傷結果でも、過失犯は故意犯よりはるかに軽い。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "kenpo-19"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "law-key"
                  },
                  "jp-elaws:321CONSTITUTION"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "article"
                  },
                  "19条"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "embodies"
                  },
                  "freedom-of-thought"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "text"
                  },
                  "思想及び良心の自由は、これを侵してはならない。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "内心にとどまる限り処罰しないことの憲法上の根拠。"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "code"
                  },
                  "kenpo-31"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "law-key"
                  },
                  "jp-elaws:321CONSTITUTION"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "article"
                  },
                  "31条"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "embodies"
                  },
                  "legality"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "text"
                  },
                  "何人も、法律の定める手続によらなければ、その生命若しくは自由を奪はれ、又はその他の刑罰を科せられない。"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "罪刑法定主義の憲法上の根拠とされる。"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "law-keys"
        },
        {
          "$edn": "vec",
          "items": [
            "jp-elaws:113DF0000000036",
            "jp-elaws:140AC0000000045",
            "jp-elaws:321CONSTITUTION"
          ]
        }
      ]
    ]
  }
] as const;
