// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: data/seed/legal-sources.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "data/seed/legal-sources.edn",
  "sourceSha256": "9b651509f34f7e64ac6cf2c54e5aa64f1457be38d709154ee46b5e2e68039757",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeedLegalSourcesRecord",
  "SeedLegalSourcesSourcesItem"
] as const;

export const EDN_KEY_MAPPING = [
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
    "ednKey": ":sources",
    "keyKind": "keyword",
    "localName": "sources",
    "osdkProperty": "sources",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SeedLegalSourcesRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#root",
      "sources": "[{\":legal-source/id\":\"us-usc\",\":legal-source/jurisdiction\":\"USA\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/statute\",\":legal-source/name\":\"US Code (Office of Law Revision Counsel)\",\":legal-source/url\":\"https://uscode.house.gov\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"public domain\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/license-provenance\":\":doc-literal\",\":legal-source/sensor\":\":sensor/us-usc-sensor\",\":legal-source/wave\":\":wave/w1\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/kotodama-py-legal-sensors-readme\"},{\":legal-source/id\":\"us-cfr\",\":legal-source/jurisdiction\":\"USA\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/statute\",\":legal-source/name\":\"Code of Federal Regulations (GPO)\",\":legal-source/url\":\"https://www.ecfr.gov\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"public domain\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/license-provenance\":\":doc-literal\",\":legal-source/sensor\":\":sensor/us-cfr-sensor\",\":legal-source/wave\":\":wave/w1\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/kotodama-py-legal-sensors-readme\"},{\":legal-source/id\":\"jp-egov\",\":legal-source/jurisdiction\":\"JPN\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/statute\",\":legal-source/name\":\"e-Gov 法令 API\",\":legal-source/url\":\"https://laws.e-gov.go.jp/api/1/\",\":legal-source/url-provenance\":\":doc-literal\",\":legal-source/license\":\"CC-BY 4.0\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/license-provenance\":\":doc-literal\",\":legal-source/sensor\":\":sensor/jp-egov-sensor\",\":legal-source/wave\":\":wave/w1\",\":legal-source/status\":\":status/ingested\",\":legal-source/dataset\":\"etzhayyim/jp.go.e-gov.elaws\",\":legal-source/ingested-class\":\"all 9,536 laws served by the e-Gov 法令API v2 (Constitution, Acts, Cabinet/Imperial Orders, Ministerial Ordinances, Rules)\",\":legal-source/provenance-doc\":\":doc/adr-2608041800\"},{\":legal-source/id\":\"eu-eurlex\",\":legal-source/jurisdiction\":\"EU\",\":legal-source/jurisdiction-kind\":\":supranational\",\":legal-source/family\":\":legal.family/statute\",\":legal-source/name\":\"EUR-Lex consolidated treaties + regulations + directives\",\":legal-source/url\":\"https://eur-lex.europa.eu\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"free reuse with citation\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/license-provenance\":\":doc-literal\",\":legal-source/sensor\":\":sensor/eu-eurlex-sensor\",\":legal-source/wave\":\":wave/w1\",\":legal-source/status\":\":status/ingested\",\":legal-source/dataset\":\"etzhayyim/eu.europa.eur-lex\",\":legal-source/ingested-class\":\"metadata + structural dependency edges for every act in force; FULL TEXT for directives in force only (1,114) -- regulations have edges but no text yet\",\":legal-source/provenance-doc\":\":doc/adr-2608041800\"},{\":legal-source/id\":\"uk-legislation\",\":legal-source/jurisdiction\":\"GBR\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/statute\",\":legal-source/name\":\"legislation.gov.uk\",\":legal-source/url\":\"https://www.legislation.gov.uk\",\":legal-source/url-provenance\":\":doc-literal\",\":legal-source/license\":\"OGL v3.0\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/license-provenance\":\":doc-literal\",\":legal-source/sensor\":\":sensor/uk-legislation-sensor\",\":legal-source/wave\":\":wave/w1\",\":legal-source/status\":\":status/ingested\",\":legal-source/dataset\":\"etzhayyim/uk.gov.legislation\",\":legal-source/ingested-class\":\"all 3,267 UK Public General Acts 1801-2026, revised text; UKSI and devolved legislation not ingested\",\":legal-source/provenance-doc\":\":doc/adr-2608041800\"},{\":legal-source/id\":\"us-govinfo\",\":legal-source/jurisdiction\":\"USA\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/statute\",\":legal-source/name\":\"govinfo.gov bulkdata (BILLSTATUS / BILLS / PLAW)\",\":legal-source/url\":\"https://www.govinfo.gov/bulkdata\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"public domain\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"17 U.S.C. §105 places works of the US federal government outside copyright; govinfo publishes these collections specifically for bulk reuse\",\":legal-source/wave\":\":wave/w1\",\":legal-source/status\":\":status/ingested\",\":legal-source/dataset\":\"etzhayyim/gov.govinfo.bulkdata\",\":legal-source/ingested-class\":\"119th Congress: all 18,052 measures with status records and bill-version full text, plus 102 enacted public laws; earlier congresses not ingested\",\":legal-source/provenance-doc\":\":doc/adr-2608041800\"},{\":legal-source/id\":\"us-federal-register\",\":legal-source/jurisdiction\":\"USA\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/gazette\",\":legal-source/name\":\"Federal Register\",\":legal-source/url\":\"https://www.federalregister.gov\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"public domain\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"us-caselaw-access-project\",\":legal-source/jurisdiction\":\"USA\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/case\",\":legal-source/name\":\"Caselaw Access Project\",\":legal-source/url\":\"https://case.law\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"us-courtlistener\",\":legal-source/jurisdiction\":\"USA\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/case\",\":legal-source/name\":\"CourtListener\",\":legal-source/url\":\"https://www.courtlistener.com\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"public domain (US federal court records)\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"17 U.S.C. §105 — works of the U.S. federal government, including federal court opinions, are not subject to copyright protection\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"us-recap-pacer\",\":legal-source/jurisdiction\":\"USA\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/case\",\":legal-source/name\":\"RECAP/PACER bulk\",\":legal-source/license\":\"public domain (US federal court records)\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"17 U.S.C. §105 — federal court records are public domain; PACER's per-page access fee is a distinct access cost, not a copyright restriction\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"uk-find-case-law\",\":legal-source/jurisdiction\":\"GBR\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/case\",\":legal-source/name\":\"Find Case Law (The National Archives)\",\":legal-source/url\":\"https://caselaw.nationalarchives.gov.uk\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"eu-cjeu\",\":legal-source/jurisdiction\":\"EU\",\":legal-source/jurisdiction-kind\":\":supranational\",\":legal-source/family\":\":legal.family/case\",\":legal-source/name\":\"CJEU case law\",\":legal-source/url\":\"https://curia.europa.eu\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/hanrei-court-code\":\":CJEU\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"jp-courts\",\":legal-source/jurisdiction\":\"JPN\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/case\",\":legal-source/name\":\"裁判所 判例 (courts.go.jp)\",\":legal-source/url\":\"https://www.courts.go.jp/app/hanrei_jp/search1\",\":legal-source/url-provenance\":\":doc-literal\",\":legal-source/license\":\"public domain (Japan Copyright Act Art. 13)\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"Japan Copyright Act (著作権法) Art. 13 excludes laws, notices, and court judgments from copyright protection\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/hanrei-claude-md\"},{\":legal-source/id\":\"jp-kanpo\",\":legal-source/jurisdiction\":\"JPN\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/gazette\",\":legal-source/name\":\"官報 (Official Gazette)\",\":legal-source/url\":\"https://kanpou.npb.go.jp\",\":legal-source/url-provenance\":\":doc-literal\",\":legal-source/license\":\"public domain (Japan Copyright Act Art. 13)\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"Japan Copyright Act Art. 13 excludes official notices published in the Official Gazette from copyright protection\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/hanrei-claude-md\"},{\":legal-source/id\":\"ca-canlii\",\":legal-source/jurisdiction\":\"CAN\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/case\",\":legal-source/name\":\"CanLII\",\":legal-source/url\":\"https://www.canlii.org\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license-tier\":\":tier/b\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"au-austlii\",\":legal-source/jurisdiction\":\"AUS\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/case\",\":legal-source/name\":\"AustLII\",\":legal-source/url\":\"https://www.austlii.edu.au\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license-tier\":\":tier/b\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"coe-hudoc\",\":legal-source/jurisdiction\":\"COE\",\":legal-source/jurisdiction-kind\":\":supranational\",\":legal-source/family\":\":legal.family/case\",\":legal-source/name\":\"HUDOC / ECHR\",\":legal-source/url\":\"https://hudoc.echr.coe.int\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"reuse permitted with attribution (Council of Europe copyright policy)\",\":legal-source/license-tier\":\":tier/b\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"Council of Europe copyright policy permits non-commercial reproduction of HUDOC case-law with source attribution; not unrestricted public domain\",\":legal-source/hanrei-court-code\":\":ECHR\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"un-treaty-collection\",\":legal-source/jurisdiction\":\"UN\",\":legal-source/jurisdiction-kind\":\":supranational\",\":legal-source/family\":\":legal.family/treaty\",\":legal-source/name\":\"UN Treaty Collection\",\":legal-source/url\":\"https://treaties.un.org\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"un-uncitral\",\":legal-source/jurisdiction\":\"UN\",\":legal-source/jurisdiction-kind\":\":supranational\",\":legal-source/family\":\":legal.family/treaty\",\":legal-source/name\":\"UNCITRAL\",\":legal-source/url\":\"https://uncitral.un.org\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"reuse permitted with attribution (UN copyright policy)\",\":legal-source/license-tier\":\":tier/b\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"UN copyright policy (ST/AI/189 and successors) permits non-commercial reuse of UN documents with attribution; the UN retains copyright\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"un-wipo-lex\",\":legal-source/jurisdiction\":\"UN\",\":legal-source/jurisdiction-kind\":\":supranational\",\":legal-source/family\":\":legal.family/treaty\",\":legal-source/name\":\"WIPO Lex\",\":legal-source/url\":\"https://wipolex.wipo.int\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"reuse permitted for informational purposes (WIPO copyright policy)\",\":legal-source/license-tier\":\":tier/b\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"WIPO retains copyright on WIPO Lex content; the database is provided for public informational reuse, not under an open license\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"un-hague-hcch\",\":legal-source/jurisdiction\":\"UN\",\":legal-source/jurisdiction-kind\":\":supranational\",\":legal-source/family\":\":legal.family/treaty\",\":legal-source/name\":\"Hague Conference on Private International Law (HCCH)\",\":legal-source/url\":\"https://www.hcch.net\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"reuse permitted with attribution (HCCH copyright policy)\",\":legal-source/license-tier\":\":tier/b\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"Adopted treaty texts are generally freely reproducible; HCCH's own database/commentary content follows standard intergovernmental-body reuse terms, not unrestricted public domain\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"intl-icc-documents\",\":legal-source/jurisdiction\":\"ICC\",\":legal-source/jurisdiction-kind\":\":international-court\",\":legal-source/family\":\":legal.family/case\",\":legal-source/name\":\"International Criminal Court documents\",\":legal-source/url\":\"https://www.icc-cpi.int\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"public court records; reuse terms not fully open-licensed\",\":legal-source/license-tier\":\":tier/b\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"ICC judicial records are public, but as an international organization the Court is not covered by any national public-domain-for-government-works statute; no verified open license was found\",\":legal-source/hanrei-court-code\":\":ICC\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"de-bundesgesetzblatt\",\":legal-source/jurisdiction\":\"DEU\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/gazette\",\":legal-source/name\":\"Bundesgesetzblatt\",\":legal-source/url\":\"https://www.recht.bund.de\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"public domain (amtliche Werke)\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"German Copyright Act (UrhG) §5 excludes official works (amtliche Werke) — laws, decrees, and official notices — from copyright protection\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"fr-legifrance\",\":legal-source/jurisdiction\":\"FRA\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/statute\",\":legal-source/name\":\"Légifrance (Étalab)\",\":legal-source/url\":\"https://www.legifrance.gouv.fr\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"Étalab\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/license-provenance\":\":doc-literal\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"it-normattiva\",\":legal-source/jurisdiction\":\"ITA\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/statute\",\":legal-source/name\":\"Normattiva\",\":legal-source/url\":\"https://www.normattiva.it\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"public domain (atti ufficiali dello Stato)\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"Italian Copyright Law (Legge 633/1941) Art. 5 excludes official texts of laws and decrees from copyright protection\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"kr-law-go-kr\",\":legal-source/jurisdiction\":\"KOR\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/statute\",\":legal-source/name\":\"Korean Law Information Center (국가법령정보센터)\",\":legal-source/url\":\"https://www.law.go.kr\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"public domain (statutes excluded from copyright)\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"Korean Copyright Act (저작권법) Art. 7 excludes statutes, ordinances, treaties, and court judgments from copyright protection\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"in-indiankanoon\",\":legal-source/jurisdiction\":\"IND\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/case\",\":legal-source/name\":\"Indian Kanoon\",\":legal-source/url\":\"https://indiankanoon.org\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license-tier\":\":tier/b\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"br-senado\",\":legal-source/jurisdiction\":\"BRA\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/statute\",\":legal-source/name\":\"Brazilian Federal Senate (legislation)\",\":legal-source/url\":\"https://www.senado.leg.br\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"public domain (official texts of laws)\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"Brazilian Copyright Law (Lei 9.610/98) Art. 8 excludes official texts of laws, decrees, and regulations from copyright protection\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"br-stj\",\":legal-source/jurisdiction\":\"BRA\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/case\",\":legal-source/name\":\"Superior Tribunal de Justiça (STJ)\",\":legal-source/url\":\"https://www.stj.jus.br\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"public domain (official texts of judicial decisions)\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"Brazilian Copyright Law (Lei 9.610/98) Art. 8 excludes official texts of judicial decisions from copyright protection\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\"},{\":legal-source/id\":\"cn-npc-statutes\",\":legal-source/jurisdiction\":\"CHN\",\":legal-source/jurisdiction-kind\":\":national\",\":legal-source/family\":\":legal.family/statute\",\":legal-source/name\":\"NPC statutes\",\":legal-source/url\":\"http://www.npc.gov.cn/\",\":legal-source/url-provenance\":\":doc-literal\",\":legal-source/license\":\"public domain (laws/regulations excluded from copyright)\",\":legal-source/license-tier\":\":tier/a\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"PRC Copyright Law Art. 5 excludes laws, regulations, and official documents of state organs from copyright protection — this is a pure copyright-law determination, independent of and does not resolve the governance scrutiny flag below\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/adr-2605262800\",\":legal-source/scrutiny\":\"Charter Rider §2(g) state-aligned scrutiny; ingested as authoritative-source-of-record but flagged for non-substitution doctrine\"},{\":legal-source/id\":\"intl-icj\",\":legal-source/jurisdiction\":\"ICJ\",\":legal-source/jurisdiction-kind\":\":international-court\",\":legal-source/family\":\":legal.family/case\",\":legal-source/name\":\"International Court of Justice\",\":legal-source/url\":\"https://www.icj-cij.org\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"public judgments; reuse terms not fully open-licensed\",\":legal-source/license-tier\":\":tier/b\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"The ICJ is the UN's principal judicial organ; judgments are public but not covered by a national public-domain carve-out, and no verified open license was found\",\":legal-source/hanrei-court-code\":\":ICJ\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/hanrei-actor-manifest\"},{\":legal-source/id\":\"intl-iachr\",\":legal-source/jurisdiction\":\"IACHR\",\":legal-source/jurisdiction-kind\":\":international-court\",\":legal-source/family\":\":legal.family/case\",\":legal-source/name\":\"Inter-American Court of Human Rights\",\":legal-source/url\":\"https://www.corteidh.or.cr\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"public judgments; reuse terms not fully open-licensed\",\":legal-source/license-tier\":\":tier/b\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"Judgments are public via the Court's own site; no verified open license was found\",\":legal-source/hanrei-court-code\":\":IACHR\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/hanrei-actor-manifest\"},{\":legal-source/id\":\"intl-achpr\",\":legal-source/jurisdiction\":\"ACHPR\",\":legal-source/jurisdiction-kind\":\":international-court\",\":legal-source/family\":\":legal.family/case\",\":legal-source/name\":\"African Court on Human and Peoples' Rights\",\":legal-source/url\":\"https://www.african-court.org\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"public judgments; reuse terms not fully open-licensed\",\":legal-source/license-tier\":\":tier/b\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"Judgments are public via the Court's own site; no verified open license was found\",\":legal-source/hanrei-court-code\":\":ACHPR\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/hanrei-actor-manifest\"},{\":legal-source/id\":\"intl-itlos\",\":legal-source/jurisdiction\":\"ITLOS\",\":legal-source/jurisdiction-kind\":\":international-court\",\":legal-source/family\":\":legal.family/case\",\":legal-source/name\":\"International Tribunal for the Law of the Sea\",\":legal-source/url\":\"https://www.itlos.org\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"public judgments; reuse terms not fully open-licensed\",\":legal-source/license-tier\":\":tier/b\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"Judgments are public via the Tribunal's own site; no verified open license was found\",\":legal-source/hanrei-court-code\":\":ITLOS\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/hanrei-actor-manifest\"},{\":legal-source/id\":\"intl-wto-appellate-body\",\":legal-source/jurisdiction\":\"WTOAB\",\":legal-source/jurisdiction-kind\":\":international-court\",\":legal-source/family\":\":legal.family/case\",\":legal-source/name\":\"WTO Appellate Body\",\":legal-source/url\":\"https://www.wto.org\",\":legal-source/url-provenance\":\":well-known-domain\",\":legal-source/license\":\"public reports; reuse terms not fully open-licensed\",\":legal-source/license-tier\":\":tier/b\",\":legal-source/license-provenance\":\":general-legal-knowledge\",\":legal-source/license-basis\":\"Dispute-settlement reports are public via the WTO's own site; no verified open license was found\",\":legal-source/hanrei-court-code\":\":WTOAB\",\":legal-source/wave\":\":wave/future\",\":legal-source/status\":\":status/cataloged\",\":legal-source/provenance-doc\":\":doc/hanrei-actor-manifest\"}]"
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[0]",
      "legalSourceId": "us-usc",
      "legalSourceJurisdiction": "USA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceName": "US Code (Office of Law Revision Counsel)",
      "legalSourceUrl": "https://uscode.house.gov",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "public domain",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": ":doc-literal",
      "legalSourceSensor": ":sensor/us-usc-sensor",
      "legalSourceWave": ":wave/w1",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/kotodama-py-legal-sensors-readme",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[1]",
      "legalSourceId": "us-cfr",
      "legalSourceJurisdiction": "USA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceName": "Code of Federal Regulations (GPO)",
      "legalSourceUrl": "https://www.ecfr.gov",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "public domain",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": ":doc-literal",
      "legalSourceSensor": ":sensor/us-cfr-sensor",
      "legalSourceWave": ":wave/w1",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/kotodama-py-legal-sensors-readme",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[2]",
      "legalSourceId": "jp-egov",
      "legalSourceJurisdiction": "JPN",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceName": "e-Gov 法令 API",
      "legalSourceUrl": "https://laws.e-gov.go.jp/api/1/",
      "legalSourceUrlProvenance": ":doc-literal",
      "legalSourceLicense": "CC-BY 4.0",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": ":doc-literal",
      "legalSourceSensor": ":sensor/jp-egov-sensor",
      "legalSourceWave": ":wave/w1",
      "legalSourceStatus": ":status/ingested",
      "legalSourceProvenanceDoc": ":doc/adr-2608041800",
      "legalSourceDataset": "etzhayyim/jp.go.e-gov.elaws",
      "legalSourceIngestedClass": "all 9,536 laws served by the e-Gov 法令API v2 (Constitution, Acts, Cabinet/Imperial Orders, Ministerial Ordinances, Rules)",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[3]",
      "legalSourceId": "eu-eurlex",
      "legalSourceJurisdiction": "EU",
      "legalSourceJurisdictionKind": ":supranational",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceName": "EUR-Lex consolidated treaties + regulations + directives",
      "legalSourceUrl": "https://eur-lex.europa.eu",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "free reuse with citation",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": ":doc-literal",
      "legalSourceSensor": ":sensor/eu-eurlex-sensor",
      "legalSourceWave": ":wave/w1",
      "legalSourceStatus": ":status/ingested",
      "legalSourceProvenanceDoc": ":doc/adr-2608041800",
      "legalSourceDataset": "etzhayyim/eu.europa.eur-lex",
      "legalSourceIngestedClass": "metadata + structural dependency edges for every act in force; FULL TEXT for directives in force only (1,114) -- regulations have edges but no text yet",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[4]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[4]",
      "legalSourceId": "uk-legislation",
      "legalSourceJurisdiction": "GBR",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceName": "legislation.gov.uk",
      "legalSourceUrl": "https://www.legislation.gov.uk",
      "legalSourceUrlProvenance": ":doc-literal",
      "legalSourceLicense": "OGL v3.0",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": ":doc-literal",
      "legalSourceSensor": ":sensor/uk-legislation-sensor",
      "legalSourceWave": ":wave/w1",
      "legalSourceStatus": ":status/ingested",
      "legalSourceProvenanceDoc": ":doc/adr-2608041800",
      "legalSourceDataset": "etzhayyim/uk.gov.legislation",
      "legalSourceIngestedClass": "all 3,267 UK Public General Acts 1801-2026, revised text; UKSI and devolved legislation not ingested",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[5]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[5]",
      "legalSourceId": "us-govinfo",
      "legalSourceJurisdiction": "USA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceName": "govinfo.gov bulkdata (BILLSTATUS / BILLS / PLAW)",
      "legalSourceUrl": "https://www.govinfo.gov/bulkdata",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "public domain",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/w1",
      "legalSourceStatus": ":status/ingested",
      "legalSourceProvenanceDoc": ":doc/adr-2608041800",
      "legalSourceDataset": "etzhayyim/gov.govinfo.bulkdata",
      "legalSourceIngestedClass": "119th Congress: all 18,052 measures with status records and bill-version full text, plus 102 enacted public laws; earlier congresses not ingested",
      "legalSourceLicenseBasis": "17 U.S.C. §105 places works of the US federal government outside copyright; govinfo publishes these collections specifically for bulk reuse",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[6]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[6]",
      "legalSourceId": "us-federal-register",
      "legalSourceJurisdiction": "USA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/gazette",
      "legalSourceName": "Federal Register",
      "legalSourceUrl": "https://www.federalregister.gov",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "public domain",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": "",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[7]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[7]",
      "legalSourceId": "us-caselaw-access-project",
      "legalSourceJurisdiction": "USA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceName": "Caselaw Access Project",
      "legalSourceUrl": "https://case.law",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": "",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[8]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[8]",
      "legalSourceId": "us-courtlistener",
      "legalSourceJurisdiction": "USA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceName": "CourtListener",
      "legalSourceUrl": "https://www.courtlistener.com",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "public domain (US federal court records)",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "17 U.S.C. §105 — works of the U.S. federal government, including federal court opinions, are not subject to copyright protection",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[9]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[9]",
      "legalSourceId": "us-recap-pacer",
      "legalSourceJurisdiction": "USA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceName": "RECAP/PACER bulk",
      "legalSourceUrl": "",
      "legalSourceUrlProvenance": "",
      "legalSourceLicense": "public domain (US federal court records)",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "17 U.S.C. §105 — federal court records are public domain; PACER's per-page access fee is a distinct access cost, not a copyright restriction",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[10]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[10]",
      "legalSourceId": "uk-find-case-law",
      "legalSourceJurisdiction": "GBR",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceName": "Find Case Law (The National Archives)",
      "legalSourceUrl": "https://caselaw.nationalarchives.gov.uk",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": "",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[11]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[11]",
      "legalSourceId": "eu-cjeu",
      "legalSourceJurisdiction": "EU",
      "legalSourceJurisdictionKind": ":supranational",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceName": "CJEU case law",
      "legalSourceUrl": "https://curia.europa.eu",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": "",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": ":CJEU",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[12]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[12]",
      "legalSourceId": "jp-courts",
      "legalSourceJurisdiction": "JPN",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceName": "裁判所 判例 (courts.go.jp)",
      "legalSourceUrl": "https://www.courts.go.jp/app/hanrei_jp/search1",
      "legalSourceUrlProvenance": ":doc-literal",
      "legalSourceLicense": "public domain (Japan Copyright Act Art. 13)",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/hanrei-claude-md",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Japan Copyright Act (著作権法) Art. 13 excludes laws, notices, and court judgments from copyright protection",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[13]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[13]",
      "legalSourceId": "jp-kanpo",
      "legalSourceJurisdiction": "JPN",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/gazette",
      "legalSourceName": "官報 (Official Gazette)",
      "legalSourceUrl": "https://kanpou.npb.go.jp",
      "legalSourceUrlProvenance": ":doc-literal",
      "legalSourceLicense": "public domain (Japan Copyright Act Art. 13)",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/hanrei-claude-md",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Japan Copyright Act Art. 13 excludes official notices published in the Official Gazette from copyright protection",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[14]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[14]",
      "legalSourceId": "ca-canlii",
      "legalSourceJurisdiction": "CAN",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceName": "CanLII",
      "legalSourceUrl": "https://www.canlii.org",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceLicenseProvenance": "",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[15]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[15]",
      "legalSourceId": "au-austlii",
      "legalSourceJurisdiction": "AUS",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceName": "AustLII",
      "legalSourceUrl": "https://www.austlii.edu.au",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceLicenseProvenance": "",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[16]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[16]",
      "legalSourceId": "coe-hudoc",
      "legalSourceJurisdiction": "COE",
      "legalSourceJurisdictionKind": ":supranational",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceName": "HUDOC / ECHR",
      "legalSourceUrl": "https://hudoc.echr.coe.int",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "reuse permitted with attribution (Council of Europe copyright policy)",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Council of Europe copyright policy permits non-commercial reproduction of HUDOC case-law with source attribution; not unrestricted public domain",
      "legalSourceHanreiCourtCode": ":ECHR",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[17]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[17]",
      "legalSourceId": "un-treaty-collection",
      "legalSourceJurisdiction": "UN",
      "legalSourceJurisdictionKind": ":supranational",
      "legalSourceFamily": ":legal.family/treaty",
      "legalSourceName": "UN Treaty Collection",
      "legalSourceUrl": "https://treaties.un.org",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": "",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[18]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[18]",
      "legalSourceId": "un-uncitral",
      "legalSourceJurisdiction": "UN",
      "legalSourceJurisdictionKind": ":supranational",
      "legalSourceFamily": ":legal.family/treaty",
      "legalSourceName": "UNCITRAL",
      "legalSourceUrl": "https://uncitral.un.org",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "reuse permitted with attribution (UN copyright policy)",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "UN copyright policy (ST/AI/189 and successors) permits non-commercial reuse of UN documents with attribution; the UN retains copyright",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[19]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[19]",
      "legalSourceId": "un-wipo-lex",
      "legalSourceJurisdiction": "UN",
      "legalSourceJurisdictionKind": ":supranational",
      "legalSourceFamily": ":legal.family/treaty",
      "legalSourceName": "WIPO Lex",
      "legalSourceUrl": "https://wipolex.wipo.int",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "reuse permitted for informational purposes (WIPO copyright policy)",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "WIPO retains copyright on WIPO Lex content; the database is provided for public informational reuse, not under an open license",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[20]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[20]",
      "legalSourceId": "un-hague-hcch",
      "legalSourceJurisdiction": "UN",
      "legalSourceJurisdictionKind": ":supranational",
      "legalSourceFamily": ":legal.family/treaty",
      "legalSourceName": "Hague Conference on Private International Law (HCCH)",
      "legalSourceUrl": "https://www.hcch.net",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "reuse permitted with attribution (HCCH copyright policy)",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Adopted treaty texts are generally freely reproducible; HCCH's own database/commentary content follows standard intergovernmental-body reuse terms, not unrestricted public domain",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[21]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[21]",
      "legalSourceId": "intl-icc-documents",
      "legalSourceJurisdiction": "ICC",
      "legalSourceJurisdictionKind": ":international-court",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceName": "International Criminal Court documents",
      "legalSourceUrl": "https://www.icc-cpi.int",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "public court records; reuse terms not fully open-licensed",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "ICC judicial records are public, but as an international organization the Court is not covered by any national public-domain-for-government-works statute; no verified open license was found",
      "legalSourceHanreiCourtCode": ":ICC",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[22]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[22]",
      "legalSourceId": "de-bundesgesetzblatt",
      "legalSourceJurisdiction": "DEU",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/gazette",
      "legalSourceName": "Bundesgesetzblatt",
      "legalSourceUrl": "https://www.recht.bund.de",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "public domain (amtliche Werke)",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "German Copyright Act (UrhG) §5 excludes official works (amtliche Werke) — laws, decrees, and official notices — from copyright protection",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[23]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[23]",
      "legalSourceId": "fr-legifrance",
      "legalSourceJurisdiction": "FRA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceName": "Légifrance (Étalab)",
      "legalSourceUrl": "https://www.legifrance.gouv.fr",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "Étalab",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": ":doc-literal",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[24]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[24]",
      "legalSourceId": "it-normattiva",
      "legalSourceJurisdiction": "ITA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceName": "Normattiva",
      "legalSourceUrl": "https://www.normattiva.it",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "public domain (atti ufficiali dello Stato)",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Italian Copyright Law (Legge 633/1941) Art. 5 excludes official texts of laws and decrees from copyright protection",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[25]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[25]",
      "legalSourceId": "kr-law-go-kr",
      "legalSourceJurisdiction": "KOR",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceName": "Korean Law Information Center (국가법령정보센터)",
      "legalSourceUrl": "https://www.law.go.kr",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "public domain (statutes excluded from copyright)",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Korean Copyright Act (저작권법) Art. 7 excludes statutes, ordinances, treaties, and court judgments from copyright protection",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[26]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[26]",
      "legalSourceId": "in-indiankanoon",
      "legalSourceJurisdiction": "IND",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceName": "Indian Kanoon",
      "legalSourceUrl": "https://indiankanoon.org",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceLicenseProvenance": "",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[27]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[27]",
      "legalSourceId": "br-senado",
      "legalSourceJurisdiction": "BRA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceName": "Brazilian Federal Senate (legislation)",
      "legalSourceUrl": "https://www.senado.leg.br",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "public domain (official texts of laws)",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Brazilian Copyright Law (Lei 9.610/98) Art. 8 excludes official texts of laws, decrees, and regulations from copyright protection",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[28]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[28]",
      "legalSourceId": "br-stj",
      "legalSourceJurisdiction": "BRA",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceName": "Superior Tribunal de Justiça (STJ)",
      "legalSourceUrl": "https://www.stj.jus.br",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "public domain (official texts of judicial decisions)",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Brazilian Copyright Law (Lei 9.610/98) Art. 8 excludes official texts of judicial decisions from copyright protection",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[29]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[29]",
      "legalSourceId": "cn-npc-statutes",
      "legalSourceJurisdiction": "CHN",
      "legalSourceJurisdictionKind": ":national",
      "legalSourceFamily": ":legal.family/statute",
      "legalSourceName": "NPC statutes",
      "legalSourceUrl": "http://www.npc.gov.cn/",
      "legalSourceUrlProvenance": ":doc-literal",
      "legalSourceLicense": "public domain (laws/regulations excluded from copyright)",
      "legalSourceLicenseTier": ":tier/a",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/adr-2605262800",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "PRC Copyright Law Art. 5 excludes laws, regulations, and official documents of state organs from copyright protection — this is a pure copyright-law determination, independent of and does not resolve the governance scrutiny flag below",
      "legalSourceHanreiCourtCode": "",
      "legalSourceScrutiny": "Charter Rider §2(g) state-aligned scrutiny; ingested as authoritative-source-of-record but flagged for non-substitution doctrine"
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[30]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[30]",
      "legalSourceId": "intl-icj",
      "legalSourceJurisdiction": "ICJ",
      "legalSourceJurisdictionKind": ":international-court",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceName": "International Court of Justice",
      "legalSourceUrl": "https://www.icj-cij.org",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "public judgments; reuse terms not fully open-licensed",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/hanrei-actor-manifest",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "The ICJ is the UN's principal judicial organ; judgments are public but not covered by a national public-domain carve-out, and no verified open license was found",
      "legalSourceHanreiCourtCode": ":ICJ",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[31]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[31]",
      "legalSourceId": "intl-iachr",
      "legalSourceJurisdiction": "IACHR",
      "legalSourceJurisdictionKind": ":international-court",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceName": "Inter-American Court of Human Rights",
      "legalSourceUrl": "https://www.corteidh.or.cr",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "public judgments; reuse terms not fully open-licensed",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/hanrei-actor-manifest",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Judgments are public via the Court's own site; no verified open license was found",
      "legalSourceHanreiCourtCode": ":IACHR",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[32]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[32]",
      "legalSourceId": "intl-achpr",
      "legalSourceJurisdiction": "ACHPR",
      "legalSourceJurisdictionKind": ":international-court",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceName": "African Court on Human and Peoples' Rights",
      "legalSourceUrl": "https://www.african-court.org",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "public judgments; reuse terms not fully open-licensed",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/hanrei-actor-manifest",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Judgments are public via the Court's own site; no verified open license was found",
      "legalSourceHanreiCourtCode": ":ACHPR",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[33]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[33]",
      "legalSourceId": "intl-itlos",
      "legalSourceJurisdiction": "ITLOS",
      "legalSourceJurisdictionKind": ":international-court",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceName": "International Tribunal for the Law of the Sea",
      "legalSourceUrl": "https://www.itlos.org",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "public judgments; reuse terms not fully open-licensed",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/hanrei-actor-manifest",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Judgments are public via the Tribunal's own site; no verified open license was found",
      "legalSourceHanreiCourtCode": ":ITLOS",
      "legalSourceScrutiny": ""
    }
  },
  {
    "objectApiName": "SeedLegalSourcesSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[34]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/legal-sources.edn#:sources[34]",
      "legalSourceId": "intl-wto-appellate-body",
      "legalSourceJurisdiction": "WTOAB",
      "legalSourceJurisdictionKind": ":international-court",
      "legalSourceFamily": ":legal.family/case",
      "legalSourceName": "WTO Appellate Body",
      "legalSourceUrl": "https://www.wto.org",
      "legalSourceUrlProvenance": ":well-known-domain",
      "legalSourceLicense": "public reports; reuse terms not fully open-licensed",
      "legalSourceLicenseTier": ":tier/b",
      "legalSourceLicenseProvenance": ":general-legal-knowledge",
      "legalSourceSensor": "",
      "legalSourceWave": ":wave/future",
      "legalSourceStatus": ":status/cataloged",
      "legalSourceProvenanceDoc": ":doc/hanrei-actor-manifest",
      "legalSourceDataset": "",
      "legalSourceIngestedClass": "",
      "legalSourceLicenseBasis": "Dispute-settlement reports are public via the WTO's own site; no verified open license was found",
      "legalSourceHanreiCourtCode": ":WTOAB",
      "legalSourceScrutiny": ""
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
          "name": "sources"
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
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "us-usc"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "US Code (Office of Law Revision Counsel)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://uscode.house.gov"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public domain"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "doc-literal"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "sensor"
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
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "w1"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "kotodama-py-legal-sensors-readme"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "us-cfr"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "Code of Federal Regulations (GPO)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.ecfr.gov"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public domain"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "doc-literal"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "sensor"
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
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "w1"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "kotodama-py-legal-sensors-readme"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "jp-egov"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "e-Gov 法令 API"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://laws.e-gov.go.jp/api/1/"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "doc-literal"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "CC-BY 4.0"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "doc-literal"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "sensor"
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
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "w1"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "dataset"
                  },
                  "etzhayyim/jp.go.e-gov.elaws"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "ingested-class"
                  },
                  "all 9,536 laws served by the e-Gov 法令API v2 (Constitution, Acts, Cabinet/Imperial Orders, Ministerial Ordinances, Rules)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2608041800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "eu-eurlex"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "EU"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "supranational"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "EUR-Lex consolidated treaties + regulations + directives"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://eur-lex.europa.eu"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "free reuse with citation"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "doc-literal"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "sensor"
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
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "w1"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "dataset"
                  },
                  "etzhayyim/eu.europa.eur-lex"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "ingested-class"
                  },
                  "metadata + structural dependency edges for every act in force; FULL TEXT for directives in force only (1,114) -- regulations have edges but no text yet"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2608041800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "uk-legislation"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "GBR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "legislation.gov.uk"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.legislation.gov.uk"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "doc-literal"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "OGL v3.0"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "doc-literal"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "sensor"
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
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "w1"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "dataset"
                  },
                  "etzhayyim/uk.gov.legislation"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "ingested-class"
                  },
                  "all 3,267 UK Public General Acts 1801-2026, revised text; UKSI and devolved legislation not ingested"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2608041800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "us-govinfo"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "govinfo.gov bulkdata (BILLSTATUS / BILLS / PLAW)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.govinfo.gov/bulkdata"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public domain"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "17 U.S.C. §105 places works of the US federal government outside copyright; govinfo publishes these collections specifically for bulk reuse"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "w1"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "dataset"
                  },
                  "etzhayyim/gov.govinfo.bulkdata"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "ingested-class"
                  },
                  "119th Congress: all 18,052 measures with status records and bill-version full text, plus 102 enacted public laws; earlier congresses not ingested"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2608041800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "us-federal-register"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "Federal Register"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.federalregister.gov"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public domain"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "us-caselaw-access-project"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "Caselaw Access Project"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://case.law"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "us-courtlistener"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "CourtListener"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.courtlistener.com"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public domain (US federal court records)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "17 U.S.C. §105 — works of the U.S. federal government, including federal court opinions, are not subject to copyright protection"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "us-recap-pacer"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "RECAP/PACER bulk"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public domain (US federal court records)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "17 U.S.C. §105 — federal court records are public domain; PACER's per-page access fee is a distinct access cost, not a copyright restriction"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "uk-find-case-law"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "GBR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "Find Case Law (The National Archives)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://caselaw.nationalarchives.gov.uk"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "eu-cjeu"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "EU"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "supranational"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "CJEU case law"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://curia.europa.eu"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "hanrei-court-code"
                  },
                  {
                    "$edn": "kw",
                    "name": "CJEU"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "jp-courts"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "裁判所 判例 (courts.go.jp)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.courts.go.jp/app/hanrei_jp/search1"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "doc-literal"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public domain (Japan Copyright Act Art. 13)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "Japan Copyright Act (著作権法) Art. 13 excludes laws, notices, and court judgments from copyright protection"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "hanrei-claude-md"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "jp-kanpo"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "官報 (Official Gazette)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://kanpou.npb.go.jp"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "doc-literal"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public domain (Japan Copyright Act Art. 13)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "Japan Copyright Act Art. 13 excludes official notices published in the Official Gazette from copyright protection"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "hanrei-claude-md"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "ca-canlii"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "CAN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "CanLII"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.canlii.org"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "au-austlii"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "AUS"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "AustLII"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.austlii.edu.au"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "coe-hudoc"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "COE"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "supranational"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "HUDOC / ECHR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://hudoc.echr.coe.int"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "reuse permitted with attribution (Council of Europe copyright policy)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "Council of Europe copyright policy permits non-commercial reproduction of HUDOC case-law with source attribution; not unrestricted public domain"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "hanrei-court-code"
                  },
                  {
                    "$edn": "kw",
                    "name": "ECHR"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "un-treaty-collection"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "UN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "supranational"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "UN Treaty Collection"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://treaties.un.org"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "un-uncitral"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "UN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "supranational"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "UNCITRAL"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://uncitral.un.org"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "reuse permitted with attribution (UN copyright policy)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "UN copyright policy (ST/AI/189 and successors) permits non-commercial reuse of UN documents with attribution; the UN retains copyright"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "un-wipo-lex"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "UN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "supranational"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "WIPO Lex"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://wipolex.wipo.int"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "reuse permitted for informational purposes (WIPO copyright policy)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "WIPO retains copyright on WIPO Lex content; the database is provided for public informational reuse, not under an open license"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "un-hague-hcch"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "UN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "supranational"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "Hague Conference on Private International Law (HCCH)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.hcch.net"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "reuse permitted with attribution (HCCH copyright policy)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "Adopted treaty texts are generally freely reproducible; HCCH's own database/commentary content follows standard intergovernmental-body reuse terms, not unrestricted public domain"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "intl-icc-documents"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "ICC"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "international-court"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "International Criminal Court documents"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.icc-cpi.int"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public court records; reuse terms not fully open-licensed"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "ICC judicial records are public, but as an international organization the Court is not covered by any national public-domain-for-government-works statute; no verified open license was found"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "hanrei-court-code"
                  },
                  {
                    "$edn": "kw",
                    "name": "ICC"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "de-bundesgesetzblatt"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "DEU"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "Bundesgesetzblatt"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.recht.bund.de"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public domain (amtliche Werke)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "German Copyright Act (UrhG) §5 excludes official works (amtliche Werke) — laws, decrees, and official notices — from copyright protection"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "fr-legifrance"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "FRA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "Légifrance (Étalab)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.legifrance.gouv.fr"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "Étalab"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "doc-literal"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "it-normattiva"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "ITA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "Normattiva"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.normattiva.it"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public domain (atti ufficiali dello Stato)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "Italian Copyright Law (Legge 633/1941) Art. 5 excludes official texts of laws and decrees from copyright protection"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "kr-law-go-kr"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "KOR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "Korean Law Information Center (국가법령정보센터)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.law.go.kr"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public domain (statutes excluded from copyright)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "Korean Copyright Act (저작권법) Art. 7 excludes statutes, ordinances, treaties, and court judgments from copyright protection"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "in-indiankanoon"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "IND"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "Indian Kanoon"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://indiankanoon.org"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "br-senado"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "BRA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "Brazilian Federal Senate (legislation)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.senado.leg.br"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public domain (official texts of laws)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "Brazilian Copyright Law (Lei 9.610/98) Art. 8 excludes official texts of laws, decrees, and regulations from copyright protection"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "br-stj"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "BRA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "Superior Tribunal de Justiça (STJ)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.stj.jus.br"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public domain (official texts of judicial decisions)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "Brazilian Copyright Law (Lei 9.610/98) Art. 8 excludes official texts of judicial decisions from copyright protection"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "adr-2605262800"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "cn-npc-statutes"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "CHN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "national"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "NPC statutes"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "http://www.npc.gov.cn/"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "doc-literal"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public domain (laws/regulations excluded from copyright)"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "PRC Copyright Law Art. 5 excludes laws, regulations, and official documents of state organs from copyright protection — this is a pure copyright-law determination, independent of and does not resolve the governance scrutiny flag below"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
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
                    "ns": "legal-source",
                    "name": "scrutiny"
                  },
                  "Charter Rider §2(g) state-aligned scrutiny; ingested as authoritative-source-of-record but flagged for non-substitution doctrine"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "intl-icj"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "ICJ"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "international-court"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "International Court of Justice"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.icj-cij.org"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public judgments; reuse terms not fully open-licensed"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "The ICJ is the UN's principal judicial organ; judgments are public but not covered by a national public-domain carve-out, and no verified open license was found"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "hanrei-court-code"
                  },
                  {
                    "$edn": "kw",
                    "name": "ICJ"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "hanrei-actor-manifest"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "intl-iachr"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "IACHR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "international-court"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "Inter-American Court of Human Rights"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.corteidh.or.cr"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public judgments; reuse terms not fully open-licensed"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "Judgments are public via the Court's own site; no verified open license was found"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "hanrei-court-code"
                  },
                  {
                    "$edn": "kw",
                    "name": "IACHR"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "hanrei-actor-manifest"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "intl-achpr"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "ACHPR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "international-court"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "African Court on Human and Peoples' Rights"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.african-court.org"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public judgments; reuse terms not fully open-licensed"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "Judgments are public via the Court's own site; no verified open license was found"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "hanrei-court-code"
                  },
                  {
                    "$edn": "kw",
                    "name": "ACHPR"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "hanrei-actor-manifest"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "intl-itlos"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "ITLOS"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "international-court"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "International Tribunal for the Law of the Sea"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.itlos.org"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public judgments; reuse terms not fully open-licensed"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "Judgments are public via the Tribunal's own site; no verified open license was found"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "hanrei-court-code"
                  },
                  {
                    "$edn": "kw",
                    "name": "ITLOS"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "hanrei-actor-manifest"
                  }
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "id"
                  },
                  "intl-wto-appellate-body"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  "WTOAB"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction-kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "international-court"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "family"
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
                    "ns": "legal-source",
                    "name": "name"
                  },
                  "WTO Appellate Body"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url"
                  },
                  "https://www.wto.org"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "url-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "well-known-domain"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license"
                  },
                  "public reports; reuse terms not fully open-licensed"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-tier"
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
                    "ns": "legal-source",
                    "name": "license-provenance"
                  },
                  {
                    "$edn": "kw",
                    "name": "general-legal-knowledge"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "license-basis"
                  },
                  "Dispute-settlement reports are public via the WTO's own site; no verified open license was found"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "hanrei-court-code"
                  },
                  {
                    "$edn": "kw",
                    "name": "WTOAB"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "wave"
                  },
                  {
                    "$edn": "kw",
                    "ns": "wave",
                    "name": "future"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "status"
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
                    "ns": "legal-source",
                    "name": "provenance-doc"
                  },
                  {
                    "$edn": "kw",
                    "ns": "doc",
                    "name": "hanrei-actor-manifest"
                  }
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
