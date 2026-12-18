// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: connections/actors.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "connections/actors.edn",
  "sourceSha256": "1b0f235cc47bf773bb8c3655dc9064f502da2412851d3555eb8ded733b0a52f4",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "ConnectionsActorsRecord",
  "ConnectionsActorsConnectionsConsumersItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":connections/consumers",
    "keyKind": "keyword",
    "namespace": "connections",
    "localName": "consumers",
    "osdkProperty": "connectionsConsumers",
    "occurrences": 1
  },
  {
    "ednKey": ":connections/invariant",
    "keyKind": "keyword",
    "namespace": "connections",
    "localName": "invariant",
    "osdkProperty": "connectionsInvariant",
    "occurrences": 1
  },
  {
    "ednKey": ":connections/version",
    "keyKind": "keyword",
    "namespace": "connections",
    "localName": "version",
    "osdkProperty": "connectionsVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":consumer/id",
    "keyKind": "keyword",
    "namespace": "consumer",
    "localName": "id",
    "osdkProperty": "consumerId",
    "occurrences": 4
  },
  {
    "ednKey": ":consumer/kind",
    "keyKind": "keyword",
    "namespace": "consumer",
    "localName": "kind",
    "osdkProperty": "consumerKind",
    "occurrences": 4
  },
  {
    "ednKey": ":consumer/query",
    "keyKind": "keyword",
    "namespace": "consumer",
    "localName": "query",
    "osdkProperty": "consumerQuery",
    "occurrences": 4
  },
  {
    "ednKey": ":consumer/required-provenance",
    "keyKind": "keyword",
    "namespace": "consumer",
    "localName": "required-provenance",
    "osdkProperty": "consumerRequiredProvenance",
    "occurrences": 4
  },
  {
    "ednKey": ":consumer/use",
    "keyKind": "keyword",
    "namespace": "consumer",
    "localName": "use",
    "osdkProperty": "consumerUse",
    "occurrences": 4
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "ConnectionsActorsRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::connections/actors.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::connections/actors.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::connections/actors.edn#root",
      "connectionsVersion": 1,
      "connectionsConsumers": "[{\":consumer/id\":\"etzhayyim/com-etzhayyim-hanrei\",\":consumer/kind\":\":case-law-and-legislation-intelligence-actor\",\":consumer/use\":\"83法域の判例・法令収集の対象範囲チェックリストとして読む。hanrei自身のcoverage統計をこのcatalogに折り返す(hanrei-coverage entity)ことでズレを検知する。個々のcase/legislationレコードの一次データはhanrei側が保持し、ここは再ホストしない。\",\":consumer/query\":\":wave-1-sources\",\":consumer/required-provenance\":[\":legal-source/provenance-doc\",\":legal-source/wave\"]},{\":consumer/id\":\"etzhayyim/root#20-actors/chigiri\",\":consumer/kind\":\":religious-corp-legal-procedure-actor\",\":consumer/use\":\"ADR-2605262700の手続きセル(dispute_mediation / ip_licensing / tax_receipt / employment_compliance / data_privacy / transparent_force_authorization)が、判例・条文の一次ソース所在とライセンス層を調べる出発点として読む。全文引用にはこのcatalogではなくADR-2605262800のraw-bytes層(未出荷)を要する。\",\":consumer/query\":\":sources-by-jurisdiction\",\":consumer/required-provenance\":[\":legal-source/jurisdiction\",\":legal-source/license-tier\"]},{\":consumer/id\":\"kotoba-lang/kotodama-py#organism/sensors/legal\",\":consumer/kind\":\":dataset-sensor-scaffold\",\":consumer/use\":\"5 sensor family (Statute/Case/Treaty/Procedure/Template) が最終的にどのjurisdiction×sourceを取りにいくかの登録簿として読む。sensorの実装(us_usc_sensor.py等)が書かれる際、このcatalogのURLとlicenseを一次configとして引く想定。\",\":consumer/query\":\":tier-a-sources\",\":consumer/required-provenance\":[\":legal-source/sensor\",\":legal-source/license\"]},{\":consumer/id\":\"any-datascript-or-kotoba-repository\",\":consumer/kind\":\":open-data-consumer\",\":consumer/use\":\"schema/legislation.edn と data/datascript-tx.edn、または data/world-legislation.kotoba.edn を read-only import する。\",\":consumer/query\":\":prohibited-sources\",\":consumer/required-provenance\":[\":legal-source/provenance-doc\"]}]",
      "connectionsInvariant": "このcatalogは法域×ソース×ライセンスの登録層専用。条文・判決の全文を保持・再配布しない。個別の紛争解決・税務判定・雇用分類など高stakes判断の直接入力にしない(一次ソースへの経路として使う)。"
    }
  },
  {
    "objectApiName": "ConnectionsActorsConnectionsConsumersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::connections/actors.edn#:connections/consumers[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::connections/actors.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::connections/actors.edn#:connections/consumers[0]",
      "consumerId": "etzhayyim/com-etzhayyim-hanrei",
      "consumerKind": ":case-law-and-legislation-intelligence-actor",
      "consumerUse": "83法域の判例・法令収集の対象範囲チェックリストとして読む。hanrei自身のcoverage統計をこのcatalogに折り返す(hanrei-coverage entity)ことでズレを検知する。個々のcase/legislationレコードの一次データはhanrei側が保持し、ここは再ホストしない。",
      "consumerQuery": ":wave-1-sources",
      "consumerRequiredProvenance": "[\":legal-source/provenance-doc\",\":legal-source/wave\"]"
    }
  },
  {
    "objectApiName": "ConnectionsActorsConnectionsConsumersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::connections/actors.edn#:connections/consumers[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::connections/actors.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::connections/actors.edn#:connections/consumers[1]",
      "consumerId": "etzhayyim/root#20-actors/chigiri",
      "consumerKind": ":religious-corp-legal-procedure-actor",
      "consumerUse": "ADR-2605262700の手続きセル(dispute_mediation / ip_licensing / tax_receipt / employment_compliance / data_privacy / transparent_force_authorization)が、判例・条文の一次ソース所在とライセンス層を調べる出発点として読む。全文引用にはこのcatalogではなくADR-2605262800のraw-bytes層(未出荷)を要する。",
      "consumerQuery": ":sources-by-jurisdiction",
      "consumerRequiredProvenance": "[\":legal-source/jurisdiction\",\":legal-source/license-tier\"]"
    }
  },
  {
    "objectApiName": "ConnectionsActorsConnectionsConsumersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::connections/actors.edn#:connections/consumers[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::connections/actors.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::connections/actors.edn#:connections/consumers[2]",
      "consumerId": "kotoba-lang/kotodama-py#organism/sensors/legal",
      "consumerKind": ":dataset-sensor-scaffold",
      "consumerUse": "5 sensor family (Statute/Case/Treaty/Procedure/Template) が最終的にどのjurisdiction×sourceを取りにいくかの登録簿として読む。sensorの実装(us_usc_sensor.py等)が書かれる際、このcatalogのURLとlicenseを一次configとして引く想定。",
      "consumerQuery": ":tier-a-sources",
      "consumerRequiredProvenance": "[\":legal-source/sensor\",\":legal-source/license\"]"
    }
  },
  {
    "objectApiName": "ConnectionsActorsConnectionsConsumersItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::connections/actors.edn#:connections/consumers[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::connections/actors.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::connections/actors.edn#:connections/consumers[3]",
      "consumerId": "any-datascript-or-kotoba-repository",
      "consumerKind": ":open-data-consumer",
      "consumerUse": "schema/legislation.edn と data/datascript-tx.edn、または data/world-legislation.kotoba.edn を read-only import する。",
      "consumerQuery": ":prohibited-sources",
      "consumerRequiredProvenance": "[\":legal-source/provenance-doc\"]"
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
          "ns": "connections",
          "name": "version"
        },
        1
      ],
      [
        {
          "$edn": "kw",
          "ns": "connections",
          "name": "consumers"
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
                    "ns": "consumer",
                    "name": "id"
                  },
                  "etzhayyim/com-etzhayyim-hanrei"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "case-law-and-legislation-intelligence-actor"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "use"
                  },
                  "83法域の判例・法令収集の対象範囲チェックリストとして読む。hanrei自身のcoverage統計をこのcatalogに折り返す(hanrei-coverage entity)ことでズレを検知する。個々のcase/legislationレコードの一次データはhanrei側が保持し、ここは再ホストしない。"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "query"
                  },
                  {
                    "$edn": "kw",
                    "name": "wave-1-sources"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "required-provenance"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal-source",
                        "name": "provenance-doc"
                      },
                      {
                        "$edn": "kw",
                        "ns": "legal-source",
                        "name": "wave"
                      }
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
                    "ns": "consumer",
                    "name": "id"
                  },
                  "etzhayyim/root#20-actors/chigiri"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "religious-corp-legal-procedure-actor"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "use"
                  },
                  "ADR-2605262700の手続きセル(dispute_mediation / ip_licensing / tax_receipt / employment_compliance / data_privacy / transparent_force_authorization)が、判例・条文の一次ソース所在とライセンス層を調べる出発点として読む。全文引用にはこのcatalogではなくADR-2605262800のraw-bytes層(未出荷)を要する。"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "query"
                  },
                  {
                    "$edn": "kw",
                    "name": "sources-by-jurisdiction"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "required-provenance"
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
                        "ns": "legal-source",
                        "name": "license-tier"
                      }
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
                    "ns": "consumer",
                    "name": "id"
                  },
                  "kotoba-lang/kotodama-py#organism/sensors/legal"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "dataset-sensor-scaffold"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "use"
                  },
                  "5 sensor family (Statute/Case/Treaty/Procedure/Template) が最終的にどのjurisdiction×sourceを取りにいくかの登録簿として読む。sensorの実装(us_usc_sensor.py等)が書かれる際、このcatalogのURLとlicenseを一次configとして引く想定。"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "query"
                  },
                  {
                    "$edn": "kw",
                    "name": "tier-a-sources"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "required-provenance"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal-source",
                        "name": "sensor"
                      },
                      {
                        "$edn": "kw",
                        "ns": "legal-source",
                        "name": "license"
                      }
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
                    "ns": "consumer",
                    "name": "id"
                  },
                  "any-datascript-or-kotoba-repository"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "open-data-consumer"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "use"
                  },
                  "schema/legislation.edn と data/datascript-tx.edn、または data/world-legislation.kotoba.edn を read-only import する。"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "query"
                  },
                  {
                    "$edn": "kw",
                    "name": "prohibited-sources"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "consumer",
                    "name": "required-provenance"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "legal-source",
                        "name": "provenance-doc"
                      }
                    ]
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
          "ns": "connections",
          "name": "invariant"
        },
        "このcatalogは法域×ソース×ライセンスの登録層専用。条文・判決の全文を保持・再配布しない。個別の紛争解決・税務判定・雇用分類など高stakes判断の直接入力にしない(一次ソースへの経路として使う)。"
      ]
    ]
  }
] as const;
