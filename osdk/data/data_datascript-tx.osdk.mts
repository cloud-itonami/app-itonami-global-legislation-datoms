// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: data/datascript-tx.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "data/datascript-tx.edn",
  "sourceSha256": "7a5b94b3f752deb74b362b62a1a5a1765ea38ae592e5ca917cb3724e3d5bdd3e",
  "artifactKind": "datascript-tx",
  "schemaKind": "collection-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataDatascriptTxEntry"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":court/id",
    "keyKind": "keyword",
    "namespace": "court",
    "localName": "id",
    "osdkProperty": "courtId",
    "occurrences": 144
  },
  {
    "ednKey": ":court/jurisdiction",
    "keyKind": "keyword",
    "namespace": "court",
    "localName": "jurisdiction",
    "osdkProperty": "courtJurisdiction",
    "occurrences": 144
  },
  {
    "ednKey": ":court/last-verified",
    "keyKind": "keyword",
    "namespace": "court",
    "localName": "last-verified",
    "osdkProperty": "courtLastVerified",
    "occurrences": 144
  },
  {
    "ednKey": ":court/name",
    "keyKind": "keyword",
    "namespace": "court",
    "localName": "name",
    "osdkProperty": "courtName",
    "occurrences": 144
  },
  {
    "ednKey": ":court/official-url",
    "keyKind": "keyword",
    "namespace": "court",
    "localName": "official-url",
    "osdkProperty": "courtOfficialUrl",
    "occurrences": 140
  },
  {
    "ednKey": ":court/ooyake-source-id",
    "keyKind": "keyword",
    "namespace": "court",
    "localName": "ooyake-source-id",
    "osdkProperty": "courtOoyakeSourceId",
    "occurrences": 144
  },
  {
    "ednKey": ":court/wikidata",
    "keyKind": "keyword",
    "namespace": "court",
    "localName": "wikidata",
    "osdkProperty": "courtWikidata",
    "occurrences": 144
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
    "occurrences": 198
  },
  {
    "ednKey": ":jurisdiction/kind",
    "keyKind": "keyword",
    "namespace": "jurisdiction",
    "localName": "kind",
    "osdkProperty": "jurisdictionKind",
    "occurrences": 198
  },
  {
    "ednKey": ":jurisdiction/name",
    "keyKind": "keyword",
    "namespace": "jurisdiction",
    "localName": "name",
    "osdkProperty": "jurisdictionName",
    "occurrences": 198
  },
  {
    "ednKey": ":legal-source/dataset",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "dataset",
    "osdkProperty": "legalSourceDataset",
    "occurrences": 4
  },
  {
    "ednKey": ":legal-source/family",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "family",
    "osdkProperty": "legalSourceFamily",
    "occurrences": 35
  },
  {
    "ednKey": ":legal-source/hanrei-court-code",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "hanrei-court-code",
    "osdkProperty": "legalSourceHanreiCourtCode",
    "occurrences": 8
  },
  {
    "ednKey": ":legal-source/id",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "id",
    "osdkProperty": "legalSourceId",
    "occurrences": 35
  },
  {
    "ednKey": ":legal-source/ingested-class",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "ingested-class",
    "osdkProperty": "legalSourceIngestedClass",
    "occurrences": 4
  },
  {
    "ednKey": ":legal-source/jurisdiction",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "jurisdiction",
    "osdkProperty": "legalSourceJurisdiction",
    "occurrences": 35
  },
  {
    "ednKey": ":legal-source/jurisdiction-kind",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "jurisdiction-kind",
    "osdkProperty": "legalSourceJurisdictionKind",
    "occurrences": 35
  },
  {
    "ednKey": ":legal-source/license",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "license",
    "osdkProperty": "legalSourceLicense",
    "occurrences": 28
  },
  {
    "ednKey": ":legal-source/license-basis",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "license-basis",
    "osdkProperty": "legalSourceLicenseBasis",
    "occurrences": 21
  },
  {
    "ednKey": ":legal-source/license-provenance",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "license-provenance",
    "osdkProperty": "legalSourceLicenseProvenance",
    "occurrences": 27
  },
  {
    "ednKey": ":legal-source/license-tier",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "license-tier",
    "osdkProperty": "legalSourceLicenseTier",
    "occurrences": 35
  },
  {
    "ednKey": ":legal-source/name",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "name",
    "osdkProperty": "legalSourceName",
    "occurrences": 35
  },
  {
    "ednKey": ":legal-source/provenance-doc",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "provenance-doc",
    "osdkProperty": "legalSourceProvenanceDoc",
    "occurrences": 35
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
    "occurrences": 5
  },
  {
    "ednKey": ":legal-source/status",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "status",
    "osdkProperty": "legalSourceStatus",
    "occurrences": 35
  },
  {
    "ednKey": ":legal-source/url",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "url",
    "osdkProperty": "legalSourceUrl",
    "occurrences": 34
  },
  {
    "ednKey": ":legal-source/url-provenance",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "url-provenance",
    "osdkProperty": "legalSourceUrlProvenance",
    "occurrences": 34
  },
  {
    "ednKey": ":legal-source/wave",
    "keyKind": "keyword",
    "namespace": "legal-source",
    "localName": "wave",
    "osdkProperty": "legalSourceWave",
    "occurrences": 35
  },
  {
    "ednKey": ":legislature/id",
    "keyKind": "keyword",
    "namespace": "legislature",
    "localName": "id",
    "osdkProperty": "legislatureId",
    "occurrences": 186
  },
  {
    "ednKey": ":legislature/jurisdiction",
    "keyKind": "keyword",
    "namespace": "legislature",
    "localName": "jurisdiction",
    "osdkProperty": "legislatureJurisdiction",
    "occurrences": 186
  },
  {
    "ednKey": ":legislature/last-verified",
    "keyKind": "keyword",
    "namespace": "legislature",
    "localName": "last-verified",
    "osdkProperty": "legislatureLastVerified",
    "occurrences": 186
  },
  {
    "ednKey": ":legislature/name",
    "keyKind": "keyword",
    "namespace": "legislature",
    "localName": "name",
    "osdkProperty": "legislatureName",
    "occurrences": 186
  },
  {
    "ednKey": ":legislature/official-url",
    "keyKind": "keyword",
    "namespace": "legislature",
    "localName": "official-url",
    "osdkProperty": "legislatureOfficialUrl",
    "occurrences": 183
  },
  {
    "ednKey": ":legislature/ooyake-source-id",
    "keyKind": "keyword",
    "namespace": "legislature",
    "localName": "ooyake-source-id",
    "osdkProperty": "legislatureOoyakeSourceId",
    "occurrences": 186
  },
  {
    "ednKey": ":legislature/wikidata",
    "keyKind": "keyword",
    "namespace": "legislature",
    "localName": "wikidata",
    "osdkProperty": "legislatureWikidata",
    "occurrences": 186
  },
  {
    "ednKey": ":prohibited-source/id",
    "keyKind": "keyword",
    "namespace": "prohibited-source",
    "localName": "id",
    "osdkProperty": "prohibitedSourceId",
    "occurrences": 4
  },
  {
    "ednKey": ":prohibited-source/name",
    "keyKind": "keyword",
    "namespace": "prohibited-source",
    "localName": "name",
    "osdkProperty": "prohibitedSourceName",
    "occurrences": 4
  },
  {
    "ednKey": ":prohibited-source/reason",
    "keyKind": "keyword",
    "namespace": "prohibited-source",
    "localName": "reason",
    "osdkProperty": "prohibitedSourceReason",
    "occurrences": 4
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[0]",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceId": "us-usc",
      "legalSourceJurisdiction": "USA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "public domain",
      "legalSourceLicenseProvenance": ":doc-literal",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "US Code (Office of Law Revision Counsel)",
      "legalSourceProvenanceDoc": ":doc/kotodama-py-legal-sensors-readme",
      "legalSourceSensor": ":sensor/us-usc-sensor",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://uscode.house.gov",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/w1",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[1]",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceId": "us-cfr",
      "legalSourceJurisdiction": "USA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "public domain",
      "legalSourceLicenseProvenance": ":doc-literal",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "Code of Federal Regulations (GPO)",
      "legalSourceProvenanceDoc": ":doc/kotodama-py-legal-sensors-readme",
      "legalSourceSensor": ":sensor/us-cfr-sensor",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.ecfr.gov",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/w1",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[2]",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceId": "jp-egov",
      "legalSourceJurisdiction": "JPN",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "CC-BY 4.0",
      "legalSourceLicenseProvenance": ":doc-literal",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "e-Gov 法令 API",
      "legalSourceProvenanceDoc": ":doc/adr-2608041800",
      "legalSourceSensor": ":sensor/jp-egov-sensor",
      "legalSourceStatus": ":status/ingested",
      "legalSourceUrl": "https://laws.e-gov.go.jp/api/1/",
      "legalSourceUrlProvenance": ":doc-literal",
      "legalSourceWave": ":wave/w1",
      "legalSourceDataset": "etzhayyim/jp.go.e-gov.elaws",
      "legalSourceIngestedClass": "all 9,536 laws served by the e-Gov 法令API v2 (Constitution, Acts, Cabinet/Imperial Orders, Ministerial Ordinances, Rules)",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[3]",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceId": "eu-eurlex",
      "legalSourceJurisdiction": "EU",
      "legalSourceJurisdictionKind": ":supranational",
      "legalSourceLicense": "free reuse with citation",
      "legalSourceLicenseProvenance": ":doc-literal",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "EUR-Lex consolidated treaties + regulations + directives",
      "legalSourceProvenanceDoc": ":doc/adr-2608041800",
      "legalSourceSensor": ":sensor/eu-eurlex-sensor",
      "legalSourceStatus": ":status/ingested",
      "legalSourceUrl": "https://eur-lex.europa.eu",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/w1",
      "legalSourceDataset": "etzhayyim/eu.europa.eur-lex",
      "legalSourceIngestedClass": "metadata + structural dependency edges for every act in force; FULL TEXT for directives in force only (1,114) -- regulations have edges but no text yet",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[4]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[4]",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceId": "uk-legislation",
      "legalSourceJurisdiction": "GBR",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "OGL v3.0",
      "legalSourceLicenseProvenance": ":doc-literal",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "legislation.gov.uk",
      "legalSourceProvenanceDoc": ":doc/adr-2608041800",
      "legalSourceSensor": ":sensor/uk-legislation-sensor",
      "legalSourceStatus": ":status/ingested",
      "legalSourceUrl": "https://www.legislation.gov.uk",
      "legalSourceUrlProvenance": ":doc-literal",
      "legalSourceWave": ":wave/w1",
      "legalSourceDataset": "etzhayyim/uk.gov.legislation",
      "legalSourceIngestedClass": "all 3,267 UK Public General Acts 1801-2026, revised text; UKSI and devolved legislation not ingested",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[5]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[5]",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceId": "us-govinfo",
      "legalSourceJurisdiction": "USA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "public domain",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "govinfo.gov bulkdata (BILLSTATUS / BILLS / PLAW)",
      "legalSourceProvenanceDoc": ":doc/adr-2608041800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/ingested",
      "legalSourceUrl": "https://www.govinfo.gov/bulkdata",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/w1",
      "legalSourceDataset": "etzhayyim/gov.govinfo.bulkdata",
      "legalSourceIngestedClass": "119th Congress: all 18,052 measures with status records and bill-version full text, plus 102 enacted public laws; earlier congresses not ingested",
      "legalSourceLicenseBasis": "17 U.S.C. §105 places works of the US federal government outside copyright; govinfo publishes these collections specifically for bulk reuse",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[6]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[6]",
      "legalSourceFamily": ":legal.family/gazette",
      "legalSourceId": "us-federal-register",
      "legalSourceJurisdiction": "USA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "public domain",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "Federal Register",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.federalregister.gov",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[7]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[7]",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceId": "us-caselaw-access-project",
      "legalSourceJurisdiction": "USA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "Caselaw Access Project",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://case.law",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[8]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[8]",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceId": "us-courtlistener",
      "legalSourceJurisdiction": "USA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "public domain (US federal court records)",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "CourtListener",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.courtlistener.com",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "17 U.S.C. §105 — works of the U.S. federal government, including federal court opinions, are not subject to copyright protection",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[9]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[9]",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceId": "us-recap-pacer",
      "legalSourceJurisdiction": "USA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "public domain (US federal court records)",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "RECAP/PACER bulk",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "",
      "legalSourceUrlProvenance": "",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "17 U.S.C. §105 — federal court records are public domain; PACER's per-page access fee is a distinct access cost, not a copyright restriction",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[10]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[10]",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceId": "uk-find-case-law",
      "legalSourceJurisdiction": "GBR",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "Find Case Law (The National Archives)",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://caselaw.nationalarchives.gov.uk",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[11]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[11]",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceId": "eu-cjeu",
      "legalSourceJurisdiction": "EU",
      "legalSourceJurisdictionKind": ":supranational",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "CJEU case law",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://curia.europa.eu",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": ":CJEU",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[12]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[12]",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceId": "jp-courts",
      "legalSourceJurisdiction": "JPN",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "public domain (Japan Copyright Act Art. 13)",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "裁判所 判例 (courts.go.jp)",
      "legalSourceProvenanceDoc": ":doc/hanrei-claude-md",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.courts.go.jp/app/hanrei_jp/search1",
      "legalSourceUrlProvenance": ":doc-literal",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Japan Copyright Act (著作権法) Art. 13 excludes laws, notices, and court judgments from copyright protection",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[13]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[13]",
      "legalSourceFamily": ":legal.family/gazette",
      "legalSourceId": "jp-kanpo",
      "legalSourceJurisdiction": "JPN",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "public domain (Japan Copyright Act Art. 13)",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "官報 (Official Gazette)",
      "legalSourceProvenanceDoc": ":doc/hanrei-claude-md",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://kanpou.npb.go.jp",
      "legalSourceUrlProvenance": ":doc-literal",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Japan Copyright Act Art. 13 excludes official notices published in the Official Gazette from copyright protection",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[14]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[14]",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceId": "ca-canlii",
      "legalSourceJurisdiction": "CAN",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceName": "CanLII",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.canlii.org",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[15]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[15]",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceId": "au-austlii",
      "legalSourceJurisdiction": "AUS",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceName": "AustLII",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.austlii.edu.au",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[16]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[16]",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceId": "coe-hudoc",
      "legalSourceJurisdiction": "COE",
      "legalSourceJurisdictionKind": ":supranational",
      "legalSourceLicense": "reuse permitted with attribution (Council of Europe copyright policy)",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceName": "HUDOC / ECHR",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://hudoc.echr.coe.int",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Council of Europe copyright policy permits non-commercial reproduction of HUDOC case-law with source attribution; not unrestricted public domain",
      "legalSourceHanreiCourtCode": ":ECHR",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[17]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[17]",
      "legalSourceFamily": ":legal.family/treaty",
      "legalSourceId": "un-treaty-collection",
      "legalSourceJurisdiction": "UN",
      "legalSourceJurisdictionKind": ":supranational",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "UN Treaty Collection",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://treaties.un.org",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[18]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[18]",
      "legalSourceFamily": ":legal.family/treaty",
      "legalSourceId": "un-uncitral",
      "legalSourceJurisdiction": "UN",
      "legalSourceJurisdictionKind": ":supranational",
      "legalSourceLicense": "reuse permitted with attribution (UN copyright policy)",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceName": "UNCITRAL",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://uncitral.un.org",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "UN copyright policy (ST/AI/189 and successors) permits non-commercial reuse of UN documents with attribution; the UN retains copyright",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[19]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[19]",
      "legalSourceFamily": ":legal.family/treaty",
      "legalSourceId": "un-wipo-lex",
      "legalSourceJurisdiction": "UN",
      "legalSourceJurisdictionKind": ":supranational",
      "legalSourceLicense": "reuse permitted for informational purposes (WIPO copyright policy)",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceName": "WIPO Lex",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://wipolex.wipo.int",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "WIPO retains copyright on WIPO Lex content; the database is provided for public informational reuse, not under an open license",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[20]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[20]",
      "legalSourceFamily": ":legal.family/treaty",
      "legalSourceId": "un-hague-hcch",
      "legalSourceJurisdiction": "UN",
      "legalSourceJurisdictionKind": ":supranational",
      "legalSourceLicense": "reuse permitted with attribution (HCCH copyright policy)",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceName": "Hague Conference on Private International Law (HCCH)",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.hcch.net",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Adopted treaty texts are generally freely reproducible; HCCH's own database/commentary content follows standard intergovernmental-body reuse terms, not unrestricted public domain",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[21]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[21]",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceId": "intl-icc-documents",
      "legalSourceJurisdiction": "ICC",
      "legalSourceJurisdictionKind": ":international-court",
      "legalSourceLicense": "public court records; reuse terms not fully open-licensed",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceName": "International Criminal Court documents",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.icc-cpi.int",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "ICC judicial records are public, but as an international organization the Court is not covered by any national public-domain-for-government-works statute; no verified open license was found",
      "legalSourceHanreiCourtCode": ":ICC",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[22]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[22]",
      "legalSourceFamily": ":legal.family/gazette",
      "legalSourceId": "de-bundesgesetzblatt",
      "legalSourceJurisdiction": "DEU",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "public domain (amtliche Werke)",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "Bundesgesetzblatt",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.recht.bund.de",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "German Copyright Act (UrhG) §5 excludes official works (amtliche Werke) — laws, decrees, and official notices — from copyright protection",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[23]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[23]",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceId": "fr-legifrance",
      "legalSourceJurisdiction": "FRA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "Étalab",
      "legalSourceLicenseProvenance": ":doc-literal",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "Légifrance (Étalab)",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.legifrance.gouv.fr",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[24]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[24]",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceId": "it-normattiva",
      "legalSourceJurisdiction": "ITA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "public domain (atti ufficiali dello Stato)",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "Normattiva",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.normattiva.it",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Italian Copyright Law (Legge 633/1941) Art. 5 excludes official texts of laws and decrees from copyright protection",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[25]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[25]",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceId": "kr-law-go-kr",
      "legalSourceJurisdiction": "KOR",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "public domain (statutes excluded from copyright)",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "Korean Law Information Center (국가법령정보센터)",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.law.go.kr",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Korean Copyright Act (저작권법) Art. 7 excludes statutes, ordinances, treaties, and court judgments from copyright protection",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[26]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[26]",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceId": "in-indiankanoon",
      "legalSourceJurisdiction": "IND",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceName": "Indian Kanoon",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://indiankanoon.org",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[27]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[27]",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceId": "br-senado",
      "legalSourceJurisdiction": "BRA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "public domain (official texts of laws)",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "Brazilian Federal Senate (legislation)",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.senado.leg.br",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Brazilian Copyright Law (Lei 9.610/98) Art. 8 excludes official texts of laws, decrees, and regulations from copyright protection",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[28]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[28]",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceId": "br-stj",
      "legalSourceJurisdiction": "BRA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "public domain (official texts of judicial decisions)",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "Superior Tribunal de Justiça (STJ)",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.stj.jus.br",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Brazilian Copyright Law (Lei 9.610/98) Art. 8 excludes official texts of judicial decisions from copyright protection",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[29]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[29]",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceId": "cn-npc-statutes",
      "legalSourceJurisdiction": "CHN",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceLicense": "public domain (laws/regulations excluded from copyright)",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceName": "NPC statutes",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "http://www.npc.gov.cn/",
      "legalSourceUrlProvenance": ":doc-literal",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "PRC Copyright Law Art. 5 excludes laws, regulations, and official documents of state organs from copyright protection — this is a pure copyright-law determination, independent of and does not resolve the governance scrutiny flag below",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "Charter Rider §2(g) state-aligned scrutiny; ingested as authoritative-source-of-record but flagged for non-substitution doctrine",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[30]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[30]",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceId": "intl-icj",
      "legalSourceJurisdiction": "ICJ",
      "legalSourceJurisdictionKind": ":international-court",
      "legalSourceLicense": "public judgments; reuse terms not fully open-licensed",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceName": "International Court of Justice",
      "legalSourceProvenanceDoc": ":doc/hanrei-actor-manifest",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.icj-cij.org",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "The ICJ is the UN's principal judicial organ; judgments are public but not covered by a national public-domain carve-out, and no verified open license was found",
      "legalSourceHanreiCourtCode": ":ICJ",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[31]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[31]",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceId": "intl-iachr",
      "legalSourceJurisdiction": "IACHR",
      "legalSourceJurisdictionKind": ":international-court",
      "legalSourceLicense": "public judgments; reuse terms not fully open-licensed",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceName": "Inter-American Court of Human Rights",
      "legalSourceProvenanceDoc": ":doc/hanrei-actor-manifest",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.corteidh.or.cr",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Judgments are public via the Court's own site; no verified open license was found",
      "legalSourceHanreiCourtCode": ":IACHR",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[32]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[32]",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceId": "intl-achpr",
      "legalSourceJurisdiction": "ACHPR",
      "legalSourceJurisdictionKind": ":international-court",
      "legalSourceLicense": "public judgments; reuse terms not fully open-licensed",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceName": "African Court on Human and Peoples' Rights",
      "legalSourceProvenanceDoc": ":doc/hanrei-actor-manifest",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.african-court.org",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Judgments are public via the Court's own site; no verified open license was found",
      "legalSourceHanreiCourtCode": ":ACHPR",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[33]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[33]",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceId": "intl-itlos",
      "legalSourceJurisdiction": "ITLOS",
      "legalSourceJurisdictionKind": ":international-court",
      "legalSourceLicense": "public judgments; reuse terms not fully open-licensed",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceName": "International Tribunal for the Law of the Sea",
      "legalSourceProvenanceDoc": ":doc/hanrei-actor-manifest",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.itlos.org",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Judgments are public via the Tribunal's own site; no verified open license was found",
      "legalSourceHanreiCourtCode": ":ITLOS",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[34]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[34]",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceId": "intl-wto-appellate-body",
      "legalSourceJurisdiction": "WTOAB",
      "legalSourceJurisdictionKind": ":international-court",
      "legalSourceLicense": "public reports; reuse terms not fully open-licensed",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceName": "WTO Appellate Body",
      "legalSourceProvenanceDoc": ":doc/hanrei-actor-manifest",
      "legalSourceSensor": "",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceUrl": "https://www.wto.org",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceWave": ":wave/future",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Dispute-settlement reports are public via the WTO's own site; no verified open license was found",
      "legalSourceHanreiCourtCode": ":WTOAB",
      "legalSourceScrutiny": "",
      "legislatureId": "",
      "legislatureJurisdiction": "",
      "legislatureLastVerified": "",
      "legislatureName": "",
      "legislatureOfficialUrl": "",
      "legislatureOoyakeSourceId": "",
      "legislatureWikidata": "",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[35]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[35]",
      "legalSourceFamily": "",
      "legalSourceId": "",
      "legalSourceJurisdiction": "",
      "legalSourceJurisdictionKind": "",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": "",
      "legalSourceName": "",
      "legalSourceProvenanceDoc": "",
      "legalSourceSensor": "",
      "legalSourceStatus": "",
      "legalSourceUrl": "",
      "legalSourceUrlProvenance": "",
      "legalSourceWave": "",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "legislature-ago",
      "legislatureJurisdiction": "AGO",
      "legislatureLastVerified": "2026-06-03",
      "legislatureName": "National Assembly of Angola",
      "legislatureOfficialUrl": "http://www.parlamento.ao/",
      "legislatureOoyakeSourceId": "gov.ago.legislature",
      "legislatureWikidata": "Q1969479",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[36]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[36]",
      "legalSourceFamily": "",
      "legalSourceId": "",
      "legalSourceJurisdiction": "",
      "legalSourceJurisdictionKind": "",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": "",
      "legalSourceName": "",
      "legalSourceProvenanceDoc": "",
      "legalSourceSensor": "",
      "legalSourceStatus": "",
      "legalSourceUrl": "",
      "legalSourceUrlProvenance": "",
      "legalSourceWave": "",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "legislature-alb",
      "legislatureJurisdiction": "ALB",
      "legislatureLastVerified": "2026-06-03",
      "legislatureName": "Parliament of Albania",
      "legislatureOfficialUrl": "https://parlament.al",
      "legislatureOoyakeSourceId": "gov.alb.legislature",
      "legislatureWikidata": "Q1135960",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[37]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[37]",
      "legalSourceFamily": "",
      "legalSourceId": "",
      "legalSourceJurisdiction": "",
      "legalSourceJurisdictionKind": "",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": "",
      "legalSourceName": "",
      "legalSourceProvenanceDoc": "",
      "legalSourceSensor": "",
      "legalSourceStatus": "",
      "legalSourceUrl": "",
      "legalSourceUrlProvenance": "",
      "legalSourceWave": "",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "legislature-and",
      "legislatureJurisdiction": "AND",
      "legislatureLastVerified": "2026-06-03",
      "legislatureName": "General Council of Andorra",
      "legislatureOfficialUrl": "http://www.consellgeneral.ad",
      "legislatureOoyakeSourceId": "gov.and.legislature",
      "legislatureWikidata": "Q24824",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[38]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[38]",
      "legalSourceFamily": "",
      "legalSourceId": "",
      "legalSourceJurisdiction": "",
      "legalSourceJurisdictionKind": "",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": "",
      "legalSourceName": "",
      "legalSourceProvenanceDoc": "",
      "legalSourceSensor": "",
      "legalSourceStatus": "",
      "legalSourceUrl": "",
      "legalSourceUrlProvenance": "",
      "legalSourceWave": "",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "legislature-are",
      "legislatureJurisdiction": "ARE",
      "legislatureLastVerified": "2026-06-03",
      "legislatureName": "Federal National Council",
      "legislatureOfficialUrl": "https://uaecabinet.ae/en/federal-supreme-council",
      "legislatureOoyakeSourceId": "gov.are.legislature",
      "legislatureWikidata": "Q5440456",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[39]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[39]",
      "legalSourceFamily": "",
      "legalSourceId": "",
      "legalSourceJurisdiction": "",
      "legalSourceJurisdictionKind": "",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": "",
      "legalSourceName": "",
      "legalSourceProvenanceDoc": "",
      "legalSourceSensor": "",
      "legalSourceStatus": "",
      "legalSourceUrl": "",
      "legalSourceUrlProvenance": "",
      "legalSourceWave": "",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "legislature-arg",
      "legislatureJurisdiction": "ARG",
      "legislatureLastVerified": "2026-06-03",
      "legislatureName": "Argentine National Congress",
      "legislatureOfficialUrl": "https://www.congreso.gob.ar/",
      "legislatureOoyakeSourceId": "gov.arg.legislature",
      "legislatureWikidata": "Q646190",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[40]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[40]",
      "legalSourceFamily": "",
      "legalSourceId": "",
      "legalSourceJurisdiction": "",
      "legalSourceJurisdictionKind": "",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": "",
      "legalSourceName": "",
      "legalSourceProvenanceDoc": "",
      "legalSourceSensor": "",
      "legalSourceStatus": "",
      "legalSourceUrl": "",
      "legalSourceUrlProvenance": "",
      "legalSourceWave": "",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "legislature-arm",
      "legislatureJurisdiction": "ARM",
      "legislatureLastVerified": "2026-06-03",
      "legislatureName": "National Assembly of Armenia",
      "legislatureOfficialUrl": "http://parliament.am",
      "legislatureOoyakeSourceId": "gov.arm.legislature",
      "legislatureWikidata": "Q1337463",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[41]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[41]",
      "legalSourceFamily": "",
      "legalSourceId": "",
      "legalSourceJurisdiction": "",
      "legalSourceJurisdictionKind": "",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": "",
      "legalSourceName": "",
      "legalSourceProvenanceDoc": "",
      "legalSourceSensor": "",
      "legalSourceStatus": "",
      "legalSourceUrl": "",
      "legalSourceUrlProvenance": "",
      "legalSourceWave": "",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "legislature-atg",
      "legislatureJurisdiction": "ATG",
      "legislatureLastVerified": "2026-06-04",
      "legislatureName": "Parliament of Antigua and Barbuda",
      "legislatureOfficialUrl": "http://parliament.gov.ag/",
      "legislatureOoyakeSourceId": "gov.atg.legislature",
      "legislatureWikidata": "Q1280751",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[42]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[42]",
      "legalSourceFamily": "",
      "legalSourceId": "",
      "legalSourceJurisdiction": "",
      "legalSourceJurisdictionKind": "",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": "",
      "legalSourceName": "",
      "legalSourceProvenanceDoc": "",
      "legalSourceSensor": "",
      "legalSourceStatus": "",
      "legalSourceUrl": "",
      "legalSourceUrlProvenance": "",
      "legalSourceWave": "",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "legislature-aus",
      "legislatureJurisdiction": "AUS",
      "legislatureLastVerified": "2026-06-03",
      "legislatureName": "Parliament of Australia",
      "legislatureOfficialUrl": "https://www.aph.gov.au/",
      "legislatureOoyakeSourceId": "gov.aus.legislature",
      "legislatureWikidata": "Q382118",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[43]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[43]",
      "legalSourceFamily": "",
      "legalSourceId": "",
      "legalSourceJurisdiction": "",
      "legalSourceJurisdictionKind": "",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": "",
      "legalSourceName": "",
      "legalSourceProvenanceDoc": "",
      "legalSourceSensor": "",
      "legalSourceStatus": "",
      "legalSourceUrl": "",
      "legalSourceUrlProvenance": "",
      "legalSourceWave": "",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "legislature-aut",
      "legislatureJurisdiction": "AUT",
      "legislatureLastVerified": "2026-06-03",
      "legislatureName": "Austrian Parliament",
      "legislatureOfficialUrl": "https://www.parlament.gv.at/",
      "legislatureOoyakeSourceId": "gov.aut.legislature",
      "legislatureWikidata": "Q4817650",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[44]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[44]",
      "legalSourceFamily": "",
      "legalSourceId": "",
      "legalSourceJurisdiction": "",
      "legalSourceJurisdictionKind": "",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": "",
      "legalSourceName": "",
      "legalSourceProvenanceDoc": "",
      "legalSourceSensor": "",
      "legalSourceStatus": "",
      "legalSourceUrl": "",
      "legalSourceUrlProvenance": "",
      "legalSourceWave": "",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "legislature-aze",
      "legislatureJurisdiction": "AZE",
      "legislatureLastVerified": "2026-06-03",
      "legislatureName": "National Assembly of Azerbaijan",
      "legislatureOfficialUrl": "https://meclis.gov.az",
      "legislatureOoyakeSourceId": "gov.aze.legislature",
      "legislatureWikidata": "Q330600",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[45]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[45]",
      "legalSourceFamily": "",
      "legalSourceId": "",
      "legalSourceJurisdiction": "",
      "legalSourceJurisdictionKind": "",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": "",
      "legalSourceName": "",
      "legalSourceProvenanceDoc": "",
      "legalSourceSensor": "",
      "legalSourceStatus": "",
      "legalSourceUrl": "",
      "legalSourceUrlProvenance": "",
      "legalSourceWave": "",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "legislature-bdi",
      "legislatureJurisdiction": "BDI",
      "legislatureLastVerified": "2026-06-04",
      "legislatureName": "Parliament of Burundi",
      "legislatureOfficialUrl": "https://assemblee.bi/",
      "legislatureOoyakeSourceId": "gov.bdi.legislature",
      "legislatureWikidata": "Q7138930",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[46]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[46]",
      "legalSourceFamily": "",
      "legalSourceId": "",
      "legalSourceJurisdiction": "",
      "legalSourceJurisdictionKind": "",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": "",
      "legalSourceName": "",
      "legalSourceProvenanceDoc": "",
      "legalSourceSensor": "",
      "legalSourceStatus": "",
      "legalSourceUrl": "",
      "legalSourceUrlProvenance": "",
      "legalSourceWave": "",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "legislature-bel",
      "legislatureJurisdiction": "BEL",
      "legislatureLastVerified": "2026-06-03",
      "legislatureName": "Belgian Federal Parliament",
      "legislatureOfficialUrl": "https://www.fed-parl.be/",
      "legislatureOoyakeSourceId": "gov.bel.legislature",
      "legislatureWikidata": "Q1137059",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[47]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[47]",
      "legalSourceFamily": "",
      "legalSourceId": "",
      "legalSourceJurisdiction": "",
      "legalSourceJurisdictionKind": "",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": "",
      "legalSourceName": "",
      "legalSourceProvenanceDoc": "",
      "legalSourceSensor": "",
      "legalSourceStatus": "",
      "legalSourceUrl": "",
      "legalSourceUrlProvenance": "",
      "legalSourceWave": "",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "legislature-ben",
      "legislatureJurisdiction": "BEN",
      "legislatureLastVerified": "2026-06-03",
      "legislatureName": "National Assembly",
      "legislatureOfficialUrl": "http://assemblee-nationale.bj/",
      "legislatureOoyakeSourceId": "gov.ben.legislature",
      "legislatureWikidata": "Q1969527",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[48]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[48]",
      "legalSourceFamily": "",
      "legalSourceId": "",
      "legalSourceJurisdiction": "",
      "legalSourceJurisdictionKind": "",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": "",
      "legalSourceName": "",
      "legalSourceProvenanceDoc": "",
      "legalSourceSensor": "",
      "legalSourceStatus": "",
      "legalSourceUrl": "",
      "legalSourceUrlProvenance": "",
      "legalSourceWave": "",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "legislature-bfa",
      "legislatureJurisdiction": "BFA",
      "legislatureLastVerified": "2026-06-03",
      "legislatureName": "National Assembly of Burkina Faso",
      "legislatureOfficialUrl": "https://www.assembleenationale.bf",
      "legislatureOoyakeSourceId": "gov.bfa.legislature",
      "legislatureWikidata": "Q619238",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  },
  {
    "objectApiName": "DataDatascriptTxEntry",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[49]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/datascript-tx.edn#item[49]",
      "legalSourceFamily": "",
      "legalSourceId": "",
      "legalSourceJurisdiction": "",
      "legalSourceJurisdictionKind": "",
      "legalSourceLicense": "",
      "legalSourceLicenseProvenance": "",
      "legalSourceLicenseTier": "",
      "legalSourceName": "",
      "legalSourceProvenanceDoc": "",
      "legalSourceSensor": "",
      "legalSourceStatus": "",
      "legalSourceUrl": "",
      "legalSourceUrlProvenance": "",
      "legalSourceWave": "",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "",
      "legislatureId": "legislature-bgd",
      "legislatureJurisdiction": "BGD",
      "legislatureLastVerified": "2026-06-03",
      "legislatureName": "Jatiya Sangsad",
      "legislatureOfficialUrl": "https://www.parliament.gov.bd/",
      "legislatureOoyakeSourceId": "gov.bgd.legislature",
      "legislatureWikidata": "Q1684080",
      "courtId": "",
      "courtJurisdiction": "",
      "courtLastVerified": "",
      "courtName": "",
      "courtOfficialUrl": "",
      "courtOoyakeSourceId": "",
      "courtWikidata": "",
      "jurisdictionCode": "",
      "jurisdictionKind": "",
      "jurisdictionName": "",
      "prohibitedSourceId": "",
      "prohibitedSourceName": "",
      "prohibitedSourceReason": "",
      "hanreiCoverageAsOf": ""
    }
  }
] as const;

