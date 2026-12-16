<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-global-legislation-datoms — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-global-legislation-dat-v1`
- **Display Name**: Global Legislation Datoms
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `globalLegislationDatomsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `globalLegislationDatomsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `LegislationJurisdiction` (PK: `jurisdictionId`) — A legal jurisdiction (e.g. EU, Japan, UK, US) that governs a set of primary legal sources and defines the scope of the catalog layer.
- `LegalSource` (PK: `sourceId`) — A primary legal source (e.g. EUR-Lex, e-Gov, govinfo) that publishes legislation for a jurisdiction, including its license and access contract.
- `LawEntity` (PK: `lawId`) — An individual law or bill in the corpus layer, identified by a canonical URI and referenced by SHA-256 hash to its full text stored in an external DataLad dataset.
- `LawRelation` (PK: `relationId`) — A directed dependency or reference between two law entities in the corpus layer, forming the 646,468-edge relation graph.
- `CorpusManifestRecord` (PK: `recordId`) — A shard-level manifest record describing a chunk of corpus data, including its file path, SHA-256 hash, and entity count.
- `QualityGateRecord` (PK: `gateId`) — A record from the deterministic quality report that enforces invariants such as zero full-text bytes held in this repository.
