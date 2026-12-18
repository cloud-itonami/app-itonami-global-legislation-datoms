# OSDK definitions (dual-maintenance mode)

Generated Palantir OSDK definitions for this repository's EDN data
(Kanji #655, Phase 2 / Wave 1, Yataverse item 880).

**The `.edn` files remain canonical.** Nothing here replaces them; every `.edn`
file in the repository is unchanged. The `.mts` files mirror them and are
checked against them by `osdk/parity.mts`. Until cutover, edit the `.edn` and
regenerate; never hand-edit the generated `.mts`. (The generated file headers
say ".mts is canonical"; that is the generator's cutover wording, not the
current mode.)

`osdk/` is hosted tooling. It is not read by `bin/`, the catalog contract, the
corpus build or any Kotoba runtime path, and it grants no runtime authority.

| Path | What |
|---|---|
| `ontology.mts` | `@osdk/maker` ontology: `EdnArtifactIndex` + 50 inferred object types, 50 links, create/modify actions |
| `data/*.osdk.mts` | one typed data module per EDN data file not deferred (22), with `CANONICAL_EDN_FORMS` |
| `index.mts` | barrel with package metadata and module list |
| `parity.mts` | lossless EDN ↔ `.osdk.mts` parity gate, including the deferral rules |
| `tools/edn-parser.mts` | EDN parser vendored unchanged from the generator |

## Commands

```sh
pnpm osdk:parity    # no install needed (Node >= 22.18); exits 1 on any drift
pnpm install        # only for osdk:compile
pnpm osdk:compile   # compiles ontology.mts to osdk/ontology.json (gitignored)
```

`.github/workflows/osdk-parity.yml` runs both. GitHub Actions is currently
disabled on this repository, so the workflow does not run until Actions is
enabled; until then run the two commands locally.

`osdk:parity` covers the git-tracked `.edn` files only. It skips toolchain
configs (`deps.edn`, `nbb.edn`, `cljk-origin.edn`, `sources.lock.edn`),
sensitive files and GFTD/MITHRIL paths, and fails on: canonical EDN mismatch,
source sha256 drift (the `.edn` changed without regenerating), unmapped keys,
tagged-literal count mismatch, malformed seed records, a data `.edn` with no
module that no deferral rule covers, a module for a deferred file, an
unparseable `.edn`, or an orphan module.

## Deferred files (temporary)

The deferral rules are the `DEFERRAL` constant in `parity.mts`, the same
contract as cloud-itonami/app-itonami-global-energy-datoms#18 and
cloud-itonami/app-itonami-itonami-registry#142. A deferred file has no module
and no compact `.rows.jsonl`; the gate still parses it and reports `DEFER`.

| Rule | Files | Reason |
|---|---:|---|
| path `data/corpus/*/**` | 42 | bulk corpus shards (EU EUR-Lex, UK legislation, US govinfo, JP e-Gov); 38 are over 2 MiB, and the 4 under it would add 31.8 MB of `.osdk.mts` |
| size above 2 MiB (generator `maxFileBytes`) | 1 | `storage/law-text-cids.edn` (3.7 MB) |

`data/corpus/manifest.edn` is not under the path rule and has a module.

The 4 shards under 2 MiB that only the path rule defers (candidates for the
generator's compact row form later):

| File | EDN bytes | Would-be module |
|---|---:|---:|
| `data/corpus/uk.gov.legislation/laws-000.edn` | 2,048,807 | 10.6 MB |
| `data/corpus/eu.europa.eur-lex/laws-003.edn` | 1,504,536 | 9.3 MB |
| `data/corpus/uk.gov.legislation/relations-005.edn` | 985,052 | 5.8 MB |
| `data/corpus/eu.europa.eur-lex/relations-026.edn` | 919,436 | 6.2 MB |

All 43 deferred files parse. A local run with modules generated for those 4
shards also gave lossless parity for them, so size is the only reason they are
deferred.

## Provenance

Generated from `origin/main` at `f808d40` with the EDN-to-OSDK generator
(Kanji #655), run unmodified with repo-relative source paths,
`maxFileBytes = 2 MiB`, the default inline output (no `--compact`) and the
`data/corpus/*/**` paths left out of its input:

| File | sha256 |
|---|---|
| `generator.mts` | `00e342a75345da024858c794280aba19e26fd8bfbfe10f4bab62debc566872fb` |
| `edn-parser.mts` (vendored as `tools/edn-parser.mts`) | `d85210019e88110cdb3724321a133de841497060f2e2db00bbbd1c0ee3203c39` |
| `parity.mts` (generator side) | `adea4eacd6f3645301dc08132d5b2eb078302321af2c53dbfc348b8ee8ec28a2` |
| `exclusions.mts` | `9c9b29340f19d196d2af26734a22fe683ef828234a2389f61711a8cd0728757c` |
| `scan.mts` | `0c4ec6fd74f9df436ca2b03db7aac99144076fbef414fdad22de6763ca4a1fb4` |
