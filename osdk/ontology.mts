// Auto-generated Palantir OSDK (@osdk/maker) ontology for cloud-itonami/app-itonami-global-legislation-datoms
// Source: EDN-to-Palantir-OSDK (.mts) converter (Kanji Item #655)
// Dual-maintenance mode: .mts is canonical; original .edn retained until repo cutover
import {
  defineCreateObjectAction,
  defineLink,
  defineModifyObjectAction,
  defineObject,
} from "@osdk/maker";

const string = { type: "string" } as const;
const integer = { type: "integer" } as const;
const double = { type: "double" } as const;
const boolean = { type: "boolean" } as const;

export const ednArtifactIndex = defineObject({
  apiName: "EdnArtifactIndex",
  displayName: "EDN Artifact Index",
  pluralDisplayName: "EDN Artifact Indices",
  primaryKeyPropertyApiName: "artifactId",
  titlePropertyApiName: "relativePath",
  properties: {
    artifactId: string,
    repoId: string,
    relativePath: string,
    sourceSha256: string,
    schemaKind: string,
    dualMaintenanceMode: string,
  },
});

// Source: data/corpus/manifest.edn (namespace: corpus)
export const objCorpusManifestRecord = defineObject({
  apiName: "CorpusManifestRecord",
  displayName: "CorpusManifest Record",
  pluralDisplayName: "CorpusManifest Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    corpusBuiltFrom: string, // :corpus/built-from
    corpusNote: string, // :corpus/note
    corpusShards: string, // :corpus/shards
    corpusSources: string, // :corpus/sources
    corpusVersion: integer, // :corpus/version
  },
});

// Source: data/corpus/manifest.edn (namespace: :corpus/shards)
export const objCorpusManifestCorpusShardsItem = defineObject({
  apiName: "CorpusManifestCorpusShardsItem",
  displayName: "CorpusManifest :corpus/shards Item",
  pluralDisplayName: "CorpusManifest :corpus/shards Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    bytes: integer, // :bytes
    dataset: string, // :dataset
    entities: integer, // :entities
    path: string, // :path
    sha256: string, // :sha256
  },
});

// Source: data/corpus/manifest.edn (namespace: :corpus/sources)
export const objCorpusManifestCorpusSourcesItem = defineObject({
  apiName: "CorpusManifestCorpusSourcesItem",
  displayName: "CorpusManifest :corpus/sources Item",
  pluralDisplayName: "CorpusManifest :corpus/sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    dataset: string, // :dataset
    jurisdiction: string, // :jurisdiction
    laws: integer, // :laws
    lawsWithText: integer, // :laws-with-text
    present: boolean, // :present?
    relationKinds: string, // :relation-kinds
    relations: integer, // :relations
    relationsResolved: integer, // :relations-resolved
    sourceId: string, // :source-id
    textBytes: integer, // :text-bytes
  },
});

// Source: storage/cid-manifest-coverage.edn (namespace: manifest)
export const objStorageCidManifestCoverageRecord = defineObject({
  apiName: "StorageCidManifestCoverageRecord",
  displayName: "StorageCidManifestCoverage Record",
  pluralDisplayName: "StorageCidManifestCoverage Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    manifestVersion: integer, // :manifest/version
    files: string, // :files
  },
});

// Source: storage/cid-manifest-coverage.edn (namespace: :files)
export const objStorageCidManifestCoverageFilesItem = defineObject({
  apiName: "StorageCidManifestCoverageFilesItem",
  displayName: "StorageCidManifestCoverage :files Item",
  pluralDisplayName: "StorageCidManifestCoverage :files Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    path: string, // :path
    bytes: integer, // :bytes
    sha256: string, // :sha256
    cid: string, // :cid
  },
});

// Source: storage/cid-manifest.edn (namespace: manifest)
export const objStorageCidManifestRecord = defineObject({
  apiName: "StorageCidManifestRecord",
  displayName: "StorageCidManifest Record",
  pluralDisplayName: "StorageCidManifest Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    manifestVersion: integer, // :manifest/version
    manifestRows: string, // :manifest/rows
  },
});

// Source: storage/cid-manifest.edn (namespace: :manifest/rows)
export const objStorageCidManifestManifestRowsItem = defineObject({
  apiName: "StorageCidManifestManifestRowsItem",
  displayName: "StorageCidManifest :manifest/rows Item",
  pluralDisplayName: "StorageCidManifest :manifest/rows Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    path: string, // :path
    bytes: integer, // :bytes
    sha256: string, // :sha256
    cid: string, // :cid
  },
});

// Source: data/datascript-tx.edn (namespace: legal-source)
export const objDataDatascriptTxEntry = defineObject({
  apiName: "DataDatascriptTxEntry",
  displayName: "DataDatascriptTx Entry",
  pluralDisplayName: "DataDatascriptTx Entries",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    legalSourceFamily: string, // :legal-source/family
    legalSourceId: string, // :legal-source/id
    legalSourceJurisdiction: string, // :legal-source/jurisdiction
    legalSourceJurisdictionKind: string, // :legal-source/jurisdiction-kind
    legalSourceLicense: string, // :legal-source/license
    legalSourceLicenseProvenance: string, // :legal-source/license-provenance
    legalSourceLicenseTier: string, // :legal-source/license-tier
    legalSourceName: string, // :legal-source/name
    legalSourceProvenanceDoc: string, // :legal-source/provenance-doc
    legalSourceSensor: string, // :legal-source/sensor
    legalSourceStatus: string, // :legal-source/status
    legalSourceUrl: string, // :legal-source/url
    legalSourceUrlProvenance: string, // :legal-source/url-provenance
    legalSourceWave: string, // :legal-source/wave
    legalSourceDataset: string, // :legal-source/dataset
    legalSourceIngestedClass: string, // :legal-source/ingested-class
    legalSourceLicenseBasis: string, // :legal-source/license-basis
    legalSourceHanreiCourtCode: string, // :legal-source/hanrei-court-code
    legalSourceScrutiny: string, // :legal-source/scrutiny
    legislatureId: string, // :legislature/id
    legislatureJurisdiction: string, // :legislature/jurisdiction
    legislatureLastVerified: string, // :legislature/last-verified
    legislatureName: string, // :legislature/name
    legislatureOfficialUrl: string, // :legislature/official-url
    legislatureOoyakeSourceId: string, // :legislature/ooyake-source-id
    legislatureWikidata: string, // :legislature/wikidata
    courtId: string, // :court/id
    courtJurisdiction: string, // :court/jurisdiction
    courtLastVerified: string, // :court/last-verified
    courtName: string, // :court/name
    courtOfficialUrl: string, // :court/official-url
    courtOoyakeSourceId: string, // :court/ooyake-source-id
    courtWikidata: string, // :court/wikidata
    jurisdictionCode: string, // :jurisdiction/code
    jurisdictionKind: string, // :jurisdiction/kind
    jurisdictionName: string, // :jurisdiction/name
    prohibitedSourceId: string, // :prohibited-source/id
    prohibitedSourceName: string, // :prohibited-source/name
    prohibitedSourceReason: string, // :prohibited-source/reason
    hanreiCoverageAsOf: string, // :hanrei.coverage/as-of
  },
});

// Source: README.edn (namespace: README)
export const objReadmeRecord = defineObject({
  apiName: "ReadmeRecord",
  displayName: "Readme Record",
  pluralDisplayName: "Readme Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    schema: string, // :schema
    repository: string, // :repository
    kind: string, // :kind
    storage: string, // :storage
    boundary: string, // :boundary
    migration: string, // :migration
  },
});

// Source: connections/actors.edn (namespace: connections)
export const objConnectionsActorsRecord = defineObject({
  apiName: "ConnectionsActorsRecord",
  displayName: "ConnectionsActors Record",
  pluralDisplayName: "ConnectionsActors Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    connectionsVersion: integer, // :connections/version
    connectionsConsumers: string, // :connections/consumers
    connectionsInvariant: string, // :connections/invariant
  },
});

// Source: connections/actors.edn (namespace: :connections/consumers)
export const objConnectionsActorsConnectionsConsumersItem = defineObject({
  apiName: "ConnectionsActorsConnectionsConsumersItem",
  displayName: "ConnectionsActors :connections/consumers Item",
  pluralDisplayName: "ConnectionsActors :connections/consumers Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    consumerId: string, // :consumer/id
    consumerKind: string, // :consumer/kind
    consumerUse: string, // :consumer/use
    consumerQuery: string, // :consumer/query
    consumerRequiredProvenance: string, // :consumer/required-provenance
  },
});

// Source: coverage/eli-coverage.edn (namespace: eli-coverage)
export const objCoverageEliCoverageRecord = defineObject({
  apiName: "CoverageEliCoverageRecord",
  displayName: "CoverageEliCoverage Record",
  pluralDisplayName: "CoverageEliCoverage Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    eliCoverageSource: string, // :eli-coverage/source
    eliCoverageNote: string, // :eli-coverage/note
    eliCoverageShards: string, // :eli-coverage/shards
    eliCoverageTotals: string, // :eli-coverage/totals
    eliCoverageRows: string, // :eli-coverage/rows
    eliCoverageShapes: string, // :eli-coverage/shapes
  },
});

