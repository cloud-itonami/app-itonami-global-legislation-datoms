// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: data/seed/prohibited-sources.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "data/seed/prohibited-sources.edn",
  "sourceSha256": "65a050b026e1a1536f5125d36737dfb611dbceef8996a37a0cd529192be0775f",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeedProhibitedSourcesRecord",
  "SeedProhibitedSourcesProhibitedSourcesItem"
] as const;

export const EDN_KEY_MAPPING = [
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
  },
  {
    "ednKey": ":prohibited-sources",
    "keyKind": "keyword",
    "localName": "prohibited-sources",
    "osdkProperty": "prohibitedSources",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SeedProhibitedSourcesRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/prohibited-sources.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/prohibited-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/prohibited-sources.edn#root",
      "prohibitedSources": "[{\":prohibited-source/id\":\"prohibited-westlaw\",\":prohibited-source/name\":\"Westlaw\",\":prohibited-source/reason\":\"closed query-tracking infrastructure could expose member legal posture to a commercial party (Charter Rider §2(e) anti-gatekeeping + §2(c) covert-ops vendor concern)\"},{\":prohibited-source/id\":\"prohibited-lexisnexis\",\":prohibited-source/name\":\"LexisNexis\",\":prohibited-source/reason\":\"closed query-tracking infrastructure could expose member legal posture to a commercial party (Charter Rider §2(e) anti-gatekeeping + §2(c) covert-ops vendor concern)\"},{\":prohibited-source/id\":\"prohibited-bloomberg-law\",\":prohibited-source/name\":\"Bloomberg Law\",\":prohibited-source/reason\":\"closed query-tracking infrastructure could expose member legal posture to a commercial party (Charter Rider §2(e) anti-gatekeeping + §2(c) covert-ops vendor concern)\"},{\":prohibited-source/id\":\"prohibited-wolters-kluwer\",\":prohibited-source/name\":\"Wolters Kluwer\",\":prohibited-source/reason\":\"closed query-tracking infrastructure could expose member legal posture to a commercial party (Charter Rider §2(e) anti-gatekeeping + §2(c) covert-ops vendor concern)\"}]"
    }
  },
  {
    "objectApiName": "SeedProhibitedSourcesProhibitedSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/prohibited-sources.edn#:prohibited-sources[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/prohibited-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/prohibited-sources.edn#:prohibited-sources[0]",
      "prohibitedSourceId": "prohibited-westlaw",
      "prohibitedSourceName": "Westlaw",
      "prohibitedSourceReason": "closed query-tracking infrastructure could expose member legal posture to a commercial party (Charter Rider §2(e) anti-gatekeeping + §2(c) covert-ops vendor concern)"
    }
  },
  {
    "objectApiName": "SeedProhibitedSourcesProhibitedSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/prohibited-sources.edn#:prohibited-sources[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/prohibited-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/prohibited-sources.edn#:prohibited-sources[1]",
      "prohibitedSourceId": "prohibited-lexisnexis",
      "prohibitedSourceName": "LexisNexis",
      "prohibitedSourceReason": "closed query-tracking infrastructure could expose member legal posture to a commercial party (Charter Rider §2(e) anti-gatekeeping + §2(c) covert-ops vendor concern)"
    }
  },
  {
    "objectApiName": "SeedProhibitedSourcesProhibitedSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/prohibited-sources.edn#:prohibited-sources[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/prohibited-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/prohibited-sources.edn#:prohibited-sources[2]",
      "prohibitedSourceId": "prohibited-bloomberg-law",
      "prohibitedSourceName": "Bloomberg Law",
      "prohibitedSourceReason": "closed query-tracking infrastructure could expose member legal posture to a commercial party (Charter Rider §2(e) anti-gatekeeping + §2(c) covert-ops vendor concern)"
    }
  },
  {
    "objectApiName": "SeedProhibitedSourcesProhibitedSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/prohibited-sources.edn#:prohibited-sources[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/prohibited-sources.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/prohibited-sources.edn#:prohibited-sources[3]",
      "prohibitedSourceId": "prohibited-wolters-kluwer",
      "prohibitedSourceName": "Wolters Kluwer",
      "prohibitedSourceReason": "closed query-tracking infrastructure could expose member legal posture to a commercial party (Charter Rider §2(e) anti-gatekeeping + §2(c) covert-ops vendor concern)"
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
          "name": "prohibited-sources"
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
                    "ns": "prohibited-source",
                    "name": "id"
                  },
                  "prohibited-westlaw"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "prohibited-source",
                    "name": "name"
                  },
                  "Westlaw"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "prohibited-source",
                    "name": "reason"
                  },
                  "closed query-tracking infrastructure could expose member legal posture to a commercial party (Charter Rider §2(e) anti-gatekeeping + §2(c) covert-ops vendor concern)"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "prohibited-source",
                    "name": "id"
                  },
                  "prohibited-lexisnexis"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "prohibited-source",
                    "name": "name"
                  },
                  "LexisNexis"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "prohibited-source",
                    "name": "reason"
                  },
                  "closed query-tracking infrastructure could expose member legal posture to a commercial party (Charter Rider §2(e) anti-gatekeeping + §2(c) covert-ops vendor concern)"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "prohibited-source",
                    "name": "id"
                  },
                  "prohibited-bloomberg-law"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "prohibited-source",
                    "name": "name"
                  },
                  "Bloomberg Law"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "prohibited-source",
                    "name": "reason"
                  },
                  "closed query-tracking infrastructure could expose member legal posture to a commercial party (Charter Rider §2(e) anti-gatekeeping + §2(c) covert-ops vendor concern)"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "prohibited-source",
                    "name": "id"
                  },
                  "prohibited-wolters-kluwer"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "prohibited-source",
                    "name": "name"
                  },
                  "Wolters Kluwer"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "prohibited-source",
                    "name": "reason"
                  },
                  "closed query-tracking infrastructure could expose member legal posture to a commercial party (Charter Rider §2(e) anti-gatekeeping + §2(c) covert-ops vendor concern)"
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
