// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: coverage/iso3166-family-roster.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "coverage/iso3166-family-roster.edn",
  "sourceSha256": "87d65ca063e5b7d805ae56a90556f9d32d714c7c3076de7ba4efab47e773a1ef",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CoverageIso3166FamilyRosterRecord",
  "CoverageIso3166FamilyRosterRosterRowsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":counterpart",
    "keyKind": "keyword",
    "localName": "counterpart",
    "osdkProperty": "counterpart",
    "occurrences": 225
  },
  {
    "ednKey": ":member",
    "keyKind": "keyword",
    "localName": "member",
    "osdkProperty": "member",
    "occurrences": 225
  },
  {
    "ednKey": ":member/alpha3",
    "keyKind": "keyword",
    "namespace": "member",
    "localName": "alpha3",
    "osdkProperty": "memberAlpha3",
    "occurrences": 225
  },
  {
    "ednKey": ":note",
    "keyKind": "keyword",
    "localName": "note",
    "osdkProperty": "note",
    "occurrences": 37
  },
  {
    "ednKey": ":reason",
    "keyKind": "keyword",
    "localName": "reason",
    "osdkProperty": "reason",
    "occurrences": 4
  },
  {
    "ednKey": ":roster/as-of",
    "keyKind": "keyword",
    "namespace": "roster",
    "localName": "as-of",
    "osdkProperty": "rosterAsOf",
    "occurrences": 1
  },
  {
    "ednKey": ":roster/receipt",
    "keyKind": "keyword",
    "namespace": "roster",
    "localName": "receipt",
    "osdkProperty": "rosterReceipt",
    "occurrences": 1
  },
  {
    "ednKey": ":roster/remainder-policy",
    "keyKind": "keyword",
    "namespace": "roster",
    "localName": "remainder-policy",
    "osdkProperty": "rosterRemainderPolicy",
    "occurrences": 1
  },
  {
    "ednKey": ":roster/rows",
    "keyKind": "keyword",
    "namespace": "roster",
    "localName": "rows",
    "osdkProperty": "rosterRows",
    "occurrences": 1
  },
  {
    "ednKey": ":scope",
    "keyKind": "keyword",
    "localName": "scope",
    "osdkProperty": "scope",
    "occurrences": 37
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "CoverageIso3166FamilyRosterRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#root",
      "rosterReceipt": "coverage/iso3166-family-receipt-20261121.edn",
      "rosterAsOf": "2026-11-21",
      "rosterRemainderPolicy": "explicit :no-counterpart rows with :reason; an explicitly empty remainder section is a pass",
      "rosterRows": "[{\":member\":\"app-itonami-cloud-itonami-iso3166-ago\",\":member/alpha3\":\"AGO\",\":counterpart\":\"AGO\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-alb\",\":member/alpha3\":\"ALB\",\":counterpart\":\"ALB\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-and\",\":member/alpha3\":\"AND\",\":counterpart\":\"AND\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-are\",\":member/alpha3\":\"ARE\",\":counterpart\":\"ARE\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-arg\",\":member/alpha3\":\"ARG\",\":counterpart\":\"ARG\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-arm\",\":member/alpha3\":\"ARM\",\":counterpart\":\"ARM\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-atg\",\":member/alpha3\":\"ATG\",\":counterpart\":\"ATG\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-aus\",\":member/alpha3\":\"AUS\",\":counterpart\":\"AUS\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-aut\",\":member/alpha3\":\"AUT\",\":counterpart\":\"AUT\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-aze\",\":member/alpha3\":\"AZE\",\":counterpart\":\"AZE\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-bdi\",\":member/alpha3\":\"BDI\",\":counterpart\":\"BDI\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-bel\",\":member/alpha3\":\"BEL\",\":counterpart\":\"BEL\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-ben\",\":member/alpha3\":\"BEN\",\":counterpart\":\"BEN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-bfa\",\":member/alpha3\":\"BFA\",\":counterpart\":\"BFA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-bgd\",\":member/alpha3\":\"BGD\",\":counterpart\":\"BGD\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-bgr\",\":member/alpha3\":\"BGR\",\":counterpart\":\"BGR\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-bhr\",\":member/alpha3\":\"BHR\",\":counterpart\":\"BHR\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-bhs\",\":member/alpha3\":\"BHS\",\":counterpart\":\"BHS\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-bih\",\":member/alpha3\":\"BIH\",\":counterpart\":\"BIH\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-blr\",\":member/alpha3\":\"BLR\",\":counterpart\":\"BLR\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-blz\",\":member/alpha3\":\"BLZ\",\":counterpart\":\"BLZ\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-bol\",\":member/alpha3\":\"BOL\",\":counterpart\":\"BOL\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-bra\",\":member/alpha3\":\"BRA\",\":counterpart\":\"BRA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-brb\",\":member/alpha3\":\"BRB\",\":counterpart\":\"BRB\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-brn\",\":member/alpha3\":\"BRN\",\":counterpart\":\"BRN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-btn\",\":member/alpha3\":\"BTN\",\":counterpart\":\"BTN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-bwa\",\":member/alpha3\":\"BWA\",\":counterpart\":\"BWA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-caf\",\":member/alpha3\":\"CAF\",\":counterpart\":\"CAF\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-can\",\":member/alpha3\":\"CAN\",\":counterpart\":\"CAN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-che\",\":member/alpha3\":\"CHE\",\":counterpart\":\"CHE\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-chl\",\":member/alpha3\":\"CHL\",\":counterpart\":\"CHL\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-chn\",\":member/alpha3\":\"CHN\",\":counterpart\":\"CHN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-chn-advertising\",\":member/alpha3\":\"CHN\",\":counterpart\":\"CHN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-chn-market-research\",\":member/alpha3\":\"CHN\",\":counterpart\":\"CHN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-civ\",\":member/alpha3\":\"CIV\",\":counterpart\":\"CIV\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-cmr\",\":member/alpha3\":\"CMR\",\":counterpart\":\"CMR\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-cod\",\":member/alpha3\":\"COD\",\":counterpart\":\"COD\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-cog\",\":member/alpha3\":\"COG\",\":counterpart\":\"COG\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-col\",\":member/alpha3\":\"COL\",\":counterpart\":\"COL\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-com\",\":member/alpha3\":\"COM\",\":counterpart\":\"COM\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-cpv\",\":member/alpha3\":\"CPV\",\":counterpart\":\"CPV\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-cri\",\":member/alpha3\":\"CRI\",\":counterpart\":\"CRI\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-cub\",\":member/alpha3\":\"CUB\",\":counterpart\":\"CUB\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-cyp\",\":member/alpha3\":\"CYP\",\":counterpart\":\"CYP\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-cze\",\":member/alpha3\":\"CZE\",\":counterpart\":\"CZE\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-deu\",\":member/alpha3\":\"DEU\",\":counterpart\":\"DEU\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-dji\",\":member/alpha3\":\"DJI\",\":counterpart\":\"DJI\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-dma\",\":member/alpha3\":\"DMA\",\":counterpart\":\"DMA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-dnk\",\":member/alpha3\":\"DNK\",\":counterpart\":\":no-counterpart\",\":reason\":\"catalog gap: no :jurisdiction entry in the committed legislation catalog (not a rename/merge claim)\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-dom\",\":member/alpha3\":\"DOM\",\":counterpart\":\"DOM\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-dza\",\":member/alpha3\":\"DZA\",\":counterpart\":\"DZA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-ecu\",\":member/alpha3\":\"ECU\",\":counterpart\":\"ECU\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-egy\",\":member/alpha3\":\"EGY\",\":counterpart\":\"EGY\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-eri\",\":member/alpha3\":\"ERI\",\":counterpart\":\":no-counterpart\",\":reason\":\"catalog gap: no :jurisdiction entry in the committed legislation catalog (not a rename/merge claim)\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-esp\",\":member/alpha3\":\"ESP\",\":counterpart\":\"ESP\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-est\",\":member/alpha3\":\"EST\",\":counterpart\":\"EST\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-eth\",\":member/alpha3\":\"ETH\",\":counterpart\":\"ETH\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-fin\",\":member/alpha3\":\"FIN\",\":counterpart\":\"FIN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-fji\",\":member/alpha3\":\"FJI\",\":counterpart\":\"FJI\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-fra\",\":member/alpha3\":\"FRA\",\":counterpart\":\"FRA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-fsm\",\":member/alpha3\":\"FSM\",\":counterpart\":\"FSM\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-gab\",\":member/alpha3\":\"GAB\",\":counterpart\":\"GAB\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-gbr\",\":member/alpha3\":\"GBR\",\":counterpart\":\"GBR\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-geo\",\":member/alpha3\":\"GEO\",\":counterpart\":\"GEO\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-gha\",\":member/alpha3\":\"GHA\",\":counterpart\":\"GHA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-gin\",\":member/alpha3\":\"GIN\",\":counterpart\":\"GIN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-gmb\",\":member/alpha3\":\"GMB\",\":counterpart\":\"GMB\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-gnb\",\":member/alpha3\":\"GNB\",\":counterpart\":\"GNB\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-gnq\",\":member/alpha3\":\"GNQ\",\":counterpart\":\"GNQ\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-grc\",\":member/alpha3\":\"GRC\",\":counterpart\":\"GRC\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-grd\",\":member/alpha3\":\"GRD\",\":counterpart\":\"GRD\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-gtm\",\":member/alpha3\":\"GTM\",\":counterpart\":\"GTM\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-guy\",\":member/alpha3\":\"GUY\",\":counterpart\":\"GUY\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-hnd\",\":member/alpha3\":\"HND\",\":counterpart\":\"HND\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-hrv\",\":member/alpha3\":\"HRV\",\":counterpart\":\"HRV\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-hti\",\":member/alpha3\":\"HTI\",\":counterpart\":\"HTI\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-hun\",\":member/alpha3\":\"HUN\",\":counterpart\":\"HUN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-idn\",\":member/alpha3\":\"IDN\",\":counterpart\":\"IDN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-ind\",\":member/alpha3\":\"IND\",\":counterpart\":\"IND\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-ind-clean-air\",\":member/alpha3\":\"IND\",\":counterpart\":\"IND\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-irl\",\":member/alpha3\":\"IRL\",\":counterpart\":\"IRL\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-irq\",\":member/alpha3\":\"IRQ\",\":counterpart\":\"IRQ\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-isl\",\":member/alpha3\":\"ISL\",\":counterpart\":\"ISL\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-isr\",\":member/alpha3\":\"ISR\",\":counterpart\":\"ISR\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-ita\",\":member/alpha3\":\"ITA\",\":counterpart\":\"ITA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jam\",\":member/alpha3\":\"JAM\",\":counterpart\":\"JAM\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jor\",\":member/alpha3\":\"JOR\",\":counterpart\":\"JOR\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-audit\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-cao\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-digital\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-fsa\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-jftc\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-maff\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-meti\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-mext\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-mhlw\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-mic\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-mlit\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-mod\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-moe\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-mof\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-mofa\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-moj\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-ppc\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-reconstruction\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-jpn-statistics\",\":member/alpha3\":\"JPN\",\":counterpart\":\"JPN\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-kaz\",\":member/alpha3\":\"KAZ\",\":counterpart\":\"KAZ\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-ken\",\":member/alpha3\":\"KEN\",\":counterpart\":\"KEN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-kgz\",\":member/alpha3\":\"KGZ\",\":counterpart\":\"KGZ\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-khm\",\":member/alpha3\":\"KHM\",\":counterpart\":\"KHM\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-kir\",\":member/alpha3\":\"KIR\",\":counterpart\":\"KIR\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-kna\",\":member/alpha3\":\"KNA\",\":counterpart\":\"KNA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-kor\",\":member/alpha3\":\"KOR\",\":counterpart\":\"KOR\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-kwt\",\":member/alpha3\":\"KWT\",\":counterpart\":\"KWT\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-lao\",\":member/alpha3\":\"LAO\",\":counterpart\":\"LAO\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-lbn\",\":member/alpha3\":\"LBN\",\":counterpart\":\"LBN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-lbr\",\":member/alpha3\":\"LBR\",\":counterpart\":\"LBR\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-lby\",\":member/alpha3\":\"LBY\",\":counterpart\":\"LBY\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-lca\",\":member/alpha3\":\"LCA\",\":counterpart\":\"LCA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-lie\",\":member/alpha3\":\"LIE\",\":counterpart\":\"LIE\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-lka\",\":member/alpha3\":\"LKA\",\":counterpart\":\"LKA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-lso\",\":member/alpha3\":\"LSO\",\":counterpart\":\"LSO\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-ltu\",\":member/alpha3\":\"LTU\",\":counterpart\":\"LTU\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-lux\",\":member/alpha3\":\"LUX\",\":counterpart\":\"LUX\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-lva\",\":member/alpha3\":\"LVA\",\":counterpart\":\"LVA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-mar\",\":member/alpha3\":\"MAR\",\":counterpart\":\"MAR\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-mco\",\":member/alpha3\":\"MCO\",\":counterpart\":\"MCO\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-mda\",\":member/alpha3\":\"MDA\",\":counterpart\":\"MDA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-mdg\",\":member/alpha3\":\"MDG\",\":counterpart\":\"MDG\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-mdv\",\":member/alpha3\":\"MDV\",\":counterpart\":\"MDV\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-mex\",\":member/alpha3\":\"MEX\",\":counterpart\":\"MEX\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-mhl\",\":member/alpha3\":\"MHL\",\":counterpart\":\"MHL\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-mkd\",\":member/alpha3\":\"MKD\",\":counterpart\":\"MKD\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-mli\",\":member/alpha3\":\"MLI\",\":counterpart\":\"MLI\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-mlt\",\":member/alpha3\":\"MLT\",\":counterpart\":\"MLT\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-mmr\",\":member/alpha3\":\"MMR\",\":counterpart\":\"MMR\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-mne\",\":member/alpha3\":\"MNE\",\":counterpart\":\"MNE\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-mng\",\":member/alpha3\":\"MNG\",\":counterpart\":\"MNG\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-moz\",\":member/alpha3\":\"MOZ\",\":counterpart\":\"MOZ\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-mrt\",\":member/alpha3\":\"MRT\",\":counterpart\":\"MRT\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-mus\",\":member/alpha3\":\"MUS\",\":counterpart\":\"MUS\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-mwi\",\":member/alpha3\":\"MWI\",\":counterpart\":\"MWI\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-mys\",\":member/alpha3\":\"MYS\",\":counterpart\":\"MYS\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-nam\",\":member/alpha3\":\"NAM\",\":counterpart\":\"NAM\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-ner\",\":member/alpha3\":\"NER\",\":counterpart\":\":no-counterpart\",\":reason\":\"catalog gap: no :jurisdiction entry in the committed legislation catalog (not a rename/merge claim)\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-nga\",\":member/alpha3\":\"NGA\",\":counterpart\":\"NGA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-nic\",\":member/alpha3\":\"NIC\",\":counterpart\":\"NIC\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-nld\",\":member/alpha3\":\"NLD\",\":counterpart\":\":no-counterpart\",\":reason\":\"catalog gap: no :jurisdiction entry in the committed legislation catalog (not a rename/merge claim)\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-nor\",\":member/alpha3\":\"NOR\",\":counterpart\":\"NOR\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-npl\",\":member/alpha3\":\"NPL\",\":counterpart\":\"NPL\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-nru\",\":member/alpha3\":\"NRU\",\":counterpart\":\"NRU\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-nzl\",\":member/alpha3\":\"NZL\",\":counterpart\":\"NZL\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-omn\",\":member/alpha3\":\"OMN\",\":counterpart\":\"OMN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-pak\",\":member/alpha3\":\"PAK\",\":counterpart\":\"PAK\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-pan\",\":member/alpha3\":\"PAN\",\":counterpart\":\"PAN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-per\",\":member/alpha3\":\"PER\",\":counterpart\":\"PER\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-phl\",\":member/alpha3\":\"PHL\",\":counterpart\":\"PHL\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-plw\",\":member/alpha3\":\"PLW\",\":counterpart\":\"PLW\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-png\",\":member/alpha3\":\"PNG\",\":counterpart\":\"PNG\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-pol\",\":member/alpha3\":\"POL\",\":counterpart\":\"POL\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-prt\",\":member/alpha3\":\"PRT\",\":counterpart\":\"PRT\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-pry\",\":member/alpha3\":\"PRY\",\":counterpart\":\"PRY\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-qat\",\":member/alpha3\":\"QAT\",\":counterpart\":\"QAT\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-rou\",\":member/alpha3\":\"ROU\",\":counterpart\":\"ROU\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-rus\",\":member/alpha3\":\"RUS\",\":counterpart\":\"RUS\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-rwa\",\":member/alpha3\":\"RWA\",\":counterpart\":\"RWA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-sau\",\":member/alpha3\":\"SAU\",\":counterpart\":\"SAU\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-sdn\",\":member/alpha3\":\"SDN\",\":counterpart\":\"SDN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-sen\",\":member/alpha3\":\"SEN\",\":counterpart\":\"SEN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-sgp\",\":member/alpha3\":\"SGP\",\":counterpart\":\"SGP\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-slb\",\":member/alpha3\":\"SLB\",\":counterpart\":\"SLB\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-sle\",\":member/alpha3\":\"SLE\",\":counterpart\":\"SLE\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-slv\",\":member/alpha3\":\"SLV\",\":counterpart\":\"SLV\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-smr\",\":member/alpha3\":\"SMR\",\":counterpart\":\"SMR\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-som\",\":member/alpha3\":\"SOM\",\":counterpart\":\"SOM\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-srb\",\":member/alpha3\":\"SRB\",\":counterpart\":\"SRB\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-ssd\",\":member/alpha3\":\"SSD\",\":counterpart\":\"SSD\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-stp\",\":member/alpha3\":\"STP\",\":counterpart\":\"STP\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-sur\",\":member/alpha3\":\"SUR\",\":counterpart\":\"SUR\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-svk\",\":member/alpha3\":\"SVK\",\":counterpart\":\"SVK\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-svn\",\":member/alpha3\":\"SVN\",\":counterpart\":\"SVN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-swe\",\":member/alpha3\":\"SWE\",\":counterpart\":\"SWE\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-swz\",\":member/alpha3\":\"SWZ\",\":counterpart\":\"SWZ\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-syc\",\":member/alpha3\":\"SYC\",\":counterpart\":\"SYC\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-tcd\",\":member/alpha3\":\"TCD\",\":counterpart\":\"TCD\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-tgo\",\":member/alpha3\":\"TGO\",\":counterpart\":\"TGO\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-tha\",\":member/alpha3\":\"THA\",\":counterpart\":\"THA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-tjk\",\":member/alpha3\":\"TJK\",\":counterpart\":\"TJK\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-tkm\",\":member/alpha3\":\"TKM\",\":counterpart\":\"TKM\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-tls\",\":member/alpha3\":\"TLS\",\":counterpart\":\"TLS\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-ton\",\":member/alpha3\":\"TON\",\":counterpart\":\"TON\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-tto\",\":member/alpha3\":\"TTO\",\":counterpart\":\"TTO\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-tun\",\":member/alpha3\":\"TUN\",\":counterpart\":\"TUN\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-tur\",\":member/alpha3\":\"TUR\",\":counterpart\":\"TUR\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-tuv\",\":member/alpha3\":\"TUV\",\":counterpart\":\"TUV\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-tza\",\":member/alpha3\":\"TZA\",\":counterpart\":\"TZA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-uga\",\":member/alpha3\":\"UGA\",\":counterpart\":\"UGA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-ukr\",\":member/alpha3\":\"UKR\",\":counterpart\":\"UKR\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-ury\",\":member/alpha3\":\"URY\",\":counterpart\":\"URY\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-usa\",\":member/alpha3\":\"USA\",\":counterpart\":\"USA\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-usa-dhs\",\":member/alpha3\":\"USA\",\":counterpart\":\"USA\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-usa-doc\",\":member/alpha3\":\"USA\",\":counterpart\":\"USA\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-usa-dod\",\":member/alpha3\":\"USA\",\":counterpart\":\"USA\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-usa-doe\",\":member/alpha3\":\"USA\",\":counterpart\":\"USA\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-usa-dol\",\":member/alpha3\":\"USA\",\":counterpart\":\"USA\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-usa-dot\",\":member/alpha3\":\"USA\",\":counterpart\":\"USA\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-usa-epa\",\":member/alpha3\":\"USA\",\":counterpart\":\"USA\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-usa-fcc\",\":member/alpha3\":\"USA\",\":counterpart\":\"USA\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-usa-ftc\",\":member/alpha3\":\"USA\",\":counterpart\":\"USA\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-usa-gsa\",\":member/alpha3\":\"USA\",\":counterpart\":\"USA\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-usa-hhs\",\":member/alpha3\":\"USA\",\":counterpart\":\"USA\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-usa-sba\",\":member/alpha3\":\"USA\",\":counterpart\":\"USA\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-usa-sec\",\":member/alpha3\":\"USA\",\":counterpart\":\"USA\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-usa-treasury\",\":member/alpha3\":\"USA\",\":counterpart\":\"USA\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-usa-va\",\":member/alpha3\":\"USA\",\":counterpart\":\"USA\",\":scope\":\":sub-repo\",\":note\":\"agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-uzb\",\":member/alpha3\":\"UZB\",\":counterpart\":\"UZB\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-vct\",\":member/alpha3\":\"VCT\",\":counterpart\":\"VCT\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-vnm\",\":member/alpha3\":\"VNM\",\":counterpart\":\"VNM\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-vut\",\":member/alpha3\":\"VUT\",\":counterpart\":\"VUT\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-wsm\",\":member/alpha3\":\"WSM\",\":counterpart\":\"WSM\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-yem\",\":member/alpha3\":\"YEM\",\":counterpart\":\"YEM\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-zaf\",\":member/alpha3\":\"ZAF\",\":counterpart\":\"ZAF\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-zmb\",\":member/alpha3\":\"ZMB\",\":counterpart\":\"ZMB\"},{\":member\":\"app-itonami-cloud-itonami-iso3166-zwe\",\":member/alpha3\":\"ZWE\",\":counterpart\":\"ZWE\"}]"
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[0]",
      "member": "app-itonami-cloud-itonami-iso3166-ago",
      "memberAlpha3": "AGO",
      "counterpart": "AGO",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[1]",
      "member": "app-itonami-cloud-itonami-iso3166-alb",
      "memberAlpha3": "ALB",
      "counterpart": "ALB",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[2]",
      "member": "app-itonami-cloud-itonami-iso3166-and",
      "memberAlpha3": "AND",
      "counterpart": "AND",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[3]",
      "member": "app-itonami-cloud-itonami-iso3166-are",
      "memberAlpha3": "ARE",
      "counterpart": "ARE",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[4]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[4]",
      "member": "app-itonami-cloud-itonami-iso3166-arg",
      "memberAlpha3": "ARG",
      "counterpart": "ARG",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[5]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[5]",
      "member": "app-itonami-cloud-itonami-iso3166-arm",
      "memberAlpha3": "ARM",
      "counterpart": "ARM",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[6]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[6]",
      "member": "app-itonami-cloud-itonami-iso3166-atg",
      "memberAlpha3": "ATG",
      "counterpart": "ATG",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[7]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[7]",
      "member": "app-itonami-cloud-itonami-iso3166-aus",
      "memberAlpha3": "AUS",
      "counterpart": "AUS",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[8]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[8]",
      "member": "app-itonami-cloud-itonami-iso3166-aut",
      "memberAlpha3": "AUT",
      "counterpart": "AUT",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[9]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[9]",
      "member": "app-itonami-cloud-itonami-iso3166-aze",
      "memberAlpha3": "AZE",
      "counterpart": "AZE",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[10]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[10]",
      "member": "app-itonami-cloud-itonami-iso3166-bdi",
      "memberAlpha3": "BDI",
      "counterpart": "BDI",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[11]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[11]",
      "member": "app-itonami-cloud-itonami-iso3166-bel",
      "memberAlpha3": "BEL",
      "counterpart": "BEL",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[12]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[12]",
      "member": "app-itonami-cloud-itonami-iso3166-ben",
      "memberAlpha3": "BEN",
      "counterpart": "BEN",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[13]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[13]",
      "member": "app-itonami-cloud-itonami-iso3166-bfa",
      "memberAlpha3": "BFA",
      "counterpart": "BFA",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[14]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[14]",
      "member": "app-itonami-cloud-itonami-iso3166-bgd",
      "memberAlpha3": "BGD",
      "counterpart": "BGD",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[15]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[15]",
      "member": "app-itonami-cloud-itonami-iso3166-bgr",
      "memberAlpha3": "BGR",
      "counterpart": "BGR",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[16]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[16]",
      "member": "app-itonami-cloud-itonami-iso3166-bhr",
      "memberAlpha3": "BHR",
      "counterpart": "BHR",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[17]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[17]",
      "member": "app-itonami-cloud-itonami-iso3166-bhs",
      "memberAlpha3": "BHS",
      "counterpart": "BHS",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[18]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[18]",
      "member": "app-itonami-cloud-itonami-iso3166-bih",
      "memberAlpha3": "BIH",
      "counterpart": "BIH",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[19]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[19]",
      "member": "app-itonami-cloud-itonami-iso3166-blr",
      "memberAlpha3": "BLR",
      "counterpart": "BLR",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[20]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[20]",
      "member": "app-itonami-cloud-itonami-iso3166-blz",
      "memberAlpha3": "BLZ",
      "counterpart": "BLZ",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[21]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[21]",
      "member": "app-itonami-cloud-itonami-iso3166-bol",
      "memberAlpha3": "BOL",
      "counterpart": "BOL",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[22]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[22]",
      "member": "app-itonami-cloud-itonami-iso3166-bra",
      "memberAlpha3": "BRA",
      "counterpart": "BRA",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[23]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[23]",
      "member": "app-itonami-cloud-itonami-iso3166-brb",
      "memberAlpha3": "BRB",
      "counterpart": "BRB",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[24]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[24]",
      "member": "app-itonami-cloud-itonami-iso3166-brn",
      "memberAlpha3": "BRN",
      "counterpart": "BRN",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[25]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[25]",
      "member": "app-itonami-cloud-itonami-iso3166-btn",
      "memberAlpha3": "BTN",
      "counterpart": "BTN",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[26]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[26]",
      "member": "app-itonami-cloud-itonami-iso3166-bwa",
      "memberAlpha3": "BWA",
      "counterpart": "BWA",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[27]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[27]",
      "member": "app-itonami-cloud-itonami-iso3166-caf",
      "memberAlpha3": "CAF",
      "counterpart": "CAF",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[28]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[28]",
      "member": "app-itonami-cloud-itonami-iso3166-can",
      "memberAlpha3": "CAN",
      "counterpart": "CAN",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[29]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[29]",
      "member": "app-itonami-cloud-itonami-iso3166-che",
      "memberAlpha3": "CHE",
      "counterpart": "CHE",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[30]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[30]",
      "member": "app-itonami-cloud-itonami-iso3166-chl",
      "memberAlpha3": "CHL",
      "counterpart": "CHL",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[31]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[31]",
      "member": "app-itonami-cloud-itonami-iso3166-chn",
      "memberAlpha3": "CHN",
      "counterpart": "CHN",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[32]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[32]",
      "member": "app-itonami-cloud-itonami-iso3166-chn-advertising",
      "memberAlpha3": "CHN",
      "counterpart": "CHN",
      "scope": ":sub-repo",
      "note": "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[33]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[33]",
      "member": "app-itonami-cloud-itonami-iso3166-chn-market-research",
      "memberAlpha3": "CHN",
      "counterpart": "CHN",
      "scope": ":sub-repo",
      "note": "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[34]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[34]",
      "member": "app-itonami-cloud-itonami-iso3166-civ",
      "memberAlpha3": "CIV",
      "counterpart": "CIV",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[35]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[35]",
      "member": "app-itonami-cloud-itonami-iso3166-cmr",
      "memberAlpha3": "CMR",
      "counterpart": "CMR",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[36]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[36]",
      "member": "app-itonami-cloud-itonami-iso3166-cod",
      "memberAlpha3": "COD",
      "counterpart": "COD",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[37]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[37]",
      "member": "app-itonami-cloud-itonami-iso3166-cog",
      "memberAlpha3": "COG",
      "counterpart": "COG",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[38]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[38]",
      "member": "app-itonami-cloud-itonami-iso3166-col",
      "memberAlpha3": "COL",
      "counterpart": "COL",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[39]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[39]",
      "member": "app-itonami-cloud-itonami-iso3166-com",
      "memberAlpha3": "COM",
      "counterpart": "COM",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[40]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[40]",
      "member": "app-itonami-cloud-itonami-iso3166-cpv",
      "memberAlpha3": "CPV",
      "counterpart": "CPV",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[41]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[41]",
      "member": "app-itonami-cloud-itonami-iso3166-cri",
      "memberAlpha3": "CRI",
      "counterpart": "CRI",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[42]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[42]",
      "member": "app-itonami-cloud-itonami-iso3166-cub",
      "memberAlpha3": "CUB",
      "counterpart": "CUB",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[43]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[43]",
      "member": "app-itonami-cloud-itonami-iso3166-cyp",
      "memberAlpha3": "CYP",
      "counterpart": "CYP",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[44]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[44]",
      "member": "app-itonami-cloud-itonami-iso3166-cze",
      "memberAlpha3": "CZE",
      "counterpart": "CZE",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[45]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[45]",
      "member": "app-itonami-cloud-itonami-iso3166-deu",
      "memberAlpha3": "DEU",
      "counterpart": "DEU",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[46]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[46]",
      "member": "app-itonami-cloud-itonami-iso3166-dji",
      "memberAlpha3": "DJI",
      "counterpart": "DJI",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[47]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[47]",
      "member": "app-itonami-cloud-itonami-iso3166-dma",
      "memberAlpha3": "DMA",
      "counterpart": "DMA",
      "scope": "",
      "note": "",
      "reason": ""
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[48]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[48]",
      "member": "app-itonami-cloud-itonami-iso3166-dnk",
      "memberAlpha3": "DNK",
      "counterpart": ":no-counterpart",
      "scope": "",
      "note": "",
      "reason": "catalog gap: no :jurisdiction entry in the committed legislation catalog (not a rename/merge claim)"
    }
  },
  {
    "objectApiName": "CoverageIso3166FamilyRosterRosterRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[49]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/iso3166-family-roster.edn#:roster/rows[49]",
      "member": "app-itonami-cloud-itonami-iso3166-dom",
      "memberAlpha3": "DOM",
      "counterpart": "DOM",
      "scope": "",
      "note": "",
      "reason": ""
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
          "ns": "roster",
          "name": "receipt"
        },
        "coverage/iso3166-family-receipt-20261121.edn"
      ],
      [
        {
          "$edn": "kw",
          "ns": "roster",
          "name": "as-of"
        },
        "2026-11-21"
      ],
      [
        {
          "$edn": "kw",
          "ns": "roster",
          "name": "remainder-policy"
        },
        "explicit :no-counterpart rows with :reason; an explicitly empty remainder section is a pass"
      ],
      [
        {
          "$edn": "kw",
          "ns": "roster",
          "name": "rows"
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
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-ago"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "AGO"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "AGO"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-alb"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "ALB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "ALB"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-and"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "AND"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "AND"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-are"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "ARE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "ARE"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-arg"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "ARG"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "ARG"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-arm"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "ARM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "ARM"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-atg"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "ATG"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "ATG"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-aus"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "AUS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "AUS"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-aut"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "AUT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "AUT"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-aze"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "AZE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "AZE"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-bdi"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "BDI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "BDI"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-bel"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "BEL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "BEL"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-ben"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "BEN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "BEN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-bfa"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "BFA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "BFA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-bgd"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "BGD"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "BGD"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-bgr"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "BGR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "BGR"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-bhr"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "BHR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "BHR"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-bhs"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "BHS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "BHS"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-bih"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "BIH"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "BIH"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-blr"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "BLR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "BLR"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-blz"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "BLZ"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "BLZ"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-bol"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "BOL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "BOL"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-bra"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "BRA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "BRA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-brb"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "BRB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "BRB"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-brn"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "BRN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "BRN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-btn"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "BTN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "BTN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-bwa"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "BWA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "BWA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-caf"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "CAF"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "CAF"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-can"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "CAN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "CAN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-che"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "CHE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "CHE"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-chl"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "CHL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "CHL"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-chn"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "CHN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "CHN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-chn-advertising"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "CHN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "CHN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-chn-market-research"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "CHN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "CHN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-civ"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "CIV"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "CIV"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-cmr"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "CMR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "CMR"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-cod"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "COD"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "COD"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-cog"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "COG"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "COG"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-col"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "COL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "COL"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-com"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "COM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "COM"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-cpv"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "CPV"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "CPV"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-cri"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "CRI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "CRI"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-cub"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "CUB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "CUB"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-cyp"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "CYP"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "CYP"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-cze"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "CZE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "CZE"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-deu"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "DEU"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "DEU"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-dji"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "DJI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "DJI"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-dma"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "DMA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "DMA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-dnk"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "DNK"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  {
                    "$edn": "kw",
                    "name": "no-counterpart"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "reason"
                  },
                  "catalog gap: no :jurisdiction entry in the committed legislation catalog (not a rename/merge claim)"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-dom"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "DOM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "DOM"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-dza"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "DZA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "DZA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-ecu"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "ECU"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "ECU"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-egy"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "EGY"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "EGY"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-eri"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "ERI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  {
                    "$edn": "kw",
                    "name": "no-counterpart"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "reason"
                  },
                  "catalog gap: no :jurisdiction entry in the committed legislation catalog (not a rename/merge claim)"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-esp"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "ESP"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "ESP"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-est"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "EST"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "EST"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-eth"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "ETH"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "ETH"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-fin"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "FIN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "FIN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-fji"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "FJI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "FJI"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-fra"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "FRA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "FRA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-fsm"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "FSM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "FSM"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-gab"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "GAB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "GAB"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-gbr"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "GBR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "GBR"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-geo"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "GEO"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "GEO"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-gha"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "GHA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "GHA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-gin"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "GIN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "GIN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-gmb"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "GMB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "GMB"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-gnb"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "GNB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "GNB"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-gnq"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "GNQ"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "GNQ"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-grc"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "GRC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "GRC"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-grd"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "GRD"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "GRD"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-gtm"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "GTM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "GTM"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-guy"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "GUY"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "GUY"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-hnd"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "HND"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "HND"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-hrv"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "HRV"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "HRV"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-hti"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "HTI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "HTI"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-hun"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "HUN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "HUN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-idn"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "IDN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "IDN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-ind"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "IND"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "IND"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-ind-clean-air"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "IND"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "IND"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-irl"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "IRL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "IRL"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-irq"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "IRQ"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "IRQ"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-isl"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "ISL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "ISL"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-isr"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "ISR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "ISR"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-ita"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "ITA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "ITA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jam"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JAM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JAM"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jor"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JOR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JOR"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-audit"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-cao"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-digital"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-fsa"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-jftc"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-maff"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-meti"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-mext"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-mhlw"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-mic"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-mlit"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-mod"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-moe"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-mof"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-mofa"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-moj"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-ppc"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-reconstruction"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-jpn-statistics"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-kaz"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "KAZ"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "KAZ"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-ken"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "KEN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "KEN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-kgz"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "KGZ"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "KGZ"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-khm"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "KHM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "KHM"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-kir"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "KIR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "KIR"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-kna"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "KNA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "KNA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-kor"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "KOR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "KOR"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-kwt"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "KWT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "KWT"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-lao"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "LAO"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "LAO"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-lbn"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "LBN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "LBN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-lbr"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "LBR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "LBR"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-lby"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "LBY"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "LBY"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-lca"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "LCA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "LCA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-lie"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "LIE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "LIE"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-lka"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "LKA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "LKA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-lso"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "LSO"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "LSO"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-ltu"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "LTU"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "LTU"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-lux"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "LUX"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "LUX"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-lva"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "LVA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "LVA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-mar"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MAR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MAR"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-mco"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MCO"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MCO"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-mda"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MDA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MDA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-mdg"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MDG"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MDG"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-mdv"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MDV"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MDV"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-mex"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MEX"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MEX"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-mhl"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MHL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MHL"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-mkd"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MKD"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MKD"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-mli"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MLI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MLI"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-mlt"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MLT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MLT"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-mmr"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MMR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MMR"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-mne"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MNE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MNE"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-mng"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MNG"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MNG"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-moz"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MOZ"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MOZ"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-mrt"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MRT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MRT"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-mus"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MUS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MUS"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-mwi"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MWI"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MWI"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-mys"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "MYS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "MYS"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-nam"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "NAM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "NAM"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-ner"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "NER"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  {
                    "$edn": "kw",
                    "name": "no-counterpart"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "reason"
                  },
                  "catalog gap: no :jurisdiction entry in the committed legislation catalog (not a rename/merge claim)"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-nga"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "NGA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "NGA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-nic"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "NIC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "NIC"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-nld"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "NLD"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  {
                    "$edn": "kw",
                    "name": "no-counterpart"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "reason"
                  },
                  "catalog gap: no :jurisdiction entry in the committed legislation catalog (not a rename/merge claim)"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-nor"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "NOR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "NOR"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-npl"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "NPL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "NPL"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-nru"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "NRU"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "NRU"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-nzl"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "NZL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "NZL"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-omn"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "OMN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "OMN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-pak"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "PAK"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "PAK"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-pan"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "PAN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "PAN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-per"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "PER"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "PER"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-phl"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "PHL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "PHL"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-plw"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "PLW"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "PLW"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-png"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "PNG"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "PNG"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-pol"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "POL"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "POL"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-prt"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "PRT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "PRT"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-pry"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "PRY"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "PRY"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-qat"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "QAT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "QAT"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-rou"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "ROU"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "ROU"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-rus"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "RUS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "RUS"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-rwa"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "RWA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "RWA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-sau"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "SAU"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "SAU"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-sdn"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "SDN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "SDN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-sen"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "SEN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "SEN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-sgp"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "SGP"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "SGP"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-slb"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "SLB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "SLB"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-sle"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "SLE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "SLE"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-slv"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "SLV"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "SLV"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-smr"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "SMR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "SMR"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-som"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "SOM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "SOM"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-srb"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "SRB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "SRB"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-ssd"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "SSD"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "SSD"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-stp"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "STP"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "STP"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-sur"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "SUR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "SUR"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-svk"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "SVK"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "SVK"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-svn"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "SVN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "SVN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-swe"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "SWE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "SWE"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-swz"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "SWZ"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "SWZ"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-syc"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "SYC"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "SYC"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-tcd"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "TCD"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "TCD"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-tgo"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "TGO"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "TGO"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-tha"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "THA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "THA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-tjk"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "TJK"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "TJK"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-tkm"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "TKM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "TKM"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-tls"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "TLS"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "TLS"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-ton"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "TON"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "TON"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-tto"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "TTO"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "TTO"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-tun"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "TUN"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "TUN"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-tur"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "TUR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "TUR"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-tuv"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "TUV"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "TUV"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-tza"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "TZA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "TZA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-uga"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "UGA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "UGA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-ukr"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "UKR"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "UKR"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-ury"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "URY"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "URY"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-usa"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "USA"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-usa-dhs"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-usa-doc"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-usa-dod"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-usa-doe"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-usa-dol"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-usa-dot"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-usa-epa"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-usa-fcc"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-usa-ftc"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-usa-gsa"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-usa-hhs"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-usa-sba"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-usa-sec"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-usa-treasury"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-usa-va"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "scope"
                  },
                  {
                    "$edn": "kw",
                    "name": "sub-repo"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "note"
                  },
                  "agency/topic-scoped sub-repo; counterpart is the base-country jurisdiction"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-uzb"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "UZB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "UZB"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-vct"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "VCT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "VCT"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-vnm"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "VNM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "VNM"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-vut"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "VUT"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "VUT"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-wsm"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "WSM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "WSM"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-yem"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "YEM"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "YEM"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-zaf"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "ZAF"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "ZAF"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-zmb"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "ZMB"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "ZMB"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "member"
                  },
                  "app-itonami-cloud-itonami-iso3166-zwe"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "member",
                    "name": "alpha3"
                  },
                  "ZWE"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "counterpart"
                  },
                  "ZWE"
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