// Source: coverage/eli-coverage.edn (namespace: :eli-coverage/shards)
export const objCoverageEliCoverageEliCoverageShardsItem = defineObject({
  apiName: "CoverageEliCoverageEliCoverageShardsItem",
  displayName: "CoverageEliCoverage :eli-coverage/shards Item",
  pluralDisplayName: "CoverageEliCoverage :eli-coverage/shards Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    path: string, // :path
    sha256: string, // :sha256
    bytes: integer, // :bytes
    laws: integer, // :laws
  },
});

// Source: coverage/eli-coverage.edn (namespace: :eli-coverage/rows)
export const objCoverageEliCoverageEliCoverageRowsItem = defineObject({
  apiName: "CoverageEliCoverageEliCoverageRowsItem",
  displayName: "CoverageEliCoverage :eli-coverage/rows Item",
  pluralDisplayName: "CoverageEliCoverage :eli-coverage/rows Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    dataset: string, // :dataset
    jurisdiction: string, // :jurisdiction
    lawsTotal: integer, // :laws/total
    lawsWithEli: integer, // :laws/with-eli
    lawsWithoutEli: integer, // :laws/without-eli
    eliDistinct: integer, // :eli/distinct
    eliShared: integer, // :eli/shared
    eliSharedExamples: string, // :eli/shared-examples
  },
});

// Source: coverage/eli-coverage.edn (namespace: :eli-coverage/shapes)
export const objCoverageEliCoverageEliCoverageShapesItem = defineObject({
  apiName: "CoverageEliCoverageEliCoverageShapesItem",
  displayName: "CoverageEliCoverage :eli-coverage/shapes Item",
  pluralDisplayName: "CoverageEliCoverage :eli-coverage/shapes Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    eliShapePattern: string, // :eli.shape/pattern
    eliShapeValues: integer, // :eli.shape/values
  },
});

// Source: coverage/external-joins.edn (namespace: coverage)
export const objCoverageExternalJoinsRecord = defineObject({
  apiName: "CoverageExternalJoinsRecord",
  displayName: "CoverageExternalJoins Record",
  pluralDisplayName: "CoverageExternalJoins Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    coverageExternalJoins: string, // :coverage/external-joins
  },
});

// Source: coverage/external-joins.edn (namespace: :coverage/external-joins)
export const objCoverageExternalJoinsCoverageExternalJoinsItem = defineObject({
  apiName: "CoverageExternalJoinsCoverageExternalJoinsItem",
  displayName: "CoverageExternalJoins :coverage/external-joins Item",
  pluralDisplayName: "CoverageExternalJoins :coverage/external-joins Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    joinId: string, // :join/id
    joinRepository: string, // :join/repository
    joinRevision: string, // :join/revision
    joinDirectory: string, // :join/directory
    joinLocalKey: string, // :join/local-key
    joinLocalFilter: string, // :join/local-filter
    joinRemoteKey: string, // :join/remote-key
    joinRule: string, // :join/rule
    joinMeasured: string, // :join/measured
  },
});

// Source: coverage/iso3166-family-receipt-20261121.edn (namespace: receipt)
export const objCoverageIso3166FamilyReceipt20261121Record = defineObject({
  apiName: "CoverageIso3166FamilyReceipt20261121Record",
  displayName: "CoverageIso3166FamilyReceipt20261121 Record",
  pluralDisplayName: "CoverageIso3166FamilyReceipt20261121 Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    receiptId: string, // :receipt/id
    receiptDateUtc: string, // :receipt/date-utc
    receiptQuery: string, // :receipt/query
    receiptSource: string, // :receipt/source
    receiptTakeNote: string, // :receipt/take-note
    receiptApproval: string, // :receipt/approval
    receiptListedTotal: integer, // :receipt/listed-total
    receiptNonPublicExcluded: integer, // :receipt/non-public-excluded
    receiptFamilyCount: integer, // :receipt/family-count
    receiptFamilyNonmemberPublic: integer, // :receipt/family-nonmember-public
    receiptCatalogCount: integer, // :receipt/catalog-count
    receiptCatalogSha256: string, // :receipt/catalog-sha256
    receiptMembers: string, // :receipt/members
  },
});

// Source: coverage/iso3166-family-roster.edn (namespace: roster)
export const objCoverageIso3166FamilyRosterRecord = defineObject({
  apiName: "CoverageIso3166FamilyRosterRecord",
  displayName: "CoverageIso3166FamilyRoster Record",
  pluralDisplayName: "CoverageIso3166FamilyRoster Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    rosterReceipt: string, // :roster/receipt
    rosterAsOf: string, // :roster/as-of
    rosterRemainderPolicy: string, // :roster/remainder-policy
    rosterRows: string, // :roster/rows
  },
});

// Source: coverage/iso3166-family-roster.edn (namespace: :roster/rows)
export const objCoverageIso3166FamilyRosterRosterRowsItem = defineObject({
  apiName: "CoverageIso3166FamilyRosterRosterRowsItem",
  displayName: "CoverageIso3166FamilyRoster :roster/rows Item",
  pluralDisplayName: "CoverageIso3166FamilyRoster :roster/rows Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    member: string, // :member
    memberAlpha3: string, // :member/alpha3
    counterpart: string, // :counterpart
    scope: string, // :scope
    note: string, // :note
    reason: string, // :reason
  },
});

// Source: coverage/public-identifiers.edn (namespace: public-identifiers)
export const objCoveragePublicIdentifiersRecord = defineObject({
  apiName: "CoveragePublicIdentifiersRecord",
  displayName: "CoveragePublicIdentifiers Record",
  pluralDisplayName: "CoveragePublicIdentifiers Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    publicIdentifiersSource: string, // :public-identifiers/source
    publicIdentifiersSourceSha256: string, // :public-identifiers/source-sha256
    publicIdentifiersCounts: string, // :public-identifiers/counts
    publicIdentifiersNote: string, // :public-identifiers/note
    publicIdentifiersRows: string, // :public-identifiers/rows
  },
});

// Source: coverage/public-identifiers.edn (namespace: :public-identifiers/rows)
export const objCoveragePublicIdentifiersPublicIdentifiersRowsItem = defineObject({
  apiName: "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
  displayName: "CoveragePublicIdentifiers :public-identifiers/rows Item",
  pluralDisplayName: "CoveragePublicIdentifiers :public-identifiers/rows Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    jurisdictionCode: string, // :jurisdiction/code
    jurisdictionKind: string, // :jurisdiction/kind
    legislatureWikidata: string, // :legislature/wikidata
    courtWikidata: string, // :court/wikidata
  },
});

// Source: coverage/registry.edn (namespace: coverage)
export const objCoverageRegistryRecord = defineObject({
  apiName: "CoverageRegistryRecord",
  displayName: "CoverageRegistry Record",
  pluralDisplayName: "CoverageRegistry Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    coverageAsOf: string, // :coverage/as-of
    coverageJurisdictions: string, // :coverage/jurisdictions
    coverageHanreiInternationalCourts: string, // :coverage/hanrei-international-courts
    coverageLegislatureCourtReference: string, // :coverage/legislature-court-reference
    coverageJoinPolicy: string, // :coverage/join-policy
    coverageScopeLimit: string, // :coverage/scope-limit
  },
});

// Source: coverage/registry.edn (namespace: :coverage/jurisdictions)
export const objCoverageRegistryCoverageJurisdictionsItem = defineObject({
  apiName: "CoverageRegistryCoverageJurisdictionsItem",
  displayName: "CoverageRegistry :coverage/jurisdictions Item",
  pluralDisplayName: "CoverageRegistry :coverage/jurisdictions Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    jurisdictionCode: string, // :jurisdiction/code
    coverageFamilies: string, // :coverage/families
    coverageWave1Sources: string, // :coverage/wave-1-sources
    coverageScrutiny: string, // :coverage/scrutiny
    coverageHanreiCourtCode: string, // :coverage/hanrei-court-code
  },
});

// Source: data/provenance.edn (namespace: build)
export const objDataProvenanceRecord = defineObject({
  apiName: "DataProvenanceRecord",
  displayName: "DataProvenance Record",
  pluralDisplayName: "DataProvenance Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    buildAsOf: string, // :build/as-of
    sources: string, // :sources
  },
});

// Source: data/provenance.edn (namespace: :sources)
export const objDataProvenanceSourcesItem = defineObject({
  apiName: "DataProvenanceSourcesItem",
  displayName: "DataProvenance :sources Item",
  pluralDisplayName: "DataProvenance :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    sourceEntities: integer, // :source/entities
    sourceGroundingDocs: string, // :source/grounding-docs
    sourceId: string, // :source/id
    sourceKind: string, // :source/kind
    sourceFile: string, // :source/file
    sourceRepo: string, // :source/repo
  },
});

