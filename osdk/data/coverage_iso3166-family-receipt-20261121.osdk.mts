// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: coverage/iso3166-family-receipt-20261121.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "coverage/iso3166-family-receipt-20261121.edn",
  "sourceSha256": "eb03ad92e0c923494d0d9c9f447b43086baabe3dbb4ae133afe75b5fbc517dfb",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CoverageIso3166FamilyReceipt20261121Record"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":receipt/approval",
    "keyKind": "keyword",
    "namespace": "receipt",
    "localName": "approval",
    "osdkProperty": "receiptApproval",
    "occurrences": 1
  },
  {
    "ednKey": ":receipt/catalog-count",
    "keyKind": "keyword",
    "namespace": "receipt",
    "localName": "catalog-count",
    "osdkProperty": "receiptCatalogCount",
    "occurrences": 1
  },
  {
    "ednKey": ":receipt/catalog-sha256",
    "keyKind": "keyword",
    "namespace": "receipt",
    "localName": "catalog-sha256",
    "osdkProperty": "receiptCatalogSha256",
    "occurrences": 1
  },
  {
    "ednKey": ":receipt/date-utc",
    "keyKind": "keyword",
    "namespace": "receipt",
    "localName": "date-utc",
    "osdkProperty": "receiptDateUtc",
    "occurrences": 1
  },
  {
    "ednKey": ":receipt/family-count",
    "keyKind": "keyword",
    "namespace": "receipt",
    "localName": "family-count",
    "osdkProperty": "receiptFamilyCount",
    "occurrences": 1
  },
  {
    "ednKey": ":receipt/family-nonmember-public",
    "keyKind": "keyword",
    "namespace": "receipt",
    "localName": "family-nonmember-public",
    "osdkProperty": "receiptFamilyNonmemberPublic",
    "occurrences": 1
  },
  {
    "ednKey": ":receipt/id",
    "keyKind": "keyword",
    "namespace": "receipt",
    "localName": "id",
    "osdkProperty": "receiptId",
    "occurrences": 1
  },
  {
    "ednKey": ":receipt/listed-total",
    "keyKind": "keyword",
    "namespace": "receipt",
    "localName": "listed-total",
    "osdkProperty": "receiptListedTotal",
    "occurrences": 1
  },
  {
    "ednKey": ":receipt/members",
    "keyKind": "keyword",
    "namespace": "receipt",
    "localName": "members",
    "osdkProperty": "receiptMembers",
    "occurrences": 1
  },
  {
    "ednKey": ":receipt/non-public-excluded",
    "keyKind": "keyword",
    "namespace": "receipt",
    "localName": "non-public-excluded",
    "osdkProperty": "receiptNonPublicExcluded",
    "occurrences": 1
  },
  {
    "ednKey": ":receipt/query",
    "keyKind": "keyword",
    "namespace": "receipt",
    "localName": "query",
    "osdkProperty": "receiptQuery",
    "occurrences": 1
  },
  {
    "ednKey": ":receipt/source",
    "keyKind": "keyword",
    "namespace": "receipt",
    "localName": "source",
    "osdkProperty": "receiptSource",
    "occurrences": 1
  },
  {
    "ednKey": ":receipt/take-note",
    "keyKind": "keyword",
    "namespace": "receipt",
    "localName": "take-note",
    "osdkProperty": "receiptTakeNote",
    "occurrences": 1
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "CoverageIso3166FamilyReceipt20261121Record",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-receipt-20261121.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-receipt-20261121.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-receipt-20261121.edn#root",
      "receiptId": ":receipt/iso3166-family-20261121",
      "receiptDateUtc": "2026-11-21T22:58:17Z",
      "receiptQuery": "gh repo list cloud-itonami --limit 4000 --json name,visibility",
      "receiptSource": "GitHub REST API, org repo listing (dated take; never a standing source)",
      "receiptTakeNote": "3rd take supersedes takes 1-2: take-1 (2026-11-21, --limit 1000 --json name,visibility) truncated by local save pipeline; take-2 (2026-11-21, same query) complete at 1000 repos but hit the limit cap with zero family names; this take uses --limit 4000, complete at 1859 repos (no cap hit)",
      "receiptApproval": "AWAI-3822, Ontology Collector, recorded in issue",
      "receiptListedTotal": 1859,
      "receiptNonPublicExcluded": 93,
      "receiptFamilyCount": 225,
      "receiptFamilyNonmemberPublic": 1541,
      "receiptCatalogCount": 198,
      "receiptCatalogSha256": "7a5b94b3f752deb74b362b62a1a5a1765ea38ae592e5ca917cb3724e3d5bdd3e",
      "receiptMembers": "[\"app-itonami-cloud-itonami-iso3166-ago\",\"app-itonami-cloud-itonami-iso3166-alb\",\"app-itonami-cloud-itonami-iso3166-and\",\"app-itonami-cloud-itonami-iso3166-are\",\"app-itonami-cloud-itonami-iso3166-arg\",\"app-itonami-cloud-itonami-iso3166-arm\",\"app-itonami-cloud-itonami-iso3166-atg\",\"app-itonami-cloud-itonami-iso3166-aus\",\"app-itonami-cloud-itonami-iso3166-aut\",\"app-itonami-cloud-itonami-iso3166-aze\",\"app-itonami-cloud-itonami-iso3166-bdi\",\"app-itonami-cloud-itonami-iso3166-bel\",\"app-itonami-cloud-itonami-iso3166-ben\",\"app-itonami-cloud-itonami-iso3166-bfa\",\"app-itonami-cloud-itonami-iso3166-bgd\",\"app-itonami-cloud-itonami-iso3166-bgr\",\"app-itonami-cloud-itonami-iso3166-bhr\",\"app-itonami-cloud-itonami-iso3166-bhs\",\"app-itonami-cloud-itonami-iso3166-bih\",\"app-itonami-cloud-itonami-iso3166-blr\",\"app-itonami-cloud-itonami-iso3166-blz\",\"app-itonami-cloud-itonami-iso3166-bol\",\"app-itonami-cloud-itonami-iso3166-bra\",\"app-itonami-cloud-itonami-iso3166-brb\",\"app-itonami-cloud-itonami-iso3166-brn\",\"app-itonami-cloud-itonami-iso3166-btn\",\"app-itonami-cloud-itonami-iso3166-bwa\",\"app-itonami-cloud-itonami-iso3166-caf\",\"app-itonami-cloud-itonami-iso3166-can\",\"app-itonami-cloud-itonami-iso3166-che\",\"app-itonami-cloud-itonami-iso3166-chl\",\"app-itonami-cloud-itonami-iso3166-chn\",\"app-itonami-cloud-itonami-iso3166-chn-advertising\",\"app-itonami-cloud-itonami-iso3166-chn-market-research\",\"app-itonami-cloud-itonami-iso3166-civ\",\"app-itonami-cloud-itonami-iso3166-cmr\",\"app-itonami-cloud-itonami-iso3166-cod\",\"app-itonami-cloud-itonami-iso3166-cog\",\"app-itonami-cloud-itonami-iso3166-col\",\"app-itonami-cloud-itonami-iso3166-com\",\"app-itonami-cloud-itonami-iso3166-cpv\",\"app-itonami-cloud-itonami-iso3166-cri\",\"app-itonami-cloud-itonami-iso3166-cub\",\"app-itonami-cloud-itonami-iso3166-cyp\",\"app-itonami-cloud-itonami-iso3166-cze\",\"app-itonami-cloud-itonami-iso3166-deu\",\"app-itonami-cloud-itonami-iso3166-dji\",\"app-itonami-cloud-itonami-iso3166-dma\",\"app-itonami-cloud-itonami-iso3166-dnk\",\"app-itonami-cloud-itonami-iso3166-dom\",\"app-itonami-cloud-itonami-iso3166-dza\",\"app-itonami-cloud-itonami-iso3166-ecu\",\"app-itonami-cloud-itonami-iso3166-egy\",\"app-itonami-cloud-itonami-iso3166-eri\",\"app-itonami-cloud-itonami-iso3166-esp\",\"app-itonami-cloud-itonami-iso3166-est\",\"app-itonami-cloud-itonami-iso3166-eth\",\"app-itonami-cloud-itonami-iso3166-fin\",\"app-itonami-cloud-itonami-iso3166-fji\",\"app-itonami-cloud-itonami-iso3166-fra\",\"app-itonami-cloud-itonami-iso3166-fsm\",\"app-itonami-cloud-itonami-iso3166-gab\",\"app-itonami-cloud-itonami-iso3166-gbr\",\"app-itonami-cloud-itonami-iso3166-geo\",\"app-itonami-cloud-itonami-iso3166-gha\",\"app-itonami-cloud-itonami-iso3166-gin\",\"app-itonami-cloud-itonami-iso3166-gmb\",\"app-itonami-cloud-itonami-iso3166-gnb\",\"app-itonami-cloud-itonami-iso3166-gnq\",\"app-itonami-cloud-itonami-iso3166-grc\",\"app-itonami-cloud-itonami-iso3166-grd\",\"app-itonami-cloud-itonami-iso3166-gtm\",\"app-itonami-cloud-itonami-iso3166-guy\",\"app-itonami-cloud-itonami-iso3166-hnd\",\"app-itonami-cloud-itonami-iso3166-hrv\",\"app-itonami-cloud-itonami-iso3166-hti\",\"app-itonami-cloud-itonami-iso3166-hun\",\"app-itonami-cloud-itonami-iso3166-idn\",\"app-itonami-cloud-itonami-iso3166-ind\",\"app-itonami-cloud-itonami-iso3166-ind-clean-air\",\"app-itonami-cloud-itonami-iso3166-irl\",\"app-itonami-cloud-itonami-iso3166-irq\",\"app-itonami-cloud-itonami-iso3166-isl\",\"app-itonami-cloud-itonami-iso3166-isr\",\"app-itonami-cloud-itonami-iso3166-ita\",\"app-itonami-cloud-itonami-iso3166-jam\",\"app-itonami-cloud-itonami-iso3166-jor\",\"app-itonami-cloud-itonami-iso3166-jpn\",\"app-itonami-cloud-itonami-iso3166-jpn-audit\",\"app-itonami-cloud-itonami-iso3166-jpn-cao\",\"app-itonami-cloud-itonami-iso3166-jpn-digital\",\"app-itonami-cloud-itonami-iso3166-jpn-fsa\",\"app-itonami-cloud-itonami-iso3166-jpn-jftc\",\"app-itonami-cloud-itonami-iso3166-jpn-maff\",\"app-itonami-cloud-itonami-iso3166-jpn-meti\",\"app-itonami-cloud-itonami-iso3166-jpn-mext\",\"app-itonami-cloud-itonami-iso3166-jpn-mhlw\",\"app-itonami-cloud-itonami-iso3166-jpn-mic\",\"app-itonami-cloud-itonami-iso3166-jpn-mlit\",\"app-itonami-cloud-itonami-iso3166-jpn-mod\",\"app-itonami-cloud-itonami-iso3166-jpn-moe\",\"app-itonami-cloud-itonami-iso3166-jpn-mof\",\"app-itonami-cloud-itonami-iso3166-jpn-mofa\",\"app-itonami-cloud-itonami-iso3166-jpn-moj\",\"app-itonami-cloud-itonami-iso3166-jpn-ppc\",\"app-itonami-cloud-itonami-iso3166-jpn-reconstruction\",\"app-itonami-cloud-itonami-iso3166-jpn-statistics\",\"app-itonami-cloud-itonami-iso3166-kaz\",\"app-itonami-cloud-itonami-iso3166-ken\",\"app-itonami-cloud-itonami-iso3166-kgz\",\"app-itonami-cloud-itonami-iso3166-khm\",\"app-itonami-cloud-itonami-iso3166-kir\",\"app-itonami-cloud-itonami-iso3166-kna\",\"app-itonami-cloud-itonami-iso3166-kor\",\"app-itonami-cloud-itonami-iso3166-kwt\",\"app-itonami-cloud-itonami-iso3166-lao\",\"app-itonami-cloud-itonami-iso3166-lbn\",\"app-itonami-cloud-itonami-iso3166-lbr\",\"app-itonami-cloud-itonami-iso3166-lby\",\"app-itonami-cloud-itonami-iso3166-lca\",\"app-itonami-cloud-itonami-iso3166-lie\",\"app-itonami-cloud-itonami-iso3166-lka\",\"app-itonami-cloud-itonami-iso3166-lso\",\"app-itonami-cloud-itonami-iso3166-ltu\",\"app-itonami-cloud-itonami-iso3166-lux\",\"app-itonami-cloud-itonami-iso3166-lva\",\"app-itonami-cloud-itonami-iso3166-mar\",\"app-itonami-cloud-itonami-iso3166-mco\",\"app-itonami-cloud-itonami-iso3166-mda\",\"app-itonami-cloud-itonami-iso3166-mdg\",\"app-itonami-cloud-itonami-iso3166-mdv\",\"app-itonami-cloud-itonami-iso3166-mex\",\"app-itonami-cloud-itonami-iso3166-mhl\",\"app-itonami-cloud-itonami-iso3166-mkd\",\"app-itonami-cloud-itonami-iso3166-mli\",\"app-itonami-cloud-itonami-iso3166-mlt\",\"app-itonami-cloud-itonami-iso3166-mmr\",\"app-itonami-cloud-itonami-iso3166-mne\",\"app-itonami-cloud-itonami-iso3166-mng\",\"app-itonami-cloud-itonami-iso3166-moz\",\"app-itonami-cloud-itonami-iso3166-mrt\",\"app-itonami-cloud-itonami-iso3166-mus\",\"app-itonami-cloud-itonami-iso3166-mwi\",\"app-itonami-cloud-itonami-iso3166-mys\",\"app-itonami-cloud-itonami-iso3166-nam\",\"app-itonami-cloud-itonami-iso3166-ner\",\"app-itonami-cloud-itonami-iso3166-nga\",\"app-itonami-cloud-itonami-iso3166-nic\",\"app-itonami-cloud-itonami-iso3166-nld\",\"app-itonami-cloud-itonami-iso3166-nor\",\"app-itonami-cloud-itonami-iso3166-npl\",\"app-itonami-cloud-itonami-iso3166-nru\",\"app-itonami-cloud-itonami-iso3166-nzl\",\"app-itonami-cloud-itonami-iso3166-omn\",\"app-itonami-cloud-itonami-iso3166-pak\",\"app-itonami-cloud-itonami-iso3166-pan\",\"app-itonami-cloud-itonami-iso3166-per\",\"app-itonami-cloud-itonami-iso3166-phl\",\"app-itonami-cloud-itonami-iso3166-plw\",\"app-itonami-cloud-itonami-iso3166-png\",\"app-itonami-cloud-itonami-iso3166-pol\",\"app-itonami-cloud-itonami-iso3166-prt\",\"app-itonami-cloud-itonami-iso3166-pry\",\"app-itonami-cloud-itonami-iso3166-qat\",\"app-itonami-cloud-itonami-iso3166-rou\",\"app-itonami-cloud-itonami-iso3166-rus\",\"app-itonami-cloud-itonami-iso3166-rwa\",\"app-itonami-cloud-itonami-iso3166-sau\",\"app-itonami-cloud-itonami-iso3166-sdn\",\"app-itonami-cloud-itonami-iso3166-sen\",\"app-itonami-cloud-itonami-iso3166-sgp\",\"app-itonami-cloud-itonami-iso3166-slb\",\"app-itonami-cloud-itonami-iso3166-sle\",\"app-itonami-cloud-itonami-iso3166-slv\",\"app-itonami-cloud-itonami-iso3166-smr\",\"app-itonami-cloud-itonami-iso3166-som\",\"app-itonami-cloud-itonami-iso3166-srb\",\"app-itonami-cloud-itonami-iso3166-ssd\",\"app-itonami-cloud-itonami-iso3166-stp\",\"app-itonami-cloud-itonami-iso3166-sur\",\"app-itonami-cloud-itonami-iso3166-svk\",\"app-itonami-cloud-itonami-iso3166-svn\",\"app-itonami-cloud-itonami-iso3166-swe\",\"app-itonami-cloud-itonami-iso3166-swz\",\"app-itonami-cloud-itonami-iso3166-syc\",\"app-itonami-cloud-itonami-iso3166-tcd\",\"app-itonami-cloud-itonami-iso3166-tgo\",\"app-itonami-cloud-itonami-iso3166-tha\",\"app-itonami-cloud-itonami-iso3166-tjk\",\"app-itonami-cloud-itonami-iso3166-tkm\",\"app-itonami-cloud-itonami-iso3166-tls\",\"app-itonami-cloud-itonami-iso3166-ton\",\"app-itonami-cloud-itonami-iso3166-tto\",\"app-itonami-cloud-itonami-iso3166-tun\",\"app-itonami-cloud-itonami-iso3166-tur\",\"app-itonami-cloud-itonami-iso3166-tuv\",\"app-itonami-cloud-itonami-iso3166-tza\",\"app-itonami-cloud-itonami-iso3166-uga\",\"app-itonami-cloud-itonami-iso3166-ukr\",\"app-itonami-cloud-itonami-iso3166-ury\",\"app-itonami-cloud-itonami-iso3166-usa\",\"app-itonami-cloud-itonami-iso3166-usa-dhs\",\"app-itonami-cloud-itonami-iso3166-usa-doc\",\"app-itonami-cloud-itonami-iso3166-usa-dod\",\"app-itonami-cloud-itonami-iso3166-usa-doe\",\"app-itonami-cloud-itonami-iso3166-usa-dol\",\"app-itonami-cloud-itonami-iso3166-usa-dot\",\"app-itonami-cloud-itonami-iso3166-usa-epa\",\"app-itonami-cloud-itonami-iso3166-usa-fcc\",\"app-itonami-cloud-itonami-iso3166-usa-ftc\",\"app-itonami-cloud-itonami-iso3166-usa-gsa\",\"app-itonami-cloud-itonami-iso3166-usa-hhs\",\"app-itonami-cloud-itonami-iso3166-usa-sba\",\"app-itonami-cloud-itonami-iso3166-usa-sec\",\"app-itonami-cloud-itonami-iso3166-usa-treasury\",\"app-itonami-cloud-itonami-iso3166-usa-va\",\"app-itonami-cloud-itonami-iso3166-uzb\",\"app-itonami-cloud-itonami-iso3166-vct\",\"app-itonami-cloud-itonami-iso3166-vnm\",\"app-itonami-cloud-itonami-iso3166-vut\",\"app-itonami-cloud-itonami-iso3166-wsm\",\"app-itonami-cloud-itonami-iso3166-yem\",\"app-itonami-cloud-itonami-iso3166-zaf\",\"app-itonami-cloud-itonami-iso3166-zmb\",\"app-itonami-cloud-itonami-iso3166-zwe\"]"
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
          "ns": "receipt",
          "name": "id"
        },
        {
          "$edn": "kw",
          "ns": "receipt",
          "name": "iso3166-family-20261121"
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "receipt",
          "name": "date-utc"
        },
        "2026-11-21T22:58:17Z"
      ],
      [
        {
          "$edn": "kw",
          "ns": "receipt",
          "name": "query"
        },
        "gh repo list cloud-itonami --limit 4000 --json name,visibility"
      ],
      [
        {
          "$edn": "kw",
          "ns": "receipt",
          "name": "source"
        },
        "GitHub REST API, org repo listing (dated take; never a standing source)"
      ],
      [
        {
          "$edn": "kw",
          "ns": "receipt",
          "name": "take-note"
        },
        "3rd take supersedes takes 1-2: take-1 (2026-11-21, --limit 1000 --json name,visibility) truncated by local save pipeline; take-2 (2026-11-21, same query) complete at 1000 repos but hit the limit cap with zero family names; this take uses --limit 4000, complete at 1859 repos (no cap hit)"
      ],
      [
        {
          "$edn": "kw",
          "ns": "receipt",
          "name": "approval"
        },
        "AWAI-3822, Ontology Collector, recorded in issue"
      ],
      [
        {
          "$edn": "kw",
          "ns": "receipt",
          "name": "listed-total"
        },
        1859
      ],
      [
        {
          "$edn": "kw",
          "ns": "receipt",
          "name": "non-public-excluded"
        },
        93
      ],
      [
        {
          "$edn": "kw",
          "ns": "receipt",
          "name": "family-count"
        },
        225
      ],
      [
        {
          "$edn": "kw",
          "ns": "receipt",
          "name": "family-nonmember-public"
        },
        1541
      ],
      [
        {
          "$edn": "kw",
          "ns": "receipt",
          "name": "catalog-count"
        },
        198
      ],
      [
        {
          "$edn": "kw",
          "ns": "receipt",
          "name": "catalog-sha256"
        },
        "7a5b94b3f752deb74b362b62a1a5a1765ea38ae592e5ca917cb3724e3d5bdd3e"
      ],
      [
        {
          "$edn": "kw",
          "ns": "receipt",
          "name": "members"
        },
        {
          "$edn": "vec",
          "items": [
            "app-itonami-cloud-itonami-iso3166-ago",
            "app-itonami-cloud-itonami-iso3166-alb",
            "app-itonami-cloud-itonami-iso3166-and",
            "app-itonami-cloud-itonami-iso3166-are",
            "app-itonami-cloud-itonami-iso3166-arg",
            "app-itonami-cloud-itonami-iso3166-arm",
            "app-itonami-cloud-itonami-iso3166-atg",
            "app-itonami-cloud-itonami-iso3166-aus",
            "app-itonami-cloud-itonami-iso3166-aut",
            "app-itonami-cloud-itonami-iso3166-aze",
            "app-itonami-cloud-itonami-iso3166-bdi",
            "app-itonami-cloud-itonami-iso3166-bel",
            "app-itonami-cloud-itonami-iso3166-ben",
            "app-itonami-cloud-itonami-iso3166-bfa",
            "app-itonami-cloud-itonami-iso3166-bgd",
            "app-itonami-cloud-itonami-iso3166-bgr",
            "app-itonami-cloud-itonami-iso3166-bhr",
            "app-itonami-cloud-itonami-iso3166-bhs",
            "app-itonami-cloud-itonami-iso3166-bih",
            "app-itonami-cloud-itonami-iso3166-blr",
            "app-itonami-cloud-itonami-iso3166-blz",
            "app-itonami-cloud-itonami-iso3166-bol",
            "app-itonami-cloud-itonami-iso3166-bra",
            "app-itonami-cloud-itonami-iso3166-brb",
            "app-itonami-cloud-itonami-iso3166-brn",
            "app-itonami-cloud-itonami-iso3166-btn",
            "app-itonami-cloud-itonami-iso3166-bwa",
            "app-itonami-cloud-itonami-iso3166-caf",
            "app-itonami-cloud-itonami-iso3166-can",
            "app-itonami-cloud-itonami-iso3166-che",
            "app-itonami-cloud-itonami-iso3166-chl",
            "app-itonami-cloud-itonami-iso3166-chn",
            "app-itonami-cloud-itonami-iso3166-chn-advertising",
            "app-itonami-cloud-itonami-iso3166-chn-market-research",
            "app-itonami-cloud-itonami-iso3166-civ",
            "app-itonami-cloud-itonami-iso3166-cmr",
            "app-itonami-cloud-itonami-iso3166-cod",
            "app-itonami-cloud-itonami-iso3166-cog",
            "app-itonami-cloud-itonami-iso3166-col",
            "app-itonami-cloud-itonami-iso3166-com",
            "app-itonami-cloud-itonami-iso3166-cpv",
            "app-itonami-cloud-itonami-iso3166-cri",
            "app-itonami-cloud-itonami-iso3166-cub",
            "app-itonami-cloud-itonami-iso3166-cyp",
            "app-itonami-cloud-itonami-iso3166-cze",
            "app-itonami-cloud-itonami-iso3166-deu",
            "app-itonami-cloud-itonami-iso3166-dji",
            "app-itonami-cloud-itonami-iso3166-dma",
            "app-itonami-cloud-itonami-iso3166-dnk",
            "app-itonami-cloud-itonami-iso3166-dom",
            "app-itonami-cloud-itonami-iso3166-dza",
            "app-itonami-cloud-itonami-iso3166-ecu",
            "app-itonami-cloud-itonami-iso3166-egy",
            "app-itonami-cloud-itonami-iso3166-eri",
            "app-itonami-cloud-itonami-iso3166-esp",
            "app-itonami-cloud-itonami-iso3166-est",
            "app-itonami-cloud-itonami-iso3166-eth",
            "app-itonami-cloud-itonami-iso3166-fin",
            "app-itonami-cloud-itonami-iso3166-fji",
            "app-itonami-cloud-itonami-iso3166-fra",
            "app-itonami-cloud-itonami-iso3166-fsm",
            "app-itonami-cloud-itonami-iso3166-gab",
            "app-itonami-cloud-itonami-iso3166-gbr",
            "app-itonami-cloud-itonami-iso3166-geo",
            "app-itonami-cloud-itonami-iso3166-gha",
            "app-itonami-cloud-itonami-iso3166-gin",
            "app-itonami-cloud-itonami-iso3166-gmb",
            "app-itonami-cloud-itonami-iso3166-gnb",
            "app-itonami-cloud-itonami-iso3166-gnq",
            "app-itonami-cloud-itonami-iso3166-grc",
            "app-itonami-cloud-itonami-iso3166-grd",
            "app-itonami-cloud-itonami-iso3166-gtm",
            "app-itonami-cloud-itonami-iso3166-guy",
            "app-itonami-cloud-itonami-iso3166-hnd",
            "app-itonami-cloud-itonami-iso3166-hrv",
            "app-itonami-cloud-itonami-iso3166-hti",
            "app-itonami-cloud-itonami-iso3166-hun",
            "app-itonami-cloud-itonami-iso3166-idn",
            "app-itonami-cloud-itonami-iso3166-ind",
            "app-itonami-cloud-itonami-iso3166-ind-clean-air",
            "app-itonami-cloud-itonami-iso3166-irl",
            "app-itonami-cloud-itonami-iso3166-irq",
            "app-itonami-cloud-itonami-iso3166-isl",
            "app-itonami-cloud-itonami-iso3166-isr",
            "app-itonami-cloud-itonami-iso3166-ita",
            "app-itonami-cloud-itonami-iso3166-jam",
            "app-itonami-cloud-itonami-iso3166-jor",
            "app-itonami-cloud-itonami-iso3166-jpn",
            "app-itonami-cloud-itonami-iso3166-jpn-audit",
            "app-itonami-cloud-itonami-iso3166-jpn-cao",
            "app-itonami-cloud-itonami-iso3166-jpn-digital",
            "app-itonami-cloud-itonami-iso3166-jpn-fsa",
            "app-itonami-cloud-itonami-iso3166-jpn-jftc",
            "app-itonami-cloud-itonami-iso3166-jpn-maff",
            "app-itonami-cloud-itonami-iso3166-jpn-meti",
            "app-itonami-cloud-itonami-iso3166-jpn-mext",
            "app-itonami-cloud-itonami-iso3166-jpn-mhlw",
            "app-itonami-cloud-itonami-iso3166-jpn-mic",
            "app-itonami-cloud-itonami-iso3166-jpn-mlit",
            "app-itonami-cloud-itonami-iso3166-jpn-mod",
            "app-itonami-cloud-itonami-iso3166-jpn-moe",
            "app-itonami-cloud-itonami-iso3166-jpn-mof",
            "app-itonami-cloud-itonami-iso3166-jpn-mofa",
            "app-itonami-cloud-itonami-iso3166-jpn-moj",
            "app-itonami-cloud-itonami-iso3166-jpn-ppc",
            "app-itonami-cloud-itonami-iso3166-jpn-reconstruction",
            "app-itonami-cloud-itonami-iso3166-jpn-statistics",
            "app-itonami-cloud-itonami-iso3166-kaz",
            "app-itonami-cloud-itonami-iso3166-ken",
            "app-itonami-cloud-itonami-iso3166-kgz",
            "app-itonami-cloud-itonami-iso3166-khm",
            "app-itonami-cloud-itonami-iso3166-kir",
            "app-itonami-cloud-itonami-iso3166-kna",
            "app-itonami-cloud-itonami-iso3166-kor",
            "app-itonami-cloud-itonami-iso3166-kwt",
            "app-itonami-cloud-itonami-iso3166-lao",
            "app-itonami-cloud-itonami-iso3166-lbn",
            "app-itonami-cloud-itonami-iso3166-lbr",
            "app-itonami-cloud-itonami-iso3166-lby",
            "app-itonami-cloud-itonami-iso3166-lca",
            "app-itonami-cloud-itonami-iso3166-lie",
            "app-itonami-cloud-itonami-iso3166-lka",
            "app-itonami-cloud-itonami-iso3166-lso",
            "app-itonami-cloud-itonami-iso3166-ltu",
            "app-itonami-cloud-itonami-iso3166-lux",
            "app-itonami-cloud-itonami-iso3166-lva",
            "app-itonami-cloud-itonami-iso3166-mar",
            "app-itonami-cloud-itonami-iso3166-mco",
            "app-itonami-cloud-itonami-iso3166-mda",
            "app-itonami-cloud-itonami-iso3166-mdg",
            "app-itonami-cloud-itonami-iso3166-mdv",
            "app-itonami-cloud-itonami-iso3166-mex",
            "app-itonami-cloud-itonami-iso3166-mhl",
            "app-itonami-cloud-itonami-iso3166-mkd",
            "app-itonami-cloud-itonami-iso3166-mli",
            "app-itonami-cloud-itonami-iso3166-mlt",
            "app-itonami-cloud-itonami-iso3166-mmr",
            "app-itonami-cloud-itonami-iso3166-mne",
            "app-itonami-cloud-itonami-iso3166-mng",
            "app-itonami-cloud-itonami-iso3166-moz",
            "app-itonami-cloud-itonami-iso3166-mrt",
            "app-itonami-cloud-itonami-iso3166-mus",
            "app-itonami-cloud-itonami-iso3166-mwi",
            "app-itonami-cloud-itonami-iso3166-mys",
            "app-itonami-cloud-itonami-iso3166-nam",
            "app-itonami-cloud-itonami-iso3166-ner",
            "app-itonami-cloud-itonami-iso3166-nga",
            "app-itonami-cloud-itonami-iso3166-nic",
            "app-itonami-cloud-itonami-iso3166-nld",
            "app-itonami-cloud-itonami-iso3166-nor",
            "app-itonami-cloud-itonami-iso3166-npl",
            "app-itonami-cloud-itonami-iso3166-nru",
            "app-itonami-cloud-itonami-iso3166-nzl",
            "app-itonami-cloud-itonami-iso3166-omn",
            "app-itonami-cloud-itonami-iso3166-pak",
            "app-itonami-cloud-itonami-iso3166-pan",
            "app-itonami-cloud-itonami-iso3166-per",
            "app-itonami-cloud-itonami-iso3166-phl",
            "app-itonami-cloud-itonami-iso3166-plw",
            "app-itonami-cloud-itonami-iso3166-png",
            "app-itonami-cloud-itonami-iso3166-pol",
            "app-itonami-cloud-itonami-iso3166-prt",
            "app-itonami-cloud-itonami-iso3166-pry",
            "app-itonami-cloud-itonami-iso3166-qat",
            "app-itonami-cloud-itonami-iso3166-rou",
            "app-itonami-cloud-itonami-iso3166-rus",
            "app-itonami-cloud-itonami-iso3166-rwa",
            "app-itonami-cloud-itonami-iso3166-sau",
            "app-itonami-cloud-itonami-iso3166-sdn",
            "app-itonami-cloud-itonami-iso3166-sen",
            "app-itonami-cloud-itonami-iso3166-sgp",
            "app-itonami-cloud-itonami-iso3166-slb",
            "app-itonami-cloud-itonami-iso3166-sle",
            "app-itonami-cloud-itonami-iso3166-slv",
            "app-itonami-cloud-itonami-iso3166-smr",
            "app-itonami-cloud-itonami-iso3166-som",
            "app-itonami-cloud-itonami-iso3166-srb",
            "app-itonami-cloud-itonami-iso3166-ssd",
            "app-itonami-cloud-itonami-iso3166-stp",
            "app-itonami-cloud-itonami-iso3166-sur",
            "app-itonami-cloud-itonami-iso3166-svk",
            "app-itonami-cloud-itonami-iso3166-svn",
            "app-itonami-cloud-itonami-iso3166-swe",
            "app-itonami-cloud-itonami-iso3166-swz",
            "app-itonami-cloud-itonami-iso3166-syc",
            "app-itonami-cloud-itonami-iso3166-tcd",
            "app-itonami-cloud-itonami-iso3166-tgo",
            "app-itonami-cloud-itonami-iso3166-tha",
            "app-itonami-cloud-itonami-iso3166-tjk",
            "app-itonami-cloud-itonami-iso3166-tkm",
            "app-itonami-cloud-itonami-iso3166-tls",
            "app-itonami-cloud-itonami-iso3166-ton",
            "app-itonami-cloud-itonami-iso3166-tto",
            "app-itonami-cloud-itonami-iso3166-tun",
            "app-itonami-cloud-itonami-iso3166-tur",
            "app-itonami-cloud-itonami-iso3166-tuv",
            "app-itonami-cloud-itonami-iso3166-tza",
            "app-itonami-cloud-itonami-iso3166-uga",
            "app-itonami-cloud-itonami-iso3166-ukr",
            "app-itonami-cloud-itonami-iso3166-ury",
            "app-itonami-cloud-itonami-iso3166-usa",
            "app-itonami-cloud-itonami-iso3166-usa-dhs",
            "app-itonami-cloud-itonami-iso3166-usa-doc",
            "app-itonami-cloud-itonami-iso3166-usa-dod",
            "app-itonami-cloud-itonami-iso3166-usa-doe",
            "app-itonami-cloud-itonami-iso3166-usa-dol",
            "app-itonami-cloud-itonami-iso3166-usa-dot",
            "app-itonami-cloud-itonami-iso3166-usa-epa",
            "app-itonami-cloud-itonami-iso3166-usa-fcc",
            "app-itonami-cloud-itonami-iso3166-usa-ftc",
            "app-itonami-cloud-itonami-iso3166-usa-gsa",
            "app-itonami-cloud-itonami-iso3166-usa-hhs",
            "app-itonami-cloud-itonami-iso3166-usa-sba",
            "app-itonami-cloud-itonami-iso3166-usa-sec",
            "app-itonami-cloud-itonami-iso3166-usa-treasury",
            "app-itonami-cloud-itonami-iso3166-usa-va",
            "app-itonami-cloud-itonami-iso3166-uzb",
            "app-itonami-cloud-itonami-iso3166-vct",
            "app-itonami-cloud-itonami-iso3166-vnm",
            "app-itonami-cloud-itonami-iso3166-vut",
            "app-itonami-cloud-itonami-iso3166-wsm",
            "app-itonami-cloud-itonami-iso3166-yem",
            "app-itonami-cloud-itonami-iso3166-zaf",
            "app-itonami-cloud-itonami-iso3166-zmb",
            "app-itonami-cloud-itonami-iso3166-zwe"
          ]
        }
      ]
    ]
  }
] as const;
