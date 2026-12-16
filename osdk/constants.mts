export const REPO_FULL_NAME = "cloud-itonami/app-itonami-global-legislation-datoms" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-global-legislation-dat-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.globallegislationdatoms" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGlobalLegislationDatoms" as const;
export const ONTOLOGY_DISPLAY_NAME = "Global Legislation Datoms" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a two-layer public contract projecting world legislation and bills into queryable common EDN, separating catalog (source provenance and licensing) from corpus (individual laws, full-text" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "globalLegislationDatomsToRepositoryAnchor",
    "fromObject": "LegislationJurisdiction",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "globalLegislationDatomsToCanonicalParent",
    "fromObject": "LegislationJurisdiction",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/global-legislation-datoms-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LegislationJurisdiction": "jurisdictionId",
  "LegalSource": "sourceId",
  "LawEntity": "lawId",
  "LawRelation": "relationId",
  "CorpusManifestRecord": "recordId",
  "QualityGateRecord": "gateId"
} as const;
export const ACTION_BINDINGS = {
  "register-legislation-jurisdiction": {
    "objectType": "LegislationJurisdiction",
    "primaryKey": "jurisdictionId"
  },
  "update-legal-source-license": {
    "objectType": "LegalSource",
    "primaryKey": "sourceId"
  },
  "flag-law-entity-as-repealed": {
    "objectType": "LawEntity",
    "primaryKey": "lawId"
  },
  "verify-law-relation-confidence": {
    "objectType": "LawRelation",
    "primaryKey": "relationId"
  },
  "recompute-quality-gate": {
    "objectType": "QualityGateRecord",
    "primaryKey": "gateId"
  },
  "promote-corpus-manifest-shard": {
    "objectType": "CorpusManifestRecord",
    "primaryKey": "recordId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