// Source: data/quality-report.edn (namespace: quality)
export const objDataQualityReportRecord = defineObject({
  apiName: "DataQualityReportRecord",
  displayName: "DataQualityReport Record",
  pluralDisplayName: "DataQualityReport Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    qualityAsOf: string, // :quality/as-of
    qualityCorpus: string, // :quality/corpus
    qualityCourts: integer, // :quality/courts
    qualityDocLiteralUrl: integer, // :quality/doc-literal-url
    qualityEntities: integer, // :quality/entities
    qualityHanreiInternationalCourtsCovered: integer, // :quality/hanrei-international-courts-covered
    qualityJurisdictions: integer, // :quality/jurisdictions
    qualityLegalSources: integer, // :quality/legal-sources
    qualityLegislatures: integer, // :quality/legislatures
    qualityLicenseDocLiteral: integer, // :quality/license-doc-literal
    qualityLicenseGeneralLegalKnowledge: integer, // :quality/license-general-legal-knowledge
    qualityMissingRequiredLicenseBasis: integer, // :quality/missing-required-license-basis
    qualityMissingRequiredProvenanceDoc: integer, // :quality/missing-required-provenance-doc
    qualityTextBytesHeldHere: integer, // :quality/text-bytes-held-here
    qualityThresholds: string, // :quality/thresholds
    qualityTierA: integer, // :quality/tier-a
    qualityTierB: integer, // :quality/tier-b
    qualityTierUnspecified: integer, // :quality/tier-unspecified
    qualityWave1: integer, // :quality/wave-1
    qualityWaveFuture: integer, // :quality/wave-future
    qualityWithUrl: integer, // :quality/with-url
  },
});

// Source: data/seed/hanrei-coverage.edn (namespace: hanrei-coverage)
export const objSeedHanreiCoverageRecord = defineObject({
  apiName: "SeedHanreiCoverageRecord",
  displayName: "SeedHanreiCoverage Record",
  pluralDisplayName: "SeedHanreiCoverage Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    hanreiCoverage: string, // :hanrei-coverage
  },
});

// Source: data/seed/legal-sources.edn (namespace: legal-sources)
export const objSeedLegalSourcesRecord = defineObject({
  apiName: "SeedLegalSourcesRecord",
  displayName: "SeedLegalSources Record",
  pluralDisplayName: "SeedLegalSources Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    sources: string, // :sources
  },
});

// Source: data/seed/legal-sources.edn (namespace: :sources)
export const objSeedLegalSourcesSourcesItem = defineObject({
  apiName: "SeedLegalSourcesSourcesItem",
  displayName: "SeedLegalSources :sources Item",
  pluralDisplayName: "SeedLegalSources :sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    legalSourceId: string, // :legal-source/id
    legalSourceJurisdiction: string, // :legal-source/jurisdiction
    legalSourceJurisdictionKind: string, // :legal-source/jurisdiction-kind
    legalSourceFamily: string, // :legal-source/family
    legalSourceName: string, // :legal-source/name
    legalSourceUrl: string, // :legal-source/url
    legalSourceUrlProvenance: string, // :legal-source/url-provenance
    legalSourceLicense: string, // :legal-source/license
    legalSourceLicenseTier: string, // :legal-source/license-tier
    legalSourceLicenseProvenance: string, // :legal-source/license-provenance
    legalSourceSensor: string, // :legal-source/sensor
    legalSourceWave: string, // :legal-source/wave
    legalSourceStatus: string, // :legal-source/status
    legalSourceProvenanceDoc: string, // :legal-source/provenance-doc
    legalSourceDataset: string, // :legal-source/dataset
    legalSourceIngestedClass: string, // :legal-source/ingested-class
    legalSourceLicenseBasis: string, // :legal-source/license-basis
    legalSourceHanreiCourtCode: string, // :legal-source/hanrei-court-code
    legalSourceScrutiny: string, // :legal-source/scrutiny
  },
});

// Source: data/seed/prohibited-sources.edn (namespace: prohibited-sources)
export const objSeedProhibitedSourcesRecord = defineObject({
  apiName: "SeedProhibitedSourcesRecord",
  displayName: "SeedProhibitedSources Record",
  pluralDisplayName: "SeedProhibitedSources Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    prohibitedSources: string, // :prohibited-sources
  },
});

// Source: data/seed/prohibited-sources.edn (namespace: :prohibited-sources)
export const objSeedProhibitedSourcesProhibitedSourcesItem = defineObject({
  apiName: "SeedProhibitedSourcesProhibitedSourcesItem",
  displayName: "SeedProhibitedSources :prohibited-sources Item",
  pluralDisplayName: "SeedProhibitedSources :prohibited-sources Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    prohibitedSourceId: string, // :prohibited-source/id
    prohibitedSourceName: string, // :prohibited-source/name
    prohibitedSourceReason: string, // :prohibited-source/reason
  },
});

// Source: data/world-legislation.kotoba.edn (namespace: datom)
export const objDataWorldLegislationKotobaRecord = defineObject({
  apiName: "DataWorldLegislationKotobaRecord",
  displayName: "DataWorldLegislationKotoba Record",
  pluralDisplayName: "DataWorldLegislationKotoba Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    datomFormat: string, // :datom/format
    datomRows: string, // :datom/rows
    datomTx: integer, // :datom/tx
  },
});

// Source: maturity/scorecard.edn (namespace: maturity)
export const objMaturityScorecardRecord = defineObject({
  apiName: "MaturityScorecardRecord",
  displayName: "MaturityScorecard Record",
  pluralDisplayName: "MaturityScorecard Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    maturityAsOf: string, // :maturity/as-of
    maturityLevel: string, // :maturity/level
    maturityCriteria: string, // :maturity/criteria
  },
});

// Source: maturity/scorecard.edn (namespace: :maturity/criteria)
export const objMaturityScorecardMaturityCriteriaItem = defineObject({
  apiName: "MaturityScorecardMaturityCriteriaItem",
  displayName: "MaturityScorecard :maturity/criteria Item",
  pluralDisplayName: "MaturityScorecard :maturity/criteria Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    criterion: string, // :criterion
    status: string, // :status
    evidence: string, // :evidence
  },
});

// Source: ontology/criminal-liability.edn (namespace: ontology)
export const objOntologyCriminalLiabilityRecord = defineObject({
  apiName: "OntologyCriminalLiabilityRecord",
  displayName: "OntologyCriminalLiability Record",
  pluralDisplayName: "OntologyCriminalLiability Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    ontologyId: string, // :ontology/id
    ontologyBaseIri: string, // :ontology/base-iri
    ontologyCreatedAt: string, // :ontology/created-at
    ontologyQuestion: string, // :ontology/question
    eras: string, // :eras
    doctrines: string, // :doctrines
    rationales: string, // :rationales
    thinkers: string, // :thinkers
    provisions: string, // :provisions
    lawKeys: string, // :law-keys
  },
});

// Source: ontology/criminal-liability.edn (namespace: :eras)
export const objOntologyCriminalLiabilityErasItem = defineObject({
  apiName: "OntologyCriminalLiabilityErasItem",
  displayName: "OntologyCriminalLiability :eras Item",
  pluralDisplayName: "OntologyCriminalLiability :eras Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    code: string, // :code
    order: string, // :order
    name: string, // :name
    summary: string, // :summary
  },
});

// Source: ontology/criminal-liability.edn (namespace: :doctrines)
export const objOntologyCriminalLiabilityDoctrinesItem = defineObject({
  apiName: "OntologyCriminalLiabilityDoctrinesItem",
  displayName: "OntologyCriminalLiability :doctrines Item",
  pluralDisplayName: "OntologyCriminalLiability :doctrines Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    code: string, // :code
    name: string, // :name
    nameEn: string, // :name-en
    kind: string, // :kind
    era: string, // :era
    supersedes: string, // :supersedes
    summary: string, // :summary
    basis: string, // :basis
  },
});

// Source: ontology/criminal-liability.edn (namespace: :rationales)
export const objOntologyCriminalLiabilityRationalesItem = defineObject({
  apiName: "OntologyCriminalLiabilityRationalesItem",
  displayName: "OntologyCriminalLiability :rationales Item",
  pluralDisplayName: "OntologyCriminalLiability :rationales Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    code: string, // :code
    name: string, // :name
    supports: string, // :supports
    summary: string, // :summary
  },
});

// Source: ontology/criminal-liability.edn (namespace: :thinkers)
export const objOntologyCriminalLiabilityThinkersItem = defineObject({
  apiName: "OntologyCriminalLiabilityThinkersItem",
  displayName: "OntologyCriminalLiability :thinkers Item",
  pluralDisplayName: "OntologyCriminalLiability :thinkers Items",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    code: string, // :code
    name: string, // :name
    era: string, // :era
    doctrine: string, // :doctrine
    contribution: string, // :contribution
  },
});

