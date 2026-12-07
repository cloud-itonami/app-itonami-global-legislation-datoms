// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: data/provenance.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "data/provenance.edn",
  "sourceSha256": "9e55ccda748e63dc891e89a99fae05c8ed5371e7a937f277f1c77ef61698b18c",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "DataProvenanceRecord",
  "DataProvenanceSourcesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":build/as-of",
    "keyKind": "keyword",
    "namespace": "build",
    "localName": "as-of",
    "osdkProperty": "buildAsOf",
    "occurrences": 1
  },
  {
    "ednKey": ":source/entities",
    "keyKind": "keyword",
    "namespace": "source",
    "localName": "entities",
    "osdkProperty": "sourceEntities",
    "occurrences": 6
  },
  {
    "ednKey": ":source/file",
    "keyKind": "keyword",
    "namespace": "source",
    "localName": "file",
    "osdkProperty": "sourceFile",
    "occurrences": 2
  },
  {
    "ednKey": ":source/grounding-docs",
    "keyKind": "keyword",
    "namespace": "source",
    "localName": "grounding-docs",
    "osdkProperty": "sourceGroundingDocs",
    "occurrences": 1
  },
  {
    "ednKey": ":source/id",
    "keyKind": "keyword",
    "namespace": "source",
    "localName": "id",
    "osdkProperty": "sourceId",
    "occurrences": 6
  },
  {
    "ednKey": ":source/kind",
    "keyKind": "keyword",
    "namespace": "source",
    "localName": "kind",
    "osdkProperty": "sourceKind",
    "occurrences": 6
  },
  {
    "ednKey": ":source/repo",
    "keyKind": "keyword",
    "namespace": "source",
    "localName": "repo",
    "osdkProperty": "sourceRepo",
    "occurrences": 3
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
    "objectApiName": "DataProvenanceRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn#root",
      "buildAsOf": "2026-07-10",
      "sources": "[{\":source/entities\":35,\":source/grounding-docs\":[\":doc/adr-2605262800\",\":doc/kotodama-py-legal-sensors-readme\",\":doc/hanrei-claude-md\",\":doc/hanrei-actor-manifest\"],\":source/id\":\":source/legal-sources-catalog\",\":source/kind\":\":hand-curated-monorepo-catalog\"},{\":source/entities\":186,\":source/file\":\"registry/gov-units.world-legislatures.edn\",\":source/id\":\":source/legislature-join\",\":source/kind\":\":mirrored-from-repo\",\":source/repo\":\"etzhayyim/com-etzhayyim-ooyake\"},{\":source/entities\":144,\":source/file\":\"registry/gov-units.world-courts.edn\",\":source/id\":\":source/court-join\",\":source/kind\":\":mirrored-from-repo\",\":source/repo\":\"etzhayyim/com-etzhayyim-ooyake\"},{\":source/entities\":198,\":source/id\":\":source/jurisdiction-reference\",\":source/kind\":\":derived\"},{\":source/entities\":4,\":source/id\":\":source/prohibited-vendors\",\":source/kind\":\":hand-curated-monorepo-catalog\"},{\":source/entities\":1,\":source/id\":\":source/hanrei-coverage-snapshot\",\":source/kind\":\":mirrored-from-repo\",\":source/repo\":\"etzhayyim/root 60-apps/etzhayyim-project-hanrei/AGENTS.md\"}]"
    }
  },
  {
    "objectApiName": "DataProvenanceSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn#:sources[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn#:sources[0]",
      "sourceEntities": 35,
      "sourceGroundingDocs": "[\":doc/adr-2605262800\",\":doc/kotodama-py-legal-sensors-readme\",\":doc/hanrei-claude-md\",\":doc/hanrei-actor-manifest\"]",
      "sourceId": ":source/legal-sources-catalog",
      "sourceKind": ":hand-curated-monorepo-catalog",
      "sourceFile": "",
      "sourceRepo": ""
    }
  },
  {
    "objectApiName": "DataProvenanceSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn#:sources[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn#:sources[1]",
      "sourceEntities": 186,
      "sourceGroundingDocs": "",
      "sourceId": ":source/legislature-join",
      "sourceKind": ":mirrored-from-repo",
      "sourceFile": "registry/gov-units.world-legislatures.edn",
      "sourceRepo": "etzhayyim/com-etzhayyim-ooyake"
    }
  },
  {
    "objectApiName": "DataProvenanceSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn#:sources[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn#:sources[2]",
      "sourceEntities": 144,
      "sourceGroundingDocs": "",
      "sourceId": ":source/court-join",
      "sourceKind": ":mirrored-from-repo",
      "sourceFile": "registry/gov-units.world-courts.edn",
      "sourceRepo": "etzhayyim/com-etzhayyim-ooyake"
    }
  },
  {
    "objectApiName": "DataProvenanceSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn#:sources[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn#:sources[3]",
      "sourceEntities": 198,
      "sourceGroundingDocs": "",
      "sourceId": ":source/jurisdiction-reference",
      "sourceKind": ":derived",
      "sourceFile": "",
      "sourceRepo": ""
    }
  },
  {
    "objectApiName": "DataProvenanceSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn#:sources[4]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn#:sources[4]",
      "sourceEntities": 4,
      "sourceGroundingDocs": "",
      "sourceId": ":source/prohibited-vendors",
      "sourceKind": ":hand-curated-monorepo-catalog",
      "sourceFile": "",
      "sourceRepo": ""
    }
  },
  {
    "objectApiName": "DataProvenanceSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn#:sources[5]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/provenance.edn#:sources[5]",
      "sourceEntities": 1,
      "sourceGroundingDocs": "",
      "sourceId": ":source/hanrei-coverage-snapshot",
      "sourceKind": ":mirrored-from-repo",
      "sourceFile": "",
      "sourceRepo": "etzhayyim/root 60-apps/etzhayyim-project-hanrei/AGENTS.md"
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
          "ns": "build",
          "name": "as-of"
        },
        "2026-07-10"
      ],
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
                    "name": "entities",
                    "ns": "source"
                  },
                  35
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "grounding-docs",
                    "ns": "source"
                  },
                  {
                    "$edn": "vec",
                    "items": [
                      {
                        "$edn": "kw",
                        "ns": "doc",
                        "name": "adr-2605262800"
                      },
                      {
                        "$edn": "kw",
                        "ns": "doc",
                        "name": "kotodama-py-legal-sensors-readme"
                      },
                      {
                        "$edn": "kw",
                        "ns": "doc",
                        "name": "hanrei-claude-md"
                      },
                      {
                        "$edn": "kw",
                        "ns": "doc",
                        "name": "hanrei-actor-manifest"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id",
                    "ns": "source"
                  },
                  {
                    "$edn": "kw",
                    "ns": "source",
                    "name": "legal-sources-catalog"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind",
                    "ns": "source"
                  },
                  {
                    "$edn": "kw",
                    "name": "hand-curated-monorepo-catalog"
                  }
                ]
              ],
              "defaultNs": "source"
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "entities",
                    "ns": "source"
                  },
                  186
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "file",
                    "ns": "source"
                  },
                  "registry/gov-units.world-legislatures.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id",
                    "ns": "source"
                  },
                  {
                    "$edn": "kw",
                    "ns": "source",
                    "name": "legislature-join"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind",
                    "ns": "source"
                  },
                  {
                    "$edn": "kw",
                    "name": "mirrored-from-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "repo",
                    "ns": "source"
                  },
                  "etzhayyim/com-etzhayyim-ooyake"
                ]
              ],
              "defaultNs": "source"
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "entities",
                    "ns": "source"
                  },
                  144
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "file",
                    "ns": "source"
                  },
                  "registry/gov-units.world-courts.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id",
                    "ns": "source"
                  },
                  {
                    "$edn": "kw",
                    "ns": "source",
                    "name": "court-join"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind",
                    "ns": "source"
                  },
                  {
                    "$edn": "kw",
                    "name": "mirrored-from-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "repo",
                    "ns": "source"
                  },
                  "etzhayyim/com-etzhayyim-ooyake"
                ]
              ],
              "defaultNs": "source"
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "entities",
                    "ns": "source"
                  },
                  198
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id",
                    "ns": "source"
                  },
                  {
                    "$edn": "kw",
                    "ns": "source",
                    "name": "jurisdiction-reference"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind",
                    "ns": "source"
                  },
                  {
                    "$edn": "kw",
                    "name": "derived"
                  }
                ]
              ],
              "defaultNs": "source"
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "entities",
                    "ns": "source"
                  },
                  4
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id",
                    "ns": "source"
                  },
                  {
                    "$edn": "kw",
                    "ns": "source",
                    "name": "prohibited-vendors"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind",
                    "ns": "source"
                  },
                  {
                    "$edn": "kw",
                    "name": "hand-curated-monorepo-catalog"
                  }
                ]
              ],
              "defaultNs": "source"
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "entities",
                    "ns": "source"
                  },
                  1
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "id",
                    "ns": "source"
                  },
                  {
                    "$edn": "kw",
                    "ns": "source",
                    "name": "hanrei-coverage-snapshot"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "kind",
                    "ns": "source"
                  },
                  {
                    "$edn": "kw",
                    "name": "mirrored-from-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "repo",
                    "ns": "source"
                  },
                  "etzhayyim/root 60-apps/etzhayyim-project-hanrei/AGENTS.md"
                ]
              ],
              "defaultNs": "source"
            }
          ]
        }
      ]
    ]
  }
] as const;
