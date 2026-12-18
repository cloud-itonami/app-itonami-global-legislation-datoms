// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: coverage/external-joins.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "coverage/external-joins.edn",
  "sourceSha256": "3fe217e2796c1df74121a7ab08deed7901455548163957f9ef685118ec94bc3c",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CoverageExternalJoinsRecord",
  "CoverageExternalJoinsCoverageExternalJoinsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":coverage/external-joins",
    "keyKind": "keyword",
    "namespace": "coverage",
    "localName": "external-joins",
    "osdkProperty": "coverageExternalJoins",
    "occurrences": 1
  },
  {
    "ednKey": ":international-court",
    "keyKind": "keyword",
    "localName": "international-court",
    "osdkProperty": "internationalCourt",
    "occurrences": 1
  },
  {
    "ednKey": ":join/directory",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "directory",
    "osdkProperty": "joinDirectory",
    "occurrences": 1
  },
  {
    "ednKey": ":join/id",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "id",
    "osdkProperty": "joinId",
    "occurrences": 1
  },
  {
    "ednKey": ":join/local-filter",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "local-filter",
    "osdkProperty": "joinLocalFilter",
    "occurrences": 1
  },
  {
    "ednKey": ":join/local-key",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "local-key",
    "osdkProperty": "joinLocalKey",
    "occurrences": 1
  },
  {
    "ednKey": ":join/measured",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "measured",
    "osdkProperty": "joinMeasured",
    "occurrences": 1
  },
  {
    "ednKey": ":join/remote-key",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "remote-key",
    "osdkProperty": "joinRemoteKey",
    "occurrences": 1
  },
  {
    "ednKey": ":join/repository",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "repository",
    "osdkProperty": "joinRepository",
    "occurrences": 1
  },
  {
    "ednKey": ":join/revision",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "revision",
    "osdkProperty": "joinRevision",
    "occurrences": 1
  },
  {
    "ednKey": ":join/rule",
    "keyKind": "keyword",
    "namespace": "join",
    "localName": "rule",
    "osdkProperty": "joinRule",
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
    "ednKey": ":local-jurisdictions-by-kind",
    "keyKind": "keyword",
    "localName": "local-jurisdictions-by-kind",
    "osdkProperty": "localJurisdictionsByKind",
    "occurrences": 1
  },
  {
    "ednKey": ":local-national",
    "keyKind": "keyword",
    "localName": "local-national",
    "osdkProperty": "localNational",
    "occurrences": 1
  },
  {
    "ednKey": ":local-national-unmatched",
    "keyKind": "keyword",
    "localName": "local-national-unmatched",
    "osdkProperty": "localNationalUnmatched",
    "occurrences": 1
  },
  {
    "ednKey": ":matched",
    "keyKind": "keyword",
    "localName": "matched",
    "osdkProperty": "matched",
    "occurrences": 1
  },
  {
    "ednKey": ":national",
    "keyKind": "keyword",
    "localName": "national",
    "osdkProperty": "national",
    "occurrences": 1
  },
  {
    "ednKey": ":remote-directories",
    "keyKind": "keyword",
    "localName": "remote-directories",
    "osdkProperty": "remoteDirectories",
    "occurrences": 1
  },
  {
    "ednKey": ":remote-not-three-letter",
    "keyKind": "keyword",
    "localName": "remote-not-three-letter",
    "osdkProperty": "remoteNotThreeLetter",
    "occurrences": 1
  },
  {
    "ednKey": ":remote-unmatched",
    "keyKind": "keyword",
    "localName": "remote-unmatched",
    "osdkProperty": "remoteUnmatched",
    "occurrences": 1
  },
  {
    "ednKey": ":supranational",
    "keyKind": "keyword",
    "localName": "supranational",
    "osdkProperty": "supranational",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "CoverageExternalJoinsRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/external-joins.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/external-joins.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/external-joins.edn#root",
      "coverageExternalJoins": "[{\":join/id\":\":join/states-country-directories\",\":join/repository\":\"network-awai/app-itonami-states\",\":join/revision\":\"f7ab426dd61ecac135af14535528d27a90b0b990\",\":join/directory\":\"data/gov\",\":join/local-key\":\":jurisdiction/code\",\":join/local-filter\":{\":jurisdiction/kind\":\":national\"},\":join/remote-key\":\":directory-name\",\":join/rule\":\"ディレクトリ名を大文字化した文字列と、:jurisdiction/kind が :national の行の :jurisdiction/code との完全一致だけで結合する。名称や別表記からの推定結合は行わない（remote の ARU・XKX・0・INTL は local の何にも結合しない。COE・ICC・ICJ は三文字でも国ではないので結合しない）。\",\":join/measured\":{\":local-jurisdictions-by-kind\":{\":international-court\":6,\":national\":189,\":supranational\":3},\":local-national\":189,\":remote-directories\":203,\":remote-not-three-letter\":[\"0\",\"INTL\"],\":matched\":189,\":local-national-unmatched\":[],\":remote-unmatched\":[\"0\",\"ARU\",\"DNK\",\"ERI\",\"GUM\",\"HKG\",\"INTL\",\"MNP\",\"NER\",\"NLD\",\"PRI\",\"PSE\",\"TWN\",\"XKX\"]}}]"
    }
  },
  {
    "objectApiName": "CoverageExternalJoinsCoverageExternalJoinsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/external-joins.edn#:coverage/external-joins[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/external-joins.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/external-joins.edn#:coverage/external-joins[0]",
      "joinId": ":join/states-country-directories",
      "joinRepository": "network-awai/app-itonami-states",
      "joinRevision": "f7ab426dd61ecac135af14535528d27a90b0b990",
      "joinDirectory": "data/gov",
      "joinLocalKey": ":jurisdiction/code",
      "joinLocalFilter": "{\":jurisdiction/kind\":\":national\"}",
      "joinRemoteKey": ":directory-name",
      "joinRule": "ディレクトリ名を大文字化した文字列と、:jurisdiction/kind が :national の行の :jurisdiction/code との完全一致だけで結合する。名称や別表記からの推定結合は行わない（remote の ARU・XKX・0・INTL は local の何にも結合しない。COE・ICC・ICJ は三文字でも国ではないので結合しない）。",
      "joinMeasured": "{\":local-jurisdictions-by-kind\":{\":international-court\":6,\":national\":189,\":supranational\":3},\":local-national\":189,\":remote-directories\":203,\":remote-not-three-letter\":[\"0\",\"INTL\"],\":matched\":189,\":local-national-unmatched\":[],\":remote-unmatched\":[\"0\",\"ARU\",\"DNK\",\"ERI\",\"GUM\",\"HKG\",\"INTL\",\"MNP\",\"NER\",\"NLD\",\"PRI\",\"PSE\",\"TWN\",\"XKX\"]}"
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
          "name": "external-joins"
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
                    "ns": "join",
                    "name": "id"
                  },
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "states-country-directories"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "repository"
                  },
                  "network-awai/app-itonami-states"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "revision"
                  },
                  "f7ab426dd61ecac135af14535528d27a90b0b990"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "directory"
                  },
                  "data/gov"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "local-key"
                  },
                  {
                    "$edn": "kw",
                    "ns": "jurisdiction",
                    "name": "code"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "local-filter"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "ns": "jurisdiction",
                          "name": "kind"
                        },
                        {
                          "$edn": "kw",
                          "name": "national"
                        }
                      ]
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "remote-key"
                  },
                  {
                    "$edn": "kw",
                    "name": "directory-name"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "rule"
                  },
                  "ディレクトリ名を大文字化した文字列と、:jurisdiction/kind が :national の行の :jurisdiction/code との完全一致だけで結合する。名称や別表記からの推定結合は行わない（remote の ARU・XKX・0・INTL は local の何にも結合しない。COE・ICC・ICJ は三文字でも国ではないので結合しない）。"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "join",
                    "name": "measured"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "local-jurisdictions-by-kind"
                        },
                        {
                          "$edn": "map",
                          "entries": [
                            [
                              {
                                "$edn": "kw",
                                "name": "international-court"
                              },
                              6
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "national"
                              },
                              189
                            ],
                            [
                              {
                                "$edn": "kw",
                                "name": "supranational"
                              },
                              3
                            ]
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "local-national"
                        },
                        189
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "remote-directories"
                        },
                        203
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "remote-not-three-letter"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "0",
                            "INTL"
                          ]
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "matched"
                        },
                        189
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "local-national-unmatched"
                        },
                        {
                          "$edn": "vec",
                          "items": []
                        }
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "remote-unmatched"
                        },
                        {
                          "$edn": "vec",
                          "items": [
                            "0",
                            "ARU",
                            "DNK",
                            "ERI",
                            "GUM",
                            "HKG",
                            "INTL",
                            "MNP",
                            "NER",
                            "NLD",
                            "PRI",
                            "PSE",
                            "TWN",
                            "XKX"
                          ]
                        }
                      ]
                    ]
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
