// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: coverage/eli-coverage.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "coverage/eli-coverage.edn",
  "sourceSha256": "91177683939bfb01d321be17923bc81597224dc99e67640172fcd2238db1ec83",
  "artifactKind": "data-record",
  "schemaKind": "record-map",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CoverageEliCoverageRecord",
  "CoverageEliCoverageEliCoverageShardsItem",
  "CoverageEliCoverageEliCoverageRowsItem",
  "CoverageEliCoverageEliCoverageShapesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":bytes",
    "keyKind": "keyword",
    "localName": "bytes",
    "osdkProperty": "bytes",
    "occurrences": 7
  },
  {
    "ednKey": ":dataset",
    "keyKind": "keyword",
    "localName": "dataset",
    "osdkProperty": "dataset",
    "occurrences": 4
  },
  {
    "ednKey": ":eli-coverage/note",
    "keyKind": "keyword",
    "namespace": "eli-coverage",
    "localName": "note",
    "osdkProperty": "eliCoverageNote",
    "occurrences": 1
  },
  {
    "ednKey": ":eli-coverage/rows",
    "keyKind": "keyword",
    "namespace": "eli-coverage",
    "localName": "rows",
    "osdkProperty": "eliCoverageRows",
    "occurrences": 1
  },
  {
    "ednKey": ":eli-coverage/shapes",
    "keyKind": "keyword",
    "namespace": "eli-coverage",
    "localName": "shapes",
    "osdkProperty": "eliCoverageShapes",
    "occurrences": 1
  },
  {
    "ednKey": ":eli-coverage/shards",
    "keyKind": "keyword",
    "namespace": "eli-coverage",
    "localName": "shards",
    "osdkProperty": "eliCoverageShards",
    "occurrences": 1
  },
  {
    "ednKey": ":eli-coverage/source",
    "keyKind": "keyword",
    "namespace": "eli-coverage",
    "localName": "source",
    "osdkProperty": "eliCoverageSource",
    "occurrences": 1
  },
  {
    "ednKey": ":eli-coverage/totals",
    "keyKind": "keyword",
    "namespace": "eli-coverage",
    "localName": "totals",
    "osdkProperty": "eliCoverageTotals",
    "occurrences": 1
  },
  {
    "ednKey": ":eli.shape/pattern",
    "keyKind": "keyword",
    "namespace": "eli.shape",
    "localName": "pattern",
    "osdkProperty": "eliShapePattern",
    "occurrences": 40
  },
  {
    "ednKey": ":eli.shape/values",
    "keyKind": "keyword",
    "namespace": "eli.shape",
    "localName": "values",
    "osdkProperty": "eliShapeValues",
    "occurrences": 40
  },
  {
    "ednKey": ":eli/distinct",
    "keyKind": "keyword",
    "namespace": "eli",
    "localName": "distinct",
    "osdkProperty": "eliDistinct",
    "occurrences": 5
  },
  {
    "ednKey": ":eli/shared",
    "keyKind": "keyword",
    "namespace": "eli",
    "localName": "shared",
    "osdkProperty": "eliShared",
    "occurrences": 5
  },
  {
    "ednKey": ":eli/shared-examples",
    "keyKind": "keyword",
    "namespace": "eli",
    "localName": "shared-examples",
    "osdkProperty": "eliSharedExamples",
    "occurrences": 4
  },
  {
    "ednKey": ":jurisdiction",
    "keyKind": "keyword",
    "localName": "jurisdiction",
    "osdkProperty": "jurisdiction",
    "occurrences": 4
  },
  {
    "ednKey": ":laws",
    "keyKind": "keyword",
    "localName": "laws",
    "osdkProperty": "laws",
    "occurrences": 7
  },
  {
    "ednKey": ":laws/total",
    "keyKind": "keyword",
    "namespace": "laws",
    "localName": "total",
    "osdkProperty": "lawsTotal",
    "occurrences": 5
  },
  {
    "ednKey": ":laws/with-eli",
    "keyKind": "keyword",
    "namespace": "laws",
    "localName": "with-eli",
    "osdkProperty": "lawsWithEli",
    "occurrences": 5
  },
  {
    "ednKey": ":laws/without-eli",
    "keyKind": "keyword",
    "namespace": "laws",
    "localName": "without-eli",
    "osdkProperty": "lawsWithoutEli",
    "occurrences": 5
  },
  {
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
    "occurrences": 7
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 7
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "CoverageEliCoverageRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#root",
      "eliCoverageSource": "data/corpus",
      "eliCoverageNote": "Derived only from the committed corpus laws shards listed in :eli-coverage/shards, read one shard at a time (never concatenated): a :law entity is a map containing :law/key, and with-eli counts those whose :law/eli is a string. JP/GBR/USA rows report zero :law/eli values; that is a valid measurement, not a gap in the table. Shapes only describe the values present (scheme://host plus the first two path segments); no value is judged valid or invalid ELI against the standard from memory. Shared examples are capped at 20 values with up to 25 sorted :law/keys each. Each :path also has a row in storage/cid-manifest.edn. The :laws/total 95194 confirms the data/quality-report.edn claim of 95,194 laws in 4 sources measured at this revision.",
      "eliCoverageShards": "[{\":path\":\"data/corpus/eu.europa.eur-lex/laws-000.edn\",\":sha256\":\"9507fedeb3f9e45c6635d419f3fdafeec20fced6377e7a40a1d94acef3dee386\",\":bytes\":7293517,\":laws\":20000},{\":path\":\"data/corpus/eu.europa.eur-lex/laws-001.edn\",\":sha256\":\"2345c55a1295d57aca44acf4773d01261cf4af9f20574f686c1e7a99dd860ee4\",\":bytes\":7011992,\":laws\":20000},{\":path\":\"data/corpus/eu.europa.eur-lex/laws-002.edn\",\":sha256\":\"b6b9cddbec1b3b11f75f656c30043412503e1d93164c357c2359bfa3d913b83c\",\":bytes\":7113777,\":laws\":20000},{\":path\":\"data/corpus/eu.europa.eur-lex/laws-003.edn\",\":sha256\":\"acb41e3030ca1a0f91e4f5f332e83c41edc832d2b873e8699703e15463d3d22b\",\":bytes\":1504536,\":laws\":4237},{\":path\":\"data/corpus/gov.govinfo.bulkdata/laws-000.edn\",\":sha256\":\"3b726270210cfd17aebc9d46cb17345f83805633b96db27454e017cd735705ad\",\":bytes\":13767087,\":laws\":18154},{\":path\":\"data/corpus/jp.go.e-gov.elaws/laws-000.edn\",\":sha256\":\"47987f2bf3be6ffea7726c06dedad2f320aec17dba3c71c9840f73c0646920f6\",\":bytes\":7973376,\":laws\":9536},{\":path\":\"data/corpus/uk.gov.legislation/laws-000.edn\",\":sha256\":\"12ea5a6b119d2d1a46972b9f9dd0cc3e43a2540da1e712391d8770f73a162954\",\":bytes\":2048807,\":laws\":3267}]",
      "eliCoverageTotals": "{\":laws/total\":95194,\":laws/with-eli\":51195,\":laws/without-eli\":43999,\":eli/distinct\":51195,\":eli/shared\":0}",
      "eliCoverageRows": "[{\":dataset\":\"eu.europa.eur-lex\",\":jurisdiction\":\"EU\",\":laws/total\":64237,\":laws/with-eli\":51195,\":laws/without-eli\":13042,\":eli/distinct\":51195,\":eli/shared\":0,\":eli/shared-examples\":[]},{\":dataset\":\"gov.govinfo.bulkdata\",\":jurisdiction\":\"USA\",\":laws/total\":18154,\":laws/with-eli\":0,\":laws/without-eli\":18154,\":eli/distinct\":0,\":eli/shared\":0,\":eli/shared-examples\":[]},{\":dataset\":\"jp.go.e-gov.elaws\",\":jurisdiction\":\"JPN\",\":laws/total\":9536,\":laws/with-eli\":0,\":laws/without-eli\":9536,\":eli/distinct\":0,\":eli/shared\":0,\":eli/shared-examples\":[]},{\":dataset\":\"uk.gov.legislation\",\":jurisdiction\":\"GBR\",\":laws/total\":3267,\":laws/with-eli\":0,\":laws/without-eli\":3267,\":eli/distinct\":0,\":eli/shared\":0,\":eli/shared-examples\":[]}]",
      "eliCoverageShapes": "[{\":eli.shape/pattern\":\"http://data.europa.eu/eli/dec\",\":eli.shape/values\":21361},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/reg_impl\",\":eli.shape/values\":7867},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/reg\",\":eli.shape/values\":6911},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/treaty\",\":eli.shape/values\":6248},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/dec_impl\",\":eli.shape/values\":3111},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/reg_del\",\":eli.shape/values\":1576},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/dir\",\":eli.shape/values\":1112},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/agree_internation\",\":eli.shape/values\":1016},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/reco\",\":eli.shape/values\":442},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/prot\",\":eli.shape/values\":310},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/C\",\":eli.shape/values\":269},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/guideline\",\":eli.shape/values\":128},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/dir_del\",\":eli.shape/values\":126},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/proc_rules\",\":eli.shape/values\":104},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/opin\",\":eli.shape/values\":82},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/convention\",\":eli.shape/values\":75},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/compos\",\":eli.shape/values\":72},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/dir_impl\",\":eli.shape/values\":70},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/joint_action\",\":eli.shape/values\":63},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/exch_let\",\":eli.shape/values\":54},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/dec_del\",\":eli.shape/values\":53},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/agree_amend\",\":eli.shape/values\":28},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/dec_framw\",\":eli.shape/values\":20},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/agree_eums\",\":eli.shape/values\":12},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/declar\",\":eli.shape/values\":12},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/agree\",\":eli.shape/values\":11},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/agree_interinstit\",\":eli.shape/values\":10},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/arrang\",\":eli.shape/values\":8},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/memorandum_underst\",\":eli.shape/values\":8},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/notice\",\":eli.shape/values\":8},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/res\",\":eli.shape/values\":8},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/reg_financ\",\":eli.shape/values\":5},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/proc_internal\",\":eli.shape/values\":4},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/add\",\":eli.shape/values\":3},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/agree_prot\",\":eli.shape/values\":2},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/minutes\",\":eli.shape/values\":2},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/2025\",\":eli.shape/values\":1},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/budget\",\":eli.shape/values\":1},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/datpro\",\":eli.shape/values\":1},{\":eli.shape/pattern\":\"http://data.europa.eu/eli/statute\",\":eli.shape/values\":1}]"
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shards[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shards[0]",
      "path": "data/corpus/eu.europa.eur-lex/laws-000.edn",
      "sha256": "9507fedeb3f9e45c6635d419f3fdafeec20fced6377e7a40a1d94acef3dee386",
      "bytes": 7293517,
      "laws": 20000
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shards[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shards[1]",
      "path": "data/corpus/eu.europa.eur-lex/laws-001.edn",
      "sha256": "2345c55a1295d57aca44acf4773d01261cf4af9f20574f686c1e7a99dd860ee4",
      "bytes": 7011992,
      "laws": 20000
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shards[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shards[2]",
      "path": "data/corpus/eu.europa.eur-lex/laws-002.edn",
      "sha256": "b6b9cddbec1b3b11f75f656c30043412503e1d93164c357c2359bfa3d913b83c",
      "bytes": 7113777,
      "laws": 20000
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shards[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shards[3]",
      "path": "data/corpus/eu.europa.eur-lex/laws-003.edn",
      "sha256": "acb41e3030ca1a0f91e4f5f332e83c41edc832d2b873e8699703e15463d3d22b",
      "bytes": 1504536,
      "laws": 4237
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shards[4]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shards[4]",
      "path": "data/corpus/gov.govinfo.bulkdata/laws-000.edn",
      "sha256": "3b726270210cfd17aebc9d46cb17345f83805633b96db27454e017cd735705ad",
      "bytes": 13767087,
      "laws": 18154
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shards[5]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shards[5]",
      "path": "data/corpus/jp.go.e-gov.elaws/laws-000.edn",
      "sha256": "47987f2bf3be6ffea7726c06dedad2f320aec17dba3c71c9840f73c0646920f6",
      "bytes": 7973376,
      "laws": 9536
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shards[6]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shards[6]",
      "path": "data/corpus/uk.gov.legislation/laws-000.edn",
      "sha256": "12ea5a6b119d2d1a46972b9f9dd0cc3e43a2540da1e712391d8770f73a162954",
      "bytes": 2048807,
      "laws": 3267
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/rows[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/rows[0]",
      "dataset": "eu.europa.eur-lex",
      "jurisdiction": "EU",
      "lawsTotal": 64237,
      "lawsWithEli": 51195,
      "lawsWithoutEli": 13042,
      "eliDistinct": 51195,
      "eliShared": 0,
      "eliSharedExamples": "[]"
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/rows[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/rows[1]",
      "dataset": "gov.govinfo.bulkdata",
      "jurisdiction": "USA",
      "lawsTotal": 18154,
      "lawsWithEli": 0,
      "lawsWithoutEli": 18154,
      "eliDistinct": 0,
      "eliShared": 0,
      "eliSharedExamples": "[]"
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/rows[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/rows[2]",
      "dataset": "jp.go.e-gov.elaws",
      "jurisdiction": "JPN",
      "lawsTotal": 9536,
      "lawsWithEli": 0,
      "lawsWithoutEli": 9536,
      "eliDistinct": 0,
      "eliShared": 0,
      "eliSharedExamples": "[]"
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageRowsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/rows[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/rows[3]",
      "dataset": "uk.gov.legislation",
      "jurisdiction": "GBR",
      "lawsTotal": 3267,
      "lawsWithEli": 0,
      "lawsWithoutEli": 3267,
      "eliDistinct": 0,
      "eliShared": 0,
      "eliSharedExamples": "[]"
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[0]",
      "eliShapePattern": "http://data.europa.eu/eli/dec",
      "eliShapeValues": 21361
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[1]",
      "eliShapePattern": "http://data.europa.eu/eli/reg_impl",
      "eliShapeValues": 7867
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[2]",
      "eliShapePattern": "http://data.europa.eu/eli/reg",
      "eliShapeValues": 6911
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[3]",
      "eliShapePattern": "http://data.europa.eu/eli/treaty",
      "eliShapeValues": 6248
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[4]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[4]",
      "eliShapePattern": "http://data.europa.eu/eli/dec_impl",
      "eliShapeValues": 3111
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[5]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[5]",
      "eliShapePattern": "http://data.europa.eu/eli/reg_del",
      "eliShapeValues": 1576
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[6]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[6]",
      "eliShapePattern": "http://data.europa.eu/eli/dir",
      "eliShapeValues": 1112
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[7]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[7]",
      "eliShapePattern": "http://data.europa.eu/eli/agree_internation",
      "eliShapeValues": 1016
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[8]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[8]",
      "eliShapePattern": "http://data.europa.eu/eli/reco",
      "eliShapeValues": 442
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[9]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[9]",
      "eliShapePattern": "http://data.europa.eu/eli/prot",
      "eliShapeValues": 310
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[10]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[10]",
      "eliShapePattern": "http://data.europa.eu/eli/C",
      "eliShapeValues": 269
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[11]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[11]",
      "eliShapePattern": "http://data.europa.eu/eli/guideline",
      "eliShapeValues": 128
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[12]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[12]",
      "eliShapePattern": "http://data.europa.eu/eli/dir_del",
      "eliShapeValues": 126
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[13]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[13]",
      "eliShapePattern": "http://data.europa.eu/eli/proc_rules",
      "eliShapeValues": 104
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[14]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[14]",
      "eliShapePattern": "http://data.europa.eu/eli/opin",
      "eliShapeValues": 82
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[15]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[15]",
      "eliShapePattern": "http://data.europa.eu/eli/convention",
      "eliShapeValues": 75
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[16]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[16]",
      "eliShapePattern": "http://data.europa.eu/eli/compos",
      "eliShapeValues": 72
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[17]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[17]",
      "eliShapePattern": "http://data.europa.eu/eli/dir_impl",
      "eliShapeValues": 70
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[18]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[18]",
      "eliShapePattern": "http://data.europa.eu/eli/joint_action",
      "eliShapeValues": 63
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[19]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[19]",
      "eliShapePattern": "http://data.europa.eu/eli/exch_let",
      "eliShapeValues": 54
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[20]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[20]",
      "eliShapePattern": "http://data.europa.eu/eli/dec_del",
      "eliShapeValues": 53
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[21]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[21]",
      "eliShapePattern": "http://data.europa.eu/eli/agree_amend",
      "eliShapeValues": 28
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[22]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[22]",
      "eliShapePattern": "http://data.europa.eu/eli/dec_framw",
      "eliShapeValues": 20
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[23]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[23]",
      "eliShapePattern": "http://data.europa.eu/eli/agree_eums",
      "eliShapeValues": 12
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[24]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[24]",
      "eliShapePattern": "http://data.europa.eu/eli/declar",
      "eliShapeValues": 12
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[25]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[25]",
      "eliShapePattern": "http://data.europa.eu/eli/agree",
      "eliShapeValues": 11
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[26]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[26]",
      "eliShapePattern": "http://data.europa.eu/eli/agree_interinstit",
      "eliShapeValues": 10
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[27]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[27]",
      "eliShapePattern": "http://data.europa.eu/eli/arrang",
      "eliShapeValues": 8
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[28]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[28]",
      "eliShapePattern": "http://data.europa.eu/eli/memorandum_underst",
      "eliShapeValues": 8
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[29]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[29]",
      "eliShapePattern": "http://data.europa.eu/eli/notice",
      "eliShapeValues": 8
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[30]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[30]",
      "eliShapePattern": "http://data.europa.eu/eli/res",
      "eliShapeValues": 8
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[31]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[31]",
      "eliShapePattern": "http://data.europa.eu/eli/reg_financ",
      "eliShapeValues": 5
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[32]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[32]",
      "eliShapePattern": "http://data.europa.eu/eli/proc_internal",
      "eliShapeValues": 4
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[33]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[33]",
      "eliShapePattern": "http://data.europa.eu/eli/add",
      "eliShapeValues": 3
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[34]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[34]",
      "eliShapePattern": "http://data.europa.eu/eli/agree_prot",
      "eliShapeValues": 2
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[35]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[35]",
      "eliShapePattern": "http://data.europa.eu/eli/minutes",
      "eliShapeValues": 2
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[36]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[36]",
      "eliShapePattern": "http://data.europa.eu/eli/2025",
      "eliShapeValues": 1
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[37]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[37]",
      "eliShapePattern": "http://data.europa.eu/eli/budget",
      "eliShapeValues": 1
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[38]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[38]",
      "eliShapePattern": "http://data.europa.eu/eli/datpro",
      "eliShapeValues": 1
    }
  },
  {
    "objectApiName": "CoverageEliCoverageEliCoverageShapesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[39]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::coverage/eli-coverage.edn#:eli-coverage/shapes[39]",
      "eliShapePattern": "http://data.europa.eu/eli/statute",
      "eliShapeValues": 1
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
          "ns": "eli-coverage",
          "name": "source"
        },
        "data/corpus"
      ],
      [
        {
          "$edn": "kw",
          "ns": "eli-coverage",
          "name": "note"
        },
        "Derived only from the committed corpus laws shards listed in :eli-coverage/shards, read one shard at a time (never concatenated): a :law entity is a map containing :law/key, and with-eli counts those whose :law/eli is a string. JP/GBR/USA rows report zero :law/eli values; that is a valid measurement, not a gap in the table. Shapes only describe the values present (scheme://host plus the first two path segments); no value is judged valid or invalid ELI against the standard from memory. Shared examples are capped at 20 values with up to 25 sorted :law/keys each. Each :path also has a row in storage/cid-manifest.edn. The :laws/total 95194 confirms the data/quality-report.edn claim of 95,194 laws in 4 sources measured at this revision."
      ],
      [
        {
          "$edn": "kw",
          "ns": "eli-coverage",
          "name": "shards"
        },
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
                  "data/corpus/eu.europa.eur-lex/laws-000.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "9507fedeb3f9e45c6635d419f3fdafeec20fced6377e7a40a1d94acef3dee386"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  7293517
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "laws"
                  },
                  20000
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
                  "data/corpus/eu.europa.eur-lex/laws-001.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "2345c55a1295d57aca44acf4773d01261cf4af9f20574f686c1e7a99dd860ee4"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  7011992
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "laws"
                  },
                  20000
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
                  "data/corpus/eu.europa.eur-lex/laws-002.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "b6b9cddbec1b3b11f75f656c30043412503e1d93164c357c2359bfa3d913b83c"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  7113777
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "laws"
                  },
                  20000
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
                  "data/corpus/eu.europa.eur-lex/laws-003.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "acb41e3030ca1a0f91e4f5f332e83c41edc832d2b873e8699703e15463d3d22b"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  1504536
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "laws"
                  },
                  4237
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
                  "data/corpus/gov.govinfo.bulkdata/laws-000.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "3b726270210cfd17aebc9d46cb17345f83805633b96db27454e017cd735705ad"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  13767087
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "laws"
                  },
                  18154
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
                  "data/corpus/jp.go.e-gov.elaws/laws-000.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "47987f2bf3be6ffea7726c06dedad2f320aec17dba3c71c9840f73c0646920f6"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  7973376
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "laws"
                  },
                  9536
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
                  "data/corpus/uk.gov.legislation/laws-000.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "12ea5a6b119d2d1a46972b9f9dd0cc3e43a2540da1e712391d8770f73a162954"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  2048807
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "laws"
                  },
                  3267
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "eli-coverage",
          "name": "totals"
        },
        {
          "$edn": "map",
          "entries": [
            [
              {
                "$edn": "kw",
                "ns": "laws",
                "name": "total"
              },
              95194
            ],
            [
              {
                "$edn": "kw",
                "ns": "laws",
                "name": "with-eli"
              },
              51195
            ],
            [
              {
                "$edn": "kw",
                "ns": "laws",
                "name": "without-eli"
              },
              43999
            ],
            [
              {
                "$edn": "kw",
                "ns": "eli",
                "name": "distinct"
              },
              51195
            ],
            [
              {
                "$edn": "kw",
                "ns": "eli",
                "name": "shared"
              },
              0
            ]
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "ns": "eli-coverage",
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
                    "name": "dataset"
                  },
                  "eu.europa.eur-lex"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "jurisdiction"
                  },
                  "EU"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "laws",
                    "name": "total"
                  },
                  64237
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "laws",
                    "name": "with-eli"
                  },
                  51195
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "laws",
                    "name": "without-eli"
                  },
                  13042
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli",
                    "name": "distinct"
                  },
                  51195
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli",
                    "name": "shared"
                  },
                  0
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli",
                    "name": "shared-examples"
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
                    "name": "dataset"
                  },
                  "gov.govinfo.bulkdata"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "jurisdiction"
                  },
                  "USA"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "laws",
                    "name": "total"
                  },
                  18154
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "laws",
                    "name": "with-eli"
                  },
                  0
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "laws",
                    "name": "without-eli"
                  },
                  18154
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli",
                    "name": "distinct"
                  },
                  0
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli",
                    "name": "shared"
                  },
                  0
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli",
                    "name": "shared-examples"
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
                    "name": "dataset"
                  },
                  "jp.go.e-gov.elaws"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "jurisdiction"
                  },
                  "JPN"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "laws",
                    "name": "total"
                  },
                  9536
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "laws",
                    "name": "with-eli"
                  },
                  0
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "laws",
                    "name": "without-eli"
                  },
                  9536
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli",
                    "name": "distinct"
                  },
                  0
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli",
                    "name": "shared"
                  },
                  0
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli",
                    "name": "shared-examples"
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
                    "name": "dataset"
                  },
                  "uk.gov.legislation"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "jurisdiction"
                  },
                  "GBR"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "laws",
                    "name": "total"
                  },
                  3267
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "laws",
                    "name": "with-eli"
                  },
                  0
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "laws",
                    "name": "without-eli"
                  },
                  3267
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli",
                    "name": "distinct"
                  },
                  0
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli",
                    "name": "shared"
                  },
                  0
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli",
                    "name": "shared-examples"
                  },
                  {
                    "$edn": "vec",
                    "items": []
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
          "ns": "eli-coverage",
          "name": "shapes"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/dec"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  21361
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/reg_impl"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  7867
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/reg"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  6911
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/treaty"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  6248
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/dec_impl"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  3111
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/reg_del"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  1576
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/dir"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  1112
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/agree_internation"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  1016
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/reco"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  442
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/prot"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  310
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/C"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  269
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/guideline"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  128
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/dir_del"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  126
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/proc_rules"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  104
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/opin"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  82
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/convention"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  75
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/compos"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  72
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/dir_impl"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  70
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/joint_action"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  63
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/exch_let"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  54
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/dec_del"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  53
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/agree_amend"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  28
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/dec_framw"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  20
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/agree_eums"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  12
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/declar"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  12
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/agree"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  11
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/agree_interinstit"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  10
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/arrang"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  8
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/memorandum_underst"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  8
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/notice"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  8
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/res"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  8
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/reg_financ"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  5
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/proc_internal"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  4
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/add"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  3
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/agree_prot"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  2
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/minutes"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  2
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/2025"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  1
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/budget"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  1
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/datpro"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  1
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "pattern"
                  },
                  "http://data.europa.eu/eli/statute"
                ],
                [
                  {
                    "$edn": "kw",
                    "ns": "eli.shape",
                    "name": "values"
                  },
                  1
                ]
              ]
            }
          ]
        }
      ]
    ]
  }
] as const;
