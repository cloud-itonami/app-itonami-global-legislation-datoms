// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: queries/examples.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "queries/examples.edn",
  "sourceSha256": "c3dc27d6fefcede2751006c47e1cb22b39f235f19c71c06acecc72a623abe6b4",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "QueriesExamplesRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":args",
    "keyKind": "keyword",
    "localName": "args",
    "osdkProperty": "args",
    "occurrences": 23
  },
  {
    "ednKey": ":cn-scrutiny-flagged",
    "keyKind": "keyword",
    "localName": "cn-scrutiny-flagged",
    "osdkProperty": "cnScrutinyFlagged",
    "occurrences": 1
  },
  {
    "ednKey": ":corpus-coverage-by-jurisdiction",
    "keyKind": "keyword",
    "localName": "corpus-coverage-by-jurisdiction",
    "osdkProperty": "corpusCoverageByJurisdiction",
    "occurrences": 1
  },
  {
    "ednKey": ":corpus-loaded?",
    "keyKind": "keyword",
    "localName": "corpus-loaded?",
    "osdkProperty": "corpusLoaded",
    "occurrences": 1
  },
  {
    "ednKey": ":corpus-source-license",
    "keyKind": "keyword",
    "localName": "corpus-source-license",
    "osdkProperty": "corpusSourceLicense",
    "occurrences": 1
  },
  {
    "ednKey": ":court-for-jurisdiction",
    "keyKind": "keyword",
    "localName": "court-for-jurisdiction",
    "osdkProperty": "courtForJurisdiction",
    "occurrences": 1
  },
  {
    "ednKey": ":dangling-edges",
    "keyKind": "keyword",
    "localName": "dangling-edges",
    "osdkProperty": "danglingEdges",
    "occurrences": 1
  },
  {
    "ednKey": ":general-legal-knowledge-graded-sources",
    "keyKind": "keyword",
    "localName": "general-legal-knowledge-graded-sources",
    "osdkProperty": "generalLegalKnowledgeGradedSources",
    "occurrences": 1
  },
  {
    "ednKey": ":hanrei-coverage-snapshot",
    "keyKind": "keyword",
    "localName": "hanrei-coverage-snapshot",
    "osdkProperty": "hanreiCoverageSnapshot",
    "occurrences": 1
  },
  {
    "ednKey": ":hanrei-international-courts-coverage",
    "keyKind": "keyword",
    "localName": "hanrei-international-courts-coverage",
    "osdkProperty": "hanreiInternationalCourtsCoverage",
    "occurrences": 1
  },
  {
    "ednKey": ":law-by-key",
    "keyKind": "keyword",
    "localName": "law-by-key",
    "osdkProperty": "lawByKey",
    "occurrences": 1
  },
  {
    "ednKey": ":laws-by-jurisdiction-and-status",
    "keyKind": "keyword",
    "localName": "laws-by-jurisdiction-and-status",
    "osdkProperty": "lawsByJurisdictionAndStatus",
    "occurrences": 1
  },
  {
    "ednKey": ":legal-basis-closure",
    "keyKind": "keyword",
    "localName": "legal-basis-closure",
    "osdkProperty": "legalBasisClosure",
    "occurrences": 1
  },
  {
    "ednKey": ":legislature-and-court-count-by-jurisdiction-kind",
    "keyKind": "keyword",
    "localName": "legislature-and-court-count-by-jurisdiction-kind",
    "osdkProperty": "legislatureAndCourtCountByJurisdictionKind",
    "occurrences": 1
  },
  {
    "ednKey": ":legislature-for-source-jurisdiction",
    "keyKind": "keyword",
    "localName": "legislature-for-source-jurisdiction",
    "osdkProperty": "legislatureForSourceJurisdiction",
    "occurrences": 1
  },
  {
    "ednKey": ":prohibited-sources",
    "keyKind": "keyword",
    "localName": "prohibited-sources",
    "osdkProperty": "prohibitedSources",
    "occurrences": 1
  },
  {
    "ednKey": ":queries",
    "keyKind": "keyword",
    "localName": "queries",
    "osdkProperty": "queries",
    "occurrences": 1
  },
  {
    "ednKey": ":query",
    "keyKind": "keyword",
    "localName": "query",
    "osdkProperty": "query",
    "occurrences": 23
  },
  {
    "ednKey": ":relation-count-by-kind",
    "keyKind": "keyword",
    "localName": "relation-count-by-kind",
    "osdkProperty": "relationCountByKind",
    "occurrences": 1
  },
  {
    "ednKey": ":rules",
    "keyKind": "keyword",
    "localName": "rules",
    "osdkProperty": "rules",
    "occurrences": 1
  },
  {
    "ednKey": ":sources-by-jurisdiction",
    "keyKind": "keyword",
    "localName": "sources-by-jurisdiction",
    "osdkProperty": "sourcesByJurisdiction",
    "occurrences": 1
  },
  {
    "ednKey": ":text-address",
    "keyKind": "keyword",
    "localName": "text-address",
    "osdkProperty": "textAddress",
    "occurrences": 1
  },
  {
    "ednKey": ":tier-a-sources",
    "keyKind": "keyword",
    "localName": "tier-a-sources",
    "osdkProperty": "tierASources",
    "occurrences": 1
  },
  {
    "ednKey": ":usage",
    "keyKind": "keyword",
    "localName": "usage",
    "osdkProperty": "usage",
    "occurrences": 1
  },
  {
    "ednKey": ":wave-1-sources",
    "keyKind": "keyword",
    "localName": "wave-1-sources",
    "osdkProperty": "wave1Sources",
    "occurrences": 1
  },
  {
    "ednKey": ":what-amends",
    "keyKind": "keyword",
    "localName": "what-amends",
    "osdkProperty": "whatAmends",
    "occurrences": 1
  },
  {
    "ednKey": ":what-repeals",
    "keyKind": "keyword",
    "localName": "what-repeals",
    "osdkProperty": "whatRepeals",
    "occurrences": 1
  },
  {
    "ednKey": ":what-this-amends",
    "keyKind": "keyword",
    "localName": "what-this-amends",
    "osdkProperty": "whatThisAmends",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "QueriesExamplesRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::queries/examples.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::queries/examples.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::queries/examples.edn#root",
      "queries": "{\":wave-1-sources\":{\":args\":[],\":query\":[\":find\",\"?id\",\"?name\",\":in\",\"$\",\":where\",[\"?e\",\":legal-source/id\",\"?id\"],[\"?e\",\":legal-source/wave\",\":wave/w1\"],[\"?e\",\":legal-source/name\",\"?name\"]]},\":tier-a-sources\":{\":args\":[],\":query\":[\":find\",\"?id\",\"?jurisdiction\",\":in\",\"$\",\":where\",[\"?e\",\":legal-source/id\",\"?id\"],[\"?e\",\":legal-source/license-tier\",\":tier/a\"],[\"?e\",\":legal-source/jurisdiction\",\"?jurisdiction\"]]},\":sources-by-jurisdiction\":{\":args\":[\"?jurisdiction\"],\":query\":[\":find\",\"?id\",\"?name\",\"?family\",\":in\",\"$\",\"?jurisdiction\",\":where\",[\"?e\",\":legal-source/jurisdiction\",\"?jurisdiction\"],[\"?e\",\":legal-source/id\",\"?id\"],[\"?e\",\":legal-source/name\",\"?name\"],[\"?e\",\":legal-source/family\",\"?family\"]]},\":prohibited-sources\":{\":args\":[],\":query\":[\":find\",\"?name\",\":in\",\"$\",\":where\",[\"?e\",\":prohibited-source/id\",\"_\"],[\"?e\",\":prohibited-source/name\",\"?name\"]]},\":cn-scrutiny-flagged\":{\":args\":[],\":query\":[\":find\",\"?id\",\"?scrutiny\",\":in\",\"$\",\":where\",[\"?e\",\":legal-source/id\",\"?id\"],[\"?e\",\":legal-source/scrutiny\",\"?scrutiny\"]]},\":legislature-for-source-jurisdiction\":{\":args\":[],\":query\":[\":find\",\"?source-id\",\"?legislature-name\",\"?official-url\",\":in\",\"$\",\":where\",[\"?s\",\":legal-source/id\",\"?source-id\"],[\"?s\",\":legal-source/jurisdiction\",\"?jurisdiction\"],[\"?l\",\":legislature/jurisdiction\",\"?jurisdiction\"],[\"?l\",\":legislature/name\",\"?legislature-name\"],[\"?l\",\":legislature/official-url\",\"?official-url\"]]},\":hanrei-coverage-snapshot\":{\":args\":[],\":query\":[\":find\",[\"?national\",\"?international\"],\":where\",[\"?e\",\":hanrei.coverage/national-jurisdictions\",\"?national\"],[\"?e\",\":hanrei.coverage/international-courts\",\"?international\"]]},\":hanrei-international-courts-coverage\":{\":args\":[],\":query\":[\":find\",\"?id\",\"?court-code\",\"?name\",\":in\",\"$\",\":where\",[\"?e\",\":legal-source/id\",\"?id\"],[\"?e\",\":legal-source/hanrei-court-code\",\"?court-code\"],[\"?e\",\":legal-source/name\",\"?name\"]]},\":court-for-jurisdiction\":{\":args\":[\"?jurisdiction\"],\":query\":[\":find\",\"?name\",\"?official-url\",\":in\",\"$\",\"?jurisdiction\",\":where\",[\"?c\",\":court/jurisdiction\",\"?jurisdiction\"],[\"?c\",\":court/name\",\"?name\"],[\"?c\",\":court/official-url\",\"?official-url\"]]},\":general-legal-knowledge-graded-sources\":{\":args\":[],\":query\":[\":find\",\"?id\",\"?license\",\"?basis\",\":in\",\"$\",\":where\",[\"?e\",\":legal-source/id\",\"?id\"],[\"?e\",\":legal-source/license-provenance\",\":general-legal-knowledge\"],[\"?e\",\":legal-source/license\",\"?license\"],[\"?e\",\":legal-source/license-basis\",\"?basis\"]]},\":legislature-and-court-count-by-jurisdiction-kind\":{\":args\":[],\":query\":[\":find\",\"?kind\",[\"count\",\"?j\"],\":in\",\"$\",\":where\",[\"?j\",\":jurisdiction/code\",\"_\"],[\"?j\",\":jurisdiction/kind\",\"?kind\"]]},\":corpus-loaded?\":{\":args\":[],\":query\":[\":find\",[\"count\",\"?e\"],\".\",\":in\",\"$\",\":where\",[\"?e\",\":law/key\",\"_\"]]},\":law-by-key\":{\":args\":[\"?key\"],\":query\":[\":find\",[\"pull\",\"?e\",[\"*\"]],\".\",\":in\",\"$\",\"?key\",\":where\",[\"?e\",\":law/key\",\"?key\"]]},\":laws-by-jurisdiction-and-status\":{\":args\":[\"?jurisdiction\",\"?status\"],\":query\":[\":find\",\"?key\",\"?title\",\":in\",\"$\",\"?jurisdiction\",\"?status\",\":where\",[\"?e\",\":law/jurisdiction\",\"?jurisdiction\"],[\"?e\",\":law/status\",\"?status\"],[\"?e\",\":law/key\",\"?key\"],[\"?e\",\":law/title\",\"?title\"]]},\":what-amends\":{\":args\":[\"?key\"],\":query\":[\":find\",\"?from\",\"?evidence\",\":in\",\"$\",\"?key\",\":where\",[\"?r\",\":law.rel/to\",\"?key\"],[\"?r\",\":law.rel/kind\",\":law.rel/amends\"],[\"?r\",\":law.rel/from\",\"?from\"],[[\"get-else\",\"$\",\"?r\",\":law.rel/evidence\",\"\"],\"?evidence\"]]},\":what-this-amends\":{\":args\":[\"?key\"],\":query\":[\":find\",\"?to\",\":in\",\"$\",\"?key\",\":where\",[\"?r\",\":law.rel/from\",\"?key\"],[\"?r\",\":law.rel/kind\",\":law.rel/amends\"],[\"?r\",\":law.rel/to\",\"?to\"]]},\":what-repeals\":{\":args\":[\"?key\"],\":query\":[\":find\",\"?from\",\"?kind\",\":in\",\"$\",\"?key\",\":where\",[\"?r\",\":law.rel/to\",\"?key\"],[\"?r\",\":law.rel/kind\",\"?kind\"],[[\"contains?\",[\":law.rel/repeals\",\":law.rel/implicitly-repeals\"],\"?kind\"]],[\"?r\",\":law.rel/from\",\"?from\"]]},\":legal-basis-closure\":{\":args\":[\"?key\"],\":query\":[\":find\",\"?ancestor\",\":in\",\"$\",\"%\",\"?key\",\":where\",[\"basis\",\"?key\",\"?ancestor\"]],\":rules\":[[[\"basis\",\"?a\",\"?b\"],[\"?r\",\":law.rel/from\",\"?a\"],[\"?r\",\":law.rel/kind\",\":law.rel/based-on\"],[\"?r\",\":law.rel/to\",\"?b\"]],[[\"basis\",\"?a\",\"?b\"],[\"?r\",\":law.rel/from\",\"?a\"],[\"?r\",\":law.rel/kind\",\":law.rel/based-on\"],[\"?r\",\":law.rel/to\",\"?mid\"],[\"basis\",\"?mid\",\"?b\"]]]},\":relation-count-by-kind\":{\":args\":[],\":query\":[\":find\",\"?kind\",[\"count\",\"?r\"],\":in\",\"$\",\":where\",[\"?r\",\":law.rel/id\",\"_\"],[\"?r\",\":law.rel/kind\",\"?kind\"]]},\":dangling-edges\":{\":args\":[],\":query\":[\":find\",\"?from\",\"?kind\",\"?to\",\":in\",\"$\",\":where\",[\"?r\",\":law.rel/resolved?\",false],[\"?r\",\":law.rel/from\",\"?from\"],[\"?r\",\":law.rel/kind\",\"?kind\"],[\"?r\",\":law.rel/to\",\"?to\"]]},\":text-address\":{\":args\":[\"?key\"],\":query\":[\":find\",[\"?dataset\",\"?path\",\"?sha\",\"?bytes\"],\":in\",\"$\",\"?key\",\":where\",[\"?e\",\":law/key\",\"?key\"],[\"?e\",\":law.text/dataset\",\"?dataset\"],[[\"get-else\",\"$\",\"?e\",\":law.text/path\",\"\"],\"?path\"],[\"?e\",\":law.text/sha256\",\"?sha\"],[\"?e\",\":law.text/bytes\",\"?bytes\"]]},\":corpus-coverage-by-jurisdiction\":{\":args\":[],\":query\":[\":find\",\"?jurisdiction\",[\"count\",\"?e\"],\":in\",\"$\",\":where\",[\"?e\",\":law/key\",\"_\"],[\"?e\",\":law/jurisdiction\",\"?jurisdiction\"]]},\":corpus-source-license\":{\":args\":[\"?key\"],\":query\":[\":find\",[\"?source-id\",\"?license\",\"?tier\"],\":in\",\"$\",\"?key\",\":where\",[\"?e\",\":law/key\",\"?key\"],[\"?e\",\":law/source-id\",\"?source-id\"],[\"?s\",\":legal-source/id\",\"?source-id\"],[\"?s\",\":legal-source/license\",\"?license\"],[\"?s\",\":legal-source/license-tier\",\"?tier\"]]}}",
      "usage": "(require '[datascript.core :as d] '[clojure.edn :as edn]) (def db (d/db-with (d/empty-db (edn/read-string (slurp \"schema/legislation.edn\"))) (edn/read-string (slurp \"data/datascript-tx.edn\")))) (d/q (:query (get-in (edn/read-string (slurp \"queries/examples.edn\")) [:queries :sources-by-jurisdiction])) db \"JPN\")"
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
          "name": "queries"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "name": "wave-1-sources"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?id"
                        },
                        {
                          "$edn": "sym",
                          "name": "?name"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "id"
                            },
                            {
                              "$edn": "sym",
                              "name": "?id"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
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
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "name"
                            },
                            {
                              "$edn": "sym",
                              "name": "?name"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "tier-a-sources"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?id"
                        },
                        {
                          "$edn": "sym",
                          "name": "?jurisdiction"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "id"
                            },
                            {
                              "$edn": "sym",
                              "name": "?id"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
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
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "jurisdiction"
                            },
                            {
                              "$edn": "sym",
                              "name": "?jurisdiction"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "sources-by-jurisdiction"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "sym",
                          "name": "?jurisdiction"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?id"
                        },
                        {
                          "$edn": "sym",
                          "name": "?name"
                        },
                        {
                          "$edn": "sym",
                          "name": "?family"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "sym",
                          "name": "?jurisdiction"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "jurisdiction"
                            },
                            {
                              "$edn": "sym",
                              "name": "?jurisdiction"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "id"
                            },
                            {
                              "$edn": "sym",
                              "name": "?id"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "name"
                            },
                            {
                              "$edn": "sym",
                              "name": "?name"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "family"
                            },
                            {
                              "$edn": "sym",
                              "name": "?family"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "prohibited-sources"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?name"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "prohibited-source",
                              "name": "id"
                            },
                            {
                              "$edn": "sym",
                              "name": "_"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "prohibited-source",
                              "name": "name"
                            },
                            {
                              "$edn": "sym",
                              "name": "?name"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "cn-scrutiny-flagged"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?id"
                        },
                        {
                          "$edn": "sym",
                          "name": "?scrutiny"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "id"
                            },
                            {
                              "$edn": "sym",
                              "name": "?id"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "scrutiny"
                            },
                            {
                              "$edn": "sym",
                              "name": "?scrutiny"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "legislature-for-source-jurisdiction"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?source-id"
                        },
                        {
                          "$edn": "sym",
                          "name": "?legislature-name"
                        },
                        {
                          "$edn": "sym",
                          "name": "?official-url"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?s"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "id"
                            },
                            {
                              "$edn": "sym",
                              "name": "?source-id"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?s"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "jurisdiction"
                            },
                            {
                              "$edn": "sym",
                              "name": "?jurisdiction"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?l"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legislature",
                              "name": "jurisdiction"
                            },
                            {
                              "$edn": "sym",
                              "name": "?jurisdiction"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?l"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legislature",
                              "name": "name"
                            },
                            {
                              "$edn": "sym",
                              "name": "?legislature-name"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?l"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legislature",
                              "name": "official-url"
                            },
                            {
                              "$edn": "sym",
                              "name": "?official-url"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "hanrei-coverage-snapshot"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?national"
                            },
                            {
                              "$edn": "sym",
                              "name": "?international"
                            }
                          ]
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "hanrei.coverage",
                              "name": "national-jurisdictions"
                            },
                            {
                              "$edn": "sym",
                              "name": "?national"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "hanrei.coverage",
                              "name": "international-courts"
                            },
                            {
                              "$edn": "sym",
                              "name": "?international"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "hanrei-international-courts-coverage"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?id"
                        },
                        {
                          "$edn": "sym",
                          "name": "?court-code"
                        },
                        {
                          "$edn": "sym",
                          "name": "?name"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "id"
                            },
                            {
                              "$edn": "sym",
                              "name": "?id"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "hanrei-court-code"
                            },
                            {
                              "$edn": "sym",
                              "name": "?court-code"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "name"
                            },
                            {
                              "$edn": "sym",
                              "name": "?name"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "court-for-jurisdiction"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "sym",
                          "name": "?jurisdiction"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?name"
                        },
                        {
                          "$edn": "sym",
                          "name": "?official-url"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "sym",
                          "name": "?jurisdiction"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?c"
                            },
                            {
                              "$edn": "kw",
                              "ns": "court",
                              "name": "jurisdiction"
                            },
                            {
                              "$edn": "sym",
                              "name": "?jurisdiction"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?c"
                            },
                            {
                              "$edn": "kw",
                              "ns": "court",
                              "name": "name"
                            },
                            {
                              "$edn": "sym",
                              "name": "?name"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?c"
                            },
                            {
                              "$edn": "kw",
                              "ns": "court",
                              "name": "official-url"
                            },
                            {
                              "$edn": "sym",
                              "name": "?official-url"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "general-legal-knowledge-graded-sources"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?id"
                        },
                        {
                          "$edn": "sym",
                          "name": "?license"
                        },
                        {
                          "$edn": "sym",
                          "name": "?basis"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "id"
                            },
                            {
                              "$edn": "sym",
                              "name": "?id"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "license-provenance"
                            },
                            {
                              "$edn": "kw",
                              "name": "general-legal-knowledge"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "license"
                            },
                            {
                              "$edn": "sym",
                              "name": "?license"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "license-basis"
                            },
                            {
                              "$edn": "sym",
                              "name": "?basis"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "legislature-and-court-count-by-jurisdiction-kind"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?kind"
                        },
                        {
                          "$edn": "list",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "count"
                            },
                            {
                              "$edn": "sym",
                              "name": "?j"
                            }
                          ]
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?j"
                            },
                            {
                              "$edn": "kw",
                              "ns": "jurisdiction",
                              "name": "code"
                            },
                            {
                              "$edn": "sym",
                              "name": "_"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?j"
                            },
                            {
                              "$edn": "kw",
                              "ns": "jurisdiction",
                              "name": "kind"
                            },
                            {
                              "$edn": "sym",
                              "name": "?kind"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "corpus-loaded?"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "list",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "count"
                            },
                            {
                              "$edn": "sym",
                              "name": "?e"
                            }
                          ]
                        },
                        {
                          "$edn": "sym",
                          "name": "."
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law",
                              "name": "key"
                            },
                            {
                              "$edn": "sym",
                              "name": "_"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "law-by-key"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "sym",
                          "name": "?key"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "list",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "pull"
                            },
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                {
                                  "$edn": "sym",
                                  "name": "*"
                                }
                              ]
                            }
                          ]
                        },
                        {
                          "$edn": "sym",
                          "name": "."
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "sym",
                          "name": "?key"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law",
                              "name": "key"
                            },
                            {
                              "$edn": "sym",
                              "name": "?key"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "laws-by-jurisdiction-and-status"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "sym",
                          "name": "?jurisdiction"
                        },
                        {
                          "$edn": "sym",
                          "name": "?status"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?key"
                        },
                        {
                          "$edn": "sym",
                          "name": "?title"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "sym",
                          "name": "?jurisdiction"
                        },
                        {
                          "$edn": "sym",
                          "name": "?status"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law",
                              "name": "jurisdiction"
                            },
                            {
                              "$edn": "sym",
                              "name": "?jurisdiction"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law",
                              "name": "status"
                            },
                            {
                              "$edn": "sym",
                              "name": "?status"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law",
                              "name": "key"
                            },
                            {
                              "$edn": "sym",
                              "name": "?key"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law",
                              "name": "title"
                            },
                            {
                              "$edn": "sym",
                              "name": "?title"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "what-amends"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "sym",
                          "name": "?key"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?from"
                        },
                        {
                          "$edn": "sym",
                          "name": "?evidence"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "sym",
                          "name": "?key"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?r"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.rel",
                              "name": "to"
                            },
                            {
                              "$edn": "sym",
                              "name": "?key"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?r"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.rel",
                              "name": "kind"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.rel",
                              "name": "amends"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?r"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.rel",
                              "name": "from"
                            },
                            {
                              "$edn": "sym",
                              "name": "?from"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "list",
                              "items": [
                                {
                                  "$edn": "sym",
                                  "name": "get-else"
                                },
                                {
                                  "$edn": "sym",
                                  "name": "$"
                                },
                                {
                                  "$edn": "sym",
                                  "name": "?r"
                                },
                                {
                                  "$edn": "kw",
                                  "ns": "law.rel",
                                  "name": "evidence"
                                },
                                ""
                              ]
                            },
                            {
                              "$edn": "sym",
                              "name": "?evidence"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "what-this-amends"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "sym",
                          "name": "?key"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?to"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "sym",
                          "name": "?key"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?r"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.rel",
                              "name": "from"
                            },
                            {
                              "$edn": "sym",
                              "name": "?key"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?r"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.rel",
                              "name": "kind"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.rel",
                              "name": "amends"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?r"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.rel",
                              "name": "to"
                            },
                            {
                              "$edn": "sym",
                              "name": "?to"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "what-repeals"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "sym",
                          "name": "?key"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?from"
                        },
                        {
                          "$edn": "sym",
                          "name": "?kind"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "sym",
                          "name": "?key"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?r"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.rel",
                              "name": "to"
                            },
                            {
                              "$edn": "sym",
                              "name": "?key"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?r"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.rel",
                              "name": "kind"
                            },
                            {
                              "$edn": "sym",
                              "name": "?kind"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "list",
                              "items": [
                                {
                                  "$edn": "sym",
                                  "name": "contains?"
                                },
                                {
                                  "$edn": "set",
                                  "items": [
                                    {
                                      "$edn": "kw",
                                      "ns": "law.rel",
                                      "name": "repeals"
                                    },
                                    {
                                      "$edn": "kw",
                                      "ns": "law.rel",
                                      "name": "implicitly-repeals"
                                    }
                                  ]
                                },
                                {
                                  "$edn": "sym",
                                  "name": "?kind"
                                }
                              ]
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?r"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.rel",
                              "name": "from"
                            },
                            {
                              "$edn": "sym",
                              "name": "?from"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "legal-basis-closure"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "sym",
                          "name": "?key"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?ancestor"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "sym",
                          "name": "%"
                        },
                        {
                          "$edn": "sym",
                          "name": "?key"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "list",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "basis"
                            },
                            {
                              "$edn": "sym",
                              "name": "?key"
                            },
                            {
                              "$edn": "sym",
                              "name": "?ancestor"
                            }
                          ]
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "rules"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "list",
                              "items": [
                                {
                                  "$edn": "sym",
                                  "name": "basis"
                                },
                                {
                                  "$edn": "sym",
                                  "name": "?a"
                                },
                                {
                                  "$edn": "sym",
                                  "name": "?b"
                                }
                              ]
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                {
                                  "$edn": "sym",
                                  "name": "?r"
                                },
                                {
                                  "$edn": "kw",
                                  "ns": "law.rel",
                                  "name": "from"
                                },
                                {
                                  "$edn": "sym",
                                  "name": "?a"
                                }
                              ]
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                {
                                  "$edn": "sym",
                                  "name": "?r"
                                },
                                {
                                  "$edn": "kw",
                                  "ns": "law.rel",
                                  "name": "kind"
                                },
                                {
                                  "$edn": "kw",
                                  "ns": "law.rel",
                                  "name": "based-on"
                                }
                              ]
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                {
                                  "$edn": "sym",
                                  "name": "?r"
                                },
                                {
                                  "$edn": "kw",
                                  "ns": "law.rel",
                                  "name": "to"
                                },
                                {
                                  "$edn": "sym",
                                  "name": "?b"
                                }
                              ]
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "list",
                              "items": [
                                {
                                  "$edn": "sym",
                                  "name": "basis"
                                },
                                {
                                  "$edn": "sym",
                                  "name": "?a"
                                },
                                {
                                  "$edn": "sym",
                                  "name": "?b"
                                }
                              ]
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                {
                                  "$edn": "sym",
                                  "name": "?r"
                                },
                                {
                                  "$edn": "kw",
                                  "ns": "law.rel",
                                  "name": "from"
                                },
                                {
                                  "$edn": "sym",
                                  "name": "?a"
                                }
                              ]
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                {
                                  "$edn": "sym",
                                  "name": "?r"
                                },
                                {
                                  "$edn": "kw",
                                  "ns": "law.rel",
                                  "name": "kind"
                                },
                                {
                                  "$edn": "kw",
                                  "ns": "law.rel",
                                  "name": "based-on"
                                }
                              ]
                            },
                            {
                              "$edn": "vec",
                              "items": [
                                {
                                  "$edn": "sym",
                                  "name": "?r"
                                },
                                {
                                  "$edn": "kw",
                                  "ns": "law.rel",
                                  "name": "to"
                                },
                                {
                                  "$edn": "sym",
                                  "name": "?mid"
                                }
                              ]
                            },
                            {
                              "$edn": "list",
                              "items": [
                                {
                                  "$edn": "sym",
                                  "name": "basis"
                                },
                                {
                                  "$edn": "sym",
                                  "name": "?mid"
                                },
                                {
                                  "$edn": "sym",
                                  "name": "?b"
                                }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "relation-count-by-kind"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?kind"
                        },
                        {
                          "$edn": "list",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "count"
                            },
                            {
                              "$edn": "sym",
                              "name": "?r"
                            }
                          ]
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?r"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.rel",
                              "name": "id"
                            },
                            {
                              "$edn": "sym",
                              "name": "_"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?r"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.rel",
                              "name": "kind"
                            },
                            {
                              "$edn": "sym",
                              "name": "?kind"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "dangling-edges"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?from"
                        },
                        {
                          "$edn": "sym",
                          "name": "?kind"
                        },
                        {
                          "$edn": "sym",
                          "name": "?to"
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?r"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.rel",
                              "name": "resolved?"
                            },
                            false
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?r"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.rel",
                              "name": "from"
                            },
                            {
                              "$edn": "sym",
                              "name": "?from"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?r"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.rel",
                              "name": "kind"
                            },
                            {
                              "$edn": "sym",
                              "name": "?kind"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?r"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.rel",
                              "name": "to"
                            },
                            {
                              "$edn": "sym",
                              "name": "?to"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "text-address"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "sym",
                          "name": "?key"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?dataset"
                            },
                            {
                              "$edn": "sym",
                              "name": "?path"
                            },
                            {
                              "$edn": "sym",
                              "name": "?sha"
                            },
                            {
                              "$edn": "sym",
                              "name": "?bytes"
                            }
                          ]
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "sym",
                          "name": "?key"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law",
                              "name": "key"
                            },
                            {
                              "$edn": "sym",
                              "name": "?key"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.text",
                              "name": "dataset"
                            },
                            {
                              "$edn": "sym",
                              "name": "?dataset"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "list",
                              "items": [
                                {
                                  "$edn": "sym",
                                  "name": "get-else"
                                },
                                {
                                  "$edn": "sym",
                                  "name": "$"
                                },
                                {
                                  "$edn": "sym",
                                  "name": "?e"
                                },
                                {
                                  "$edn": "kw",
                                  "ns": "law.text",
                                  "name": "path"
                                },
                                ""
                              ]
                            },
                            {
                              "$edn": "sym",
                              "name": "?path"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.text",
                              "name": "sha256"
                            },
                            {
                              "$edn": "sym",
                              "name": "?sha"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law.text",
                              "name": "bytes"
                            },
                            {
                              "$edn": "sym",
                              "name": "?bytes"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "corpus-coverage-by-jurisdiction"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": []
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "sym",
                          "name": "?jurisdiction"
                        },
                        {
                          "$edn": "list",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "count"
                            },
                            {
                              "$edn": "sym",
                              "name": "?e"
                            }
                          ]
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law",
                              "name": "key"
                            },
                            {
                              "$edn": "sym",
                              "name": "_"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law",
                              "name": "jurisdiction"
                            },
                            {
                              "$edn": "sym",
                              "name": "?jurisdiction"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ],
            [
              {
                "$edn": "kw",
                "name": "corpus-source-license"
              },
              {
                "$edn": "map",
                "entries": [
                  [
                    {
                      "$edn": "kw",
                      "name": "args"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "sym",
                          "name": "?key"
                        }
                      ]
                    }
                  ],
                  [
                    {
                      "$edn": "kw",
                      "name": "query"
                    },
                    {
                      "$edn": "vec",
                      "items": [
                        {
                          "$edn": "kw",
                          "name": "find"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?source-id"
                            },
                            {
                              "$edn": "sym",
                              "name": "?license"
                            },
                            {
                              "$edn": "sym",
                              "name": "?tier"
                            }
                          ]
                        },
                        {
                          "$edn": "kw",
                          "name": "in"
                        },
                        {
                          "$edn": "sym",
                          "name": "$"
                        },
                        {
                          "$edn": "sym",
                          "name": "?key"
                        },
                        {
                          "$edn": "kw",
                          "name": "where"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law",
                              "name": "key"
                            },
                            {
                              "$edn": "sym",
                              "name": "?key"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?e"
                            },
                            {
                              "$edn": "kw",
                              "ns": "law",
                              "name": "source-id"
                            },
                            {
                              "$edn": "sym",
                              "name": "?source-id"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?s"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "id"
                            },
                            {
                              "$edn": "sym",
                              "name": "?source-id"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?s"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "license"
                            },
                            {
                              "$edn": "sym",
                              "name": "?license"
                            }
                          ]
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            {
                              "$edn": "sym",
                              "name": "?s"
                            },
                            {
                              "$edn": "kw",
                              "ns": "legal-source",
                              "name": "license-tier"
                            },
                            {
                              "$edn": "sym",
                              "name": "?tier"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                ]
              }
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "usage"
        },
        "(require '[datascript.core :as d] '[clojure.edn :as edn]) (def db (d/db-with (d/empty-db (edn/read-string (slurp \"schema/legislation.edn\"))) (edn/read-string (slurp \"data/datascript-tx.edn\")))) (d/q (:query (get-in (edn/read-string (slurp \"queries/examples.edn\")) [:queries :sources-by-jurisdiction])) db \"JPN\")"
      ]
    ]
  }
] as const;
