// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: schema/legislation.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "schema/legislation.edn",
  "sourceSha256": "0ec9738572cff54102bbef5e56c03eb8c70c971fddc81d947f7d305d9a8ae12b",
  "artifactKind": "data-record",
  "schemaKind": "datascript-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CourtRecord",
  "HanreiCoverageRecord",
  "JurisdictionRecord",
  "LawRecord",
  "LawRelRecord",
  "LawTextRecord",
  "LegalSourceRecord",
  "LegislatureRecord",
  "ProhibitedSourceRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":court/id",
    "keyKind": "keyword",
    "namespace": "court",
    "localName": "id",
    "osdkProperty": "courtId",
    "occurrences": 1
  },
  {
    "ednKey": ":court/jurisdiction",
    "keyKind": "keyword",
    "namespace": "court",
    "localName": "jurisdiction",
    "osdkProperty": "courtJurisdiction",
    "occurrences": 1
  },
  {
    "ednKey": ":court/last-verified",
    "keyKind": "keyword",
    "namespace": "court",
    "localName": "last-verified",
    "osdkProperty": "courtLastVerified",
    "occurrences": 1
  },
  {
    "ednKey": ":court/name",
    "keyKind": "keyword",
    "namespace": "court",
    "localName": "name",
    "osdkProperty": "courtName",
    "occurrences": 1
  },
  {
    "ednKey": ":court/official-url",
    "keyKind": "keyword",
    "namespace": "court",
    "localName": "official-url",
    "osdkProperty": "courtOfficialUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":court/ooyake-source-id",
    "keyKind": "keyword",
    "namespace": "court",
    "localName": "ooyake-source-id",
    "osdkProperty": "courtOoyakeSourceId",
    "occurrences": 1
  },
  {
    "ednKey": ":court/wikidata",
    "keyKind": "keyword",
    "namespace": "court",
    "localName": "wikidata",
    "osdkProperty": "courtWikidata",
    "occurrences": 1
  },
  {
    "ednKey": ":db/index",
    "keyKind": "keyword",
    "namespace": "db",
    "localName": "index",
    "osdkProperty": "dbIndex",
    "occurrences": 30
  },
  {
    "ednKey": ":db/unique",
    "keyKind": "keyword",
    "namespace": "db",
    "localName": "unique",
    "osdkProperty": "dbUnique",
    "occurrences": 8
  },
  {
    "ednKey": ":hanrei.coverage/as-of",
    "keyKind": "keyword",
    "namespace": "hanrei.coverage",
    "localName": "as-of",
    "osdkProperty": "hanreiCoverageAsOf",
    "occurrences": 1
  },
  {
    "ednKey": ":hanrei.coverage/id",
    "keyKind": "keyword",
    "namespace": "hanrei.coverage",
    "localName": "id",
    "osdkProperty": "hanreiCoverageId",
    "occurrences": 1
  },
  {
    "ednKey": ":hanrei.coverage/international-courts",
    "keyKind": "keyword",
    "namespace": "hanrei.coverage",
    "localName": "international-courts",
    "osdkProperty": "hanreiCoverageInternationalCourts",
    "occurrences": 1
  },
  {
    "ednKey": ":hanrei.coverage/jp-court-dids",
    "keyKind": "keyword",
    "namespace": "hanrei.coverage",
    "localName": "jp-court-dids",
    "osdkProperty": "hanreiCoverageJpCourtDids",
    "occurrences": 1
  },
  {
    "ednKey": ":hanrei.coverage/legal-system-civil-law",
    "keyKind": "keyword",
    "namespace": "hanrei.coverage",
    "localName": "legal-system-civil-law",
    "osdkProperty": "hanreiCoverageLegalSystemCivilLaw",
    "occurrences": 1
  },
  {
    "ednKey": ":hanrei.coverage/legal-system-common-law",
    "keyKind": "keyword",
    "namespace": "hanrei.coverage",
    "localName": "legal-system-common-law",
    "osdkProperty": "hanreiCoverageLegalSystemCommonLaw",
    "occurrences": 1
  },
  {
    "ednKey": ":hanrei.coverage/legal-system-islamic-law",
    "keyKind": "keyword",
    "namespace": "hanrei.coverage",
    "localName": "legal-system-islamic-law",
    "osdkProperty": "hanreiCoverageLegalSystemIslamicLaw",
    "occurrences": 1
  },
  {
    "ednKey": ":hanrei.coverage/legal-system-mixed",
    "keyKind": "keyword",
    "namespace": "hanrei.coverage",
    "localName": "legal-system-mixed",
    "osdkProperty": "hanreiCoverageLegalSystemMixed",
    "occurrences": 1
  },
  {
    "ednKey": ":hanrei.coverage/national-jurisdictions",
    "keyKind": "keyword",
    "namespace": "hanrei.coverage",
    "localName": "national-jurisdictions",
    "osdkProperty": "hanreiCoverageNationalJurisdictions",
    "occurrences": 1
  },
  {
    "ednKey": ":hanrei.coverage/source-repo",
    "keyKind": "keyword",
    "namespace": "hanrei.coverage",
    "localName": "source-repo",
    "osdkProperty": "hanreiCoverageSourceRepo",
    "occurrences": 1
  },
  {
    "ednKey": ":jurisdiction/code",
    "keyKind": "keyword",
    "namespace": "jurisdiction",
    "localName": "code",
    "osdkProperty": "jurisdictionCode",
    "occurrences": 1
  },
  {
    "ednKey": ":jurisdiction/kind",
    "keyKind": "keyword",
    "namespace": "jurisdiction",
    "localName": "kind",
    "osdkProperty": "jurisdictionKind",
    "occurrences": 1
  },
  {
    "ednKey": ":jurisdiction/name",
    "keyKind": "keyword",
    "namespace": "jurisdiction",
    "localName": "name",
    "osdkProperty": "jurisdictionName",
    "occurrences": 1
  },
  {
    "ednKey": ":law.rel/at",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "at",
    "osdkProperty": "lawRelAt",
    "occurrences": 1
  },
  {
    "ednKey": ":law.rel/evidence",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "evidence",
    "osdkProperty": "lawRelEvidence",
    "occurrences": 1
  },
  {
    "ednKey": ":law.rel/from",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "from",
    "osdkProperty": "lawRelFrom",
    "occurrences": 1
  },
  {
    "ednKey": ":law.rel/id",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "id",
    "osdkProperty": "lawRelId",
    "occurrences": 1
  },
  {
    "ednKey": ":law.rel/kind",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "kind",
    "osdkProperty": "lawRelKind",
    "occurrences": 1
  },
  {
    "ednKey": ":law.rel/provenance",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "provenance",
    "osdkProperty": "lawRelProvenance",
    "occurrences": 1
  },
  {
    "ednKey": ":law.rel/resolved?",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "resolved?",
    "osdkProperty": "lawRelResolved",
    "occurrences": 1
  },
  {
    "ednKey": ":law.rel/source-id",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "source-id",
    "osdkProperty": "lawRelSourceId",
    "occurrences": 1
  },
  {
    "ednKey": ":law.rel/to",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "to",
    "osdkProperty": "lawRelTo",
    "occurrences": 1
  },
  {
    "ednKey": ":law.text/archive",
    "keyKind": "keyword",
    "namespace": "law.text",
    "localName": "archive",
    "osdkProperty": "lawTextArchive",
    "occurrences": 1
  },
  {
    "ednKey": ":law.text/bytes",
    "keyKind": "keyword",
    "namespace": "law.text",
    "localName": "bytes",
    "osdkProperty": "lawTextBytes",
    "occurrences": 1
  },
  {
    "ednKey": ":law.text/dataset",
    "keyKind": "keyword",
    "namespace": "law.text",
    "localName": "dataset",
    "osdkProperty": "lawTextDataset",
    "occurrences": 1
  },
  {
    "ednKey": ":law.text/entry",
    "keyKind": "keyword",
    "namespace": "law.text",
    "localName": "entry",
    "osdkProperty": "lawTextEntry",
    "occurrences": 1
  },
  {
    "ednKey": ":law.text/format",
    "keyKind": "keyword",
    "namespace": "law.text",
    "localName": "format",
    "osdkProperty": "lawTextFormat",
    "occurrences": 1
  },
  {
    "ednKey": ":law.text/lang",
    "keyKind": "keyword",
    "namespace": "law.text",
    "localName": "lang",
    "osdkProperty": "lawTextLang",
    "occurrences": 1
  },
  {
    "ednKey": ":law.text/path",
    "keyKind": "keyword",
    "namespace": "law.text",
    "localName": "path",
    "osdkProperty": "lawTextPath",
    "occurrences": 1
  },
  {
    "ednKey": ":law.text/sha256",
    "keyKind": "keyword",
    "namespace": "law.text",
    "localName": "sha256",
    "osdkProperty": "lawTextSha256",
    "occurrences": 1
  },
  {
    "ednKey": ":law.text/version-count",
    "keyKind": "keyword",
    "namespace": "law.text",
    "localName": "version-count",
    "osdkProperty": "lawTextVersionCount",
    "occurrences": 1
  },
  {
    "ednKey": ":law/abbrev",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "abbrev",
    "osdkProperty": "lawAbbrev",
    "occurrences": 1
  },
  {
    "ednKey": ":law/category",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "category",
    "osdkProperty": "lawCategory",
    "occurrences": 1
  },
  {
    "ednKey": ":law/effective-at",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "effective-at",
    "osdkProperty": "lawEffectiveAt",
    "occurrences": 1
  },
  {
    "ednKey": ":law/eli",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "eli",
    "osdkProperty": "lawEli",
    "occurrences": 1
  },
  {
    "ednKey": ":law/introduced-at",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "introduced-at",
    "osdkProperty": "lawIntroducedAt",
    "occurrences": 1
  },
  {
    "ednKey": ":law/jurisdiction",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "jurisdiction",
    "osdkProperty": "lawJurisdiction",
    "occurrences": 1
  },
  {
    "ednKey": ":law/key",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "key",
    "osdkProperty": "lawKey",
    "occurrences": 1
  },
  {
    "ednKey": ":law/kind",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "kind",
    "osdkProperty": "lawKind",
    "occurrences": 1
  },
  {
    "ednKey": ":law/lang",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "lang",
    "osdkProperty": "lawLang",
    "occurrences": 1
  },
  {
    "ednKey": ":law/local-id",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "local-id",
    "osdkProperty": "lawLocalId",
    "occurrences": 1
  },
  {
    "ednKey": ":law/number",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "number",
    "osdkProperty": "lawNumber",
    "occurrences": 1
  },
  {
    "ednKey": ":law/promulgated-at",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "promulgated-at",
    "osdkProperty": "lawPromulgatedAt",
    "occurrences": 1
  },
  {
    "ednKey": ":law/repealed-at",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "repealed-at",
    "osdkProperty": "lawRepealedAt",
    "occurrences": 1
  },
  {
    "ednKey": ":law/resource-type",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "resource-type",
    "osdkProperty": "lawResourceType",
    "occurrences": 1
  },
  {
    "ednKey": ":law/revised-as-of",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "revised-as-of",
    "osdkProperty": "lawRevisedAsOf",
    "occurrences": 1
  },
  {
    "ednKey": ":law/revision-id",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "revision-id",
    "osdkProperty": "lawRevisionId",
    "occurrences": 1
  },
  {
    "ednKey": ":law/source-id",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "source-id",
    "osdkProperty": "lawSourceId",
    "occurrences": 1
  },
  {
    "ednKey": ":law/status",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "status",
    "osdkProperty": "lawStatus",
    "occurrences": 1
  },
  {
    "ednKey": ":law/title",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "title",
    "osdkProperty": "lawTitle",
    "occurrences": 1
  },
  {
    "ednKey": ":law/url",
    "keyKind": "keyword",
    "namespace": "law",
    "localName": "url",
    "osdkProperty": "lawUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/dataset",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "dataset",
    "osdkProperty": "legalSourceDataset",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/family",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "family",
    "osdkProperty": "legalSourceFamily",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/hanrei-court-code",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "hanrei-court-code",
    "osdkProperty": "legalSourceHanreiCourtCode",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/id",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "id",
    "osdkProperty": "legalSourceId",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/ingested-class",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "ingested-class",
    "osdkProperty": "legalSourceIngestedClass",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/jurisdiction",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "jurisdiction",
    "osdkProperty": "legalSourceJurisdiction",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/jurisdiction-kind",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "jurisdiction-kind",
    "osdkProperty": "legalSourceJurisdictionKind",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/license",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "license",
    "osdkProperty": "legalSourceLicense",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/license-basis",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "license-basis",
    "osdkProperty": "legalSourceLicenseBasis",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/license-provenance",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "license-provenance",
    "osdkProperty": "legalSourceLicenseProvenance",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/license-tier",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "license-tier",
    "osdkProperty": "legalSourceLicenseTier",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/name",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "name",
    "osdkProperty": "legalSourceName",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/provenance-doc",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "provenance-doc",
    "osdkProperty": "legalSourceProvenanceDoc",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/scrutiny",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "scrutiny",
    "osdkProperty": "legalSourceScrutiny",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/sensor",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "sensor",
    "osdkProperty": "legalSourceSensor",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/status",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "status",
    "osdkProperty": "legalSourceStatus",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/url",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "url",
    "osdkProperty": "legalSourceUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/url-provenance",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "url-provenance",
    "osdkProperty": "legalSourceUrlProvenance",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-source/wave",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "wave",
    "osdkProperty": "legalSourceWave",
    "occurrences": 1
  },
  {
    "ednKey": ":legislature/id",
    "keyKind": "keyword",
    "namespace": "legislature",
    "localName": "id",
    "osdkProperty": "legislatureId",
    "occurrences": 1
  },
  {
    "ednKey": ":legislature/jurisdiction",
    "keyKind": "keyword",
    "namespace": "legislature",
    "localName": "jurisdiction",
    "osdkProperty": "legislatureJurisdiction",
    "occurrences": 1
  },
  {
    "ednKey": ":legislature/last-verified",
    "keyKind": "keyword",
    "namespace": "legislature",
    "localName": "last-verified",
    "osdkProperty": "legislatureLastVerified",
    "occurrences": 1
  },
  {
    "ednKey": ":legislature/name",
    "keyKind": "keyword",
    "namespace": "legislature",
    "localName": "name",
    "osdkProperty": "legislatureName",
    "occurrences": 1
  },
  {
    "ednKey": ":legislature/official-url",
    "keyKind": "keyword",
    "namespace": "legislature",
    "localName": "official-url",
    "osdkProperty": "legislatureOfficialUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":legislature/ooyake-source-id",
    "keyKind": "keyword",
    "namespace": "legislature",
    "localName": "ooyake-source-id",
    "osdkProperty": "legislatureOoyakeSourceId",
    "occurrences": 1
  },
  {
    "ednKey": ":legislature/wikidata",
    "keyKind": "keyword",
    "namespace": "legislature",
    "localName": "wikidata",
    "osdkProperty": "legislatureWikidata",
    "occurrences": 1
  },
  {
    "ednKey": ":prohibited-source/id",
    "keyKind": "keyword",
    "namespace": "prohibited-source",
    "localName": "id",
    "osdkProperty": "prohibitedSourceId",
    "occurrences": 1
  },
  {
    "ednKey": ":prohibited-source/name",
    "keyKind": "keyword",
    "namespace": "prohibited-source",
    "localName": "name",
    "osdkProperty": "prohibitedSourceName",
    "occurrences": 1
  },
  {
    "ednKey": ":prohibited-source/reason",
    "keyKind": "keyword",
    "namespace": "prohibited-source",
    "localName": "reason",
    "osdkProperty": "prohibitedSourceReason",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "CourtRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn#datascript:court",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn",
      "title": "court (7 attributes)"
    }
  },
  {
    "objectApiName": "HanreiCoverageRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn#datascript:hanrei.coverage",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn",
      "title": "hanrei.coverage (10 attributes)"
    }
  },
  {
    "objectApiName": "JurisdictionRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn#datascript:jurisdiction",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn",
      "title": "jurisdiction (3 attributes)"
    }
  },
  {
    "objectApiName": "LawRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn#datascript:law",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn",
      "title": "law (19 attributes)"
    }
  },
  {
    "objectApiName": "LawRelRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn#datascript:law.rel",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn",
      "title": "law.rel (9 attributes)"
    }
  },
  {
    "objectApiName": "LawTextRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn#datascript:law.text",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn",
      "title": "law.text (9 attributes)"
    }
  },
  {
    "objectApiName": "LegalSourceRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn#datascript:legal-source",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn",
      "title": "legal-source (19 attributes)"
    }
  },
  {
    "objectApiName": "LegislatureRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn#datascript:legislature",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn",
      "title": "legislature (7 attributes)"
    }
  },
  {
    "objectApiName": "ProhibitedSourceRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn#datascript:prohibited-source",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::schema/legislation.edn",
      "title": "prohibited-source (3 attributes)"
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
          "ns": "legal-source",
          "name": "id"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "unique"
              },
              {
                "$edn": "kw",
                "ns": "db.unique",
                "name": "identity"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "jurisdiction"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "jurisdiction-kind"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "family"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "name"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "url"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "url-provenance"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "license"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "license-tier"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "license-provenance"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "license-basis"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "sensor"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "wave"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "status"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "provenance-doc"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "scrutiny"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "hanrei-court-code"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "dataset"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legal-source",
          "name": "ingested-class"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legislature",
          "name": "id"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "unique"
              },
              {
                "$edn": "kw",
                "ns": "db.unique",
                "name": "identity"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legislature",
          "name": "jurisdiction"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legislature",
          "name": "name"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legislature",
          "name": "official-url"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legislature",
          "name": "wikidata"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legislature",
          "name": "last-verified"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "legislature",
          "name": "ooyake-source-id"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "court",
          "name": "id"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "unique"
              },
              {
                "$edn": "kw",
                "ns": "db.unique",
                "name": "identity"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "court",
          "name": "jurisdiction"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "court",
          "name": "name"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "court",
          "name": "official-url"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "court",
          "name": "wikidata"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "court",
          "name": "last-verified"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "court",
          "name": "ooyake-source-id"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "jurisdiction",
          "name": "code"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "unique"
              },
              {
                "$edn": "kw",
                "ns": "db.unique",
                "name": "identity"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "jurisdiction",
          "name": "name"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "jurisdiction",
          "name": "kind"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "prohibited-source",
          "name": "id"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "unique"
              },
              {
                "$edn": "kw",
                "ns": "db.unique",
                "name": "identity"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "prohibited-source",
          "name": "name"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "prohibited-source",
          "name": "reason"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "key"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "unique"
              },
              {
                "$edn": "kw",
                "ns": "db.unique",
                "name": "identity"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "jurisdiction"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "source-id"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "local-id"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "kind"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "status"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "number"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "title"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "abbrev"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "category"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "lang"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "url"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "eli"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "resource-type"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "revision-id"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "promulgated-at"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "effective-at"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "introduced-at"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "repealed-at"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law",
          "name": "revised-as-of"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.text",
          "name": "dataset"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.text",
          "name": "path"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.text",
          "name": "archive"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.text",
          "name": "entry"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.text",
          "name": "sha256"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.text",
          "name": "bytes"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.text",
          "name": "format"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.text",
          "name": "lang"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.text",
          "name": "version-count"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.rel",
          "name": "id"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "unique"
              },
              {
                "$edn": "kw",
                "ns": "db.unique",
                "name": "identity"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.rel",
          "name": "from"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.rel",
          "name": "to"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.rel",
          "name": "kind"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.rel",
          "name": "provenance"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.rel",
          "name": "source-id"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.rel",
          "name": "evidence"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.rel",
          "name": "at"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "law.rel",
          "name": "resolved?"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "index"
              },
              true
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "hanrei.coverage",
          "name": "id"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "db",
                "name": "unique"
              },
              {
                "$edn": "kw",
                "ns": "db.unique",
                "name": "identity"
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "hanrei.coverage",
          "name": "as-of"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "hanrei.coverage",
          "name": "national-jurisdictions"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "hanrei.coverage",
          "name": "international-courts"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "hanrei.coverage",
          "name": "legal-system-civil-law"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "hanrei.coverage",
          "name": "legal-system-common-law"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "hanrei.coverage",
          "name": "legal-system-islamic-law"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "hanrei.coverage",
          "name": "legal-system-mixed"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "hanrei.coverage",
          "name": "jp-court-dids"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "hanrei.coverage",
          "name": "source-repo"
        },
        {
          "$edn": "map",
          "entries": []
        }
      ]
    ]
  }
] as const;
