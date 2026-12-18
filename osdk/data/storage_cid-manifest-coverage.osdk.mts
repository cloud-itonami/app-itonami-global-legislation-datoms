// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: storage/cid-manifest-coverage.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "storage/cid-manifest-coverage.edn",
  "sourceSha256": "3365f6e434d970d74c47c1757b70519b6f08bd798b0ad8651696cf3be20371bb",
  "artifactKind": "manifest",
  "schemaKind": "manifest-spec",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "StorageCidManifestCoverageRecord",
  "StorageCidManifestCoverageFilesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":bytes",
    "keyKind": "keyword",
    "localName": "bytes",
    "osdkProperty": "bytes",
    "occurrences": 4
  },
  {
    "ednKey": ":cid",
    "keyKind": "keyword",
    "localName": "cid",
    "osdkProperty": "cid",
    "occurrences": 4
  },
  {
    "ednKey": ":files",
    "keyKind": "keyword",
    "localName": "files",
    "osdkProperty": "files",
    "occurrences": 1
  },
  {
    "ednKey": ":manifest/version",
    "keyKind": "keyword",
    "namespace": "manifest",
    "localName": "version",
    "osdkProperty": "manifestVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
    "occurrences": 4
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 4
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "StorageCidManifestCoverageRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::storage/cid-manifest-coverage.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::storage/cid-manifest-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::storage/cid-manifest-coverage.edn#root",
      "manifestVersion": 1,
      "files": "[{\":path\":\"coverage/eli-coverage.edn\",\":bytes\":6087,\":sha256\":\"91177683939bfb01d321be17923bc81597224dc99e67640172fcd2238db1ec83\",\":cid\":\"bafkreierc53ihe437ma5gin6c6jdxsavs4re3sm6m5sac4x42iry3mpmqm\"},{\":path\":\"coverage/external-joins.edn\",\":bytes\":2313,\":sha256\":\"3fe217e2796c1df74121a7ab08deed7901455548163957f9ef685118ec94bc3c\",\":cid\":\"bafkreib74il6e6lmdx3ucinhvmen53lzafcvksawhfl7t33ikemozff4hq\"},{\":path\":\"coverage/public-identifiers.edn\",\":bytes\":39157,\":sha256\":\"4670e1e3df17316e3754380cbdff41965f81c4fc07f402c4bfda7ba89998252d\",\":cid\":\"bafkreicgodq6hxyxgfxdovbybs676qmwl6a4j7ah6qbmjp62poujtgbffu\"},{\":path\":\"coverage/registry.edn\",\":bytes\":4510,\":sha256\":\"c6d6674c99224b1df0b5b310eef531e991b33dbb5c41d6f92426f744ba46d72b\",\":cid\":\"bafkreigg2ztuzgjcjmo7bnntcdxpkmpjsgzt3o24ihlpsjbg65clurwxfm\"}]"
    }
  },
  {
    "objectApiName": "StorageCidManifestCoverageFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::storage/cid-manifest-coverage.edn#:files[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::storage/cid-manifest-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::storage/cid-manifest-coverage.edn#:files[0]",
      "path": "coverage/eli-coverage.edn",
      "bytes": 6087,
      "sha256": "91177683939bfb01d321be17923bc81597224dc99e67640172fcd2238db1ec83",
      "cid": "bafkreierc53ihe437ma5gin6c6jdxsavs4re3sm6m5sac4x42iry3mpmqm"
    }
  },
  {
    "objectApiName": "StorageCidManifestCoverageFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::storage/cid-manifest-coverage.edn#:files[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::storage/cid-manifest-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::storage/cid-manifest-coverage.edn#:files[1]",
      "path": "coverage/external-joins.edn",
      "bytes": 2313,
      "sha256": "3fe217e2796c1df74121a7ab08deed7901455548163957f9ef685118ec94bc3c",
      "cid": "bafkreib74il6e6lmdx3ucinhvmen53lzafcvksawhfl7t33ikemozff4hq"
    }
  },
  {
    "objectApiName": "StorageCidManifestCoverageFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::storage/cid-manifest-coverage.edn#:files[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::storage/cid-manifest-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::storage/cid-manifest-coverage.edn#:files[2]",
      "path": "coverage/public-identifiers.edn",
      "bytes": 39157,
      "sha256": "4670e1e3df17316e3754380cbdff41965f81c4fc07f402c4bfda7ba89998252d",
      "cid": "bafkreicgodq6hxyxgfxdovbybs676qmwl6a4j7ah6qbmjp62poujtgbffu"
    }
  },
  {
    "objectApiName": "StorageCidManifestCoverageFilesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::storage/cid-manifest-coverage.edn#:files[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::storage/cid-manifest-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::storage/cid-manifest-coverage.edn#:files[3]",
      "path": "coverage/registry.edn",
      "bytes": 4510,
      "sha256": "c6d6674c99224b1df0b5b310eef531e991b33dbb5c41d6f92426f744ba46d72b",
      "cid": "bafkreigg2ztuzgjcjmo7bnntcdxpkmpjsgzt3o24ihlpsjbg65clurwxfm"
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
          "ns": "manifest",
          "name": "version"
        },
        1
      ],
      [
        {
          "$edn": "kw",
          "name": "files"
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
                    "name": "path"
                  },
                  "coverage/eli-coverage.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  6087
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "91177683939bfb01d321be17923bc81597224dc99e67640172fcd2238db1ec83"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreierc53ihe437ma5gin6c6jdxsavs4re3sm6m5sac4x42iry3mpmqm"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "coverage/external-joins.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  2313
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "3fe217e2796c1df74121a7ab08deed7901455548163957f9ef685118ec94bc3c"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreib74il6e6lmdx3ucinhvmen53lzafcvksawhfl7t33ikemozff4hq"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "coverage/public-identifiers.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  39157
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "4670e1e3df17316e3754380cbdff41965f81c4fc07f402c4bfda7ba89998252d"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreicgodq6hxyxgfxdovbybs676qmwl6a4j7ah6qbmjp62poujtgbffu"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "coverage/registry.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4510
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "c6d6674c99224b1df0b5b310eef531e991b33dbb5c41d6f92426f744ba46d72b"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "cid"
                  },
                  "bafkreigg2ztuzgjcjmo7bnntcdxpkmpjsgzt3o24ihlpsjbg65clurwxfm"
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
