// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: coverage/public-identifiers.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "coverage/public-identifiers.edn",
  "sourceSha256": "4670e1e3df17316e3754380cbdff41965f81c4fc07f402c4bfda7ba89998252d",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CoveragePublicIdentifiersRecord",
  "CoveragePublicIdentifiersPublicIdentifiersRowsItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":court/id",
    "keyKind": "keyword",
    "namespace": "court",
    "localName": "id",
    "osdkProperty": "courtId",
    "occurrences": 144
  },
  {
    "ednKey": ":court/wikidata",
    "keyKind": "keyword",
    "namespace": "court",
    "localName": "wikidata",
    "osdkProperty": "courtWikidata",
    "occurrences": 342
  },
  {
    "ednKey": ":courts/with-wikidata",
    "keyKind": "keyword",
    "namespace": "courts",
    "localName": "with-wikidata",
    "osdkProperty": "courtsWithWikidata",
    "occurrences": 1
  },
  {
    "ednKey": ":courts/without-wikidata",
    "keyKind": "keyword",
    "namespace": "courts",
    "localName": "without-wikidata",
    "osdkProperty": "courtsWithoutWikidata",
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
    "ednKey": ":jurisdiction/code",
    "keyKind": "keyword",
    "namespace": "jurisdiction",
    "localName": "code",
    "osdkProperty": "jurisdictionCode",
    "occurrences": 198
  },
  {
    "ednKey": ":jurisdiction/kind",
    "keyKind": "keyword",
    "namespace": "jurisdiction",
    "localName": "kind",
    "osdkProperty": "jurisdictionKind",
    "occurrences": 198
  },
  {
    "ednKey": ":jurisdictions/by-kind",
    "keyKind": "keyword",
    "namespace": "jurisdictions",
    "localName": "by-kind",
    "osdkProperty": "jurisdictionsByKind",
    "occurrences": 1
  },
  {
    "ednKey": ":jurisdictions/total",
    "keyKind": "keyword",
    "namespace": "jurisdictions",
    "localName": "total",
    "osdkProperty": "jurisdictionsTotal",
    "occurrences": 1
  },
  {
    "ednKey": ":jurisdictions/with-wikidata",
    "keyKind": "keyword",
    "namespace": "jurisdictions",
    "localName": "with-wikidata",
    "osdkProperty": "jurisdictionsWithWikidata",
    "occurrences": 1
  },
  {
    "ednKey": ":jurisdictions/without-wikidata",
    "keyKind": "keyword",
    "namespace": "jurisdictions",
    "localName": "without-wikidata",
    "osdkProperty": "jurisdictionsWithoutWikidata",
    "occurrences": 1
  },
  {
    "ednKey": ":legislature/id",
    "keyKind": "keyword",
    "namespace": "legislature",
    "localName": "id",
    "osdkProperty": "legislatureId",
    "occurrences": 186
  },
  {
    "ednKey": ":legislature/wikidata",
    "keyKind": "keyword",
    "namespace": "legislature",
    "localName": "wikidata",
    "osdkProperty": "legislatureWikidata",
    "occurrences": 384
  },
  {
    "ednKey": ":legislatures/with-wikidata",
    "keyKind": "keyword",
    "namespace": "legislatures",
    "localName": "with-wikidata",
    "osdkProperty": "legislaturesWithWikidata",
    "occurrences": 1
  },
  {
    "ednKey": ":legislatures/without-wikidata",
    "keyKind": "keyword",
    "namespace": "legislatures",
    "localName": "without-wikidata",
    "osdkProperty": "legislaturesWithoutWikidata",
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
    "ednKey": ":public-identifiers/counts",
    "keyKind": "keyword",
    "namespace": "public-identifiers",
    "localName": "counts",
    "osdkProperty": "publicIdentifiersCounts",
    "occurrences": 1
  },
  {
    "ednKey": ":public-identifiers/note",
    "keyKind": "keyword",
    "namespace": "public-identifiers",
    "localName": "note",
    "osdkProperty": "publicIdentifiersNote",
    "occurrences": 1
  },
  {
    "ednKey": ":public-identifiers/rows",
    "keyKind": "keyword",
    "namespace": "public-identifiers",
    "localName": "rows",
    "osdkProperty": "publicIdentifiersRows",
    "occurrences": 1
  },
  {
    "ednKey": ":public-identifiers/source",
    "keyKind": "keyword",
    "namespace": "public-identifiers",
    "localName": "source",
    "osdkProperty": "publicIdentifiersSource",
    "occurrences": 1
  },
  {
    "ednKey": ":public-identifiers/source-sha256",
    "keyKind": "keyword",
    "namespace": "public-identifiers",
    "localName": "source-sha256",
    "osdkProperty": "publicIdentifiersSourceSha256",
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
    "objectApiName": "CoveragePublicIdentifiersRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#root",
      "publicIdentifiersSource": "data/datascript-tx.edn",
      "publicIdentifiersSourceSha256": "7a5b94b3f752deb74b362b62a1a5a1765ea38ae592e5ca917cb3724e3d5bdd3e",
      "publicIdentifiersCounts": "{\":jurisdictions/total\":198,\":jurisdictions/by-kind\":{\":international-court\":6,\":national\":189,\":supranational\":3},\":jurisdictions/with-wikidata\":189,\":jurisdictions/without-wikidata\":9,\":legislatures/with-wikidata\":186,\":legislatures/without-wikidata\":0,\":courts/with-wikidata\":144,\":courts/without-wikidata\":0}",
      "publicIdentifiersNote": "Derived only from data/datascript-tx.edn; every value is traceable to a value there. Kind is taken from :jurisdiction/kind only: no code is judged ISO 3166-1 alpha-3 by shape (COE, ICC and ICJ are three capital letters and are not countries). No alias claim is made (e.g. EU is not equated with any other code). ELI is absent at this level of the catalog, so there is no ELI column.",
      "publicIdentifiersRows": "[{\":jurisdiction/code\":\"ACHPR\",\":jurisdiction/kind\":\":international-court\",\":legislature/wikidata\":[],\":court/wikidata\":[]},{\":jurisdiction/code\":\"AFG\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[],\":court/wikidata\":[{\":court/id\":\"court-afg\",\":court/wikidata\":\"Q8561\"}]},{\":jurisdiction/code\":\"AGO\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-ago\",\":legislature/wikidata\":\"Q1969479\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"ALB\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-alb\",\":legislature/wikidata\":\"Q1135960\"}],\":court/wikidata\":[{\":court/id\":\"court-alb\",\":court/wikidata\":\"Q7644871\"}]},{\":jurisdiction/code\":\"AND\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-and\",\":legislature/wikidata\":\"Q24824\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"ARE\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-are\",\":legislature/wikidata\":\"Q5440456\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"ARG\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-arg\",\":legislature/wikidata\":\"Q646190\"}],\":court/wikidata\":[{\":court/id\":\"court-arg\",\":court/wikidata\":\"Q3242421\"}]},{\":jurisdiction/code\":\"ARM\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-arm\",\":legislature/wikidata\":\"Q1337463\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"ATG\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-atg\",\":legislature/wikidata\":\"Q1280751\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"AUS\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-aus\",\":legislature/wikidata\":\"Q382118\"}],\":court/wikidata\":[{\":court/id\":\"court-aus\",\":court/wikidata\":\"Q7645004\"}]},{\":jurisdiction/code\":\"AUT\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-aut\",\":legislature/wikidata\":\"Q4817650\"}],\":court/wikidata\":[{\":court/id\":\"court-aut\",\":court/wikidata\":\"Q876935\"}]},{\":jurisdiction/code\":\"AZE\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-aze\",\":legislature/wikidata\":\"Q330600\"}],\":court/wikidata\":[{\":court/id\":\"court-aze\",\":court/wikidata\":\"Q12836513\"}]},{\":jurisdiction/code\":\"BDI\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-bdi\",\":legislature/wikidata\":\"Q7138930\"}],\":court/wikidata\":[{\":court/id\":\"court-bdi\",\":court/wikidata\":\"Q137095\"}]},{\":jurisdiction/code\":\"BEL\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-bel\",\":legislature/wikidata\":\"Q1137059\"}],\":court/wikidata\":[{\":court/id\":\"court-bel\",\":court/wikidata\":\"Q1230309\"}]},{\":jurisdiction/code\":\"BEN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-ben\",\":legislature/wikidata\":\"Q1969527\"}],\":court/wikidata\":[{\":court/id\":\"court-ben\",\":court/wikidata\":\"Q3001098\"}]},{\":jurisdiction/code\":\"BFA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-bfa\",\":legislature/wikidata\":\"Q619238\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"BGD\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-bgd\",\":legislature/wikidata\":\"Q1684080\"}],\":court/wikidata\":[{\":court/id\":\"court-bgd\",\":court/wikidata\":\"Q3346963\"}]},{\":jurisdiction/code\":\"BGR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-bgr\",\":legislature/wikidata\":\"Q639704\"}],\":court/wikidata\":[{\":court/id\":\"court-bgr\",\":court/wikidata\":\"Q7644888\"}]},{\":jurisdiction/code\":\"BHR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-bhr\",\":legislature/wikidata\":\"Q3242616\"}],\":court/wikidata\":[{\":court/id\":\"court-bhr\",\":court/wikidata\":\"Q125496459\"}]},{\":jurisdiction/code\":\"BHS\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-bhs\",\":legislature/wikidata\":\"Q1572486\"}],\":court/wikidata\":[{\":court/id\":\"court-bhs\",\":court/wikidata\":\"Q7645002\"}]},{\":jurisdiction/code\":\"BIH\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-bih\",\":legislature/wikidata\":\"Q2604031\"}],\":court/wikidata\":[{\":court/id\":\"court-bih\",\":court/wikidata\":\"Q113567\"}]},{\":jurisdiction/code\":\"BLR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-blr\",\":legislature/wikidata\":\"Q1798607\"}],\":court/wikidata\":[{\":court/id\":\"court-blr\",\":court/wikidata\":\"Q3001108\"}]},{\":jurisdiction/code\":\"BLZ\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-blz\",\":legislature/wikidata\":\"Q1965042\"}],\":court/wikidata\":[{\":court/id\":\"court-blz\",\":court/wikidata\":\"Q7644879\"}]},{\":jurisdiction/code\":\"BOL\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-bol\",\":legislature/wikidata\":\"Q1968458\"}],\":court/wikidata\":[{\":court/id\":\"court-bol\",\":court/wikidata\":\"Q2999600\"}]},{\":jurisdiction/code\":\"BRA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-bra\",\":legislature/wikidata\":\"Q949699\"}],\":court/wikidata\":[{\":court/id\":\"court-bra\",\":court/wikidata\":\"Q519138\"}]},{\":jurisdiction/code\":\"BRB\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-brb\",\":legislature/wikidata\":\"Q2565909\"}],\":court/wikidata\":[{\":court/id\":\"court-brb\",\":court/wikidata\":\"Q7644922\"}]},{\":jurisdiction/code\":\"BRN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-brn\",\":legislature/wikidata\":\"Q2396996\"}],\":court/wikidata\":[{\":court/id\":\"court-brn\",\":court/wikidata\":\"Q85804255\"}]},{\":jurisdiction/code\":\"BTN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-btn\",\":legislature/wikidata\":\"Q2080399\"}],\":court/wikidata\":[{\":court/id\":\"court-btn\",\":court/wikidata\":\"Q7644880\"}]},{\":jurisdiction/code\":\"BWA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-bwa\",\":legislature/wikidata\":\"Q859658\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"CAF\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-caf\",\":legislature/wikidata\":\"Q1577158\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"CAN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-can\",\":legislature/wikidata\":\"Q475689\"}],\":court/wikidata\":[{\":court/id\":\"court-can\",\":court/wikidata\":\"Q196615\"}]},{\":jurisdiction/code\":\"CHE\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-che\",\":legislature/wikidata\":\"Q684719\"}],\":court/wikidata\":[{\":court/id\":\"court-che\",\":court/wikidata\":\"Q676553\"}]},{\":jurisdiction/code\":\"CHL\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-chl\",\":legislature/wikidata\":\"Q1968468\"}],\":court/wikidata\":[{\":court/id\":\"court-chl\",\":court/wikidata\":\"Q374398\"}]},{\":jurisdiction/code\":\"CHN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-chn\",\":legislature/wikidata\":\"Q19211\"}],\":court/wikidata\":[{\":court/id\":\"court-chn\",\":court/wikidata\":\"Q691994\"}]},{\":jurisdiction/code\":\"CIV\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-civ\",\":legislature/wikidata\":\"Q27881072\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"CMR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-cmr\",\":legislature/wikidata\":\"Q25039919\"}],\":court/wikidata\":[{\":court/id\":\"court-cmr\",\":court/wikidata\":\"Q136989\"}]},{\":jurisdiction/code\":\"COD\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-cod\",\":legislature/wikidata\":\"Q282928\"}],\":court/wikidata\":[{\":court/id\":\"court-cod\",\":court/wikidata\":\"Q3000938\"}]},{\":jurisdiction/code\":\"COE\",\":jurisdiction/kind\":\":supranational\",\":legislature/wikidata\":[],\":court/wikidata\":[]},{\":jurisdiction/code\":\"COG\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-cog\",\":legislature/wikidata\":\"Q4345421\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"COL\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-col\",\":legislature/wikidata\":\"Q1284236\"}],\":court/wikidata\":[{\":court/id\":\"court-col\",\":court/wikidata\":\"Q3001110\"}]},{\":jurisdiction/code\":\"COM\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-com\",\":legislature/wikidata\":\"Q1573424\"}],\":court/wikidata\":[{\":court/id\":\"court-com\",\":court/wikidata\":\"Q4109094\"}]},{\":jurisdiction/code\":\"CPV\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-cpv\",\":legislature/wikidata\":\"Q1718790\"}],\":court/wikidata\":[{\":court/id\":\"court-cpv\",\":court/wikidata\":\"Q25440251\"}]},{\":jurisdiction/code\":\"CRI\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-cri\",\":legislature/wikidata\":\"Q1386962\"}],\":court/wikidata\":[{\":court/id\":\"court-cri\",\":court/wikidata\":\"Q7644938\"}]},{\":jurisdiction/code\":\"CUB\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-cub\",\":legislature/wikidata\":\"Q720753\"}],\":court/wikidata\":[{\":court/id\":\"court-cub\",\":court/wikidata\":\"Q7644899\"}]},{\":jurisdiction/code\":\"CYP\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-cyp\",\":legislature/wikidata\":\"Q1112381\"}],\":court/wikidata\":[{\":court/id\":\"court-cyp\",\":court/wikidata\":\"Q19201850\"}]},{\":jurisdiction/code\":\"CZE\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-cze\",\":legislature/wikidata\":\"Q2347172\"}],\":court/wikidata\":[{\":court/id\":\"court-cze\",\":court/wikidata\":\"Q7645005\"}]},{\":jurisdiction/code\":\"DEU\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-deu\",\":legislature/wikidata\":\"Q146138\"}],\":court/wikidata\":[{\":court/id\":\"court-deu\",\":court/wikidata\":\"Q56025\"}]},{\":jurisdiction/code\":\"DJI\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-dji\",\":legislature/wikidata\":\"Q1139363\"}],\":court/wikidata\":[{\":court/id\":\"court-dji\",\":court/wikidata\":\"Q106938197\"}]},{\":jurisdiction/code\":\"DMA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-dma\",\":legislature/wikidata\":\"Q1297237\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"DOM\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-dom\",\":legislature/wikidata\":\"Q595411\"}],\":court/wikidata\":[{\":court/id\":\"court-dom\",\":court/wikidata\":\"Q6136068\"}]},{\":jurisdiction/code\":\"DZA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-dza\",\":legislature/wikidata\":\"Q3142337\"}],\":court/wikidata\":[{\":court/id\":\"court-dza\",\":court/wikidata\":\"Q25462150\"}]},{\":jurisdiction/code\":\"ECU\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-ecu\",\":legislature/wikidata\":\"Q1319595\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"EGY\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-egy\",\":legislature/wikidata\":\"Q2584535\"}],\":court/wikidata\":[{\":court/id\":\"court-egy\",\":court/wikidata\":\"Q2156821\"}]},{\":jurisdiction/code\":\"ESP\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-esp\",\":legislature/wikidata\":\"Q219692\"}],\":court/wikidata\":[{\":court/id\":\"court-esp\",\":court/wikidata\":\"Q19746\"}]},{\":jurisdiction/code\":\"EST\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-est\",\":legislature/wikidata\":\"Q217799\"}],\":court/wikidata\":[{\":court/id\":\"court-est\",\":court/wikidata\":\"Q1514159\"}]},{\":jurisdiction/code\":\"ETH\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-eth\",\":legislature/wikidata\":\"Q257899\"}],\":court/wikidata\":[{\":court/id\":\"court-eth\",\":court/wikidata\":\"Q16117669\"}]},{\":jurisdiction/code\":\"EU\",\":jurisdiction/kind\":\":supranational\",\":legislature/wikidata\":[],\":court/wikidata\":[]},{\":jurisdiction/code\":\"FIN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-fin\",\":legislature/wikidata\":\"Q643412\"}],\":court/wikidata\":[{\":court/id\":\"court-fin\",\":court/wikidata\":\"Q500459\"}]},{\":jurisdiction/code\":\"FJI\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-fji\",\":legislature/wikidata\":\"Q4345425\"}],\":court/wikidata\":[{\":court/id\":\"court-fji\",\":court/wikidata\":\"Q7644836\"}]},{\":jurisdiction/code\":\"FRA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-fra\",\":legislature/wikidata\":\"Q632552\"}],\":court/wikidata\":[{\":court/id\":\"court-fra\",\":court/wikidata\":\"Q769657\"}]},{\":jurisdiction/code\":\"FSM\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-fsm\",\":legislature/wikidata\":\"Q1287548\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"GAB\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-gab\",\":legislature/wikidata\":\"Q4345413\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"GBR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-gbr\",\":legislature/wikidata\":\"Q11010\"}],\":court/wikidata\":[{\":court/id\":\"court-gbr\",\":court/wikidata\":\"Q1122261\"}]},{\":jurisdiction/code\":\"GEO\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-geo\",\":legislature/wikidata\":\"Q1417210\"}],\":court/wikidata\":[{\":court/id\":\"court-geo\",\":court/wikidata\":\"Q7644905\"}]},{\":jurisdiction/code\":\"GHA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-gha\",\":legislature/wikidata\":\"Q1807513\"}],\":court/wikidata\":[{\":court/id\":\"court-gha\",\":court/wikidata\":\"Q1513611\"}]},{\":jurisdiction/code\":\"GIN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-gin\",\":legislature/wikidata\":\"Q1853235\"}],\":court/wikidata\":[{\":court/id\":\"court-gin\",\":court/wikidata\":\"Q4109088\"}]},{\":jurisdiction/code\":\"GMB\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-gmb\",\":legislature/wikidata\":\"Q1427127\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"GNB\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-gnb\",\":legislature/wikidata\":\"Q740533\"}],\":court/wikidata\":[{\":court/id\":\"court-gnb\",\":court/wikidata\":\"Q137379960\"}]},{\":jurisdiction/code\":\"GNQ\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-gnq\",\":legislature/wikidata\":\"Q16878152\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"GRC\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-grc\",\":legislature/wikidata\":\"Q477089\"}],\":court/wikidata\":[{\":court/id\":\"court-grc\",\":court/wikidata\":\"Q174932\"}]},{\":jurisdiction/code\":\"GRD\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-grd\",\":legislature/wikidata\":\"Q1253647\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"GTM\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-gtm\",\":legislature/wikidata\":\"Q1136026\"}],\":court/wikidata\":[{\":court/id\":\"court-gtm\",\":court/wikidata\":\"Q5789493\"}]},{\":jurisdiction/code\":\"GUY\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-guy\",\":legislature/wikidata\":\"Q1512579\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"HND\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-hnd\",\":legislature/wikidata\":\"Q1415847\"}],\":court/wikidata\":[{\":court/id\":\"court-hnd\",\":court/wikidata\":\"Q7644913\"}]},{\":jurisdiction/code\":\"HRV\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-hrv\",\":legislature/wikidata\":\"Q371576\"}],\":court/wikidata\":[{\":court/id\":\"court-hrv\",\":court/wikidata\":\"Q6593628\"}]},{\":jurisdiction/code\":\"HTI\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-hti\",\":legislature/wikidata\":\"Q742110\"}],\":court/wikidata\":[{\":court/id\":\"court-hti\",\":court/wikidata\":\"Q3001011\"}]},{\":jurisdiction/code\":\"HUN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-hun\",\":legislature/wikidata\":\"Q648716\"}],\":court/wikidata\":[{\":court/id\":\"court-hun\",\":court/wikidata\":\"Q17511538\"}]},{\":jurisdiction/code\":\"IACHR\",\":jurisdiction/kind\":\":international-court\",\":legislature/wikidata\":[],\":court/wikidata\":[]},{\":jurisdiction/code\":\"ICC\",\":jurisdiction/kind\":\":international-court\",\":legislature/wikidata\":[],\":court/wikidata\":[]},{\":jurisdiction/code\":\"ICJ\",\":jurisdiction/kind\":\":international-court\",\":legislature/wikidata\":[],\":court/wikidata\":[]},{\":jurisdiction/code\":\"IDN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-idn\",\":legislature/wikidata\":\"Q818711\"}],\":court/wikidata\":[{\":court/id\":\"court-idn\",\":court/wikidata\":\"Q4200557\"}]},{\":jurisdiction/code\":\"IND\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-ind\",\":legislature/wikidata\":\"Q695252\"}],\":court/wikidata\":[{\":court/id\":\"court-ind\",\":court/wikidata\":\"Q213380\"}]},{\":jurisdiction/code\":\"IRL\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-irl\",\":legislature/wikidata\":\"Q129821\"}],\":court/wikidata\":[{\":court/id\":\"court-irl\",\":court/wikidata\":\"Q153617\"}]},{\":jurisdiction/code\":\"IRN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-irn\",\":legislature/wikidata\":\"Q378605\"}],\":court/wikidata\":[{\":court/id\":\"court-irn\",\":court/wikidata\":\"Q13107481\"}]},{\":jurisdiction/code\":\"IRQ\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-irq\",\":legislature/wikidata\":\"Q1973075\"}],\":court/wikidata\":[{\":court/id\":\"court-irq\",\":court/wikidata\":\"Q3001100\"}]},{\":jurisdiction/code\":\"ISL\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-isl\",\":legislature/wikidata\":\"Q131279\"}],\":court/wikidata\":[{\":court/id\":\"court-isl\",\":court/wikidata\":\"Q135356\"}]},{\":jurisdiction/code\":\"ISR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-isr\",\":legislature/wikidata\":\"Q133396\"}],\":court/wikidata\":[{\":court/id\":\"court-isr\",\":court/wikidata\":\"Q399798\"}]},{\":jurisdiction/code\":\"ITA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-ita\",\":legislature/wikidata\":\"Q1117578\"}],\":court/wikidata\":[{\":court/id\":\"court-ita\",\":court/wikidata\":\"Q1135541\"}]},{\":jurisdiction/code\":\"ITLOS\",\":jurisdiction/kind\":\":international-court\",\":legislature/wikidata\":[],\":court/wikidata\":[]},{\":jurisdiction/code\":\"JAM\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-jam\",\":legislature/wikidata\":\"Q122635\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"JOR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-jor\",\":legislature/wikidata\":\"Q820697\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"JPN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-jpn\",\":legislature/wikidata\":\"Q202384\"}],\":court/wikidata\":[{\":court/id\":\"court-jpn\",\":court/wikidata\":\"Q1142255\"}]},{\":jurisdiction/code\":\"KAZ\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[],\":court/wikidata\":[{\":court/id\":\"court-kaz\",\":court/wikidata\":\"Q4109099\"}]},{\":jurisdiction/code\":\"KEN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-ken\",\":legislature/wikidata\":\"Q14468380\"}],\":court/wikidata\":[{\":court/id\":\"court-ken\",\":court/wikidata\":\"Q2368297\"}]},{\":jurisdiction/code\":\"KGZ\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-kgz\",\":legislature/wikidata\":\"Q578193\"}],\":court/wikidata\":[{\":court/id\":\"court-kgz\",\":court/wikidata\":\"Q106498794\"}]},{\":jurisdiction/code\":\"KHM\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-khm\",\":legislature/wikidata\":\"Q1320418\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"KIR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-kir\",\":legislature/wikidata\":\"Q1281107\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"KNA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-kna\",\":legislature/wikidata\":\"Q654504\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"KOR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-kor\",\":legislature/wikidata\":\"Q494162\"}],\":court/wikidata\":[{\":court/id\":\"court-kor\",\":court/wikidata\":\"Q623906\"}]},{\":jurisdiction/code\":\"KWT\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-kwt\",\":legislature/wikidata\":\"Q1139228\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"LAO\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-lao\",\":legislature/wikidata\":\"Q1188525\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"LBN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-lbn\",\":legislature/wikidata\":\"Q1422275\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"LBR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-lbr\",\":legislature/wikidata\":\"Q4345418\"}],\":court/wikidata\":[{\":court/id\":\"court-lbr\",\":court/wikidata\":\"Q174776\"}]},{\":jurisdiction/code\":\"LBY\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-lby\",\":legislature/wikidata\":\"Q17443556\"}],\":court/wikidata\":[{\":court/id\":\"court-lby\",\":court/wikidata\":\"Q121546554\"}]},{\":jurisdiction/code\":\"LCA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-lca\",\":legislature/wikidata\":\"Q1563736\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"LIE\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-lie\",\":legislature/wikidata\":\"Q1149644\"}],\":court/wikidata\":[{\":court/id\":\"court-lie\",\":court/wikidata\":\"Q1277866\"}]},{\":jurisdiction/code\":\"LKA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-lka\",\":legislature/wikidata\":\"Q1450753\"}],\":court/wikidata\":[{\":court/id\":\"court-lka\",\":court/wikidata\":\"Q1702908\"}]},{\":jurisdiction/code\":\"LSO\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-lso\",\":legislature/wikidata\":\"Q4345419\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"LTU\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-ltu\",\":legislature/wikidata\":\"Q374152\"}],\":court/wikidata\":[{\":court/id\":\"court-ltu\",\":court/wikidata\":\"Q630332\"}]},{\":jurisdiction/code\":\"LUX\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-lux\",\":legislature/wikidata\":\"Q517449\"}],\":court/wikidata\":[{\":court/id\":\"court-lux\",\":court/wikidata\":\"Q1518827\"}]},{\":jurisdiction/code\":\"LVA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-lva\",\":legislature/wikidata\":\"Q822919\"}],\":court/wikidata\":[{\":court/id\":\"court-lva\",\":court/wikidata\":\"Q4109095\"}]},{\":jurisdiction/code\":\"MAR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-mar\",\":legislature/wikidata\":\"Q3004884\"}],\":court/wikidata\":[{\":court/id\":\"court-mar\",\":court/wikidata\":\"Q3001004\"}]},{\":jurisdiction/code\":\"MCO\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-mco\",\":legislature/wikidata\":\"Q1127198\"}],\":court/wikidata\":[{\":court/id\":\"court-mco\",\":court/wikidata\":\"Q2743465\"}]},{\":jurisdiction/code\":\"MDA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-mda\",\":legislature/wikidata\":\"Q555809\"}],\":court/wikidata\":[{\":court/id\":\"court-mda\",\":court/wikidata\":\"Q7644941\"}]},{\":jurisdiction/code\":\"MDG\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-mdg\",\":legislature/wikidata\":\"Q3919000\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"MDV\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-mdv\",\":legislature/wikidata\":\"Q650066\"}],\":court/wikidata\":[{\":court/id\":\"court-mdv\",\":court/wikidata\":\"Q24944325\"}]},{\":jurisdiction/code\":\"MEX\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-mex\",\":legislature/wikidata\":\"Q1484825\"}],\":court/wikidata\":[{\":court/id\":\"court-mex\",\":court/wikidata\":\"Q130925\"}]},{\":jurisdiction/code\":\"MHL\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-mhl\",\":legislature/wikidata\":\"Q1280186\"}],\":court/wikidata\":[{\":court/id\":\"court-mhl\",\":court/wikidata\":\"Q25350659\"}]},{\":jurisdiction/code\":\"MKD\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-mkd\",\":legislature/wikidata\":\"Q1258164\"}],\":court/wikidata\":[{\":court/id\":\"court-mkd\",\":court/wikidata\":\"Q20565315\"}]},{\":jurisdiction/code\":\"MLI\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[],\":court/wikidata\":[{\":court/id\":\"court-mli\",\":court/wikidata\":\"Q3001096\"}]},{\":jurisdiction/code\":\"MLT\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-mlt\",\":legislature/wikidata\":\"Q1817866\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"MMR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-mmr\",\":legislature/wikidata\":\"Q3363019\"}],\":court/wikidata\":[{\":court/id\":\"court-mmr\",\":court/wikidata\":\"Q4120189\"}]},{\":jurisdiction/code\":\"MNE\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-mne\",\":legislature/wikidata\":\"Q1579497\"}],\":court/wikidata\":[{\":court/id\":\"court-mne\",\":court/wikidata\":\"Q119716607\"}]},{\":jurisdiction/code\":\"MNG\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-mng\",\":legislature/wikidata\":\"Q1544714\"}],\":court/wikidata\":[{\":court/id\":\"court-mng\",\":court/wikidata\":\"Q7644946\"}]},{\":jurisdiction/code\":\"MOZ\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-moz\",\":legislature/wikidata\":\"Q1848595\"}],\":court/wikidata\":[{\":court/id\":\"court-moz\",\":court/wikidata\":\"Q5438742\"}]},{\":jurisdiction/code\":\"MRT\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-mrt\",\":legislature/wikidata\":\"Q1138935\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"MUS\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-mus\",\":legislature/wikidata\":\"Q1854129\"}],\":court/wikidata\":[{\":court/id\":\"court-mus\",\":court/wikidata\":\"Q7644943\"}]},{\":jurisdiction/code\":\"MWI\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-mwi\",\":legislature/wikidata\":\"Q1577811\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"MYS\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-mys\",\":legislature/wikidata\":\"Q2986392\"}],\":court/wikidata\":[{\":court/id\":\"court-mys\",\":court/wikidata\":\"Q5440171\"}]},{\":jurisdiction/code\":\"NAM\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-nam\",\":legislature/wikidata\":\"Q4167580\"}],\":court/wikidata\":[{\":court/id\":\"court-nam\",\":court/wikidata\":\"Q1408827\"}]},{\":jurisdiction/code\":\"NGA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-nga\",\":legislature/wikidata\":\"Q2635070\"}],\":court/wikidata\":[{\":court/id\":\"court-nga\",\":court/wikidata\":\"Q3509369\"}]},{\":jurisdiction/code\":\"NIC\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-nic\",\":legislature/wikidata\":\"Q1969591\"}],\":court/wikidata\":[{\":court/id\":\"court-nic\",\":court/wikidata\":\"Q65120545\"}]},{\":jurisdiction/code\":\"NOR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-nor\",\":legislature/wikidata\":\"Q109016\"}],\":court/wikidata\":[{\":court/id\":\"court-nor\",\":court/wikidata\":\"Q1574420\"}]},{\":jurisdiction/code\":\"NPL\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-npl\",\":legislature/wikidata\":\"Q3896143\"}],\":court/wikidata\":[{\":court/id\":\"court-npl\",\":court/wikidata\":\"Q7644951\"}]},{\":jurisdiction/code\":\"NRU\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-nru\",\":legislature/wikidata\":\"Q1972029\"}],\":court/wikidata\":[{\":court/id\":\"court-nru\",\":court/wikidata\":\"Q7644949\"}]},{\":jurisdiction/code\":\"NZL\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-nzl\",\":legislature/wikidata\":\"Q1520966\"}],\":court/wikidata\":[{\":court/id\":\"court-nzl\",\":court/wikidata\":\"Q1355832\"}]},{\":jurisdiction/code\":\"OMN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-omn\",\":legislature/wikidata\":\"Q5176472\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"PAK\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-pak\",\":legislature/wikidata\":\"Q2665089\"}],\":court/wikidata\":[{\":court/id\":\"court-pak\",\":court/wikidata\":\"Q2989473\"}]},{\":jurisdiction/code\":\"PAN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-pan\",\":legislature/wikidata\":\"Q1368588\"}],\":court/wikidata\":[{\":court/id\":\"court-pan\",\":court/wikidata\":\"Q23723806\"}]},{\":jurisdiction/code\":\"PER\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-per\",\":legislature/wikidata\":\"Q1357543\"}],\":court/wikidata\":[{\":court/id\":\"court-per\",\":court/wikidata\":\"Q5789494\"}]},{\":jurisdiction/code\":\"PHL\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-phl\",\":legislature/wikidata\":\"Q1542985\"}],\":court/wikidata\":[{\":court/id\":\"court-phl\",\":court/wikidata\":\"Q514212\"}]},{\":jurisdiction/code\":\"PLW\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-plw\",\":legislature/wikidata\":\"Q1384462\"}],\":court/wikidata\":[{\":court/id\":\"court-plw\",\":court/wikidata\":\"Q7644966\"}]},{\":jurisdiction/code\":\"PNG\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-png\",\":legislature/wikidata\":\"Q24563\"}],\":court/wikidata\":[{\":court/id\":\"court-png\",\":court/wikidata\":\"Q7644964\"}]},{\":jurisdiction/code\":\"POL\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-pol\",\":legislature/wikidata\":\"Q2102558\"}],\":court/wikidata\":[{\":court/id\":\"court-pol\",\":court/wikidata\":\"Q600231\"}]},{\":jurisdiction/code\":\"PRK\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-prk\",\":legislature/wikidata\":\"Q714698\"}],\":court/wikidata\":[{\":court/id\":\"court-prk\",\":court/wikidata\":\"Q3178401\"}]},{\":jurisdiction/code\":\"PRT\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-prt\",\":legislature/wikidata\":\"Q740564\"}],\":court/wikidata\":[{\":court/id\":\"court-prt\",\":court/wikidata\":\"Q7232693\"}]},{\":jurisdiction/code\":\"PRY\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-pry\",\":legislature/wikidata\":\"Q2511660\"}],\":court/wikidata\":[{\":court/id\":\"court-pry\",\":court/wikidata\":\"Q7644969\"}]},{\":jurisdiction/code\":\"QAT\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-qat\",\":legislature/wikidata\":\"Q818691\"}],\":court/wikidata\":[{\":court/id\":\"court-qat\",\":court/wikidata\":\"Q12192494\"}]},{\":jurisdiction/code\":\"ROU\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-rou\",\":legislature/wikidata\":\"Q1813360\"}],\":court/wikidata\":[{\":court/id\":\"court-rou\",\":court/wikidata\":\"Q5755230\"}]},{\":jurisdiction/code\":\"RUS\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-rus\",\":legislature/wikidata\":\"Q457869\"}],\":court/wikidata\":[{\":court/id\":\"court-rus\",\":court/wikidata\":\"Q2622450\"}]},{\":jurisdiction/code\":\"RWA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-rwa\",\":legislature/wikidata\":\"Q4162795\"}],\":court/wikidata\":[{\":court/id\":\"court-rwa\",\":court/wikidata\":\"Q7644978\"}]},{\":jurisdiction/code\":\"SAU\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-sau\",\":legislature/wikidata\":\"Q62399316\"}],\":court/wikidata\":[{\":court/id\":\"court-sau\",\":court/wikidata\":\"Q20393621\"}]},{\":jurisdiction/code\":\"SDN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-sdn\",\":legislature/wikidata\":\"Q4902948\"}],\":court/wikidata\":[{\":court/id\":\"court-sdn\",\":court/wikidata\":\"Q7644845\"}]},{\":jurisdiction/code\":\"SEN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-sen\",\":legislature/wikidata\":\"Q1853640\"}],\":court/wikidata\":[{\":court/id\":\"court-sen\",\":court/wikidata\":\"Q3001010\"}]},{\":jurisdiction/code\":\"SGP\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-sgp\",\":legislature/wikidata\":\"Q1517231\"}],\":court/wikidata\":[{\":court/id\":\"court-sgp\",\":court/wikidata\":\"Q14874268\"}]},{\":jurisdiction/code\":\"SLB\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-slb\",\":legislature/wikidata\":\"Q727851\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"SLE\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-sle\",\":legislature/wikidata\":\"Q1138130\"}],\":court/wikidata\":[{\":court/id\":\"court-sle\",\":court/wikidata\":\"Q7644980\"}]},{\":jurisdiction/code\":\"SLV\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-slv\",\":legislature/wikidata\":\"Q1812873\"}],\":court/wikidata\":[{\":court/id\":\"court-slv\",\":court/wikidata\":\"Q7644901\"}]},{\":jurisdiction/code\":\"SMR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-smr\",\":legislature/wikidata\":\"Q817979\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"SOM\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-som\",\":legislature/wikidata\":\"Q176597\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"SRB\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-srb\",\":legislature/wikidata\":\"Q920222\"}],\":court/wikidata\":[{\":court/id\":\"court-srb\",\":court/wikidata\":\"Q3608414\"}]},{\":jurisdiction/code\":\"SSD\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-ssd\",\":legislature/wikidata\":\"Q5018721\"}],\":court/wikidata\":[{\":court/id\":\"court-ssd\",\":court/wikidata\":\"Q7568581\"}]},{\":jurisdiction/code\":\"STP\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-stp\",\":legislature/wikidata\":\"Q1267064\"}],\":court/wikidata\":[{\":court/id\":\"court-stp\",\":court/wikidata\":\"Q3196789\"}]},{\":jurisdiction/code\":\"SUR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-sur\",\":legislature/wikidata\":\"Q1760847\"}],\":court/wikidata\":[{\":court/id\":\"court-sur\",\":court/wikidata\":\"Q2394876\"}]},{\":jurisdiction/code\":\"SVK\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-svk\",\":legislature/wikidata\":\"Q1139204\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"SVN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-svn\",\":legislature/wikidata\":\"Q1288169\"}],\":court/wikidata\":[{\":court/id\":\"court-svn\",\":court/wikidata\":\"Q12040608\"}]},{\":jurisdiction/code\":\"SWE\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-swe\",\":legislature/wikidata\":\"Q272930\"}],\":court/wikidata\":[{\":court/id\":\"court-swe\",\":court/wikidata\":\"Q741421\"}]},{\":jurisdiction/code\":\"SWZ\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-swz\",\":legislature/wikidata\":\"Q7138942\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"SYC\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-syc\",\":legislature/wikidata\":\"Q676484\"}],\":court/wikidata\":[{\":court/id\":\"court-syc\",\":court/wikidata\":\"Q25245503\"}]},{\":jurisdiction/code\":\"SYR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-syr\",\":legislature/wikidata\":\"Q1372196\"}],\":court/wikidata\":[{\":court/id\":\"court-syr\",\":court/wikidata\":\"Q7644818\"}]},{\":jurisdiction/code\":\"TCD\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-tcd\",\":legislature/wikidata\":\"Q1599346\"}],\":court/wikidata\":[{\":court/id\":\"court-tcd\",\":court/wikidata\":\"Q5164289\"}]},{\":jurisdiction/code\":\"TGO\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-tgo\",\":legislature/wikidata\":\"Q1969578\"}],\":court/wikidata\":[{\":court/id\":\"court-tgo\",\":court/wikidata\":\"Q125959623\"}]},{\":jurisdiction/code\":\"THA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-tha\",\":legislature/wikidata\":\"Q1368318\"}],\":court/wikidata\":[{\":court/id\":\"court-tha\",\":court/wikidata\":\"Q6152383\"}]},{\":jurisdiction/code\":\"TJK\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-tjk\",\":legislature/wikidata\":\"Q2011165\"}],\":court/wikidata\":[{\":court/id\":\"court-tjk\",\":court/wikidata\":\"Q21662238\"}]},{\":jurisdiction/code\":\"TKM\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-tkm\",\":legislature/wikidata\":\"Q106506537\"}],\":court/wikidata\":[{\":court/id\":\"court-tkm\",\":court/wikidata\":\"Q51874774\"}]},{\":jurisdiction/code\":\"TLS\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-tls\",\":legislature/wikidata\":\"Q680806\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"TON\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-ton\",\":legislature/wikidata\":\"Q1287831\"}],\":court/wikidata\":[{\":court/id\":\"court-ton\",\":court/wikidata\":\"Q1253633\"}]},{\":jurisdiction/code\":\"TTO\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-tto\",\":legislature/wikidata\":\"Q7138943\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"TUN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-tun\",\":legislature/wikidata\":\"Q18342090\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"TUR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-tur\",\":legislature/wikidata\":\"Q274918\"}],\":court/wikidata\":[{\":court/id\":\"court-tur\",\":court/wikidata\":\"Q598862\"}]},{\":jurisdiction/code\":\"TUV\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-tuv\",\":legislature/wikidata\":\"Q897278\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"TZA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-tza\",\":legislature/wikidata\":\"Q1138299\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"UGA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-uga\",\":legislature/wikidata\":\"Q2052850\"}],\":court/wikidata\":[{\":court/id\":\"court-uga\",\":court/wikidata\":\"Q2368307\"}]},{\":jurisdiction/code\":\"UKR\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-ukr\",\":legislature/wikidata\":\"Q176296\"}],\":court/wikidata\":[{\":court/id\":\"court-ukr\",\":court/wikidata\":\"Q2274281\"}]},{\":jurisdiction/code\":\"UN\",\":jurisdiction/kind\":\":supranational\",\":legislature/wikidata\":[],\":court/wikidata\":[]},{\":jurisdiction/code\":\"URY\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-ury\",\":legislature/wikidata\":\"Q1501988\"}],\":court/wikidata\":[{\":court/id\":\"court-ury\",\":court/wikidata\":\"Q6512554\"}]},{\":jurisdiction/code\":\"USA\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-usa\",\":legislature/wikidata\":\"Q11268\"}],\":court/wikidata\":[{\":court/id\":\"court-usa\",\":court/wikidata\":\"Q11201\"}]},{\":jurisdiction/code\":\"UZB\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-uzb\",\":legislature/wikidata\":\"Q1583318\"}],\":court/wikidata\":[{\":court/id\":\"court-uzb\",\":court/wikidata\":\"Q6420384\"}]},{\":jurisdiction/code\":\"VCT\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-vct\",\":legislature/wikidata\":\"Q1138357\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"VEN\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-ven\",\":legislature/wikidata\":\"Q1585014\"}],\":court/wikidata\":[{\":court/id\":\"court-ven\",\":court/wikidata\":\"Q578438\"}]},{\":jurisdiction/code\":\"VNM\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-vnm\",\":legislature/wikidata\":\"Q1765001\"}],\":court/wikidata\":[{\":court/id\":\"court-vnm\",\":court/wikidata\":\"Q4120183\"}]},{\":jurisdiction/code\":\"VUT\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-vut\",\":legislature/wikidata\":\"Q764201\"}],\":court/wikidata\":[{\":court/id\":\"court-vut\",\":court/wikidata\":\"Q7644993\"}]},{\":jurisdiction/code\":\"WSM\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-wsm\",\":legislature/wikidata\":\"Q1269555\"}],\":court/wikidata\":[{\":court/id\":\"court-wsm\",\":court/wikidata\":\"Q48804555\"}]},{\":jurisdiction/code\":\"WTOAB\",\":jurisdiction/kind\":\":international-court\",\":legislature/wikidata\":[],\":court/wikidata\":[]},{\":jurisdiction/code\":\"YEM\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-yem\",\":legislature/wikidata\":\"Q34665845\"}],\":court/wikidata\":[{\":court/id\":\"court-yem\",\":court/wikidata\":\"Q12192498\"}]},{\":jurisdiction/code\":\"ZAF\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-zaf\",\":legislature/wikidata\":\"Q2185780\"}],\":court/wikidata\":[{\":court/id\":\"court-zaf\",\":court/wikidata\":\"Q1133886\"}]},{\":jurisdiction/code\":\"ZMB\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-zmb\",\":legislature/wikidata\":\"Q1784088\"}],\":court/wikidata\":[]},{\":jurisdiction/code\":\"ZWE\",\":jurisdiction/kind\":\":national\",\":legislature/wikidata\":[{\":legislature/id\":\"legislature-zwe\",\":legislature/wikidata\":\"Q2083905\"}],\":court/wikidata\":[{\":court/id\":\"court-zwe\",\":court/wikidata\":\"Q7644999\"}]}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[0]",
      "jurisdictionCode": "ACHPR",
      "jurisdictionKind": ":international-court",
      "legislatureWikidata": "[]",
      "courtWikidata": "[]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[1]",
      "jurisdictionCode": "AFG",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[]",
      "courtWikidata": "[{\":court/id\":\"court-afg\",\":court/wikidata\":\"Q8561\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[2]",
      "jurisdictionCode": "AGO",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-ago\",\":legislature/wikidata\":\"Q1969479\"}]",
      "courtWikidata": "[]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[3]",
      "jurisdictionCode": "ALB",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-alb\",\":legislature/wikidata\":\"Q1135960\"}]",
      "courtWikidata": "[{\":court/id\":\"court-alb\",\":court/wikidata\":\"Q7644871\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[4]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[4]",
      "jurisdictionCode": "AND",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-and\",\":legislature/wikidata\":\"Q24824\"}]",
      "courtWikidata": "[]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[5]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[5]",
      "jurisdictionCode": "ARE",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-are\",\":legislature/wikidata\":\"Q5440456\"}]",
      "courtWikidata": "[]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[6]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[6]",
      "jurisdictionCode": "ARG",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-arg\",\":legislature/wikidata\":\"Q646190\"}]",
      "courtWikidata": "[{\":court/id\":\"court-arg\",\":court/wikidata\":\"Q3242421\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[7]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[7]",
      "jurisdictionCode": "ARM",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-arm\",\":legislature/wikidata\":\"Q1337463\"}]",
      "courtWikidata": "[]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[8]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[8]",
      "jurisdictionCode": "ATG",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-atg\",\":legislature/wikidata\":\"Q1280751\"}]",
      "courtWikidata": "[]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[9]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[9]",
      "jurisdictionCode": "AUS",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-aus\",\":legislature/wikidata\":\"Q382118\"}]",
      "courtWikidata": "[{\":court/id\":\"court-aus\",\":court/wikidata\":\"Q7645004\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[10]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[10]",
      "jurisdictionCode": "AUT",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-aut\",\":legislature/wikidata\":\"Q4817650\"}]",
      "courtWikidata": "[{\":court/id\":\"court-aut\",\":court/wikidata\":\"Q876935\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[11]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[11]",
      "jurisdictionCode": "AZE",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-aze\",\":legislature/wikidata\":\"Q330600\"}]",
      "courtWikidata": "[{\":court/id\":\"court-aze\",\":court/wikidata\":\"Q12836513\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[12]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[12]",
      "jurisdictionCode": "BDI",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-bdi\",\":legislature/wikidata\":\"Q7138930\"}]",
      "courtWikidata": "[{\":court/id\":\"court-bdi\",\":court/wikidata\":\"Q137095\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[13]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[13]",
      "jurisdictionCode": "BEL",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-bel\",\":legislature/wikidata\":\"Q1137059\"}]",
      "courtWikidata": "[{\":court/id\":\"court-bel\",\":court/wikidata\":\"Q1230309\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[14]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[14]",
      "jurisdictionCode": "BEN",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-ben\",\":legislature/wikidata\":\"Q1969527\"}]",
      "courtWikidata": "[{\":court/id\":\"court-ben\",\":court/wikidata\":\"Q3001098\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[15]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[15]",
      "jurisdictionCode": "BFA",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-bfa\",\":legislature/wikidata\":\"Q619238\"}]",
      "courtWikidata": "[]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[16]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[16]",
      "jurisdictionCode": "BGD",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-bgd\",\":legislature/wikidata\":\"Q1684080\"}]",
      "courtWikidata": "[{\":court/id\":\"court-bgd\",\":court/wikidata\":\"Q3346963\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[17]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[17]",
      "jurisdictionCode": "BGR",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-bgr\",\":legislature/wikidata\":\"Q639704\"}]",
      "courtWikidata": "[{\":court/id\":\"court-bgr\",\":court/wikidata\":\"Q7644888\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[18]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[18]",
      "jurisdictionCode": "BHR",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-bhr\",\":legislature/wikidata\":\"Q3242616\"}]",
      "courtWikidata": "[{\":court/id\":\"court-bhr\",\":court/wikidata\":\"Q125496459\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[19]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[19]",
      "jurisdictionCode": "BHS",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-bhs\",\":legislature/wikidata\":\"Q1572486\"}]",
      "courtWikidata": "[{\":court/id\":\"court-bhs\",\":court/wikidata\":\"Q7645002\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[20]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[20]",
      "jurisdictionCode": "BIH",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-bih\",\":legislature/wikidata\":\"Q2604031\"}]",
      "courtWikidata": "[{\":court/id\":\"court-bih\",\":court/wikidata\":\"Q113567\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[21]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[21]",
      "jurisdictionCode": "BLR",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-blr\",\":legislature/wikidata\":\"Q1798607\"}]",
      "courtWikidata": "[{\":court/id\":\"court-blr\",\":court/wikidata\":\"Q3001108\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[22]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[22]",
      "jurisdictionCode": "BLZ",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-blz\",\":legislature/wikidata\":\"Q1965042\"}]",
      "courtWikidata": "[{\":court/id\":\"court-blz\",\":court/wikidata\":\"Q7644879\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[23]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[23]",
      "jurisdictionCode": "BOL",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-bol\",\":legislature/wikidata\":\"Q1968458\"}]",
      "courtWikidata": "[{\":court/id\":\"court-bol\",\":court/wikidata\":\"Q2999600\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[24]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[24]",
      "jurisdictionCode": "BRA",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-bra\",\":legislature/wikidata\":\"Q949699\"}]",
      "courtWikidata": "[{\":court/id\":\"court-bra\",\":court/wikidata\":\"Q519138\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[25]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[25]",
      "jurisdictionCode": "BRB",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-brb\",\":legislature/wikidata\":\"Q2565909\"}]",
      "courtWikidata": "[{\":court/id\":\"court-brb\",\":court/wikidata\":\"Q7644922\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[26]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[26]",
      "jurisdictionCode": "BRN",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-brn\",\":legislature/wikidata\":\"Q2396996\"}]",
      "courtWikidata": "[{\":court/id\":\"court-brn\",\":court/wikidata\":\"Q85804255\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[27]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[27]",
      "jurisdictionCode": "BTN",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-btn\",\":legislature/wikidata\":\"Q2080399\"}]",
      "courtWikidata": "[{\":court/id\":\"court-btn\",\":court/wikidata\":\"Q7644880\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[28]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[28]",
      "jurisdictionCode": "BWA",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-bwa\",\":legislature/wikidata\":\"Q859658\"}]",
      "courtWikidata": "[]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[29]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[29]",
      "jurisdictionCode": "CAF",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-caf\",\":legislature/wikidata\":\"Q1577158\"}]",
      "courtWikidata": "[]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[30]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[30]",
      "jurisdictionCode": "CAN",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-can\",\":legislature/wikidata\":\"Q475689\"}]",
      "courtWikidata": "[{\":court/id\":\"court-can\",\":court/wikidata\":\"Q196615\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[31]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[31]",
      "jurisdictionCode": "CHE",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-che\",\":legislature/wikidata\":\"Q684719\"}]",
      "courtWikidata": "[{\":court/id\":\"court-che\",\":court/wikidata\":\"Q676553\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[32]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[32]",
      "jurisdictionCode": "CHL",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-chl\",\":legislature/wikidata\":\"Q1968468\"}]",
      "courtWikidata": "[{\":court/id\":\"court-chl\",\":court/wikidata\":\"Q374398\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[33]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[33]",
      "jurisdictionCode": "CHN",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-chn\",\":legislature/wikidata\":\"Q19211\"}]",
      "courtWikidata": "[{\":court/id\":\"court-chn\",\":court/wikidata\":\"Q691994\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[34]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[34]",
      "jurisdictionCode": "CIV",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-civ\",\":legislature/wikidata\":\"Q27881072\"}]",
      "courtWikidata": "[]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[35]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[35]",
      "jurisdictionCode": "CMR",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-cmr\",\":legislature/wikidata\":\"Q25039919\"}]",
      "courtWikidata": "[{\":court/id\":\"court-cmr\",\":court/wikidata\":\"Q136989\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[36]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[36]",
      "jurisdictionCode": "COD",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-cod\",\":legislature/wikidata\":\"Q282928\"}]",
      "courtWikidata": "[{\":court/id\":\"court-cod\",\":court/wikidata\":\"Q3000938\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[37]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[37]",
      "jurisdictionCode": "COE",
      "jurisdictionKind": ":supranational",
      "legislatureWikidata": "[]",
      "courtWikidata": "[]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[38]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[38]",
      "jurisdictionCode": "COG",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-cog\",\":legislature/wikidata\":\"Q4345421\"}]",
      "courtWikidata": "[]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[39]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[39]",
      "jurisdictionCode": "COL",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-col\",\":legislature/wikidata\":\"Q1284236\"}]",
      "courtWikidata": "[{\":court/id\":\"court-col\",\":court/wikidata\":\"Q3001110\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[40]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[40]",
      "jurisdictionCode": "COM",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-com\",\":legislature/wikidata\":\"Q1573424\"}]",
      "courtWikidata": "[{\":court/id\":\"court-com\",\":court/wikidata\":\"Q4109094\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[41]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[41]",
      "jurisdictionCode": "CPV",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-cpv\",\":legislature/wikidata\":\"Q1718790\"}]",
      "courtWikidata": "[{\":court/id\":\"court-cpv\",\":court/wikidata\":\"Q25440251\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[42]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[42]",
      "jurisdictionCode": "CRI",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-cri\",\":legislature/wikidata\":\"Q1386962\"}]",
      "courtWikidata": "[{\":court/id\":\"court-cri\",\":court/wikidata\":\"Q7644938\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[43]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[43]",
      "jurisdictionCode": "CUB",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-cub\",\":legislature/wikidata\":\"Q720753\"}]",
      "courtWikidata": "[{\":court/id\":\"court-cub\",\":court/wikidata\":\"Q7644899\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[44]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[44]",
      "jurisdictionCode": "CYP",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-cyp\",\":legislature/wikidata\":\"Q1112381\"}]",
      "courtWikidata": "[{\":court/id\":\"court-cyp\",\":court/wikidata\":\"Q19201850\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[45]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[45]",
      "jurisdictionCode": "CZE",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-cze\",\":legislature/wikidata\":\"Q2347172\"}]",
      "courtWikidata": "[{\":court/id\":\"court-cze\",\":court/wikidata\":\"Q7645005\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[46]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[46]",
      "jurisdictionCode": "DEU",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-deu\",\":legislature/wikidata\":\"Q146138\"}]",
      "courtWikidata": "[{\":court/id\":\"court-deu\",\":court/wikidata\":\"Q56025\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[47]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[47]",
      "jurisdictionCode": "DJI",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-dji\",\":legislature/wikidata\":\"Q1139363\"}]",
      "courtWikidata": "[{\":court/id\":\"court-dji\",\":court/wikidata\":\"Q106938197\"}]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[48]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[48]",
      "jurisdictionCode": "DMA",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-dma\",\":legislature/wikidata\":\"Q1297237\"}]",
      "courtWikidata": "[]"
    }
  },
  {
    "objectApiName": "CoveragePublicIdentifiersPublicIdentifiersRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[49]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/public-identifiers.edn#:public-identifiers/rows[49]",
      "jurisdictionCode": "DOM",
      "jurisdictionKind": ":national",
      "legislatureWikidata": "[{\":legislature/id\":\"legislature-dom\",\":legislature/wikidata\":\"Q595411\"}]",
      "courtWikidata": "[{\":court/id\":\"court-dom\",\":court/wikidata\":\"Q6136068\"}]"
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
          "ns": "public-identifiers",
          "name": "source"
        },
        "data/datascript-tx.edn"
      ],
      [
        {
          "$edn": "kw",
          "ns": "public-identifiers",
          "name": "source-sha256"
        },
        "7a5b94b3f752deb74b362b62a1a5a1765ea38ae592e5ca917cb3724e3d5bdd3e"
      ],
      [
        {
          "$edn": "kw",
          "ns": "public-identifiers",
          "name": "counts"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "jurisdictions",
                "name": "total"
              },
              198
            ],
            [
              {
                "$edn": "kw",
                "ns": "jurisdictions",
                "name": "by-kind"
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
                "ns": "jurisdictions",
                "name": "with-wikidata"
              },
              189
            ],
            [
              {
                "$edn": "kw",
                "ns": "jurisdictions",
                "name": "without-wikidata"
              },
              9
            ],
            [
              {
                "$edn": "kw",
                "ns": "legislatures",
                "name": "with-wikidata"
              },
              186
            ],
            [
              {
                "$edn": "kw",
                "ns": "legislatures",
                "name": "without-wikidata"
              },
              0
            ],
            [
              {
                "$edn": "kw",
                "ns": "courts",
                "name": "with-wikidata"
              },
              144
            ],
            [
              {
                "$edn": "kw",
                "ns": "courts",
                "name": "without-wikidata"
              },
              0
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "public-identifiers",
          "name": "note"
        },
        "Derived only from data/datascript-tx.edn; every value is traceable to a value there. Kind is taken from :jurisdiction/kind only: no code is judged ISO 3166-1 alpha-3 by shape (COE, ICC and ICJ are three capital letters and are not countries). No alias claim is made (e.g. EU is not equated with any other code). ELI is absent at this level of the catalog, so there is no ELI column."
      ],
      [
        {
          "$edn": "kw",
          "ns": "public-identifiers",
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ACHPR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "jurisdiction",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "international-court"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "AFG"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-afg"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q8561"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "AGO"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-ago"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1969479"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ALB"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-alb"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1135960"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-alb"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644871"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "AND"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-and"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q24824"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ARE"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-are"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q5440456"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ARG"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-arg"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q646190"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-arg"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q3242421"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ARM"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-arm"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1337463"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ATG"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-atg"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1280751"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "AUS"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-aus"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q382118"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-aus"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7645004"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "AUT"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-aut"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q4817650"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-aut"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q876935"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "AZE"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-aze"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q330600"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-aze"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q12836513"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BDI"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-bdi"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q7138930"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-bdi"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q137095"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BEL"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-bel"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1137059"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-bel"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q1230309"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BEN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-ben"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1969527"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-ben"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q3001098"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BFA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-bfa"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q619238"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BGD"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-bgd"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1684080"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-bgd"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q3346963"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BGR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-bgr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q639704"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-bgr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644888"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BHR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-bhr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q3242616"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-bhr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q125496459"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BHS"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-bhs"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1572486"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-bhs"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7645002"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BIH"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-bih"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q2604031"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-bih"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q113567"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BLR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-blr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1798607"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-blr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q3001108"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BLZ"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-blz"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1965042"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-blz"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644879"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BOL"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-bol"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1968458"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-bol"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q2999600"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BRA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-bra"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q949699"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-bra"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q519138"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BRB"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-brb"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q2565909"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-brb"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644922"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BRN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-brn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q2396996"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-brn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q85804255"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BTN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-btn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q2080399"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-btn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644880"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "BWA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-bwa"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q859658"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "CAF"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-caf"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1577158"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "CAN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-can"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q475689"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-can"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q196615"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "CHE"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-che"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q684719"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-che"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q676553"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "CHL"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-chl"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1968468"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-chl"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q374398"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "CHN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-chn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q19211"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-chn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q691994"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "CIV"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-civ"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q27881072"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "CMR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-cmr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q25039919"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-cmr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q136989"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "COD"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-cod"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q282928"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-cod"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q3000938"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "COE"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "jurisdiction",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "supranational"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "COG"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-cog"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q4345421"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "COL"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-col"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1284236"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-col"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q3001110"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "COM"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-com"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1573424"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-com"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q4109094"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "CPV"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-cpv"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1718790"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-cpv"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q25440251"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "CRI"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-cri"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1386962"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-cri"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644938"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "CUB"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-cub"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q720753"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-cub"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644899"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "CYP"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-cyp"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1112381"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-cyp"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q19201850"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "CZE"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-cze"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q2347172"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-cze"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7645005"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "DEU"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-deu"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q146138"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-deu"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q56025"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "DJI"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-dji"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1139363"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-dji"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q106938197"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "DMA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-dma"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1297237"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "DOM"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-dom"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q595411"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-dom"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q6136068"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "DZA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-dza"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q3142337"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-dza"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q25462150"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ECU"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-ecu"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1319595"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "EGY"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-egy"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q2584535"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-egy"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q2156821"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ESP"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-esp"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q219692"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-esp"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q19746"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "EST"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-est"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q217799"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-est"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q1514159"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ETH"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-eth"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q257899"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-eth"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q16117669"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "EU"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "jurisdiction",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "supranational"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "FIN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-fin"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q643412"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-fin"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q500459"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "FJI"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-fji"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q4345425"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-fji"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644836"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "FRA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-fra"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q632552"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-fra"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q769657"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "FSM"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-fsm"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1287548"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "GAB"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-gab"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q4345413"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "GBR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-gbr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q11010"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-gbr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q1122261"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "GEO"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-geo"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1417210"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-geo"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644905"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "GHA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-gha"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1807513"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-gha"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q1513611"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "GIN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-gin"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1853235"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-gin"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q4109088"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "GMB"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-gmb"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1427127"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "GNB"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-gnb"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q740533"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-gnb"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q137379960"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "GNQ"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-gnq"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q16878152"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "GRC"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-grc"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q477089"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-grc"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q174932"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "GRD"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-grd"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1253647"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "GTM"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-gtm"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1136026"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-gtm"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q5789493"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "GUY"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-guy"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1512579"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "HND"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-hnd"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1415847"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-hnd"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644913"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "HRV"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-hrv"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q371576"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-hrv"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q6593628"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "HTI"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-hti"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q742110"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-hti"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q3001011"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "HUN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-hun"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q648716"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-hun"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q17511538"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "IACHR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "jurisdiction",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "international-court"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ICC"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "jurisdiction",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "international-court"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ICJ"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "jurisdiction",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "international-court"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "IDN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-idn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q818711"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-idn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q4200557"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "IND"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-ind"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q695252"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-ind"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q213380"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "IRL"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-irl"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q129821"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-irl"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q153617"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "IRN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-irn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q378605"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-irn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q13107481"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "IRQ"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-irq"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1973075"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-irq"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q3001100"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ISL"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-isl"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q131279"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-isl"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q135356"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ISR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-isr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q133396"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-isr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q399798"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ITA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-ita"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1117578"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-ita"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q1135541"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ITLOS"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "jurisdiction",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "international-court"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "JAM"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-jam"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q122635"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "JOR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-jor"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q820697"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "JPN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-jpn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q202384"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-jpn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q1142255"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "KAZ"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-kaz"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q4109099"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "KEN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-ken"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q14468380"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-ken"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q2368297"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "KGZ"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-kgz"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q578193"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-kgz"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q106498794"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "KHM"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-khm"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1320418"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "KIR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-kir"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1281107"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "KNA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-kna"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q654504"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "KOR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-kor"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q494162"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-kor"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q623906"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "KWT"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-kwt"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1139228"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "LAO"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-lao"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1188525"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "LBN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-lbn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1422275"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "LBR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-lbr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q4345418"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-lbr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q174776"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "LBY"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-lby"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q17443556"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-lby"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q121546554"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "LCA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-lca"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1563736"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "LIE"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-lie"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1149644"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-lie"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q1277866"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "LKA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-lka"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1450753"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-lka"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q1702908"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "LSO"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-lso"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q4345419"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "LTU"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-ltu"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q374152"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-ltu"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q630332"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "LUX"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-lux"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q517449"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-lux"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q1518827"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "LVA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-lva"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q822919"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-lva"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q4109095"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MAR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-mar"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q3004884"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-mar"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q3001004"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MCO"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-mco"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1127198"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-mco"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q2743465"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MDA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-mda"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q555809"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-mda"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644941"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MDG"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-mdg"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q3919000"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MDV"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-mdv"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q650066"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-mdv"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q24944325"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MEX"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-mex"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1484825"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-mex"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q130925"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MHL"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-mhl"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1280186"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-mhl"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q25350659"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MKD"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-mkd"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1258164"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-mkd"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q20565315"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MLI"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-mli"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q3001096"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MLT"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-mlt"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1817866"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MMR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-mmr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q3363019"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-mmr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q4120189"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MNE"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-mne"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1579497"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-mne"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q119716607"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MNG"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-mng"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1544714"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-mng"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644946"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MOZ"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-moz"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1848595"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-moz"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q5438742"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MRT"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-mrt"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1138935"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MUS"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-mus"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1854129"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-mus"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644943"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MWI"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-mwi"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1577811"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "MYS"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-mys"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q2986392"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-mys"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q5440171"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "NAM"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-nam"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q4167580"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-nam"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q1408827"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "NGA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-nga"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q2635070"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-nga"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q3509369"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "NIC"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-nic"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1969591"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-nic"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q65120545"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "NOR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-nor"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q109016"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-nor"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q1574420"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "NPL"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-npl"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q3896143"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-npl"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644951"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "NRU"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-nru"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1972029"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-nru"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644949"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "NZL"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-nzl"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1520966"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-nzl"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q1355832"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "OMN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-omn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q5176472"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "PAK"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-pak"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q2665089"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-pak"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q2989473"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "PAN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-pan"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1368588"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-pan"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q23723806"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "PER"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-per"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1357543"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-per"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q5789494"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "PHL"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-phl"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1542985"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-phl"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q514212"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "PLW"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-plw"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1384462"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-plw"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644966"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "PNG"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-png"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q24563"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-png"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644964"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "POL"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-pol"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q2102558"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-pol"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q600231"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "PRK"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-prk"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q714698"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-prk"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q3178401"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "PRT"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-prt"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q740564"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-prt"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7232693"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "PRY"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-pry"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q2511660"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-pry"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644969"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "QAT"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-qat"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q818691"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-qat"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q12192494"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ROU"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-rou"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1813360"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-rou"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q5755230"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "RUS"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-rus"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q457869"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-rus"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q2622450"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "RWA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-rwa"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q4162795"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-rwa"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644978"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SAU"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-sau"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q62399316"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-sau"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q20393621"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SDN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-sdn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q4902948"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-sdn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644845"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SEN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-sen"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1853640"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-sen"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q3001010"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SGP"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-sgp"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1517231"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-sgp"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q14874268"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SLB"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-slb"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q727851"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SLE"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-sle"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1138130"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-sle"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644980"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SLV"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-slv"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1812873"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-slv"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644901"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SMR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-smr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q817979"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SOM"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-som"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q176597"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SRB"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-srb"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q920222"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-srb"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q3608414"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SSD"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-ssd"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q5018721"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-ssd"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7568581"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "STP"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-stp"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1267064"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-stp"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q3196789"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SUR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-sur"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1760847"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-sur"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q2394876"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SVK"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-svk"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1139204"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SVN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-svn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1288169"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-svn"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q12040608"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SWE"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-swe"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q272930"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-swe"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q741421"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SWZ"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-swz"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q7138942"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SYC"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-syc"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q676484"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-syc"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q25245503"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "SYR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-syr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1372196"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-syr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644818"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "TCD"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-tcd"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1599346"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-tcd"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q5164289"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "TGO"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-tgo"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1969578"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-tgo"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q125959623"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "THA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-tha"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1368318"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-tha"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q6152383"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "TJK"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-tjk"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q2011165"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-tjk"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q21662238"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "TKM"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-tkm"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q106506537"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-tkm"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q51874774"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "TLS"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-tls"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q680806"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "TON"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-ton"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1287831"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-ton"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q1253633"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "TTO"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-tto"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q7138943"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "TUN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-tun"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q18342090"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "TUR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-tur"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q274918"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-tur"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q598862"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "TUV"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-tuv"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q897278"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "TZA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-tza"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1138299"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "UGA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-uga"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q2052850"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-uga"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q2368307"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "UKR"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-ukr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q176296"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-ukr"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q2274281"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "UN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "jurisdiction",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "supranational"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "URY"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-ury"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1501988"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-ury"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q6512554"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "USA"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-usa"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q11268"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-usa"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q11201"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "UZB"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-uzb"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1583318"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-uzb"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q6420384"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "VCT"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-vct"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1138357"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "VEN"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-ven"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1585014"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-ven"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q578438"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "VNM"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-vnm"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1765001"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-vnm"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q4120183"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "VUT"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-vut"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q764201"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-vut"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644993"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "WSM"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-wsm"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1269555"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-wsm"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q48804555"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "WTOAB"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "jurisdiction",
                    "name": "kind"
                  },
                  {
                    "$edn": "kw",
                    "name": "international-court"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "YEM"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-yem"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q34665845"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-yem"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q12192498"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ZAF"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-zaf"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q2185780"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-zaf"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q1133886"
                          ]
                        ],
                        "defaultNs": "court"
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ZMB"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-zmb"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q1784088"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
                    "ns": "jurisdiction",
                    "name": "code"
                  },
                  "ZWE"
                ],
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
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "legislature",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "legislature"
                            },
                            "legislature-zwe"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "legislature"
                            },
                            "Q2083905"
                          ]
                        ],
                        "defaultNs": "legislature"
                      }
                    ]
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "court",
                    "name": "wikidata"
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
                              "name": "id",
                              "ns": "court"
                            },
                            "court-zwe"
                          ],
                          [
                            {
                              "$edn": "kw",
                              "name": "wikidata",
                              "ns": "court"
                            },
                            "Q7644999"
                          ]
                        ],
                        "defaultNs": "court"
                      }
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
