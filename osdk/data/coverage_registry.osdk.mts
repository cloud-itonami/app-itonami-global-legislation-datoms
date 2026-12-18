// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: coverage/registry.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "coverage/registry.edn",
  "sourceSha256": "c6d6674c99224b1df0b5b310eef531e991b33dbb5c41d6f92426f744ba46d72b",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CoverageRegistryRecord",
  "CoverageRegistryCoverageJurisdictionsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":coverage/as-of",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "as-of",
    "osdkProperty": "coverageAsOf",
    "occurrences": 1
  },
  {
    "ednKey": ":coverage/families",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "families",
    "osdkProperty": "coverageFamilies",
    "occurrences": 21
  },
  {
    "ednKey": ":coverage/hanrei-court-code",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "hanrei-court-code",
    "osdkProperty": "coverageHanreiCourtCode",
    "occurrences": 6
  },
  {
    "ednKey": ":coverage/hanrei-international-courts",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "hanrei-international-courts",
    "osdkProperty": "coverageHanreiInternationalCourts",
    "occurrences": 1
  },
  {
    "ednKey": ":coverage/join-policy",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "join-policy",
    "osdkProperty": "coverageJoinPolicy",
    "occurrences": 1
  },
  {
    "ednKey": ":coverage/jurisdictions",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "jurisdictions",
    "osdkProperty": "coverageJurisdictions",
    "occurrences": 1
  },
  {
    "ednKey": ":coverage/legislature-court-reference",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "legislature-court-reference",
    "osdkProperty": "coverageLegislatureCourtReference",
    "occurrences": 1
  },
  {
    "ednKey": ":coverage/scope-limit",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "scope-limit",
    "osdkProperty": "coverageScopeLimit",
    "occurrences": 1
  },
  {
    "ednKey": ":coverage/scrutiny",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "scrutiny",
    "osdkProperty": "coverageScrutiny",
    "occurrences": 1
  },
  {
    "ednKey": ":coverage/wave-1-sources",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "wave-1-sources",
    "osdkProperty": "coverageWave1Sources",
    "occurrences": 21
  },
  {
    "ednKey": ":jurisdiction",
    "keyKind": "keyword",
    "localName": "jurisdiction",
    "osdkProperty": "jurisdiction",
    "occurrences": 1
  },
  {
    "ednKey": ":jurisdiction/code",
    "keyKind": "keyword",
    "namespace": "jurisdiction",
    "localName": "code",
    "osdkProperty": "jurisdictionCode",
    "occurrences": 21
  },
  {
    "ednKey": ":rule",
    "keyKind": "keyword",
    "localName": "rule",
    "osdkProperty": "rule",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "CoverageRegistryRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#root",
      "coverageAsOf": "2026-08-04",
      "coverageJurisdictions": "[{\":jurisdiction/code\":\"USA\",\":coverage/families\":[\":legal.family/statute\",\":legal.family/gazette\",\":legal.family/case\"],\":coverage/wave-1-sources\":[\"us-usc\",\"us-cfr\",\"us-govinfo\"]},{\":jurisdiction/code\":\"GBR\",\":coverage/families\":[\":legal.family/statute\",\":legal.family/case\"],\":coverage/wave-1-sources\":[\"uk-legislation\"]},{\":jurisdiction/code\":\"JPN\",\":coverage/families\":[\":legal.family/statute\",\":legal.family/case\",\":legal.family/gazette\"],\":coverage/wave-1-sources\":[\"jp-egov\"]},{\":jurisdiction/code\":\"EU\",\":coverage/families\":[\":legal.family/statute\",\":legal.family/case\"],\":coverage/wave-1-sources\":[\"eu-eurlex\"]},{\":jurisdiction/code\":\"CAN\",\":coverage/families\":[\":legal.family/case\"],\":coverage/wave-1-sources\":[]},{\":jurisdiction/code\":\"AUS\",\":coverage/families\":[\":legal.family/case\"],\":coverage/wave-1-sources\":[]},{\":jurisdiction/code\":\"DEU\",\":coverage/families\":[\":legal.family/gazette\"],\":coverage/wave-1-sources\":[]},{\":jurisdiction/code\":\"FRA\",\":coverage/families\":[\":legal.family/statute\"],\":coverage/wave-1-sources\":[]},{\":jurisdiction/code\":\"ITA\",\":coverage/families\":[\":legal.family/statute\"],\":coverage/wave-1-sources\":[]},{\":jurisdiction/code\":\"KOR\",\":coverage/families\":[\":legal.family/statute\"],\":coverage/wave-1-sources\":[]},{\":jurisdiction/code\":\"IND\",\":coverage/families\":[\":legal.family/case\"],\":coverage/wave-1-sources\":[]},{\":jurisdiction/code\":\"BRA\",\":coverage/families\":[\":legal.family/statute\",\":legal.family/case\"],\":coverage/wave-1-sources\":[]},{\":jurisdiction/code\":\"CHN\",\":coverage/families\":[\":legal.family/statute\"],\":coverage/wave-1-sources\":[],\":coverage/scrutiny\":\":charter-rider-2g\"},{\":jurisdiction/code\":\"COE\",\":coverage/families\":[\":legal.family/case\"],\":coverage/wave-1-sources\":[]},{\":jurisdiction/code\":\"UN\",\":coverage/families\":[\":legal.family/treaty\"],\":coverage/wave-1-sources\":[]},{\":jurisdiction/code\":\"ICC\",\":coverage/families\":[\":legal.family/case\"],\":coverage/wave-1-sources\":[],\":coverage/hanrei-court-code\":\":ICC\"},{\":jurisdiction/code\":\"ICJ\",\":coverage/families\":[\":legal.family/case\"],\":coverage/wave-1-sources\":[],\":coverage/hanrei-court-code\":\":ICJ\"},{\":jurisdiction/code\":\"IACHR\",\":coverage/families\":[\":legal.family/case\"],\":coverage/wave-1-sources\":[],\":coverage/hanrei-court-code\":\":IACHR\"},{\":jurisdiction/code\":\"ACHPR\",\":coverage/families\":[\":legal.family/case\"],\":coverage/wave-1-sources\":[],\":coverage/hanrei-court-code\":\":ACHPR\"},{\":jurisdiction/code\":\"ITLOS\",\":coverage/families\":[\":legal.family/case\"],\":coverage/wave-1-sources\":[],\":coverage/hanrei-court-code\":\":ITLOS\"},{\":jurisdiction/code\":\"WTOAB\",\":coverage/families\":[\":legal.family/case\"],\":coverage/wave-1-sources\":[],\":coverage/hanrei-court-code\":\":WTOAB\"}]",
      "coverageHanreiInternationalCourts": "hanrei が明記する8国際裁判所 (ICJ/ICC/ECHR/CJEU/IACHR/ACHPR/ITLOS/WTO AB、:doc/hanrei-actor-manifest) は :legal-source/hanrei-court-code タグで全8件カバー済み（ECHR=coe-hudoc、CJEU=eu-cjeu、残り6件は上表の専用 legal-source 行）。",
      "coverageLegislatureCourtReference": "legal-source の16法域を越えて、etzhayyim/com-etzhayyim-ooyake の world-legislatures.edn（186件）・world-courts.edn（144件）を bin/build.cljk が機械的に取り込み、:legislature/* と :court/* として198法域分の実在・検証済み一次機関（議会・最高裁）を保持する。legal-source（ソースのカタログ）を将来これらの法域へ広げる際の候補台帳として使う——legislature/court の存在は、その法域に統治機構があることの確認であって、その法域の法律・判例テキストの一次ソースURL・ライセンスが判明していることを意味しない。",
      "coverageJoinPolicy": "{\":jurisdiction\":[\":legal-source/jurisdiction\",\":legislature/jurisdiction\",\":court/jurisdiction\"],\":rule\":\"legal-source と legislature/court は :jurisdiction コード（ISO3、または EU/COE/UN/ICC/ICJ/IACHR/ACHPR/ITLOS/WTOAB の超国家・国際裁判所コード）でのみ機械的に結合する。国名の文字列一致では結合しない。\"}",
      "coverageScopeLimit": "この catalog がカバーするのは「どの法域にどの一次ソースが存在し、どのライセンスで、どの sensor family が対応するか」という登録層のみ。条文・判決の全文テキストは一切含まない（ADR-2605262800 R0/W1 未出荷）。"
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[0]",
      "jurisdictionCode": "USA",
      "coverageFamilies": "[\":legal.family/statute\",\":legal.family/gazette\",\":legal.family/case\"]",
      "coverageWave1Sources": "[\"us-usc\",\"us-cfr\",\"us-govinfo\"]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[1]",
      "jurisdictionCode": "GBR",
      "coverageFamilies": "[\":legal.family/statute\",\":legal.family/case\"]",
      "coverageWave1Sources": "[\"uk-legislation\"]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[2]",
      "jurisdictionCode": "JPN",
      "coverageFamilies": "[\":legal.family/statute\",\":legal.family/case\",\":legal.family/gazette\"]",
      "coverageWave1Sources": "[\"jp-egov\"]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[3]",
      "jurisdictionCode": "EU",
      "coverageFamilies": "[\":legal.family/statute\",\":legal.family/case\"]",
      "coverageWave1Sources": "[\"eu-eurlex\"]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[4]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[4]",
      "jurisdictionCode": "CAN",
      "coverageFamilies": "[\":legal.family/case\"]",
      "coverageWave1Sources": "[]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[5]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[5]",
      "jurisdictionCode": "AUS",
      "coverageFamilies": "[\":legal.family/case\"]",
      "coverageWave1Sources": "[]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[6]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[6]",
      "jurisdictionCode": "DEU",
      "coverageFamilies": "[\":legal.family/gazette\"]",
      "coverageWave1Sources": "[]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[7]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[7]",
      "jurisdictionCode": "FRA",
      "coverageFamilies": "[\":legal.family/statute\"]",
      "coverageWave1Sources": "[]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[8]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[8]",
      "jurisdictionCode": "ITA",
      "coverageFamilies": "[\":legal.family/statute\"]",
      "coverageWave1Sources": "[]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[9]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[9]",
      "jurisdictionCode": "KOR",
      "coverageFamilies": "[\":legal.family/statute\"]",
      "coverageWave1Sources": "[]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[10]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[10]",
      "jurisdictionCode": "IND",
      "coverageFamilies": "[\":legal.family/case\"]",
      "coverageWave1Sources": "[]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[11]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[11]",
      "jurisdictionCode": "BRA",
      "coverageFamilies": "[\":legal.family/statute\",\":legal.family/case\"]",
      "coverageWave1Sources": "[]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[12]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[12]",
      "jurisdictionCode": "CHN",
      "coverageFamilies": "[\":legal.family/statute\"]",
      "coverageWave1Sources": "[]",
      "coverageScrutiny": ":charter-rider-2g",
      "coverageHanreiCourtCode": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[13]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[13]",
      "jurisdictionCode": "COE",
      "coverageFamilies": "[\":legal.family/case\"]",
      "coverageWave1Sources": "[]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[14]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[14]",
      "jurisdictionCode": "UN",
      "coverageFamilies": "[\":legal.family/treaty\"]",
      "coverageWave1Sources": "[]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ""
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[15]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[15]",
      "jurisdictionCode": "ICC",
      "coverageFamilies": "[\":legal.family/case\"]",
      "coverageWave1Sources": "[]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ":ICC"
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[16]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[16]",
      "jurisdictionCode": "ICJ",
      "coverageFamilies": "[\":legal.family/case\"]",
      "coverageWave1Sources": "[]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ":ICJ"
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[17]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[17]",
      "jurisdictionCode": "IACHR",
      "coverageFamilies": "[\":legal.family/case\"]",
      "coverageWave1Sources": "[]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ":IACHR"
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[18]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[18]",
      "jurisdictionCode": "ACHPR",
      "coverageFamilies": "[\":legal.family/case\"]",
      "coverageWave1Sources": "[]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ":ACHPR"
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[19]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[19]",
      "jurisdictionCode": "ITLOS",
      "coverageFamilies": "[\":legal.family/case\"]",
      "coverageWave1Sources": "[]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ":ITLOS"
    }
  },
  {
    "objectApiName": "CoverageRegistryCoverageJurisdictionsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[20]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/registry.edn#:coverage/jurisdictions[20]",
      "jurisdictionCode": "WTOAB",
      "coverageFamilies": "[\":legal.family/case\"]",
      "coverageWave1Sources": "[]",
      "coverageScrutiny": "",
      "coverageHanreiCourtCode": ":WTOAB"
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
          "ns": "coverage",
          "name": "as-of"
        },
        "2026-08-04"
      ],
      [
        {
          "$edn": "kw",
          "ns": "coverage",
          "name": "jurisdictions"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "statute"
                      },
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "gazette"
                      },
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "case"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "us-usc",
                      "us-cfr",
                      "us-govinfo"
                    ]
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "GBR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "statute"
                      },
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "case"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "uk-legislation"
                    ]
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "statute"
                      },
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "case"
                      },
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "gazette"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "jp-egov"
                    ]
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "EU"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "statute"
                      },
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "case"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      "eu-eurlex"
                    ]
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "CAN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "case"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "AUS"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "case"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "DEU"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "gazette"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "FRA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "statute"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ITA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "statute"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "KOR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "statute"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "IND"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "case"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BRA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "statute"
                      },
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "case"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "CHN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "statute"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "scrutiny"
                  },
                  {
                    "$edn": "kw",
                    "name": "charter-rider-2g"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "COE"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "case"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "UN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "treaty"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ICC"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "case"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "hanrei-court-code"
                  },
                  {
                    "$edn": "kw",
                    "name": "ICC"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ICJ"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "case"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "hanrei-court-code"
                  },
                  {
                    "$edn": "kw",
                    "name": "ICJ"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "IACHR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "case"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "hanrei-court-code"
                  },
                  {
                    "$edn": "kw",
                    "name": "IACHR"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ACHPR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "case"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "hanrei-court-code"
                  },
                  {
                    "$edn": "kw",
                    "name": "ACHPR"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ITLOS"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "case"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "hanrei-court-code"
                  },
                  {
                    "$edn": "kw",
                    "name": "ITLOS"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "WTOAB"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "families"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal.family",
                        "name": "case"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "wave-1-sources"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "coverage",
                    "name": "hanrei-court-code"
                  },
                  {
                    "$edn": "kw",
                    "name": "WTOAB"
                  }
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "coverage",
          "name": "hanrei-international-courts"
        },
        "hanrei が明記する8国際裁判所 (ICJ/ICC/ECHR/CJEU/IACHR/ACHPR/ITLOS/WTO AB、:doc/hanrei-actor-manifest) は :legal-source/hanrei-court-code タグで全8件カバー済み（ECHR=coe-hudoc、CJEU=eu-cjeu、残り6件は上表の専用 legal-source 行）。"
      ],
      [
        {
          "$edn": "kw",
          "ns": "coverage",
          "name": "legislature-court-reference"
        },
        "legal-source の16法域を越えて、etzhayyim/com-etzhayyim-ooyake の world-legislatures.edn（186件）・world-courts.edn（144件）を bin/build.cljk が機械的に取り込み、:legislature/* と :court/* として198法域分の実在・検証済み一次機関（議会・最高裁）を保持する。legal-source（ソースのカタログ）を将来これらの法域へ広げる際の候補台帳として使う——legislature/court の存在は、その法域に統治機構があることの確認であって、その法域の法律・判例テキストの一次ソースURL・ライセンスが判明していることを意味しない。"
      ],
      [
        {
          "$edn": "kw",
          "ns": "coverage",
          "name": "join-policy"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "jurisdiction"
              },
              {
                "$edn": "vec",
                "items": [
                  {
                    "$edn": "kw",
                    "ns": "legal-source",
                    "name": "jurisdiction"
                  },
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "jurisdiction"
                  },
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "jurisdiction"
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "rule"
              },
              "legal-source と legislature/court は :jurisdiction コード（ISO3、または EU/COE/UN/ICC/ICJ/IACHR/ACHPR/ITLOS/WTOAB の超国家・国際裁判所コード）でのみ機械的に結合する。国名の文字列一致では結合しない。"
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "coverage",
          "name": "scope-limit"
        },
        "この catalog がカバーするのは「どの法域にどの一次ソースが存在し、どのライセンスで、どの sensor family が対応するか」という登録層のみ。条文・判決の全文テキストは一切含まない（ADR-2605262800 R0/W1 未出荷）。"
      ]
    ]
  }
] as const;
