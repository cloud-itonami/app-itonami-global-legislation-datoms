// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: data/quality-report.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "data/quality-report.edn",
  "sourceSha256": "c90013863283c32545d7085c1194d15c0817204976b2456e5c53715ddc66fd6c",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataQualityReportRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":corpus/by-source",
    "keyKind": "keyword",
    "namespace": "corpus",
    "localName": "by-source",
    "osdkProperty": "corpusBySource",
    "occurrences": 1
  },
  {
    "ednKey": ":corpus/laws",
    "keyKind": "keyword",
    "namespace": "corpus",
    "localName": "laws",
    "osdkProperty": "corpusLaws",
    "occurrences": 1
  },
  {
    "ednKey": ":corpus/laws-with-text",
    "keyKind": "keyword",
    "namespace": "corpus",
    "localName": "laws-with-text",
    "osdkProperty": "corpusLawsWithText",
    "occurrences": 1
  },
  {
    "ednKey": ":corpus/present?",
    "keyKind": "keyword",
    "namespace": "corpus",
    "localName": "present?",
    "osdkProperty": "corpusPresent",
    "occurrences": 1
  },
  {
    "ednKey": ":corpus/relations",
    "keyKind": "keyword",
    "namespace": "corpus",
    "localName": "relations",
    "osdkProperty": "corpusRelations",
    "occurrences": 1
  },
  {
    "ednKey": ":corpus/relations-resolved",
    "keyKind": "keyword",
    "namespace": "corpus",
    "localName": "relations-resolved",
    "osdkProperty": "corpusRelationsResolved",
    "occurrences": 1
  },
  {
    "ednKey": ":corpus/shards",
    "keyKind": "keyword",
    "namespace": "corpus",
    "localName": "shards",
    "osdkProperty": "corpusShards",
    "occurrences": 1
  },
  {
    "ednKey": ":corpus/sources",
    "keyKind": "keyword",
    "namespace": "corpus",
    "localName": "sources",
    "osdkProperty": "corpusSources",
    "occurrences": 1
  },
  {
    "ednKey": ":corpus/sources-declared",
    "keyKind": "keyword",
    "namespace": "corpus",
    "localName": "sources-declared",
    "osdkProperty": "corpusSourcesDeclared",
    "occurrences": 1
  },
  {
    "ednKey": ":corpus/text-bytes-addressed",
    "keyKind": "keyword",
    "namespace": "corpus",
    "localName": "text-bytes-addressed",
    "osdkProperty": "corpusTextBytesAddressed",
    "occurrences": 1
  },
  {
    "ednKey": ":dataset",
    "keyKind": "keyword",
    "localName": "dataset",
    "osdkProperty": "dataset",
    "occurrences": 4
  },
  {
    "ednKey": ":jurisdiction",
    "keyKind": "keyword",
    "localName": "jurisdiction",
    "osdkProperty": "jurisdiction",
    "occurrences": 4
  },
  {
    "ednKey": ":laws",
    "keyKind": "keyword",
    "localName": "laws",
    "osdkProperty": "laws",
    "occurrences": 4
  },
  {
    "ednKey": ":laws-with-text",
    "keyKind": "keyword",
    "localName": "laws-with-text",
    "osdkProperty": "lawsWithText",
    "occurrences": 4
  },
  {
    "ednKey": ":maximum-missing-required-license-basis",
    "keyKind": "keyword",
    "localName": "maximum-missing-required-license-basis",
    "osdkProperty": "maximumMissingRequiredLicenseBasis",
    "occurrences": 1
  },
  {
    "ednKey": ":maximum-missing-required-provenance-doc",
    "keyKind": "keyword",
    "localName": "maximum-missing-required-provenance-doc",
    "osdkProperty": "maximumMissingRequiredProvenanceDoc",
    "occurrences": 1
  },
  {
    "ednKey": ":maximum-text-bytes-held-here",
    "keyKind": "keyword",
    "localName": "maximum-text-bytes-held-here",
    "osdkProperty": "maximumTextBytesHeldHere",
    "occurrences": 1
  },
  {
    "ednKey": ":minimum-corpus-laws",
    "keyKind": "keyword",
    "localName": "minimum-corpus-laws",
    "osdkProperty": "minimumCorpusLaws",
    "occurrences": 1
  },
  {
    "ednKey": ":minimum-corpus-relations",
    "keyKind": "keyword",
    "localName": "minimum-corpus-relations",
    "osdkProperty": "minimumCorpusRelations",
    "occurrences": 1
  },
  {
    "ednKey": ":minimum-corpus-sources",
    "keyKind": "keyword",
    "localName": "minimum-corpus-sources",
    "osdkProperty": "minimumCorpusSources",
    "occurrences": 1
  },
  {
    "ednKey": ":minimum-courts",
    "keyKind": "keyword",
    "localName": "minimum-courts",
    "osdkProperty": "minimumCourts",
    "occurrences": 1
  },
  {
    "ednKey": ":minimum-hanrei-international-courts-covered",
    "keyKind": "keyword",
    "localName": "minimum-hanrei-international-courts-covered",
    "osdkProperty": "minimumHanreiInternationalCourtsCovered",
    "occurrences": 1
  },
  {
    "ednKey": ":minimum-jurisdictions",
    "keyKind": "keyword",
    "localName": "minimum-jurisdictions",
    "osdkProperty": "minimumJurisdictions",
    "occurrences": 1
  },
  {
    "ednKey": ":minimum-legal-sources",
    "keyKind": "keyword",
    "localName": "minimum-legal-sources",
    "osdkProperty": "minimumLegalSources",
    "occurrences": 1
  },
  {
    "ednKey": ":minimum-legislatures",
    "keyKind": "keyword",
    "localName": "minimum-legislatures",
    "osdkProperty": "minimumLegislatures",
    "occurrences": 1
  },
  {
    "ednKey": ":minimum-wave-1",
    "keyKind": "keyword",
    "localName": "minimum-wave-1",
    "osdkProperty": "minimumWave1",
    "occurrences": 1
  },
  {
    "ednKey": ":present?",
    "keyKind": "keyword",
    "localName": "present?",
    "osdkProperty": "present",
    "occurrences": 4
  },
  {
    "ednKey": ":quality/as-of",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "as-of",
    "osdkProperty": "qualityAsOf",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/corpus",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "corpus",
    "osdkProperty": "qualityCorpus",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/courts",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "courts",
    "osdkProperty": "qualityCourts",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/doc-literal-url",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "doc-literal-url",
    "osdkProperty": "qualityDocLiteralUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/entities",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "entities",
    "osdkProperty": "qualityEntities",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/hanrei-international-courts-covered",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "hanrei-international-courts-covered",
    "osdkProperty": "qualityHanreiInternationalCourtsCovered",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/jurisdictions",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "jurisdictions",
    "osdkProperty": "qualityJurisdictions",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/legal-sources",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "legal-sources",
    "osdkProperty": "qualityLegalSources",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/legislatures",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "legislatures",
    "osdkProperty": "qualityLegislatures",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/license-doc-literal",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "license-doc-literal",
    "osdkProperty": "qualityLicenseDocLiteral",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/license-general-legal-knowledge",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "license-general-legal-knowledge",
    "osdkProperty": "qualityLicenseGeneralLegalKnowledge",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/missing-required-license-basis",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "missing-required-license-basis",
    "osdkProperty": "qualityMissingRequiredLicenseBasis",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/missing-required-provenance-doc",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "missing-required-provenance-doc",
    "osdkProperty": "qualityMissingRequiredProvenanceDoc",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/text-bytes-held-here",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "text-bytes-held-here",
    "osdkProperty": "qualityTextBytesHeldHere",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/thresholds",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "thresholds",
    "osdkProperty": "qualityThresholds",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/tier-a",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "tier-a",
    "osdkProperty": "qualityTierA",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/tier-b",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "tier-b",
    "osdkProperty": "qualityTierB",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/tier-unspecified",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "tier-unspecified",
    "osdkProperty": "qualityTierUnspecified",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/wave-1",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "wave-1",
    "osdkProperty": "qualityWave1",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/wave-future",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "wave-future",
    "osdkProperty": "qualityWaveFuture",
    "occurrences": 1
  },
  {
    "ednKey": ":quality/with-url",
    "keyKind": "keyword",
    "namespace": "quality",
    "localName": "with-url",
    "osdkProperty": "qualityWithUrl",
    "occurrences": 1
  },
  {
    "ednKey": ":relations",
    "keyKind": "keyword",
    "localName": "relations",
    "osdkProperty": "relations",
    "occurrences": 4
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "DataQualityReportRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/quality-report.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/quality-report.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/quality-report.edn#root",
      "qualityAsOf": "2026-08-04",
      "qualityCorpus": "{\":corpus/by-source\":[{\":dataset\":\"jp.go.e-gov.elaws\",\":jurisdiction\":\"JPN\",\":laws\":9536,\":laws-with-text\":9523,\":present?\":true,\":relations\":7793},{\":dataset\":\"eu.europa.eur-lex\",\":jurisdiction\":\"EU\",\":laws\":64237,\":laws-with-text\":1114,\":present?\":true,\":relations\":524077},{\":dataset\":\"uk.gov.legislation\",\":jurisdiction\":\"GBR\",\":laws\":3267,\":laws-with-text\":3267,\":present?\":true,\":relations\":103333},{\":dataset\":\"gov.govinfo.bulkdata\",\":jurisdiction\":\"USA\",\":laws\":18154,\":laws-with-text\":18066,\":present?\":true,\":relations\":11265}],\":corpus/laws\":95194,\":corpus/laws-with-text\":31970,\":corpus/present?\":true,\":corpus/relations\":646468,\":corpus/relations-resolved\":370551,\":corpus/shards\":42,\":corpus/sources\":4,\":corpus/sources-declared\":4,\":corpus/text-bytes-addressed\":3425189407}",
      "qualityCourts": 144,
      "qualityDocLiteralUrl": 5,
      "qualityEntities": 568,
      "qualityHanreiInternationalCourtsCovered": 8,
      "qualityJurisdictions": 198,
      "qualityLegalSources": 35,
      "qualityLegislatures": 186,
      "qualityLicenseDocLiteral": 6,
      "qualityLicenseGeneralLegalKnowledge": 21,
      "qualityMissingRequiredLicenseBasis": 0,
      "qualityMissingRequiredProvenanceDoc": 0,
      "qualityTextBytesHeldHere": 0,
      "qualityThresholds": "{\":maximum-missing-required-license-basis\":0,\":maximum-missing-required-provenance-doc\":0,\":maximum-text-bytes-held-here\":0,\":minimum-corpus-laws\":90000,\":minimum-corpus-relations\":600000,\":minimum-corpus-sources\":4,\":minimum-courts\":100,\":minimum-hanrei-international-courts-covered\":8,\":minimum-jurisdictions\":150,\":minimum-legal-sources\":30,\":minimum-legislatures\":150,\":minimum-wave-1\":5}",
      "qualityTierA": 22,
      "qualityTierB": 13,
      "qualityTierUnspecified": 0,
      "qualityWave1": 6,
      "qualityWaveFuture": 29,
      "qualityWithUrl": 34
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
          "name": "as-of",
          "ns": "quality"
        },
        "2026-08-04"
      ],
      [
        {
          "$edn": "kw",
          "name": "corpus",
          "ns": "quality"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "by-source",
                "ns": "corpus"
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
                          "name": "dataset"
                        },
                        "jp.go.e-gov.elaws"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "jurisdiction"
                        },
                        "JPN"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "laws"
                        },
                        9536
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "laws-with-text"
                        },
                        9523
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "present?"
                        },
                        true
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "relations"
                        },
                        7793
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "dataset"
                        },
                        "eu.europa.eur-lex"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "jurisdiction"
                        },
                        "EU"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "laws"
                        },
                        64237
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "laws-with-text"
                        },
                        1114
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "present?"
                        },
                        true
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "relations"
                        },
                        524077
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "dataset"
                        },
                        "uk.gov.legislation"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "jurisdiction"
                        },
                        "GBR"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "laws"
                        },
                        3267
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "laws-with-text"
                        },
                        3267
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "present?"
                        },
                        true
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "relations"
                        },
                        103333
                      ]
                    ]
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "dataset"
                        },
                        "gov.govinfo.bulkdata"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "jurisdiction"
                        },
                        "USA"
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "laws"
                        },
                        18154
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "laws-with-text"
                        },
                        18066
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "present?"
                        },
                        true
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "relations"
                        },
                        11265
                      ]
                    ]
                  }
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "laws",
                "ns": "corpus"
              },
              95194
            ],
            [
              {
                "$edn": "kw",
                "name": "laws-with-text",
                "ns": "corpus"
              },
              31970
            ],
            [
              {
                "$edn": "kw",
                "name": "present?",
                "ns": "corpus"
              },
              true
            ],
            [
              {
                "$edn": "kw",
                "name": "relations",
                "ns": "corpus"
              },
              646468
            ],
            [
              {
                "$edn": "kw",
                "name": "relations-resolved",
                "ns": "corpus"
              },
              370551
            ],
            [
              {
                "$edn": "kw",
                "name": "shards",
                "ns": "corpus"
              },
              42
            ],
            [
              {
                "$edn": "kw",
                "name": "sources",
                "ns": "corpus"
              },
              4
            ],
            [
              {
                "$edn": "kw",
                "name": "sources-declared",
                "ns": "corpus"
              },
              4
            ],
            [
              {
                "$edn": "kw",
                "name": "text-bytes-addressed",
                "ns": "corpus"
              },
              3425189407
            ]
          ],
          "defaultNs": "corpus"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "courts",
          "ns": "quality"
        },
        144
      ],
      [
        {
          "$edn": "kw",
          "name": "doc-literal-url",
          "ns": "quality"
        },
        5
      ],
      [
        {
          "$edn": "kw",
          "name": "entities",
          "ns": "quality"
        },
        568
      ],
      [
        {
          "$edn": "kw",
          "name": "hanrei-international-courts-covered",
          "ns": "quality"
        },
        8
      ],
      [
        {
          "$edn": "kw",
          "name": "jurisdictions",
          "ns": "quality"
        },
        198
      ],
      [
        {
          "$edn": "kw",
          "name": "legal-sources",
          "ns": "quality"
        },
        35
      ],
      [
        {
          "$edn": "kw",
          "name": "legislatures",
          "ns": "quality"
        },
        186
      ],
      [
        {
          "$edn": "kw",
          "name": "license-doc-literal",
          "ns": "quality"
        },
        6
      ],
      [
        {
          "$edn": "kw",
          "name": "license-general-legal-knowledge",
          "ns": "quality"
        },
        21
      ],
      [
        {
          "$edn": "kw",
          "name": "missing-required-license-basis",
          "ns": "quality"
        },
        0
      ],
      [
        {
          "$edn": "kw",
          "name": "missing-required-provenance-doc",
          "ns": "quality"
        },
        0
      ],
      [
        {
          "$edn": "kw",
          "name": "text-bytes-held-here",
          "ns": "quality"
        },
        0
      ],
      [
        {
          "$edn": "kw",
          "name": "thresholds",
          "ns": "quality"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "maximum-missing-required-license-basis"
              },
              0
            ],
            [
              {
                "$edn": "kw",
                "name": "maximum-missing-required-provenance-doc"
              },
              0
            ],
            [
              {
                "$edn": "kw",
                "name": "maximum-text-bytes-held-here"
              },
              0
            ],
            [
              {
                "$edn": "kw",
                "name": "minimum-corpus-laws"
              },
              90000
            ],
            [
              {
                "$edn": "kw",
                "name": "minimum-corpus-relations"
              },
              600000
            ],
            [
              {
                "$edn": "kw",
                "name": "minimum-corpus-sources"
              },
              4
            ],
            [
              {
                "$edn": "kw",
                "name": "minimum-courts"
              },
              100
            ],
            [
              {
                "$edn": "kw",
                "name": "minimum-hanrei-international-courts-covered"
              },
              8
            ],
            [
              {
                "$edn": "kw",
                "name": "minimum-jurisdictions"
              },
              150
            ],
            [
              {
                "$edn": "kw",
                "name": "minimum-legal-sources"
              },
              30
            ],
            [
              {
                "$edn": "kw",
                "name": "minimum-legislatures"
              },
              150
            ],
            [
              {
                "$edn": "kw",
                "name": "minimum-wave-1"
              },
              5
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "tier-a",
          "ns": "quality"
        },
        22
      ],
      [
        {
          "$edn": "kw",
          "name": "tier-b",
          "ns": "quality"
        },
        13
      ],
      [
        {
          "$edn": "kw",
          "name": "tier-unspecified",
          "ns": "quality"
        },
        0
      ],
      [
        {
          "$edn": "kw",
          "name": "wave-1",
          "ns": "quality"
        },
        6
      ],
      [
        {
          "$edn": "kw",
          "name": "wave-future",
          "ns": "quality"
        },
        29
      ],
      [
        {
          "$edn": "kw",
          "name": "with-url",
          "ns": "quality"
        },
        34
      ]
    ],
    "defaultNs": "quality"
  }
] as const;