// Source: queries/examples.edn (namespace: examples)
export const objQueriesExamplesRecord = defineObject({
  apiName: "QueriesExamplesRecord",
  displayName: "QueriesExamples Record",
  pluralDisplayName: "QueriesExamples Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    queries: string, // :queries
    usage: string, // :usage
  },
});

// Source: schema/legislation.edn (namespace: court)
export const objCourtRecord = defineObject({
  apiName: "CourtRecord",
  displayName: "court Record",
  pluralDisplayName: "court Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    id: string, // :court/id
    jurisdiction: string, // :court/jurisdiction
    name: string, // :court/name
    officialUrl: string, // :court/official-url
    wikidata: string, // :court/wikidata
    lastVerified: string, // :court/last-verified
    ooyakeSourceId: string, // :court/ooyake-source-id
  },
});

// Source: schema/legislation.edn (namespace: hanrei.coverage)
export const objHanreiCoverageRecord = defineObject({
  apiName: "HanreiCoverageRecord",
  displayName: "hanrei.coverage Record",
  pluralDisplayName: "hanrei.coverage Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    id: string, // :hanrei.coverage/id
    asOf: string, // :hanrei.coverage/as-of
    nationalJurisdictions: string, // :hanrei.coverage/national-jurisdictions
    internationalCourts: string, // :hanrei.coverage/international-courts
    legalSystemCivilLaw: string, // :hanrei.coverage/legal-system-civil-law
    legalSystemCommonLaw: string, // :hanrei.coverage/legal-system-common-law
    legalSystemIslamicLaw: string, // :hanrei.coverage/legal-system-islamic-law
    legalSystemMixed: string, // :hanrei.coverage/legal-system-mixed
    jpCourtDids: string, // :hanrei.coverage/jp-court-dids
    sourceRepo: string, // :hanrei.coverage/source-repo
  },
});

// Source: schema/legislation.edn (namespace: jurisdiction)
export const objJurisdictionRecord = defineObject({
  apiName: "JurisdictionRecord",
  displayName: "jurisdiction Record",
  pluralDisplayName: "jurisdiction Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    code: string, // :jurisdiction/code
    name: string, // :jurisdiction/name
    kind: string, // :jurisdiction/kind
  },
});

// Source: schema/legislation.edn (namespace: law)
export const objLawRecord = defineObject({
  apiName: "LawRecord",
  displayName: "law Record",
  pluralDisplayName: "law Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    key: string, // :law/key
    jurisdiction: string, // :law/jurisdiction
    sourceId: string, // :law/source-id
    localId: string, // :law/local-id
    kind: string, // :law/kind
    status: string, // :law/status
    number: string, // :law/number
    abbrev: string, // :law/abbrev
    category: string, // :law/category
    lang: string, // :law/lang
    url: string, // :law/url
    eli: string, // :law/eli
    resourceType: string, // :law/resource-type
    revisionId: string, // :law/revision-id
    promulgatedAt: string, // :law/promulgated-at
    effectiveAt: string, // :law/effective-at
    introducedAt: string, // :law/introduced-at
    repealedAt: string, // :law/repealed-at
    revisedAsOf: string, // :law/revised-as-of
  },
});

// Source: schema/legislation.edn (namespace: law.rel)
export const objLawRelRecord = defineObject({
  apiName: "LawRelRecord",
  displayName: "law.rel Record",
  pluralDisplayName: "law.rel Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    id: string, // :law.rel/id
    from: string, // :law.rel/from
    to: string, // :law.rel/to
    kind: string, // :law.rel/kind
    provenance: string, // :law.rel/provenance
    sourceId: string, // :law.rel/source-id
    evidence: string, // :law.rel/evidence
    at: string, // :law.rel/at
    resolved: string, // :law.rel/resolved?
  },
});

// Source: schema/legislation.edn (namespace: law.text)
export const objLawTextRecord = defineObject({
  apiName: "LawTextRecord",
  displayName: "law.text Record",
  pluralDisplayName: "law.text Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    dataset: string, // :law.text/dataset
    path: string, // :law.text/path
    archive: string, // :law.text/archive
    entry: string, // :law.text/entry
    sha256: string, // :law.text/sha256
    bytes: string, // :law.text/bytes
    format: string, // :law.text/format
    lang: string, // :law.text/lang
    versionCount: string, // :law.text/version-count
  },
});

// Source: schema/legislation.edn (namespace: legal-source)
export const objLegalSourceRecord = defineObject({
  apiName: "LegalSourceRecord",
  displayName: "legal-source Record",
  pluralDisplayName: "legal-source Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    id: string, // :legal-source/id
    jurisdiction: string, // :legal-source/jurisdiction
    jurisdictionKind: string, // :legal-source/jurisdiction-kind
    family: string, // :legal-source/family
    name: string, // :legal-source/name
    url: string, // :legal-source/url
    urlProvenance: string, // :legal-source/url-provenance
    license: string, // :legal-source/license
    licenseTier: string, // :legal-source/license-tier
    licenseProvenance: string, // :legal-source/license-provenance
    licenseBasis: string, // :legal-source/license-basis
    sensor: string, // :legal-source/sensor
    wave: string, // :legal-source/wave
    status: string, // :legal-source/status
    provenanceDoc: string, // :legal-source/provenance-doc
    scrutiny: string, // :legal-source/scrutiny
    hanreiCourtCode: string, // :legal-source/hanrei-court-code
    dataset: string, // :legal-source/dataset
    ingestedClass: string, // :legal-source/ingested-class
  },
});

// Source: schema/legislation.edn (namespace: legislature)
export const objLegislatureRecord = defineObject({
  apiName: "LegislatureRecord",
  displayName: "legislature Record",
  pluralDisplayName: "legislature Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    id: string, // :legislature/id
    jurisdiction: string, // :legislature/jurisdiction
    name: string, // :legislature/name
    officialUrl: string, // :legislature/official-url
    wikidata: string, // :legislature/wikidata
    lastVerified: string, // :legislature/last-verified
    ooyakeSourceId: string, // :legislature/ooyake-source-id
  },
});

// Source: schema/legislation.edn (namespace: prohibited-source)
export const objProhibitedSourceRecord = defineObject({
  apiName: "ProhibitedSourceRecord",
  displayName: "prohibited-source Record",
  pluralDisplayName: "prohibited-source Records",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "title",
  properties: {
    recordId: string, // :osdk/record-id
    artifactId: string, // :osdk/artifact-id
    title: string, // :osdk/title
    id: string, // :prohibited-source/id
    name: string, // :prohibited-source/name
    reason: string, // :prohibited-source/reason
  },
});

