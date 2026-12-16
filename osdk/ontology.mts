import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLegislationJurisdiction = defineObject({
  apiName: "LegislationJurisdiction",
  displayName: "Legislation Jurisdiction",
  pluralDisplayName: "Legislation Jurisdictions",
  description: "A legal jurisdiction (e.g. EU, Japan, UK, US) that governs a set of primary legal sources and defines the scope of the catalog layer.",
  primaryKeyPropertyApiName: "jurisdictionId",
  titlePropertyApiName: "jurisdictionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jurisdictionId: str(),
    jurisdictionName: str(),
    iso3166Code: str(),
    iso3166Family: str(),
    primarySourceCount: int(),
    isActive: bool(),
    lastSyncedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLegalSource = defineObject({
  apiName: "LegalSource",
  displayName: "Legal Source",
  pluralDisplayName: "Legal Sources",
  description: "A primary legal source (e.g. EUR-Lex, e-Gov, govinfo) that publishes legislation for a jurisdiction, including its license and access contract.",
  primaryKeyPropertyApiName: "sourceId",
  titlePropertyApiName: "sourceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sourceId: str(),
    sourceName: str(),
    sourceUrl: str(),
    licenseType: str(),
    licenseUrl: str(),
    totalLawCount: int(),
    totalRelationCount: int(),
    jurisdictionId: str(),
    recordId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLawEntity = defineObject({
  apiName: "LawEntity",
  displayName: "Law Entity",
  pluralDisplayName: "Law Entitys",
  description: "An individual law or bill in the corpus layer, identified by a canonical URI and referenced by SHA-256 hash to its full text stored in an external DataLad dataset.",
  primaryKeyPropertyApiName: "lawId",
  titlePropertyApiName: "lawId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lawId: str(),
    canonicalUri: str(),
    title: str(),
    lawType: str(),
    textSha256: str(),
    textBytesHeldHere: int(),
    enactedAt: ts(),
    sourceId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLawRelation = defineObject({
  apiName: "LawRelation",
  displayName: "Law Relation",
  pluralDisplayName: "Law Relations",
  description: "A directed dependency or reference between two law entities in the corpus layer, forming the 646,468-edge relation graph.",
  primaryKeyPropertyApiName: "relationId",
  titlePropertyApiName: "relationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    relationId: str(),
    relationType: str(),
    sourceLawId: str(),
    targetLawId: str(),
    confidence: dbl(),
    extractionMethod: str(),
    verifiedAt: ts(),
    lawId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorpusManifestRecord = defineObject({
  apiName: "CorpusManifestRecord",
  displayName: "Corpus Manifest Record",
  pluralDisplayName: "Corpus Manifest Records",
  description: "A shard-level manifest record describing a chunk of corpus data, including its file path, SHA-256 hash, and entity count.",
  primaryKeyPropertyApiName: "recordId",
  titlePropertyApiName: "recordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    recordId: str(),
    datasetName: str(),
    shardIndex: int(),
    relativePath: str(),
    shardSha256: str(),
    entityCount: int(),
    builtFrom: str(),
    gateId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualityGateRecord = defineObject({
  apiName: "QualityGateRecord",
  displayName: "Quality Gate Record",
  pluralDisplayName: "Quality Gate Records",
  description: "A record from the deterministic quality report that enforces invariants such as zero full-text bytes held in this repository.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateName: str(),
    gateDescription: str(),
    maxAllowedValue: int(),
    currentValue: int(),
    isPassing: bool(),
    lastEvaluatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJurisdictionHasLegalSource = defineLink({
  apiName: "jurisdictionHasLegalSource",
  one: {
    object: objLegislationJurisdiction,
    metadata: {
      apiName: "legalSources",
      displayName: "legalSources",
      pluralDisplayName: "legalSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalSource,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "jurisdictionId",
});

export const linkLegalSourcePublishesLawEntity = defineLink({
  apiName: "legalSourcePublishesLawEntity",
  one: {
    object: objLegalSource,
    metadata: {
      apiName: "lawEntities",
      displayName: "lawEntities",
      pluralDisplayName: "lawEntities",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLawEntity,
    metadata: {
      apiName: "legalSource",
      displayName: "legalSource",
      pluralDisplayName: "legalSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sourceId",
});

export const linkLawEntityParticipatesInLawRelation = defineLink({
  apiName: "lawEntityParticipatesInLawRelation",
  one: {
    object: objLawEntity,
    metadata: {
      apiName: "lawRelations",
      displayName: "lawRelations",
      pluralDisplayName: "lawRelations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLawRelation,
    metadata: {
      apiName: "lawEntity",
      displayName: "lawEntity",
      pluralDisplayName: "lawEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lawId",
});

export const linkCorpusManifestRecordCoversDataset = defineLink({
  apiName: "corpusManifestRecordCoversDataset",
  one: {
    object: objCorpusManifestRecord,
    metadata: {
      apiName: "manifestRecords",
      displayName: "manifestRecords",
      pluralDisplayName: "manifestRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalSource,
    metadata: {
      apiName: "dataset",
      displayName: "dataset",
      pluralDisplayName: "dataset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "recordId",
});

export const linkQualityGateRecordMonitorsCorpus = defineLink({
  apiName: "qualityGateRecordMonitorsCorpus",
  one: {
    object: objQualityGateRecord,
    metadata: {
      apiName: "monitoredRecords",
      displayName: "monitoredRecords",
      pluralDisplayName: "monitoredRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCorpusManifestRecord,
    metadata: {
      apiName: "qualityGate",
      displayName: "qualityGate",
      pluralDisplayName: "qualityGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "globalLegislationDatomsToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "globalLegislationDatomsGovernedRecords",
      displayName: "globalLegislationDatomsGovernedRecords",
      pluralDisplayName: "globalLegislationDatomsGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegislationJurisdiction,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "globalLegislationDatomsToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "globalLegislationDatomsDomainItems",
      displayName: "globalLegislationDatomsDomainItems",
      pluralDisplayName: "globalLegislationDatomsDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegislationJurisdiction,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterLegislationJurisdiction = defineCreateObjectAction({
  objectType: objLegislationJurisdiction,
  apiName: "register-legislation-jurisdiction",
  displayName: "Register Legislation Jurisdiction",
  description: "Register a new legal jurisdiction in the catalog layer with its ISO 3166 code, family grouping, and activation status.",
  status: "active",
  parameterConfiguration: {
    jurisdictionId: reqStr(),
    jurisdictionName: reqStr(),
    iso3166Code: reqStr(),
    iso3166Family: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateLegalSourceLicense = defineCreateObjectAction({
  objectType: objLegalSource,
  apiName: "update-legal-source-license",
  displayName: "Update Legal Source License",
  description: "Update the license type or license URL for an existing legal source, ensuring the change is reflected in the catalog.",
  status: "active",
  parameterConfiguration: {
    sourceId: reqStr(),
    sourceName: reqStr(),
    sourceUrl: reqStr(),
    licenseType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagLawEntityAsRepealed = defineCreateObjectAction({
  objectType: objLawEntity,
  apiName: "flag-law-entity-as-repealed",
  displayName: "Flag Law Entity as Repealed",
  description: "Mark a law entity as no longer in force by setting its isInForce property to false, triggering downstream relation re-evaluation.",
  status: "active",
  parameterConfiguration: {
    lawId: reqStr(),
    canonicalUri: reqStr(),
    title: reqStr(),
    lawType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyLawRelationConfidence = defineCreateObjectAction({
  objectType: objLawRelation,
  apiName: "verify-law-relation-confidence",
  displayName: "Verify Law Relation Confidence",
  description: "Update the confidence score and verification timestamp for a law relation after manual or automated review.",
  status: "active",
  parameterConfiguration: {
    relationId: reqStr(),
    relationType: reqStr(),
    sourceLawId: reqStr(),
    targetLawId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecomputeQualityGate = defineCreateObjectAction({
  objectType: objQualityGateRecord,
  apiName: "recompute-quality-gate",
  displayName: "Recompute Quality Gate",
  description: "Re-evaluate a quality gate against current corpus data, updating the current value and pass/fail status.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateName: reqStr(),
    gateDescription: reqStr(),
    maxAllowedValue: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteCorpusManifestShard = defineCreateObjectAction({
  objectType: objCorpusManifestRecord,
  apiName: "promote-corpus-manifest-shard",
  displayName: "Promote Corpus Manifest Shard",
  description: "Promote a newly built corpus shard into the active manifest by verifying its SHA-256 hash and entity count.",
  status: "active",
  parameterConfiguration: {
    recordId: reqStr(),
    datasetName: reqStr(),
    shardIndex: reqInt(),
    relativePath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