export const CANONICAL_EDN_FORMS = [
  {
    "$edn": "vec",
    "items": [
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "us-usc"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "USA"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public domain"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "doc-literal"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "US Code (Office of Law Revision Counsel)"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "kotodama-py-legal-sensors-readme"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "sensor",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "sensor",
              "name": "us-usc-sensor"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://uscode.house.gov"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "w1"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "us-cfr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "USA"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public domain"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "doc-literal"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "Code of Federal Regulations (GPO)"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "kotodama-py-legal-sensors-readme"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "sensor",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "sensor",
              "name": "us-cfr-sensor"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.ecfr.gov"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "w1"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "dataset",
              "ns": "legal-source"
            },
            "etzhayyim/jp.go.e-gov.elaws"
          ],
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "jp-egov"
          ],
          [
            {
              "$edn": "kw",
              "name": "ingested-class",
              "ns": "legal-source"
            },
            "all 9,536 laws served by the e-Gov 法令API v2 (Constitution, Acts, Cabinet/Imperial Orders, Ministerial Ordinances, Rules)"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "CC-BY 4.0"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "doc-literal"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "e-Gov 法令 API"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2608041800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "sensor",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "sensor",
              "name": "jp-egov-sensor"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "ingested"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://laws.e-gov.go.jp/api/1/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "doc-literal"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "w1"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "dataset",
              "ns": "legal-source"
            },
            "etzhayyim/eu.europa.eur-lex"
          ],
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "eu-eurlex"
          ],
          [
            {
              "$edn": "kw",
              "name": "ingested-class",
              "ns": "legal-source"
            },
            "metadata + structural dependency edges for every act in force; FULL TEXT for directives in force only (1,114) -- regulations have edges but no text yet"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "EU"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "supranational"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "free reuse with citation"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "doc-literal"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "EUR-Lex consolidated treaties + regulations + directives"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2608041800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "sensor",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "sensor",
              "name": "eu-eurlex-sensor"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "ingested"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://eur-lex.europa.eu"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "w1"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "dataset",
              "ns": "legal-source"
            },
            "etzhayyim/uk.gov.legislation"
          ],
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "uk-legislation"
          ],
          [
            {
              "$edn": "kw",
              "name": "ingested-class",
              "ns": "legal-source"
            },
            "all 3,267 UK Public General Acts 1801-2026, revised text; UKSI and devolved legislation not ingested"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "GBR"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "OGL v3.0"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "doc-literal"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "legislation.gov.uk"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2608041800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "sensor",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "sensor",
              "name": "uk-legislation-sensor"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "ingested"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.legislation.gov.uk"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "doc-literal"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "w1"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "dataset",
              "ns": "legal-source"
            },
            "etzhayyim/gov.govinfo.bulkdata"
          ],
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "us-govinfo"
          ],
          [
            {
              "$edn": "kw",
              "name": "ingested-class",
              "ns": "legal-source"
            },
            "119th Congress: all 18,052 measures with status records and bill-version full text, plus 102 enacted public laws; earlier congresses not ingested"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "USA"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public domain"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "17 U.S.C. §105 places works of the US federal government outside copyright; govinfo publishes these collections specifically for bulk reuse"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "govinfo.gov bulkdata (BILLSTATUS / BILLS / PLAW)"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2608041800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "ingested"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.govinfo.gov/bulkdata"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "w1"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "gazette"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "us-federal-register"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "USA"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public domain"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "Federal Register"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.federalregister.gov"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "case"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "us-caselaw-access-project"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "USA"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "Caselaw Access Project"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://case.law"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "case"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "us-courtlistener"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "USA"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public domain (US federal court records)"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "17 U.S.C. §105 — works of the U.S. federal government, including federal court opinions, are not subject to copyright protection"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "CourtListener"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.courtlistener.com"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "case"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "us-recap-pacer"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "USA"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public domain (US federal court records)"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "17 U.S.C. §105 — federal court records are public domain; PACER's per-page access fee is a distinct access cost, not a copyright restriction"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "RECAP/PACER bulk"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "case"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "uk-find-case-law"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "GBR"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "Find Case Law (The National Archives)"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://caselaw.nationalarchives.gov.uk"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "case"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "hanrei-court-code",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "CJEU"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "eu-cjeu"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "EU"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "supranational"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "CJEU case law"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://curia.europa.eu"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "case"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "jp-courts"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public domain (Japan Copyright Act Art. 13)"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "Japan Copyright Act (著作権法) Art. 13 excludes laws, notices, and court judgments from copyright protection"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "裁判所 判例 (courts.go.jp)"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "hanrei-claude-md"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.courts.go.jp/app/hanrei_jp/search1"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "doc-literal"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "gazette"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "jp-kanpo"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public domain (Japan Copyright Act Art. 13)"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "Japan Copyright Act Art. 13 excludes official notices published in the Official Gazette from copyright protection"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "官報 (Official Gazette)"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "hanrei-claude-md"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://kanpou.npb.go.jp"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "doc-literal"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "case"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "ca-canlii"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "CAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "b"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "CanLII"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.canlii.org"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "case"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "au-austlii"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "AUS"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "b"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "AustLII"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.austlii.edu.au"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "case"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "hanrei-court-code",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "ECHR"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "coe-hudoc"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "COE"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "supranational"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "reuse permitted with attribution (Council of Europe copyright policy)"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "Council of Europe copyright policy permits non-commercial reproduction of HUDOC case-law with source attribution; not unrestricted public domain"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "b"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "HUDOC / ECHR"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://hudoc.echr.coe.int"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "treaty"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "un-treaty-collection"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "UN"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "supranational"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "UN Treaty Collection"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://treaties.un.org"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "treaty"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "un-uncitral"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "UN"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "supranational"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "reuse permitted with attribution (UN copyright policy)"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "UN copyright policy (ST/AI/189 and successors) permits non-commercial reuse of UN documents with attribution; the UN retains copyright"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "b"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "UNCITRAL"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://uncitral.un.org"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "treaty"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "un-wipo-lex"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "UN"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "supranational"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "reuse permitted for informational purposes (WIPO copyright policy)"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "WIPO retains copyright on WIPO Lex content; the database is provided for public informational reuse, not under an open license"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "b"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "WIPO Lex"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://wipolex.wipo.int"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "treaty"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "un-hague-hcch"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "UN"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "supranational"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "reuse permitted with attribution (HCCH copyright policy)"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "Adopted treaty texts are generally freely reproducible; HCCH's own database/commentary content follows standard intergovernmental-body reuse terms, not unrestricted public domain"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "b"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "Hague Conference on Private International Law (HCCH)"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.hcch.net"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "case"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "hanrei-court-code",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "ICC"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "intl-icc-documents"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "ICC"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "international-court"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public court records; reuse terms not fully open-licensed"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "ICC judicial records are public, but as an international organization the Court is not covered by any national public-domain-for-government-works statute; no verified open license was found"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "b"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "International Criminal Court documents"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.icc-cpi.int"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "gazette"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "de-bundesgesetzblatt"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "DEU"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public domain (amtliche Werke)"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "German Copyright Act (UrhG) §5 excludes official works (amtliche Werke) — laws, decrees, and official notices — from copyright protection"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "Bundesgesetzblatt"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.recht.bund.de"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "fr-legifrance"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "FRA"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "Étalab"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "doc-literal"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "Légifrance (Étalab)"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.legifrance.gouv.fr"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "it-normattiva"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "ITA"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public domain (atti ufficiali dello Stato)"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "Italian Copyright Law (Legge 633/1941) Art. 5 excludes official texts of laws and decrees from copyright protection"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "Normattiva"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.normattiva.it"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "kr-law-go-kr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "KOR"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public domain (statutes excluded from copyright)"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "Korean Copyright Act (저작권법) Art. 7 excludes statutes, ordinances, treaties, and court judgments from copyright protection"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "Korean Law Information Center (국가법령정보센터)"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.law.go.kr"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "case"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "in-indiankanoon"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "IND"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "b"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "Indian Kanoon"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://indiankanoon.org"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "br-senado"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "BRA"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public domain (official texts of laws)"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "Brazilian Copyright Law (Lei 9.610/98) Art. 8 excludes official texts of laws, decrees, and regulations from copyright protection"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "Brazilian Federal Senate (legislation)"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.senado.leg.br"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "case"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "br-stj"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "BRA"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public domain (official texts of judicial decisions)"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "Brazilian Copyright Law (Lei 9.610/98) Art. 8 excludes official texts of judicial decisions from copyright protection"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "Superior Tribunal de Justiça (STJ)"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.stj.jus.br"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "statute"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "cn-npc-statutes"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "CHN"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public domain (laws/regulations excluded from copyright)"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "PRC Copyright Law Art. 5 excludes laws, regulations, and official documents of state organs from copyright protection — this is a pure copyright-law determination, independent of and does not resolve the governance scrutiny flag below"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "a"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "NPC statutes"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "adr-2605262800"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "scrutiny",
              "ns": "legal-source"
            },
            "Charter Rider §2(g) state-aligned scrutiny; ingested as authoritative-source-of-record but flagged for non-substitution doctrine"
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "http://www.npc.gov.cn/"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "doc-literal"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "case"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "hanrei-court-code",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "ICJ"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "intl-icj"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "ICJ"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "international-court"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public judgments; reuse terms not fully open-licensed"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "The ICJ is the UN's principal judicial organ; judgments are public but not covered by a national public-domain carve-out, and no verified open license was found"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "b"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "International Court of Justice"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "hanrei-actor-manifest"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.icj-cij.org"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "case"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "hanrei-court-code",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "IACHR"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "intl-iachr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "IACHR"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "international-court"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public judgments; reuse terms not fully open-licensed"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "Judgments are public via the Court's own site; no verified open license was found"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "b"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "Inter-American Court of Human Rights"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "hanrei-actor-manifest"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.corteidh.or.cr"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "case"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "hanrei-court-code",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "ACHPR"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "intl-achpr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "ACHPR"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "international-court"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public judgments; reuse terms not fully open-licensed"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "Judgments are public via the Court's own site; no verified open license was found"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "b"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "African Court on Human and Peoples' Rights"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "hanrei-actor-manifest"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.african-court.org"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "case"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "hanrei-court-code",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "ITLOS"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "intl-itlos"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "ITLOS"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "international-court"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public judgments; reuse terms not fully open-licensed"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "Judgments are public via the Tribunal's own site; no verified open license was found"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "b"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "International Tribunal for the Law of the Sea"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "hanrei-actor-manifest"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.itlos.org"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "family",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "legal.family",
              "name": "case"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "hanrei-court-code",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "WTOAB"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legal-source"
            },
            "intl-wto-appellate-body"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legal-source"
            },
            "WTOAB"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction-kind",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "international-court"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license",
              "ns": "legal-source"
            },
            "public reports; reuse terms not fully open-licensed"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-basis",
              "ns": "legal-source"
            },
            "Dispute-settlement reports are public via the WTO's own site; no verified open license was found"
          ],
          [
            {
              "$edn": "kw",
              "name": "license-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "general-legal-knowledge"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "license-tier",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "tier",
              "name": "b"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legal-source"
            },
            "WTO Appellate Body"
          ],
          [
            {
              "$edn": "kw",
              "name": "provenance-doc",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "doc",
              "name": "hanrei-actor-manifest"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "status",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "status",
              "name": "cataloged"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "url",
              "ns": "legal-source"
            },
            "https://www.wto.org"
          ],
          [
            {
              "$edn": "kw",
              "name": "url-provenance",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "name": "well-known-domain"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "wave",
              "ns": "legal-source"
            },
            {
              "$edn": "kw",
              "ns": "wave",
              "name": "future"
            }
          ]
        ],
        "defaultNs": "legal-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-ago"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "AGO"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of Angola"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parlamento.ao/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.ago.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1969479"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-alb"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "ALB"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Albania"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://parlament.al"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.alb.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1135960"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-and"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "AND"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "General Council of Andorra"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.consellgeneral.ad"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.and.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q24824"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-are"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "ARE"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Federal National Council"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://uaecabinet.ae/en/federal-supreme-council"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.are.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q5440456"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-arg"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Argentine National Congress"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.congreso.gob.ar/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.arg.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q646190"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-arm"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "ARM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of Armenia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://parliament.am"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.arm.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1337463"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-atg"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "ATG"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Antigua and Barbuda"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://parliament.gov.ag/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.atg.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1280751"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-aus"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "AUS"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Australia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.aph.gov.au/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.aus.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q382118"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-aut"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "AUT"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Austrian Parliament"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parlament.gv.at/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.aut.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q4817650"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-aze"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "AZE"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of Azerbaijan"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://meclis.gov.az"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.aze.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q330600"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-bdi"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "BDI"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Burundi"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://assemblee.bi/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.bdi.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q7138930"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-bel"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "BEL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Belgian Federal Parliament"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.fed-parl.be/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.bel.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1137059"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-ben"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "BEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://assemblee-nationale.bj/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.ben.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1969527"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-bfa"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "BFA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of Burkina Faso"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.assembleenationale.bf"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.bfa.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q619238"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-bgd"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "BGD"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Jatiya Sangsad"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.gov.bd/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.bgd.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1684080"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-bgr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "BGR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of Bulgaria"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.bg"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.bgr.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q639704"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-bhr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "BHR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of Bahrain"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.nuwab.bh/en/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.bhr.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q3242616"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-bhs"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "BHS"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of The Bahamas"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://bahamasparliament.org/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.bhs.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1572486"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-bih"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "BIH"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliamentary Assembly of Bosnia and Herzegovina"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parlament.ba/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.bih.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q2604031"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-blr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "BLR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of the Republic of Belarus"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.house.gov.by/en/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.blr.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1798607"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-blz"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "BLZ"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.nationalassembly.gov.bz/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.blz.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1965042"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-bol"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "BOL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Plurinational Legislative Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://diputados.gob.bo/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.bol.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1968458"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-bra"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "BRA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Congress of Brazil"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.congressonacional.leg.br/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.bra.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q949699"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-brb"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "BRB"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Barbados"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.barbadosparliament.com/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.brb.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q2565909"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-brn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "BRN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Legislative Council of Brunei"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.councils.gov.bn/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.brn.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q2396996"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-btn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "BTN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Bhutan"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://parliament.bt/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.btn.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q2080399"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-bwa"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "BWA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of Botswana"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parliament.gov.bw/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.bwa.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q859658"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-caf"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "CAF"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.assembleenationale-rca.cf/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.caf.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1577158"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-can"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "CAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Canada"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://parl.ca"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.can.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q475689"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-che"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "CHE"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Federal Assembly of Switzerland"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parlament.ch"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.che.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q684719"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-chl"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "CHL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Congress of Chile"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.congreso.cl/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.chl.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1968468"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-chn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "CHN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National People's Congress"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.npc.gov.cn/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.chn.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q19211"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-civ"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "CIV"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Ivory Coast"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.assnat.ci/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.civ.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q27881072"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-cmr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "CMR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Cameroon"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.assnat.cm/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.cmr.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q25039919"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-cod"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "COD"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of the Democratic Republic of the Congo"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://assembleenationale.cd/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.cod.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q282928"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-cog"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "COG"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of the Republic of the Congo"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.assemblee-nationale.cg/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.cog.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q4345421"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-col"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "COL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Congress of Colombia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.camara.gov.co/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.col.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1284236"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-com"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "COM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Assembly of the Union of the Comoros"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.com.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1573424"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-cpv"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "CPV"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of Cape Verde"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parlamento.cv/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.cpv.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1718790"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-cri"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "CRI"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Legislative Assembly of Costa Rica"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.asamblea.go.cr"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.cri.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1386962"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-cub"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "CUB"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of People's Power"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parlamentocubano.gob.cu/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.cub.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q720753"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-cyp"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "CYP"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "House of Representatives"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.cy/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.cyp.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1112381"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-cze"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "CZE"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of the Czech Republic"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.psp.cz/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.cze.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q2347172"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-deu"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "DEU"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Bundesrat"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.bundesrat.de/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.deu.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q146138"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-dji"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "DJI"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.assemblee-nationale.dj"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.dji.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1139363"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-dma"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "DMA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "House of Assembly of Dominica"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://houseofassembly.gov.dm/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.dma.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1297237"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-dom"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "DOM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Congress of the Dominican Republic"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.camaradediputados.gob.do/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.dom.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q595411"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-dza"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "DZA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Algeria"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.apn-dz.org"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.dza.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q3142337"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-ecu"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "ECU"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.asambleanacional.gob.ec/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.ecu.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1319595"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-egy"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "EGY"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Egypt"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.gov.eg/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.egy.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q2584535"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-esp"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "ESP"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Cortes Generales"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.cortesgenerales.es/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.esp.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q219692"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-est"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "EST"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Riigikogu"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.riigikogu.ee/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.est.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q217799"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-eth"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "ETH"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Federal Parliamentary Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.hopr.gov.et/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.eth.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q257899"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-fin"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "FIN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Finland"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.eduskunta.fi/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.fin.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q643412"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-fji"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "FJI"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Fiji"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parliament.gov.fj/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.fji.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q4345425"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-fra"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "FRA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "French Parliament"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parlement.fr"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.fra.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q632552"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-fsm"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "FSM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Congress of the Federated States of Micronesia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://cfsm.gov.fm/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.fsm.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1287548"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-gab"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "GAB"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Gabon"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.assemblee-nationale.ga/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.gab.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q4345413"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-gbr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "GBR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of the United Kingdom"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.uk/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.gbr.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q11010"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-geo"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "GEO"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Georgia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://parliament.ge/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.geo.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1417210"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-gha"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "GHA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Ghana"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parliament.gh"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.gha.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1807513"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-gin"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "GIN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://cnt.gov.gn/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.gin.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1853235"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-gmb"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "GMB"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of The Gambia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.assembly.gm/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.gmb.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1427127"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-gnb"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "GNB"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National People's Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parlamento.gw/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.gnb.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q740533"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-gnq"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "GNQ"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Equatorial Guinea"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://senado-gq.org/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.gnq.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q16878152"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-grc"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "GRC"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Hellenic Parliament"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.hellenicparliament.gr"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.grc.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q477089"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-grd"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "GRD"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Grenada"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://grenadaparliament.gd/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.grd.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1253647"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-gtm"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "GTM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Congress of the Republic of Guatemala"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://congreso.gob.gt"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.gtm.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1136026"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-guy"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "GUY"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://parliament.gov.gy/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.guy.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1512579"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-hnd"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "HND"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Congress of Honduras"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.congresonacional.hn/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.hnd.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1415847"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-hrv"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "HRV"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Croatia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.sabor.hr"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.hrv.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q371576"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-hti"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "HTI"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Haiti"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.leparlementhaitien.info/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.hti.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q742110"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-hun"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "HUN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parlament.hu/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.hun.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q648716"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-idn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "IDN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "People's Consultative Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://mpr.go.id/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.idn.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q818711"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-ind"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "IND"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of India"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://sansad.in/poi"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.ind.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q695252"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-irl"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "IRL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Oireachtas"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.oireachtas.ie"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.irl.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q129821"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-irn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "IRN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Islamic Consultative Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://rc.majlis.ir/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.irn.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q378605"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-irq"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "IRQ"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Council of Representatives of Iraq"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.iq/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.irq.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1973075"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-isl"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "ISL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Althing"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://althingi.is"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.isl.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q131279"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-isr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "ISR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "The Knesset"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://main.knesset.gov.il"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.isr.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q133396"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-ita"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "ITA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Italian Parliament"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parlamento.it/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.ita.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1117578"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-jam"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "JAM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Jamaica"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://japarliament.gov.jm"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.jam.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q122635"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-jor"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "JOR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Jordan"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parliament.jo"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.jor.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q820697"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-jpn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Diet"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.sangiin.go.jp/eng/index.htm"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.jpn.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q202384"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-ken"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "KEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Kenya"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parliament.go.ke/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.ken.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q14468380"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-kgz"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "KGZ"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Supreme Council"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.kenesh.kg/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.kgz.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q578193"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-khm"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "KHM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Cambodia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.nac.org.kh/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.khm.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1320418"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-kir"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "KIR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "House of Assembly of Kiribati"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parliament.gov.ki/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.kir.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1281107"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-kna"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "KNA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.gov.kn/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.kna.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q654504"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-kor"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "KOR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://assembly.go.kr/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.kor.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q494162"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-kwt"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "KWT"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of Kuwait"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://kna.kw/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.kwt.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1139228"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-lao"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "LAO"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.na.gov.la/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.lao.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1188525"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-lbn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "LBN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Lebanon"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.lp.gov.lb/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.lbn.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1422275"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-lbr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "LBR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Legislature of Liberia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.liberialegislature.org/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.lbr.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q4345418"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-lby"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "LBY"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "House of Representatives"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://parliament.ly"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.lby.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q17443556"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-lca"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "LCA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Saint Lucia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://parliament.govt.lc/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.lca.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1563736"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-lie"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "LIE"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Landtag of Liechtenstein"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.landtag.li/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.lie.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1149644"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-lka"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "LKA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Sri Lanka"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parliament.lk/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.lka.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1450753"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-lso"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "LSO"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Lesotho"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://parliament.ls/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.lso.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q4345419"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-ltu"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "LTU"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Seimas"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.lrs.lt/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.ltu.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q374152"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-lux"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "LUX"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Chamber of Deputies"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.chd.lu/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.lux.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q517449"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-lva"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "LVA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Saeima"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.saeima.lv/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.lva.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q822919"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-mar"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "MAR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Morocco"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parlement.ma/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.mar.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q3004884"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-mco"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "MCO"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Council"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.conseil-national.mc/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.mco.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1127198"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-mda"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "MDA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of the Republic of Moldova"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://parlament.md/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.mda.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q555809"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-mdg"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "MDG"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Madagascar"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://assemblee-nationale.mg/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.mdg.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q3919000"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-mdv"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "MDV"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "People's Majlis"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://majlis.gov.mv/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.mdv.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q650066"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-mex"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "MEX"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Congress of the Union"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.diputados.gob.mx/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.mex.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1484825"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-mhl"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "MHL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Legislature of the Marshall Islands"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://rmiparliament.org/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.mhl.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1280186"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-mkd"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "MKD"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Assembly of North Macedonia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.sobranie.mk/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.mkd.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1258164"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-mlt"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "MLT"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Malta"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parlament.mt/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.mlt.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1817866"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-mmr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "MMR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Assembly of the Union"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.pyithuhluttaw.gov.mm/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.mmr.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q3363019"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-mne"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "MNE"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Montenegro"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.skupstina.me/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.mne.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1579497"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-mng"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "MNG"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "State Great Khural"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.mn/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.mng.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1544714"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-moz"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "MOZ"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Assembly of the Republic"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parlamento.mz/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.moz.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1848595"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-mrt"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "MRT"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://assembleenationale.mr/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.mrt.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1138935"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-mus"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "MUS"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of Mauritius"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://mauritiusassembly.govmu.org/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.mus.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1854129"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-mwi"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "MWI"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parliament.gov.mw/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.mwi.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1577811"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-mys"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "MYS"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Malaysia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parlimen.gov.my/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.mys.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q2986392"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-nam"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "NAM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Namibia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.na/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.nam.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q4167580"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-nga"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "NGA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of Nigeria"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://nass.gov.ng/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.nga.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q2635070"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-nic"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "NIC"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Asamblea Nacional de Nicaragua"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.asamblea.gob.ni/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.nic.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1969591"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-nor"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "NOR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Stortinget"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://stortinget.no"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.nor.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q109016"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-npl"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "NPL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Nepal"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.gov.np/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.npl.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q3896143"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-nru"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "NRU"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Nauru"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://naurugov.nr/parliament-of-nauru.aspx"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.nru.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1972029"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-nzl"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "NZL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "New Zealand Parliament"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.nz/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.nzl.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1520966"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-omn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "OMN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Council of Oman"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.shura.om/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.omn.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q5176472"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-pak"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "PAK"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Pakistan"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.na.gov.pk/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.pak.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q2665089"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-pan"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "PAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of Panama"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.asamblea.gob.pa"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.pan.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1368588"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-per"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "PER"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Congress of the Republic of Peru"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.congreso.gob.pe/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.per.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1357543"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-phl"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "PHL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Congress of the Philippines"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.congress.gov.ph/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.phl.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1542985"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-plw"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "PLW"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Palau National Congress"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.palauoek.com/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.plw.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1384462"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-png"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "PNG"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Parliament of Papua New Guinea"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parliament.gov.pg"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.png.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q24563"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-pol"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "POL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Poland"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.sejm.gov.pl/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.pol.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q2102558"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-prk"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "PRK"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Supreme People's Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.prk.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q714698"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-prt"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "PRT"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Assembly of the Republic"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parlamento.pt/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.prt.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q740564"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-pry"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "PRY"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Congress of Paraguay"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.congreso.gov.py/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.pry.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q2511660"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-qat"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "QAT"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Consultative Assembly of Qatar"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.shura.qa/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.qat.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q818691"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-rou"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "ROU"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Romania"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parlament.ro/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.rou.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1813360"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-rus"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "RUS"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Federal Assembly of the Russian Federation"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.gov.ru/main/page7.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.rus.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q457869"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-rwa"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "RWA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Rwanda"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.gov.rw/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.rwa.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q4162795"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-sau"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SAU"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Shura Council (Saudi Arabia)"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.shura.gov.sa/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.sau.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q62399316"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-sdn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SDN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.sdn.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q4902948"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-sen"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.assemblee-nationale.sn"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.sen.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1853640"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-sgp"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SGP"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Singapore"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.gov.sg/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.sgp.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1517231"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-slb"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SLB"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Parliament of Solomon Islands"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parliament.gov.sb/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.slb.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q727851"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-sle"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SLE"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Sierra Leone"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.gov.sl/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.sle.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1138130"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-slv"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SLV"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Legislative Assembly of El Salvador"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.asamblea.gob.sv"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.slv.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1812873"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-smr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SMR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Grand and General Council"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.consigliograndeegenerale.sm/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.smr.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q817979"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-som"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SOM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Federal Parliament of Somalia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parliament.gov.so/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.som.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q176597"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-srb"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SRB"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of Serbia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parlament.gov.rs/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.srb.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q920222"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-ssd"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SSD"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Legislature of South Sudan"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://nla.gov.ss/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.ssd.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q5018721"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-stp"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "STP"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Asamblea Nacional de Santo Tomé y Príncipe"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parlamento.st"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.stp.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1267064"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-sur"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SUR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.dna.sr/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.sur.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1760847"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-svk"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SVK"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Council of the Slovak Republic"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.nrsr.sk"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.svk.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1139204"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-svn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SVN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Slovenian Parliament"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.dz-rs.si/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.svn.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1288169"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-swe"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SWE"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Sweden"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.riksdagen.se"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.swe.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q272930"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-swz"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SWZ"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Eswatini"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.gov.sz/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.swz.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q7138942"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-syc"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SYC"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.nationalassembly.sc/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.syc.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q676484"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-syr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "SYR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "People's Assembly of Syria"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parliament.gov.sy"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.syr.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1372196"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-tcd"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "TCD"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.assemblee-nationale.td/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.tcd.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1599346"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-tgo"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "TGO"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.assemblee-nationale.tg"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.tgo.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1969578"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-tha"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "THA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of Thailand"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.parliament.go.th/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.tha.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1368318"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-tjk"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "TJK"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Supreme Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://parlament.tj/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.tjk.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q2011165"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-tkm"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "TKM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Council of Turkmenistan"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://mejlis.gov.tm/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.tkm.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q106506537"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-tls"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "TLS"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Parliament"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parlamento.tl/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.tls.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q680806"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-ton"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "TON"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Legislative Assembly of Tonga"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://parliament.gov.to/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.ton.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1287831"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-tto"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "TTO"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Trinidad and Tobago"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://www.ttparliament.org/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.tto.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q7138943"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-tun"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "TUN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Assembly of the Representatives of the People"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://arp.tn/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.tun.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q18342090"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-tur"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "TUR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Grand National Assembly of Turkey"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.tbmm.gov.tr/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.tur.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q274918"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-tuv"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "TUV"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Tuvalu"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://parliament.gov.tv/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.tuv.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q897278"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-tza"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "TZA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.go.tz/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.tza.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1138299"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-uga"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "UGA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Uganda"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.go.ug/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.uga.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q2052850"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-ukr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "UKR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Verkhovna Rada"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://rada.gov.ua"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.ukr.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q176296"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-ury"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "URY"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "General Assembly of Uruguay"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://parlamento.gub.uy/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.ury.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1501988"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-usa"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "USA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "United States Congress"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.congress.gov"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.usa.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q11268"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-uzb"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "UZB"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Oliy Majlis"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://parliament.gov.uz/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.uzb.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1583318"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-vct"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "VCT"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "House of Assembly of Saint Vincent and the Grenadines"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://assembly.gov.vc/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.vct.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1138357"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-ven"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "VEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://asambleanacionalvenezuela.org"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.ven.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1585014"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-vnm"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "VNM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly of Vietnam"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://quochoi.vn/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.vnm.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1765001"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-vut"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "VUT"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Vanuatu"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://parliament.gov.vu/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.vut.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q764201"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-wsm"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "WSM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Legislative Assembly of Samoa"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.palemene.ws"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.wsm.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1269555"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-yem"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "YEM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Yemen"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "http://yemenparliament.gov.ye/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.yem.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q34665845"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-zaf"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "ZAF"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of South Africa"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.gov.za/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.zaf.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q2185780"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-zmb"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "ZMB"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "National Assembly"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parliament.gov.zm/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.zmb.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q1784088"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "legislature"
            },
            "legislature-zwe"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "legislature"
            },
            "ZWE"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "legislature"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "legislature"
            },
            "Parliament of Zimbabwe"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "legislature"
            },
            "https://www.parlzim.gov.zw/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "legislature"
            },
            "gov.zwe.legislature"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "legislature"
            },
            "Q2083905"
          ]
        ],
        "defaultNs": "legislature"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-afg"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "AFG"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Afghan Supreme Court"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://supremecourt.gov.af/en"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.afg.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q8561"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-alb"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "ALB"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Albania"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.gjykataelarte.gov.al/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.alb.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644871"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-arg"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Argentina"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.csjn.gov.ar/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.arg.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q3242421"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-aus"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "AUS"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of the Australian Capital Territory"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.courts.act.gov.au/supreme"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.aus.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7645004"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-aut"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "AUT"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Justice"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.ogh.gv.at/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.aut.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q876935"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-aze"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "AZE"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Azerbaijan"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.supremecourt.gov.az"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.aze.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q12836513"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-bdi"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "BDI"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Burundi"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.bdi.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q137095"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-bel"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "BEL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Belgian Court of Cassation"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://cass.be/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.bel.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q1230309"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-ben"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "BEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Benin"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.coursupreme.bj/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.ben.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q3001098"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-bgd"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "BGD"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Bangladesh"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.supremecourt.gov.bd"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.bgd.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q3346963"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-bgr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "BGR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Cassation of Bulgaria"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.vks.bg"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.bgr.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644888"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-bhr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "BHR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Cassation Court"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.moj.gov.bh/en"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.bhr.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q125496459"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-bhs"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "BHS"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of the Bahamas"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.court.gov.bs"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.bhs.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7645002"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-bih"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "BIH"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Court of Bosnia and Herzegovina"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://sudbih.gov.ba"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.bih.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q113567"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-blr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "BLR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Belarus"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.supcourt.by/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.blr.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q3001108"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-blz"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "BLZ"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Belize"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://judiciary.bz/supreme-court/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.blz.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644879"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-bol"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "BOL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Bolivia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://tsj.bo/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.bol.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q2999600"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-bra"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "BRA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Federal Court"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://portal.stf.jus.br/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.bra.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q519138"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-brb"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "BRB"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Judicature"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.lawcourts.gov.bb/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.brb.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644922"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-brn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "BRN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Brunei Darussalam"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.judiciary.gov.bn/supreme-court/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.brn.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q85804255"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-btn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "BTN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Bhutan"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.judiciary.gov.bt/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.btn.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644880"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-can"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "CAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Canada"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.scc-csc.gc.ca/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.can.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q196615"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-che"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "CHE"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Federal Supreme Court of Switzerland"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.bger.ch/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.che.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q676553"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-chl"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "CHL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Chile"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.poderjudicial.cl/modulos/TribunalesPais/TRI_corte_suprema.php?opc_menu=2&opc_item=1"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.chl.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q374398"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-chn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "CHN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme People's Court of the People's Republic of China"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://english.court.gov.cn/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.chn.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q691994"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-cmr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "CMR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Cameroon"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.coursupreme.cm/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.cmr.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q136989"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-cod"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "COD"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Constitutional Court of the Democratic Republic of the Congo"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://cour-constitutionnelle.cd/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.cod.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q3000938"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-col"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "COL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Justice of Colombia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.cortesuprema.gov.co/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.col.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q3001110"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-com"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "COM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of the Comoros"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.coursupremecomores.km/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.com.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q4109094"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-cpv"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "CPV"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Cabo Verde. Supremo Tribunal de Justiça"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.stj.cv/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.cpv.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q25440251"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-cri"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "CRI"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Justice of Costa Rica"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.poder-judicial.go.cr"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.cri.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644938"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-cub"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "CUB"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "People's Supreme Court of Cuba"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.tsp.gob.cu/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.cub.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644899"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-cyp"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "CYP"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "The Supreme Court of Cyprus"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.supremecourt.gov.cy/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.cyp.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q19201850"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-cze"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "CZE"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of the Czech Republic"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.nsoud.cz/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.cze.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7645005"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-deu"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "DEU"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Federal Constitutional Court"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.bundesverfassungsgericht.de/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.deu.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q56025"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-dji"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "DJI"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Djibouti"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://justice.gouv.dj/pages/DetailPages/54"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.dji.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q106938197"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-dom"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "DOM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of the Dominican Republic"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.poderjudicial.gob.do/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.dom.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q6136068"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-dza"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "DZA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Algeria"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.coursupreme.dz/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.dza.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q25462150"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-egy"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "EGY"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Constitutional Court of Egypt"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.sccourt.gov.eg/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.egy.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q2156821"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-esp"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "ESP"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Spain"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.poderjudicial.es/cgpj/es/Poder_Judicial/Tribunal_Supremo"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.esp.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q19746"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-est"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "EST"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Estonia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.riigikohus.ee/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.est.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q1514159"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-eth"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "ETH"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Federal Supreme Court of Ethiopia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.fsc.gov.et/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.eth.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q16117669"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-fin"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "FIN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Finland"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://korkeinoikeus.fi/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.fin.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q500459"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-fji"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "FJI"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Fiji"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://judiciary.gov.fj/courts/supreme-court/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.fji.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644836"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-fra"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "FRA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Conseil d'État"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.conseil-etat.fr"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.fra.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q769657"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-gbr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "GBR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of the United Kingdom"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://supremecourt.uk/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.gbr.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q1122261"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-geo"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "GEO"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Georgia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.supremecourt.ge"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.geo.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644905"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-gha"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "GHA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Ghana"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://judicial.gov.gh/index.php/the-supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.gha.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q1513611"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-gin"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "GIN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Guinea"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://coursupreme.org.gn/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.gin.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q4109088"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-gnb"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "GNB"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Guinea-Bissau"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.gnb.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q137379960"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-grc"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "GRC"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Court of Cassation"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.areiospagos.gr/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.grc.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q174932"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-gtm"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "GTM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Justice of Guatemala"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.oj.gob.gt/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.gtm.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q5789493"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-hnd"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "HND"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Honduras"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.poderjudicial.gob.hn/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.hnd.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644913"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-hrv"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "HRV"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Croatia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.vsrh.hr/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.hrv.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q6593628"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-hti"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "HTI"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Haiti"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://cspj.ht/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.hti.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q3001011"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-hun"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "HUN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Hungary"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://kuria-birosag.hu/hu/splashify-splash"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.hun.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q17511538"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-idn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "IDN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of the Republic of Indonesia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.mahkamahagung.go.id/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.idn.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q4200557"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-ind"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "IND"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of India"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://sci.gov.in"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.ind.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q213380"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-irl"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "IRL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Ireland"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.supremecourt.ie/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.irl.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q153617"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-irn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "IRN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Iran"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://divanealee.eadl.ir/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.irn.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q13107481"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-irq"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "IRQ"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Federal Supreme Court of Iraq"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://iraqfsc.iq/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.irq.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q3001100"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-isl"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "ISL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Iceland"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.haestirettur.is/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.isl.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q135356"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-isr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "ISR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Israeli Supreme Court"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://supreme.court.gov.il/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.isr.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q399798"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-ita"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "ITA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Cassation"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.cortedicassazione.it"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.ita.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q1135541"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-jpn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Japan"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.courts.go.jp/index.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.jpn.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q1142255"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-kaz"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "KAZ"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Kazakhstan"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://sud.gov.kz"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.kaz.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q4109099"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-ken"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "KEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Kenya"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.judiciary.go.ke/judiciary/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.ken.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q2368297"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-kgz"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "KGZ"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Kyrgyzstan"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.sot.kg/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.kgz.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q106498794"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-kor"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "KOR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Korea"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.scourt.go.kr/supreme/supreme.jsp"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.kor.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q623906"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-lbr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "LBR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Liberia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://judiciary.gov.lr/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.lbr.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q174776"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-lby"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "LBY"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Libya"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://alolya.gov.ly/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.lby.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q121546554"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-lie"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "LIE"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Liechtenstein"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.gerichte.li/die-gerichte/oberster-gerichtshof"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.lie.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q1277866"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-lka"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "LKA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Sri Lanka"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.supremecourt.lk/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.lka.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q1702908"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-ltu"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "LTU"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Lithuania"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.lat.lt/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.ltu.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q630332"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-lux"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "LUX"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "European Court of Justice"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://curia.europa.eu/jcms/jcms/Jo1_6308/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.lux.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q1518827"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-lva"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "LVA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Latvia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://at.gov.lv/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.lva.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q4109095"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-mar"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "MAR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Court of Cassation (Morocco)"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.courdecassation.ma/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.mar.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q3001004"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-mco"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "MCO"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Monaco"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.tribunal-supreme.mc/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.mco.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q2743465"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-mda"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "MDA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Justice of Moldova"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.csj.md/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.mda.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644941"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-mdv"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "MDV"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of the Maldives"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.supremecourt.gov.mv"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.mdv.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q24944325"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-mex"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "MEX"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Justice of the Nation"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.scjn.gob.mx/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.mex.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q130925"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-mhl"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "MHL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of the Marshall Islands"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://rmicourts.org/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.mhl.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q25350659"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-mkd"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "MKD"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of North Macedonia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.vsrm.mk"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.mkd.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q20565315"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-mli"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "MLI"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Mali"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://coursupreme.ml/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.mli.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q3001096"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-mmr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "MMR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Myanmar"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.unionsupremecourt.gov.mm/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.mmr.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q4120189"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-mne"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "MNE"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Montenegro"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://sudovi.me/vrhs/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.mne.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q119716607"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-mng"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "MNG"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Mongolia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.supremecourt.mn/en"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.mng.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644946"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-moz"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "MOZ"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Mozambique"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.ts.gov.mz/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.moz.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q5438742"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-mus"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "MUS"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Mauritius"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://supremecourt.govmu.org/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.mus.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644943"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-mys"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "MYS"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Federal Court of Malaysia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.kehakiman.gov.my"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.mys.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q5440171"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-nam"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "NAM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Namibia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.superiorcourts.org.na/supreme/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.nam.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q1408827"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-nga"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "NGA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Nigeria"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://supremecourt.gov.ng/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.nga.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q3509369"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-nic"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "NIC"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Justice of Nicaragua"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.poderjudicial.gob.ni/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.nic.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q65120545"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-nor"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "NOR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Norway"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.domstol.no/hoyesterett/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.nor.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q1574420"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-npl"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "NPL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Nepal"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.supremecourt.gov.np"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.npl.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644951"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-nru"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "NRU"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Nauru"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://naurujudiciary.gov.nr/supreme-court/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.nru.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644949"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-nzl"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "NZL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of New Zealand"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.courtsofnz.govt.nz/the-courts/supreme-court/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.nzl.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q1355832"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-pak"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "PAK"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Pakistan"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.pakistanpressfoundation.org/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.pak.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q2989473"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-pan"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "PAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Corte Suprema de Justicia de Panamá"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.organojudicial.gob.pa"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.pan.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q23723806"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-per"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "PER"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Peru"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.pj.gob.pe"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.per.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q5789494"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-phl"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "PHL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of the Philippines"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://sc.judiciary.gov.ph"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.phl.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q514212"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-plw"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "PLW"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Palau"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.palausupremecourt.net"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.plw.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644966"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-png"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "PNG"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Papua New Guinea"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.pngjudiciary.gov.pg/supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.png.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644964"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-pol"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "POL"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Poland"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.sn.pl"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.pol.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q600231"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-prk"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "PRK"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Central Court (North Korea)"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.prk.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q3178401"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-prt"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "PRT"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Portuguese Supreme Court of Justice"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.stj.pt/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.prt.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7232693"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-pry"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "PRY"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Paraguay"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.pj.gov.py/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.pry.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644969"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-qat"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "QAT"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Constitutional Court of Qatar"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.sjc.gov.qa/en"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.qat.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q12192494"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-rou"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "ROU"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "High Court of Cassation and Justice"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.scj.ro/monogr_en.asp"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.rou.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q5755230"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-rus"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "RUS"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Russia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.vsrf.ru"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.rus.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q2622450"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-rwa"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "RWA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Rwanda"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.judiciary.gov.rw/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.rwa.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644978"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-sau"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "SAU"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Saudi Arabia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.moj.gov.sa/English/Ministry/Courts/Pages/HighCourt.aspx"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.sau.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q20393621"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-sdn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "SDN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Sudan"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://sj.gov.sd/en"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.sdn.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644845"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-sen"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "SEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Court of Cassation"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.coursupreme.gouv.sn/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.sen.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q3001010"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-sgp"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "SGP"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Court of Appeal of Singapore"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.judiciary.gov.sg/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.sgp.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q14874268"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-sle"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "SLE"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Sierra Leone"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.judiciary.gov.sl/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.sle.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644980"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-slv"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "SLV"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of El Salvador"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.csj.gob.sv/idioma.html"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.slv.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644901"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-srb"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "SRB"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Republic of Serbia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.vk.sud.rs/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.srb.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q3608414"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-ssd"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "SSD"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "South Sudan Supreme Court"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://mojca.gov.ss/supreme-court/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.ssd.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7568581"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-stp"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "STP"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of São Tomé and Príncipe"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://stj.st/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.stp.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q3196789"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-sur"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "SUR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "High Court of Justice of Suriname"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://rechtspraak.sr/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.sur.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q2394876"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-svn"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "SVN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of the Republic of Slovenia"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.sodisce.si"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.svn.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q12040608"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-swe"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "SWE"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Sweden"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.domstol.se/hogsta-domstolen/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.swe.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q741421"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-syc"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "SYC"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Seychelles"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.judiciary.sc/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.syc.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q25245503"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-syr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "SYR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Constitutional Court of Syria"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.syr.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644818"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-tcd"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "TCD"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Constitutional Council of Chad"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://conseilconstitutionnel.td/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.tcd.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q5164289"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-tgo"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "TGO"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Togo"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.coursupremetogo.tg/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.tgo.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q125959623"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-tha"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "THA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Thailand"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.supremecourt.or.th/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.tha.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q6152383"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-tjk"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "TJK"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Tajikistan"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://egov.tj/site/sud-tjk?lang=en"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.tjk.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q21662238"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-tkm"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "TKM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Turkmenistan"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://court.gov.tm/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.tkm.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q51874774"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-ton"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "TON"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Privy Council of Tonga"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.justice.gov.to/supreme-court/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.ton.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q1253633"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-tur"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "TUR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Court of Cassation"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.yargitay.gov.tr/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.tur.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q598862"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-uga"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "UGA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Uganda"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://judiciary.go.ug/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.uga.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q2368307"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-ukr"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "UKR"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Ukraine"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://supreme.court.gov.ua"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.ukr.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q2274281"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-ury"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "URY"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Uruguay"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.poderjudicial.gub.uy/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.ury.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q6512554"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-usa"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "USA"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of the United States"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.supremecourt.gov/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.usa.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q11201"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-uzb"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "UZB"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Uzbekistan"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://sud.uz/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.uzb.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q6420384"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-ven"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "VEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Tribunal of Justice of Venezuela"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.tsj.gob.ve/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.ven.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q578438"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-vnm"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "VNM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme People's Court of Vietnam"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "http://www.toaan.gov.vn/portal/page/portal/tandtc"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.vnm.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q4120183"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-vut"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "VUT"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Vanuatu"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://courts.gov.vu/about-us/supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.vut.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644993"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-wsm"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "WSM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Samoa"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.mjca.gov.ws/our-courts/supreme-court/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.wsm.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q48804555"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-yem"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "YEM"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of the Republic"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://sc-yemen.com/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.yem.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q12192498"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-zaf"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "ZAF"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-03"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Constitutional Court of South Africa"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.concourt.org.za/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.zaf.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q1133886"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "court"
            },
            "court-zwe"
          ],
          [
            {
              "$edn": "kw",
              "name": "jurisdiction",
              "ns": "court"
            },
            "ZWE"
          ],
          [
            {
              "$edn": "kw",
              "name": "last-verified",
              "ns": "court"
            },
            "2026-06-04"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "court"
            },
            "Supreme Court of Zimbabwe"
          ],
          [
            {
              "$edn": "kw",
              "name": "official-url",
              "ns": "court"
            },
            "https://www.jsc.org.zw/"
          ],
          [
            {
              "$edn": "kw",
              "name": "ooyake-source-id",
              "ns": "court"
            },
            "gov.zwe.supreme-court"
          ],
          [
            {
              "$edn": "kw",
              "name": "wikidata",
              "ns": "court"
            },
            "Q7644999"
          ]
        ],
        "defaultNs": "court"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ACHPR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "international-court"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "African Court on Human and Peoples' Rights"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "AFG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Afghanistan"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "AGO"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Angola"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ALB"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Albania"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "AND"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Andorra"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ARE"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "United Arab Emirates"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ARG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Argentine Republic"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ARM"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Armenia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ATG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Antigua and Barbuda"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "AUS"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Commonwealth of Australia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "AUT"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Austria"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "AZE"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Azerbaijan"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "BDI"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Burundi"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "BEL"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Belgium"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "BEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Benin"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "BFA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Burkina Faso"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "BGD"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Bangladesh"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "BGR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Bulgaria"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "BHR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Bahrain"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "BHS"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "The Bahamas"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "BIH"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Bosnia and Herzegovina"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "BLR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Belarus"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "BLZ"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Belize"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "BOL"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Bolivia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "BRA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Federative Republic of Brazil"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "BRB"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Barbados"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "BRN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Brunei"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "BTN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Bhutan"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "BWA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Botswana"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "CAF"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Central African Republic"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "CAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Canada"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "CHE"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Switzerland"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "CHL"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Chile"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "CHN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "People's Republic of China"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "CIV"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Ivory Coast"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "CMR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Cameroon"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "COD"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Democratic Republic of the Congo"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "COE"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "supranational"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Council of Europe"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "COG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Republic of the Congo"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "COL"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Colombia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "COM"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Comoros"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "CPV"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Cape Verde"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "CRI"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Costa Rica"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "CUB"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Cuba"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "CYP"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Cyprus"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "CZE"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Czech Republic"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "DEU"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Federal Republic of Germany"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "DJI"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Djibouti"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "DMA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Dominica"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "DOM"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Dominican Republic"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "DZA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Algeria"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ECU"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Ecuador"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "EGY"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Egypt"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ESP"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Spain"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "EST"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Estonia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ETH"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Ethiopia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "EU"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "supranational"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "European Union"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "FIN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Finland"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "FJI"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Fiji"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "FRA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "French Republic"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "FSM"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Federated States of Micronesia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "GAB"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Gabon"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "GBR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "United Kingdom"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "GEO"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Georgia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "GHA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Ghana"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "GIN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Guinea"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "GMB"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "The Gambia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "GNB"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Guinea-Bissau"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "GNQ"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Equatorial Guinea"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "GRC"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Greece"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "GRD"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Grenada"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "GTM"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Guatemala"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "GUY"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Guyana"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "HND"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Honduras"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "HRV"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Croatia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "HTI"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Haiti"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "HUN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Hungary"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "IACHR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "international-court"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Inter-American Court of Human Rights"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ICC"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "international-court"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "International Criminal Court"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ICJ"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "international-court"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "International Court of Justice"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "IDN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Republic of Indonesia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "IND"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Republic of India"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "IRL"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Ireland"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "IRN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Iran"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "IRQ"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Iraq"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ISL"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Iceland"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ISR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Israel"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ITA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Italian Republic"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ITLOS"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "international-court"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "International Tribunal for the Law of the Sea"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "JAM"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Jamaica"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "JOR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Jordan"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "JPN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Japan"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "KAZ"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Kazakhstan"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "KEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Kenya"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "KGZ"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Kyrgyzstan"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "KHM"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Cambodia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "KIR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Kiribati"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "KNA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Saint Kitts and Nevis"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "KOR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Republic of Korea"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "KWT"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Kuwait"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "LAO"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Laos"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "LBN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Lebanon"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "LBR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Liberia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "LBY"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Libya"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "LCA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Saint Lucia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "LIE"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Liechtenstein"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "LKA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Sri Lanka"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "LSO"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Lesotho"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "LTU"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Lithuania"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "LUX"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Luxembourg"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "LVA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Latvia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MAR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Morocco"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MCO"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Monaco"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MDA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Moldova"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MDG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Madagascar"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MDV"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Maldives"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MEX"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "United Mexican States"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MHL"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Marshall Islands"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MKD"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "North Macedonia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MLI"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Mali"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MLT"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Malta"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MMR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Myanmar"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MNE"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Montenegro"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MNG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Mongolia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MOZ"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Mozambique"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MRT"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Mauritania"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MUS"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Mauritius"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MWI"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Malawi"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "MYS"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Malaysia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "NAM"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Namibia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "NGA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Nigeria"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "NIC"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Nicaragua"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "NOR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Norway"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "NPL"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Nepal"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "NRU"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Nauru"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "NZL"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "New Zealand"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "OMN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Oman"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "PAK"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Pakistan"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "PAN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Panama"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "PER"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Peru"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "PHL"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Philippines"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "PLW"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Palau"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "PNG"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Papua New Guinea"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "POL"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Poland"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "PRK"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "North Korea"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "PRT"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Portugal"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "PRY"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Paraguay"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "QAT"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Qatar"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ROU"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Romania"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "RUS"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Russian Federation"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "RWA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Rwanda"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SAU"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Kingdom of Saudi Arabia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SDN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Sudan"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Senegal"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SGP"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Singapore"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SLB"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Solomon Islands"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SLE"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Sierra Leone"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SLV"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "El Salvador"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SMR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "San Marino"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SOM"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Somalia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SRB"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Serbia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SSD"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "South Sudan"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "STP"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "São Tomé and Príncipe"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SUR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Suriname"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SVK"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Slovakia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SVN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Slovenia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SWE"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Sweden"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SWZ"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Eswatini"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SYC"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Seychelles"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "SYR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Syria"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "TCD"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Chad"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "TGO"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Togo"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "THA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Thailand"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "TJK"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Tajikistan"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "TKM"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Turkmenistan"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "TLS"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Timor-Leste"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "TON"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Tonga"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "TTO"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Trinidad and Tobago"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "TUN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Tunisia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "TUR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Republic of Türkiye"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "TUV"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Tuvalu"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "TZA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Tanzania"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "UGA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Uganda"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "UKR"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Ukraine"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "UN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "supranational"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "United Nations"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "URY"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Uruguay"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "USA"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "United States of America"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "UZB"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Uzbekistan"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "VCT"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Saint Vincent and the Grenadines"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "VEN"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Venezuela"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "VNM"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Vietnam"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "VUT"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Vanuatu"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "WSM"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Samoa"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "WTOAB"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "international-court"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "WTO Appellate Body"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "YEM"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Yemen"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ZAF"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Republic of South Africa"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ZMB"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Zambia"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "code",
              "ns": "jurisdiction"
            },
            "ZWE"
          ],
          [
            {
              "$edn": "kw",
              "name": "kind",
              "ns": "jurisdiction"
            },
            {
              "$edn": "kw",
              "name": "national"
            }
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "jurisdiction"
            },
            "Zimbabwe"
          ]
        ],
        "defaultNs": "jurisdiction"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "prohibited-source"
            },
            "prohibited-westlaw"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "prohibited-source"
            },
            "Westlaw"
          ],
          [
            {
              "$edn": "kw",
              "name": "reason",
              "ns": "prohibited-source"
            },
            "closed query-tracking infrastructure could expose member legal posture to a commercial party (Charter Rider §2(e) anti-gatekeeping + §2(c) covert-ops vendor concern)"
          ]
        ],
        "defaultNs": "prohibited-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "prohibited-source"
            },
            "prohibited-lexisnexis"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "prohibited-source"
            },
            "LexisNexis"
          ],
          [
            {
              "$edn": "kw",
              "name": "reason",
              "ns": "prohibited-source"
            },
            "closed query-tracking infrastructure could expose member legal posture to a commercial party (Charter Rider §2(e) anti-gatekeeping + §2(c) covert-ops vendor concern)"
          ]
        ],
        "defaultNs": "prohibited-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "prohibited-source"
            },
            "prohibited-bloomberg-law"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "prohibited-source"
            },
            "Bloomberg Law"
          ],
          [
            {
              "$edn": "kw",
              "name": "reason",
              "ns": "prohibited-source"
            },
            "closed query-tracking infrastructure could expose member legal posture to a commercial party (Charter Rider §2(e) anti-gatekeeping + §2(c) covert-ops vendor concern)"
          ]
        ],
        "defaultNs": "prohibited-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "prohibited-source"
            },
            "prohibited-wolters-kluwer"
          ],
          [
            {
              "$edn": "kw",
              "name": "name",
              "ns": "prohibited-source"
            },
            "Wolters Kluwer"
          ],
          [
            {
              "$edn": "kw",
              "name": "reason",
              "ns": "prohibited-source"
            },
            "closed query-tracking infrastructure could expose member legal posture to a commercial party (Charter Rider §2(e) anti-gatekeeping + §2(c) covert-ops vendor concern)"
          ]
        ],
        "defaultNs": "prohibited-source"
      },
      {
        "$edn": "map",
        "entries": [
          [
            {
              "$edn": "kw",
              "name": "as-of",
              "ns": "hanrei.coverage"
            },
            "2026-03-28"
          ],
          [
            {
              "$edn": "kw",
              "name": "id",
              "ns": "hanrei.coverage"
            },
            "hanrei-coverage-2026-03-28"
          ],
          [
            {
              "$edn": "kw",
              "name": "international-courts",
              "ns": "hanrei.coverage"
            },
            8
          ],
          [
            {
              "$edn": "kw",
              "name": "jp-court-dids",
              "ns": "hanrei.coverage"
            },
            6
          ],
          [
            {
              "$edn": "kw",
              "name": "legal-system-civil-law",
              "ns": "hanrei.coverage"
            },
            47
          ],
          [
            {
              "$edn": "kw",
              "name": "legal-system-common-law",
              "ns": "hanrei.coverage"
            },
            15
          ],
          [
            {
              "$edn": "kw",
              "name": "legal-system-islamic-law",
              "ns": "hanrei.coverage"
            },
            1
          ],
          [
            {
              "$edn": "kw",
              "name": "legal-system-mixed",
              "ns": "hanrei.coverage"
            },
            12
          ],
          [
            {
              "$edn": "kw",
              "name": "national-jurisdictions",
              "ns": "hanrei.coverage"
            },
            75
          ],
          [
            {
              "$edn": "kw",
              "name": "source-repo",
              "ns": "hanrei.coverage"
            },
            "etzhayyim/root 60-apps/etzhayyim-project-hanrei/AGENTS.md"
          ]
        ],
        "defaultNs": "hanrei.coverage"
      }
    ]
  }
] as const;
