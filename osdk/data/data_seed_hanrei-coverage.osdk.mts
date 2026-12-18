// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: data/seed/hanrei-coverage.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "data/seed/hanrei-coverage.edn",
  "sourceSha256": "c3e6b4ceaed65bce7c9aeb9cbd873df9b13a17231467644f2dfff015a0b8f386",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "SeedHanreiCoverageRecord"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":hanrei-coverage",
    "keyKind": "keyword",
    "localName": "hanrei-coverage",
    "osdkProperty": "hanreiCoverage",
    "occurrences": 1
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
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "SeedHanreiCoverageRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/hanrei-coverage.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/hanrei-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/seed/hanrei-coverage.edn#root",
      "hanreiCoverage": "{\":hanrei.coverage/id\":\"hanrei-coverage-2026-03-28\",\":hanrei.coverage/as-of\":\"2026-03-28\",\":hanrei.coverage/national-jurisdictions\":75,\":hanrei.coverage/international-courts\":8,\":hanrei.coverage/legal-system-civil-law\":47,\":hanrei.coverage/legal-system-common-law\":15,\":hanrei.coverage/legal-system-islamic-law\":1,\":hanrei.coverage/legal-system-mixed\":12,\":hanrei.coverage/jp-court-dids\":6,\":hanrei.coverage/source-repo\":\"etzhayyim/root 60-apps/etzhayyim-project-hanrei/AGENTS.md\"}"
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
          "name": "hanrei-coverage"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "hanrei.coverage",
                "name": "id"
              },
              "hanrei-coverage-2026-03-28"
            ],
            [
              {
                "$edn": "kw",
                "ns": "hanrei.coverage",
                "name": "as-of"
              },
              "2026-03-28"
            ],
            [
              {
                "$edn": "kw",
                "ns": "hanrei.coverage",
                "name": "national-jurisdictions"
              },
              75
            ],
            [
              {
                "$edn": "kw",
                "ns": "hanrei.coverage",
                "name": "international-courts"
              },
              8
            ],
            [
              {
                "$edn": "kw",
                "ns": "hanrei.coverage",
                "name": "legal-system-civil-law"
              },
              47
            ],
            [
              {
                "$edn": "kw",
                "ns": "hanrei.coverage",
                "name": "legal-system-common-law"
              },
              15
            ],
            [
              {
                "$edn": "kw",
                "ns": "hanrei.coverage",
                "name": "legal-system-islamic-law"
              },
              1
            ],
            [
              {
                "$edn": "kw",
                "ns": "hanrei.coverage",
                "name": "legal-system-mixed"
              },
              12
            ],
            [
              {
                "$edn": "kw",
                "ns": "hanrei.coverage",
                "name": "jp-court-dids"
              },
              6
            ],
            [
              {
                "$edn": "kw",
                "ns": "hanrei.coverage",
                "name": "source-repo"
              },
              "etzhayyim/root 60-apps/etzhayyim-project-hanrei/AGENTS.md"
            ]
          ]
        }
      ]
    ]
  }
] as const;