// ── Directed Links (50) ─────────────────────────────────
export const link1 = defineLink({
  apiName: "artifact-to-corpus-manifest-record-1",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCorpusManifestRecord" } },
  toMany: { object: objCorpusManifestRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link2 = defineLink({
  apiName: "artifact-to-corpus-manifest-corpus-shards-item-2",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCorpusManifestCorpusShardsItem" } },
  toMany: { object: objCorpusManifestCorpusShardsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link3 = defineLink({
  apiName: "artifact-to-corpus-manifest-corpus-sources-item-3",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCorpusManifestCorpusSourcesItem" } },
  toMany: { object: objCorpusManifestCorpusSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link4 = defineLink({
  apiName: "artifact-to-storage-cid-manifest-coverage-record-4",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsStorageCidManifestCoverageRecord" } },
  toMany: { object: objStorageCidManifestCoverageRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link5 = defineLink({
  apiName: "artifact-to-storage-cid-manifest-coverage-files-item-5",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsStorageCidManifestCoverageFilesItem" } },
  toMany: { object: objStorageCidManifestCoverageFilesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link6 = defineLink({
  apiName: "artifact-to-storage-cid-manifest-record-6",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsStorageCidManifestRecord" } },
  toMany: { object: objStorageCidManifestRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link7 = defineLink({
  apiName: "artifact-to-storage-cid-manifest-manifest-rows-item-7",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsStorageCidManifestManifestRowsItem" } },
  toMany: { object: objStorageCidManifestManifestRowsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link8 = defineLink({
  apiName: "artifact-to-data-datascript-tx-entry-8",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDataDatascriptTxEntry" } },
  toMany: { object: objDataDatascriptTxEntry, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link9 = defineLink({
  apiName: "artifact-to-readme-record-9",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsReadmeRecord" } },
  toMany: { object: objReadmeRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link10 = defineLink({
  apiName: "artifact-to-connections-actors-record-10",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsConnectionsActorsRecord" } },
  toMany: { object: objConnectionsActorsRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link11 = defineLink({
  apiName: "artifact-to-connections-actors-connections-consumers-item-11",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsConnectionsActorsConnectionsConsumersItem" } },
  toMany: { object: objConnectionsActorsConnectionsConsumersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link12 = defineLink({
  apiName: "artifact-to-coverage-eli-coverage-record-12",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageEliCoverageRecord" } },
  toMany: { object: objCoverageEliCoverageRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link13 = defineLink({
  apiName: "artifact-to-coverage-eli-coverage-eli-coverage-shards-item-13",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageEliCoverageEliCoverageShardsItem" } },
  toMany: { object: objCoverageEliCoverageEliCoverageShardsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link14 = defineLink({
  apiName: "artifact-to-coverage-eli-coverage-eli-coverage-rows-item-14",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageEliCoverageEliCoverageRowsItem" } },
  toMany: { object: objCoverageEliCoverageEliCoverageRowsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link15 = defineLink({
  apiName: "artifact-to-coverage-eli-coverage-eli-coverage-shapes-item-15",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageEliCoverageEliCoverageShapesItem" } },
  toMany: { object: objCoverageEliCoverageEliCoverageShapesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link16 = defineLink({
  apiName: "artifact-to-coverage-external-joins-record-16",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageExternalJoinsRecord" } },
  toMany: { object: objCoverageExternalJoinsRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link17 = defineLink({
  apiName: "artifact-to-coverage-external-joins-coverage-external-joins-item-17",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageExternalJoinsCoverageExternalJoinsItem" } },
  toMany: { object: objCoverageExternalJoinsCoverageExternalJoinsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link18 = defineLink({
  apiName: "artifact-to-coverage-iso3166-family-receipt20261121-record-18",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageIso3166FamilyReceipt20261121Record" } },
  toMany: { object: objCoverageIso3166FamilyReceipt20261121Record, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link19 = defineLink({
  apiName: "artifact-to-coverage-iso3166-family-roster-record-19",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageIso3166FamilyRosterRecord" } },
  toMany: { object: objCoverageIso3166FamilyRosterRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link20 = defineLink({
  apiName: "artifact-to-coverage-iso3166-family-roster-roster-rows-item-20",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageIso3166FamilyRosterRosterRowsItem" } },
  toMany: { object: objCoverageIso3166FamilyRosterRosterRowsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link21 = defineLink({
  apiName: "artifact-to-coverage-public-identifiers-record-21",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoveragePublicIdentifiersRecord" } },
  toMany: { object: objCoveragePublicIdentifiersRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link22 = defineLink({
  apiName: "artifact-to-coverage-public-identifiers-public-identifiers-rows-item-22",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoveragePublicIdentifiersPublicIdentifiersRowsItem" } },
  toMany: { object: objCoveragePublicIdentifiersPublicIdentifiersRowsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link23 = defineLink({
  apiName: "artifact-to-coverage-registry-record-23",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageRegistryRecord" } },
  toMany: { object: objCoverageRegistryRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link24 = defineLink({
  apiName: "artifact-to-coverage-registry-coverage-jurisdictions-item-24",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCoverageRegistryCoverageJurisdictionsItem" } },
  toMany: { object: objCoverageRegistryCoverageJurisdictionsItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link25 = defineLink({
  apiName: "artifact-to-data-provenance-record-25",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDataProvenanceRecord" } },
  toMany: { object: objDataProvenanceRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link26 = defineLink({
  apiName: "artifact-to-data-provenance-sources-item-26",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDataProvenanceSourcesItem" } },
  toMany: { object: objDataProvenanceSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link27 = defineLink({
  apiName: "artifact-to-data-quality-report-record-27",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDataQualityReportRecord" } },
  toMany: { object: objDataQualityReportRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link28 = defineLink({
  apiName: "artifact-to-seed-hanrei-coverage-record-28",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeedHanreiCoverageRecord" } },
  toMany: { object: objSeedHanreiCoverageRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link29 = defineLink({
  apiName: "artifact-to-seed-legal-sources-record-29",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeedLegalSourcesRecord" } },
  toMany: { object: objSeedLegalSourcesRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link30 = defineLink({
  apiName: "artifact-to-seed-legal-sources-sources-item-30",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeedLegalSourcesSourcesItem" } },
  toMany: { object: objSeedLegalSourcesSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link31 = defineLink({
  apiName: "artifact-to-seed-prohibited-sources-record-31",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeedProhibitedSourcesRecord" } },
  toMany: { object: objSeedProhibitedSourcesRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link32 = defineLink({
  apiName: "artifact-to-seed-prohibited-sources-prohibited-sources-item-32",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsSeedProhibitedSourcesProhibitedSourcesItem" } },
  toMany: { object: objSeedProhibitedSourcesProhibitedSourcesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link33 = defineLink({
  apiName: "artifact-to-data-world-legislation-kotoba-record-33",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsDataWorldLegislationKotobaRecord" } },
  toMany: { object: objDataWorldLegislationKotobaRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link34 = defineLink({
  apiName: "artifact-to-maturity-scorecard-record-34",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsMaturityScorecardRecord" } },
  toMany: { object: objMaturityScorecardRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link35 = defineLink({
  apiName: "artifact-to-maturity-scorecard-maturity-criteria-item-35",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsMaturityScorecardMaturityCriteriaItem" } },
  toMany: { object: objMaturityScorecardMaturityCriteriaItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link36 = defineLink({
  apiName: "artifact-to-ontology-criminal-liability-record-36",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsOntologyCriminalLiabilityRecord" } },
  toMany: { object: objOntologyCriminalLiabilityRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link37 = defineLink({
  apiName: "artifact-to-ontology-criminal-liability-eras-item-37",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsOntologyCriminalLiabilityErasItem" } },
  toMany: { object: objOntologyCriminalLiabilityErasItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link38 = defineLink({
  apiName: "artifact-to-ontology-criminal-liability-doctrines-item-38",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsOntologyCriminalLiabilityDoctrinesItem" } },
  toMany: { object: objOntologyCriminalLiabilityDoctrinesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link39 = defineLink({
  apiName: "artifact-to-ontology-criminal-liability-rationales-item-39",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsOntologyCriminalLiabilityRationalesItem" } },
  toMany: { object: objOntologyCriminalLiabilityRationalesItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link40 = defineLink({
  apiName: "artifact-to-ontology-criminal-liability-thinkers-item-40",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsOntologyCriminalLiabilityThinkersItem" } },
  toMany: { object: objOntologyCriminalLiabilityThinkersItem, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link41 = defineLink({
  apiName: "artifact-to-queries-examples-record-41",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsQueriesExamplesRecord" } },
  toMany: { object: objQueriesExamplesRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link42 = defineLink({
  apiName: "artifact-to-court-record-42",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsCourtRecord" } },
  toMany: { object: objCourtRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link43 = defineLink({
  apiName: "artifact-to-hanrei-coverage-record-43",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsHanreiCoverageRecord" } },
  toMany: { object: objHanreiCoverageRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link44 = defineLink({
  apiName: "artifact-to-jurisdiction-record-44",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsJurisdictionRecord" } },
  toMany: { object: objJurisdictionRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link45 = defineLink({
  apiName: "artifact-to-law-record-45",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsLawRecord" } },
  toMany: { object: objLawRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link46 = defineLink({
  apiName: "artifact-to-law-rel-record-46",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsLawRelRecord" } },
  toMany: { object: objLawRelRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link47 = defineLink({
  apiName: "artifact-to-law-text-record-47",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsLawTextRecord" } },
  toMany: { object: objLawTextRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link48 = defineLink({
  apiName: "artifact-to-legal-source-record-48",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsLegalSourceRecord" } },
  toMany: { object: objLegalSourceRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link49 = defineLink({
  apiName: "artifact-to-legislature-record-49",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsLegislatureRecord" } },
  toMany: { object: objLegislatureRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});
export const link50 = defineLink({
  apiName: "artifact-to-prohibited-source-record-50",
  one: { object: ednArtifactIndex, metadata: { apiName: "itemsProhibitedSourceRecord" } },
  toMany: { object: objProhibitedSourceRecord, metadata: { apiName: "sourceArtifact" } },
  manyForeignKeyProperty: "artifactId",
});

// ── Typed OSDK Actions ─────────────────────────────────────────────
export const registerEdnArtifactIndex = defineCreateObjectAction({
  objectType: ednArtifactIndex,
  apiName: "register-edn-artifact-index",
  displayName: "Register EDN Artifact Index",
  primaryKeyOption: "userInput",
});
export const createCorpusManifestRecord = defineCreateObjectAction({
  objectType: objCorpusManifestRecord,
  apiName: "create-corpus-manifest-record",
  displayName: "Create CorpusManifest Record",
  primaryKeyOption: "userInput",
});
export const modifyCorpusManifestRecord = defineModifyObjectAction({
  objectType: objCorpusManifestRecord,
  apiName: "modify-corpus-manifest-record",
  displayName: "Modify CorpusManifest Record",
});
export const createCorpusManifestCorpusShardsItem = defineCreateObjectAction({
  objectType: objCorpusManifestCorpusShardsItem,
  apiName: "create-corpus-manifest-corpus-shards-item",
  displayName: "Create CorpusManifest :corpus/shards Item",
  primaryKeyOption: "userInput",
});
export const modifyCorpusManifestCorpusShardsItem = defineModifyObjectAction({
  objectType: objCorpusManifestCorpusShardsItem,
  apiName: "modify-corpus-manifest-corpus-shards-item",
  displayName: "Modify CorpusManifest :corpus/shards Item",
});
export const createCorpusManifestCorpusSourcesItem = defineCreateObjectAction({
  objectType: objCorpusManifestCorpusSourcesItem,
  apiName: "create-corpus-manifest-corpus-sources-item",
  displayName: "Create CorpusManifest :corpus/sources Item",
  primaryKeyOption: "userInput",
});
export const modifyCorpusManifestCorpusSourcesItem = defineModifyObjectAction({
  objectType: objCorpusManifestCorpusSourcesItem,
  apiName: "modify-corpus-manifest-corpus-sources-item",
  displayName: "Modify CorpusManifest :corpus/sources Item",
});
export const createStorageCidManifestCoverageRecord = defineCreateObjectAction({
  objectType: objStorageCidManifestCoverageRecord,
  apiName: "create-storage-cid-manifest-coverage-record",
  displayName: "Create StorageCidManifestCoverage Record",
  primaryKeyOption: "userInput",
});
export const modifyStorageCidManifestCoverageRecord = defineModifyObjectAction({
  objectType: objStorageCidManifestCoverageRecord,
  apiName: "modify-storage-cid-manifest-coverage-record",
  displayName: "Modify StorageCidManifestCoverage Record",
});
export const createStorageCidManifestCoverageFilesItem = defineCreateObjectAction({
  objectType: objStorageCidManifestCoverageFilesItem,
  apiName: "create-storage-cid-manifest-coverage-files-item",
  displayName: "Create StorageCidManifestCoverage :files Item",
  primaryKeyOption: "userInput",
});
export const modifyStorageCidManifestCoverageFilesItem = defineModifyObjectAction({
  objectType: objStorageCidManifestCoverageFilesItem,
  apiName: "modify-storage-cid-manifest-coverage-files-item",
  displayName: "Modify StorageCidManifestCoverage :files Item",
});
export const createStorageCidManifestRecord = defineCreateObjectAction({
  objectType: objStorageCidManifestRecord,
  apiName: "create-storage-cid-manifest-record",
  displayName: "Create StorageCidManifest Record",
  primaryKeyOption: "userInput",
});
export const modifyStorageCidManifestRecord = defineModifyObjectAction({
  objectType: objStorageCidManifestRecord,
  apiName: "modify-storage-cid-manifest-record",
  displayName: "Modify StorageCidManifest Record",
});
export const createStorageCidManifestManifestRowsItem = defineCreateObjectAction({
  objectType: objStorageCidManifestManifestRowsItem,
  apiName: "create-storage-cid-manifest-manifest-rows-item",
  displayName: "Create StorageCidManifest :manifest/rows Item",
  primaryKeyOption: "userInput",
});
export const modifyStorageCidManifestManifestRowsItem = defineModifyObjectAction({
  objectType: objStorageCidManifestManifestRowsItem,
  apiName: "modify-storage-cid-manifest-manifest-rows-item",
  displayName: "Modify StorageCidManifest :manifest/rows Item",
});
export const createDataDatascriptTxEntry = defineCreateObjectAction({
  objectType: objDataDatascriptTxEntry,
  apiName: "create-data-datascript-tx-entry",
  displayName: "Create DataDatascriptTx Entry",
  primaryKeyOption: "userInput",
});
export const modifyDataDatascriptTxEntry = defineModifyObjectAction({
  objectType: objDataDatascriptTxEntry,
  apiName: "modify-data-datascript-tx-entry",
  displayName: "Modify DataDatascriptTx Entry",
});
export const createReadmeRecord = defineCreateObjectAction({
  objectType: objReadmeRecord,
  apiName: "create-readme-record",
  displayName: "Create Readme Record",
  primaryKeyOption: "userInput",
});
export const modifyReadmeRecord = defineModifyObjectAction({
  objectType: objReadmeRecord,
  apiName: "modify-readme-record",
  displayName: "Modify Readme Record",
});
export const createConnectionsActorsRecord = defineCreateObjectAction({
  objectType: objConnectionsActorsRecord,
  apiName: "create-connections-actors-record",
  displayName: "Create ConnectionsActors Record",
  primaryKeyOption: "userInput",
});
export const modifyConnectionsActorsRecord = defineModifyObjectAction({
  objectType: objConnectionsActorsRecord,
  apiName: "modify-connections-actors-record",
  displayName: "Modify ConnectionsActors Record",
});
export const createConnectionsActorsConnectionsConsumersItem = defineCreateObjectAction({
  objectType: objConnectionsActorsConnectionsConsumersItem,
  apiName: "create-connections-actors-connections-consumers-item",
  displayName: "Create ConnectionsActors :connections/consumers Item",
  primaryKeyOption: "userInput",
});
export const modifyConnectionsActorsConnectionsConsumersItem = defineModifyObjectAction({
  objectType: objConnectionsActorsConnectionsConsumersItem,
  apiName: "modify-connections-actors-connections-consumers-item",
  displayName: "Modify ConnectionsActors :connections/consumers Item",
});
export const createCoverageEliCoverageRecord = defineCreateObjectAction({
  objectType: objCoverageEliCoverageRecord,
  apiName: "create-coverage-eli-coverage-record",
  displayName: "Create CoverageEliCoverage Record",
  primaryKeyOption: "userInput",
});
export const modifyCoverageEliCoverageRecord = defineModifyObjectAction({
  objectType: objCoverageEliCoverageRecord,
  apiName: "modify-coverage-eli-coverage-record",
  displayName: "Modify CoverageEliCoverage Record",
});
export const createCoverageEliCoverageEliCoverageShardsItem = defineCreateObjectAction({
  objectType: objCoverageEliCoverageEliCoverageShardsItem,
  apiName: "create-coverage-eli-coverage-eli-coverage-shards-item",
  displayName: "Create CoverageEliCoverage :eli-coverage/shards Item",
  primaryKeyOption: "userInput",
});
export const modifyCoverageEliCoverageEliCoverageShardsItem = defineModifyObjectAction({
  objectType: objCoverageEliCoverageEliCoverageShardsItem,
  apiName: "modify-coverage-eli-coverage-eli-coverage-shards-item",
  displayName: "Modify CoverageEliCoverage :eli-coverage/shards Item",
});
export const createCoverageEliCoverageEliCoverageRowsItem = defineCreateObjectAction({
  objectType: objCoverageEliCoverageEliCoverageRowsItem,
  apiName: "create-coverage-eli-coverage-eli-coverage-rows-item",
  displayName: "Create CoverageEliCoverage :eli-coverage/rows Item",
  primaryKeyOption: "userInput",
});
export const modifyCoverageEliCoverageEliCoverageRowsItem = defineModifyObjectAction({
  objectType: objCoverageEliCoverageEliCoverageRowsItem,
  apiName: "modify-coverage-eli-coverage-eli-coverage-rows-item",
  displayName: "Modify CoverageEliCoverage :eli-coverage/rows Item",
});
export const createCoverageEliCoverageEliCoverageShapesItem = defineCreateObjectAction({
  objectType: objCoverageEliCoverageEliCoverageShapesItem,
  apiName: "create-coverage-eli-coverage-eli-coverage-shapes-item",
  displayName: "Create CoverageEliCoverage :eli-coverage/shapes Item",
  primaryKeyOption: "userInput",
});
export const modifyCoverageEliCoverageEliCoverageShapesItem = defineModifyObjectAction({
  objectType: objCoverageEliCoverageEliCoverageShapesItem,
  apiName: "modify-coverage-eli-coverage-eli-coverage-shapes-item",
  displayName: "Modify CoverageEliCoverage :eli-coverage/shapes Item",
});
export const createCoverageExternalJoinsRecord = defineCreateObjectAction({
  objectType: objCoverageExternalJoinsRecord,
  apiName: "create-coverage-external-joins-record",
  displayName: "Create CoverageExternalJoins Record",
  primaryKeyOption: "userInput",
});
export const modifyCoverageExternalJoinsRecord = defineModifyObjectAction({
  objectType: objCoverageExternalJoinsRecord,
  apiName: "modify-coverage-external-joins-record",
  displayName: "Modify CoverageExternalJoins Record",
});
export const createCoverageExternalJoinsCoverageExternalJoinsItem = defineCreateObjectAction({
  objectType: objCoverageExternalJoinsCoverageExternalJoinsItem,
  apiName: "create-coverage-external-joins-coverage-external-joins-item",
  displayName: "Create CoverageExternalJoins :coverage/external-joins Item",
  primaryKeyOption: "userInput",
});
export const modifyCoverageExternalJoinsCoverageExternalJoinsItem = defineModifyObjectAction({
  objectType: objCoverageExternalJoinsCoverageExternalJoinsItem,
  apiName: "modify-coverage-external-joins-coverage-external-joins-item",
  displayName: "Modify CoverageExternalJoins :coverage/external-joins Item",
});
export const createCoverageIso3166FamilyReceipt20261121Record = defineCreateObjectAction({
  objectType: objCoverageIso3166FamilyReceipt20261121Record,
  apiName: "create-coverage-iso3166-family-receipt20261121-record",
  displayName: "Create CoverageIso3166FamilyReceipt20261121 Record",
  primaryKeyOption: "userInput",
});
export const modifyCoverageIso3166FamilyReceipt20261121Record = defineModifyObjectAction({
  objectType: objCoverageIso3166FamilyReceipt20261121Record,
  apiName: "modify-coverage-iso3166-family-receipt20261121-record",
  displayName: "Modify CoverageIso3166FamilyReceipt20261121 Record",
});
export const createCoverageIso3166FamilyRosterRecord = defineCreateObjectAction({
  objectType: objCoverageIso3166FamilyRosterRecord,
  apiName: "create-coverage-iso3166-family-roster-record",
  displayName: "Create CoverageIso3166FamilyRoster Record",
  primaryKeyOption: "userInput",
});
export const modifyCoverageIso3166FamilyRosterRecord = defineModifyObjectAction({
  objectType: objCoverageIso3166FamilyRosterRecord,
  apiName: "modify-coverage-iso3166-family-roster-record",
  displayName: "Modify CoverageIso3166FamilyRoster Record",
});
export const createCoverageIso3166FamilyRosterRosterRowsItem = defineCreateObjectAction({
  objectType: objCoverageIso3166FamilyRosterRosterRowsItem,
  apiName: "create-coverage-iso3166-family-roster-roster-rows-item",
  displayName: "Create CoverageIso3166FamilyRoster :roster/rows Item",
  primaryKeyOption: "userInput",
});
export const modifyCoverageIso3166FamilyRosterRosterRowsItem = defineModifyObjectAction({
  objectType: objCoverageIso3166FamilyRosterRosterRowsItem,
  apiName: "modify-coverage-iso3166-family-roster-roster-rows-item",
  displayName: "Modify CoverageIso3166FamilyRoster :roster/rows Item",
});
export const createCoveragePublicIdentifiersRecord = defineCreateObjectAction({
  objectType: objCoveragePublicIdentifiersRecord,
  apiName: "create-coverage-public-identifiers-record",
  displayName: "Create CoveragePublicIdentifiers Record",
  primaryKeyOption: "userInput",
});
export const modifyCoveragePublicIdentifiersRecord = defineModifyObjectAction({
  objectType: objCoveragePublicIdentifiersRecord,
  apiName: "modify-coverage-public-identifiers-record",
  displayName: "Modify CoveragePublicIdentifiers Record",
});
export const createCoveragePublicIdentifiersPublicIdentifiersRowsItem = defineCreateObjectAction({
  objectType: objCoveragePublicIdentifiersPublicIdentifiersRowsItem,
  apiName: "create-coverage-public-identifiers-public-identifiers-rows-item",
  displayName: "Create CoveragePublicIdentifiers :public-identifiers/rows Item",
  primaryKeyOption: "userInput",
});
export const modifyCoveragePublicIdentifiersPublicIdentifiersRowsItem = defineModifyObjectAction({
  objectType: objCoveragePublicIdentifiersPublicIdentifiersRowsItem,
  apiName: "modify-coverage-public-identifiers-public-identifiers-rows-item",
  displayName: "Modify CoveragePublicIdentifiers :public-identifiers/rows Item",
});
export const createCoverageRegistryRecord = defineCreateObjectAction({
  objectType: objCoverageRegistryRecord,
  apiName: "create-coverage-registry-record",
  displayName: "Create CoverageRegistry Record",
  primaryKeyOption: "userInput",
});
export const modifyCoverageRegistryRecord = defineModifyObjectAction({
  objectType: objCoverageRegistryRecord,
  apiName: "modify-coverage-registry-record",
  displayName: "Modify CoverageRegistry Record",
});
export const createCoverageRegistryCoverageJurisdictionsItem = defineCreateObjectAction({
  objectType: objCoverageRegistryCoverageJurisdictionsItem,
  apiName: "create-coverage-registry-coverage-jurisdictions-item",
  displayName: "Create CoverageRegistry :coverage/jurisdictions Item",
  primaryKeyOption: "userInput",
});
export const modifyCoverageRegistryCoverageJurisdictionsItem = defineModifyObjectAction({
  objectType: objCoverageRegistryCoverageJurisdictionsItem,
  apiName: "modify-coverage-registry-coverage-jurisdictions-item",
  displayName: "Modify CoverageRegistry :coverage/jurisdictions Item",
});
export const createDataProvenanceRecord = defineCreateObjectAction({
  objectType: objDataProvenanceRecord,
  apiName: "create-data-provenance-record",
  displayName: "Create DataProvenance Record",
  primaryKeyOption: "userInput",
});
export const modifyDataProvenanceRecord = defineModifyObjectAction({
  objectType: objDataProvenanceRecord,
  apiName: "modify-data-provenance-record",
  displayName: "Modify DataProvenance Record",
});
export const createDataProvenanceSourcesItem = defineCreateObjectAction({
  objectType: objDataProvenanceSourcesItem,
  apiName: "create-data-provenance-sources-item",
  displayName: "Create DataProvenance :sources Item",
  primaryKeyOption: "userInput",
});
export const modifyDataProvenanceSourcesItem = defineModifyObjectAction({
  objectType: objDataProvenanceSourcesItem,
  apiName: "modify-data-provenance-sources-item",
  displayName: "Modify DataProvenance :sources Item",
});
export const createDataQualityReportRecord = defineCreateObjectAction({
  objectType: objDataQualityReportRecord,
  apiName: "create-data-quality-report-record",
  displayName: "Create DataQualityReport Record",
  primaryKeyOption: "userInput",
});
export const modifyDataQualityReportRecord = defineModifyObjectAction({
  objectType: objDataQualityReportRecord,
  apiName: "modify-data-quality-report-record",
  displayName: "Modify DataQualityReport Record",
});
export const createSeedHanreiCoverageRecord = defineCreateObjectAction({
  objectType: objSeedHanreiCoverageRecord,
  apiName: "create-seed-hanrei-coverage-record",
  displayName: "Create SeedHanreiCoverage Record",
  primaryKeyOption: "userInput",
});
export const modifySeedHanreiCoverageRecord = defineModifyObjectAction({
  objectType: objSeedHanreiCoverageRecord,
  apiName: "modify-seed-hanrei-coverage-record",
  displayName: "Modify SeedHanreiCoverage Record",
});
export const createSeedLegalSourcesRecord = defineCreateObjectAction({
  objectType: objSeedLegalSourcesRecord,
  apiName: "create-seed-legal-sources-record",
  displayName: "Create SeedLegalSources Record",
  primaryKeyOption: "userInput",
});
export const modifySeedLegalSourcesRecord = defineModifyObjectAction({
  objectType: objSeedLegalSourcesRecord,
  apiName: "modify-seed-legal-sources-record",
  displayName: "Modify SeedLegalSources Record",
});
export const createSeedLegalSourcesSourcesItem = defineCreateObjectAction({
  objectType: objSeedLegalSourcesSourcesItem,
  apiName: "create-seed-legal-sources-sources-item",
  displayName: "Create SeedLegalSources :sources Item",
  primaryKeyOption: "userInput",
});
export const modifySeedLegalSourcesSourcesItem = defineModifyObjectAction({
  objectType: objSeedLegalSourcesSourcesItem,
  apiName: "modify-seed-legal-sources-sources-item",
  displayName: "Modify SeedLegalSources :sources Item",
});
export const createSeedProhibitedSourcesRecord = defineCreateObjectAction({
  objectType: objSeedProhibitedSourcesRecord,
  apiName: "create-seed-prohibited-sources-record",
  displayName: "Create SeedProhibitedSources Record",
  primaryKeyOption: "userInput",
});
export const modifySeedProhibitedSourcesRecord = defineModifyObjectAction({
  objectType: objSeedProhibitedSourcesRecord,
  apiName: "modify-seed-prohibited-sources-record",
  displayName: "Modify SeedProhibitedSources Record",
});
export const createSeedProhibitedSourcesProhibitedSourcesItem = defineCreateObjectAction({
  objectType: objSeedProhibitedSourcesProhibitedSourcesItem,
  apiName: "create-seed-prohibited-sources-prohibited-sources-item",
  displayName: "Create SeedProhibitedSources :prohibited-sources Item",
  primaryKeyOption: "userInput",
});
export const modifySeedProhibitedSourcesProhibitedSourcesItem = defineModifyObjectAction({
  objectType: objSeedProhibitedSourcesProhibitedSourcesItem,
  apiName: "modify-seed-prohibited-sources-prohibited-sources-item",
  displayName: "Modify SeedProhibitedSources :prohibited-sources Item",
});
export const createDataWorldLegislationKotobaRecord = defineCreateObjectAction({
  objectType: objDataWorldLegislationKotobaRecord,
  apiName: "create-data-world-legislation-kotoba-record",
  displayName: "Create DataWorldLegislationKotoba Record",
  primaryKeyOption: "userInput",
});
export const modifyDataWorldLegislationKotobaRecord = defineModifyObjectAction({
  objectType: objDataWorldLegislationKotobaRecord,
  apiName: "modify-data-world-legislation-kotoba-record",
  displayName: "Modify DataWorldLegislationKotoba Record",
});
export const createMaturityScorecardRecord = defineCreateObjectAction({
  objectType: objMaturityScorecardRecord,
  apiName: "create-maturity-scorecard-record",
  displayName: "Create MaturityScorecard Record",
  primaryKeyOption: "userInput",
});
export const modifyMaturityScorecardRecord = defineModifyObjectAction({
  objectType: objMaturityScorecardRecord,
  apiName: "modify-maturity-scorecard-record",
  displayName: "Modify MaturityScorecard Record",
});
export const createMaturityScorecardMaturityCriteriaItem = defineCreateObjectAction({
  objectType: objMaturityScorecardMaturityCriteriaItem,
  apiName: "create-maturity-scorecard-maturity-criteria-item",
  displayName: "Create MaturityScorecard :maturity/criteria Item",
  primaryKeyOption: "userInput",
});
export const modifyMaturityScorecardMaturityCriteriaItem = defineModifyObjectAction({
  objectType: objMaturityScorecardMaturityCriteriaItem,
  apiName: "modify-maturity-scorecard-maturity-criteria-item",
  displayName: "Modify MaturityScorecard :maturity/criteria Item",
});
export const createOntologyCriminalLiabilityRecord = defineCreateObjectAction({
  objectType: objOntologyCriminalLiabilityRecord,
  apiName: "create-ontology-criminal-liability-record",
  displayName: "Create OntologyCriminalLiability Record",
  primaryKeyOption: "userInput",
});
export const modifyOntologyCriminalLiabilityRecord = defineModifyObjectAction({
  objectType: objOntologyCriminalLiabilityRecord,
  apiName: "modify-ontology-criminal-liability-record",
  displayName: "Modify OntologyCriminalLiability Record",
});
export const createOntologyCriminalLiabilityErasItem = defineCreateObjectAction({
  objectType: objOntologyCriminalLiabilityErasItem,
  apiName: "create-ontology-criminal-liability-eras-item",
  displayName: "Create OntologyCriminalLiability :eras Item",
  primaryKeyOption: "userInput",
});
export const modifyOntologyCriminalLiabilityErasItem = defineModifyObjectAction({
  objectType: objOntologyCriminalLiabilityErasItem,
  apiName: "modify-ontology-criminal-liability-eras-item",
  displayName: "Modify OntologyCriminalLiability :eras Item",
});
export const createOntologyCriminalLiabilityDoctrinesItem = defineCreateObjectAction({
  objectType: objOntologyCriminalLiabilityDoctrinesItem,
  apiName: "create-ontology-criminal-liability-doctrines-item",
  displayName: "Create OntologyCriminalLiability :doctrines Item",
  primaryKeyOption: "userInput",
});
export const modifyOntologyCriminalLiabilityDoctrinesItem = defineModifyObjectAction({
  objectType: objOntologyCriminalLiabilityDoctrinesItem,
  apiName: "modify-ontology-criminal-liability-doctrines-item",
  displayName: "Modify OntologyCriminalLiability :doctrines Item",
});
export const createOntologyCriminalLiabilityRationalesItem = defineCreateObjectAction({
  objectType: objOntologyCriminalLiabilityRationalesItem,
  apiName: "create-ontology-criminal-liability-rationales-item",
  displayName: "Create OntologyCriminalLiability :rationales Item",
  primaryKeyOption: "userInput",
});
export const modifyOntologyCriminalLiabilityRationalesItem = defineModifyObjectAction({
  objectType: objOntologyCriminalLiabilityRationalesItem,
  apiName: "modify-ontology-criminal-liability-rationales-item",
  displayName: "Modify OntologyCriminalLiability :rationales Item",
});
export const createOntologyCriminalLiabilityThinkersItem = defineCreateObjectAction({
  objectType: objOntologyCriminalLiabilityThinkersItem,
  apiName: "create-ontology-criminal-liability-thinkers-item",
  displayName: "Create OntologyCriminalLiability :thinkers Item",
  primaryKeyOption: "userInput",
});
export const modifyOntologyCriminalLiabilityThinkersItem = defineModifyObjectAction({
  objectType: objOntologyCriminalLiabilityThinkersItem,
  apiName: "modify-ontology-criminal-liability-thinkers-item",
  displayName: "Modify OntologyCriminalLiability :thinkers Item",
});
export const createQueriesExamplesRecord = defineCreateObjectAction({
  objectType: objQueriesExamplesRecord,
  apiName: "create-queries-examples-record",
  displayName: "Create QueriesExamples Record",
  primaryKeyOption: "userInput",
});
export const modifyQueriesExamplesRecord = defineModifyObjectAction({
  objectType: objQueriesExamplesRecord,
  apiName: "modify-queries-examples-record",
  displayName: "Modify QueriesExamples Record",
});
export const createCourtRecord = defineCreateObjectAction({
  objectType: objCourtRecord,
  apiName: "create-court-record",
  displayName: "Create court Record",
  primaryKeyOption: "userInput",
});
export const modifyCourtRecord = defineModifyObjectAction({
  objectType: objCourtRecord,
  apiName: "modify-court-record",
  displayName: "Modify court Record",
});
export const createHanreiCoverageRecord = defineCreateObjectAction({
  objectType: objHanreiCoverageRecord,
  apiName: "create-hanrei-coverage-record",
  displayName: "Create hanrei.coverage Record",
  primaryKeyOption: "userInput",
});
export const modifyHanreiCoverageRecord = defineModifyObjectAction({
  objectType: objHanreiCoverageRecord,
  apiName: "modify-hanrei-coverage-record",
  displayName: "Modify hanrei.coverage Record",
});
export const createJurisdictionRecord = defineCreateObjectAction({
  objectType: objJurisdictionRecord,
  apiName: "create-jurisdiction-record",
  displayName: "Create jurisdiction Record",
  primaryKeyOption: "userInput",
});
export const modifyJurisdictionRecord = defineModifyObjectAction({
  objectType: objJurisdictionRecord,
  apiName: "modify-jurisdiction-record",
  displayName: "Modify jurisdiction Record",
});
export const createLawRecord = defineCreateObjectAction({
  objectType: objLawRecord,
  apiName: "create-law-record",
  displayName: "Create law Record",
  primaryKeyOption: "userInput",
});
export const modifyLawRecord = defineModifyObjectAction({
  objectType: objLawRecord,
  apiName: "modify-law-record",
  displayName: "Modify law Record",
});
export const createLawRelRecord = defineCreateObjectAction({
  objectType: objLawRelRecord,
  apiName: "create-law-rel-record",
  displayName: "Create law.rel Record",
  primaryKeyOption: "userInput",
});
export const modifyLawRelRecord = defineModifyObjectAction({
  objectType: objLawRelRecord,
  apiName: "modify-law-rel-record",
  displayName: "Modify law.rel Record",
});
export const createLawTextRecord = defineCreateObjectAction({
  objectType: objLawTextRecord,
  apiName: "create-law-text-record",
  displayName: "Create law.text Record",
  primaryKeyOption: "userInput",
});
export const modifyLawTextRecord = defineModifyObjectAction({
  objectType: objLawTextRecord,
  apiName: "modify-law-text-record",
  displayName: "Modify law.text Record",
});
export const createLegalSourceRecord = defineCreateObjectAction({
  objectType: objLegalSourceRecord,
  apiName: "create-legal-source-record",
  displayName: "Create legal-source Record",
  primaryKeyOption: "userInput",
});
export const modifyLegalSourceRecord = defineModifyObjectAction({
  objectType: objLegalSourceRecord,
  apiName: "modify-legal-source-record",
  displayName: "Modify legal-source Record",
});
export const createLegislatureRecord = defineCreateObjectAction({
  objectType: objLegislatureRecord,
  apiName: "create-legislature-record",
  displayName: "Create legislature Record",
  primaryKeyOption: "userInput",
});
export const modifyLegislatureRecord = defineModifyObjectAction({
  objectType: objLegislatureRecord,
  apiName: "modify-legislature-record",
  displayName: "Modify legislature Record",
});
export const createProhibitedSourceRecord = defineCreateObjectAction({
  objectType: objProhibitedSourceRecord,
  apiName: "create-prohibited-source-record",
  displayName: "Create prohibited-source Record",
  primaryKeyOption: "userInput",
});
export const modifyProhibitedSourceRecord = defineModifyObjectAction({
  objectType: objProhibitedSourceRecord,
  apiName: "modify-prohibited-source-record",
  displayName: "Modify prohibited-source Record",
});
