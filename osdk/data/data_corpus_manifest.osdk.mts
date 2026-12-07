// Auto-generated typed OSDK data definition module (.osdk.mts)
// Source EDN: cloud-itonami/app-itonami-global-legislation-datoms :: data/corpus/manifest.edn
// Dual-maintenance mode: .mts is canonical; original .edn retained for lossless parity verification

export const SOURCE_METADATA = {
  "repoId": "cloud-itonami/app-itonami-global-legislation-datoms",
  "relativePath": "data/corpus/manifest.edn",
  "sourceSha256": "54b7480c7c90cd4ac40e9c1ae2c4237d8a476047247e35dd757ac9b1d9c5a1e5",
  "artifactKind": "manifest",
  "schemaKind": "manifest-spec",
  "formCount": 1,
  "dualMaintenanceMode": "mts-canonical-edn-retained",
  "generatedAt": "2026-12-07T17:14:16.452Z"
} as const;

export const OSDK_OBJECT_API_NAMES = [
  "CorpusManifestRecord",
  "CorpusManifestCorpusShardsItem",
  "CorpusManifestCorpusSourcesItem"
] as const;

export const EDN_KEY_MAPPING = [
  {
    "ednKey": ":bytes",
    "keyKind": "keyword",
    "localName": "bytes",
    "osdkProperty": "bytes",
    "occurrences": 42
  },
  {
    "ednKey": ":corpus/built-from",
    "keyKind": "keyword",
    "namespace": "corpus",
    "localName": "built-from",
    "osdkProperty": "corpusBuiltFrom",
    "occurrences": 1
  },
  {
    "ednKey": ":corpus/note",
    "keyKind": "keyword",
    "namespace": "corpus",
    "localName": "note",
    "osdkProperty": "corpusNote",
    "occurrences": 1
  },
  {
    "ednKey": ":corpus/shards",
    "keyKind": "keyword",
    "namespace": "corpus",
    "localName": "shards",
    "osdkProperty": "corpusShards",
    "occurrences": 1
  },
  {
    "ednKey": ":corpus/sources",
    "keyKind": "keyword",
    "namespace": "corpus",
    "localName": "sources",
    "osdkProperty": "corpusSources",
    "occurrences": 1
  },
  {
    "ednKey": ":corpus/version",
    "keyKind": "keyword",
    "namespace": "corpus",
    "localName": "version",
    "osdkProperty": "corpusVersion",
    "occurrences": 1
  },
  {
    "ednKey": ":dataset",
    "keyKind": "keyword",
    "localName": "dataset",
    "osdkProperty": "dataset",
    "occurrences": 46
  },
  {
    "ednKey": ":entities",
    "keyKind": "keyword",
    "localName": "entities",
    "osdkProperty": "entities",
    "occurrences": 42
  },
  {
    "ednKey": ":jurisdiction",
    "keyKind": "keyword",
    "localName": "jurisdiction",
    "osdkProperty": "jurisdiction",
    "occurrences": 4
  },
  {
    "ednKey": ":law.rel/amends",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "amends",
    "osdkProperty": "lawRelAmends",
    "occurrences": 3
  },
  {
    "ednKey": ":law.rel/based-on",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "based-on",
    "osdkProperty": "lawRelBasedOn",
    "occurrences": 1
  },
  {
    "ednKey": ":law.rel/became-law",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "became-law",
    "osdkProperty": "lawRelBecameLaw",
    "occurrences": 1
  },
  {
    "ednKey": ":law.rel/cites",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "cites",
    "osdkProperty": "lawRelCites",
    "occurrences": 1
  },
  {
    "ednKey": ":law.rel/completes",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "completes",
    "osdkProperty": "lawRelCompletes",
    "occurrences": 1
  },
  {
    "ednKey": ":law.rel/corrects",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "corrects",
    "osdkProperty": "lawRelCorrects",
    "occurrences": 1
  },
  {
    "ednKey": ":law.rel/identical-measure",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "identical-measure",
    "osdkProperty": "lawRelIdenticalMeasure",
    "occurrences": 1
  },
  {
    "ednKey": ":law.rel/implicitly-repeals",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "implicitly-repeals",
    "osdkProperty": "lawRelImplicitlyRepeals",
    "occurrences": 1
  },
  {
    "ednKey": ":law.rel/related-measure",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "related-measure",
    "osdkProperty": "lawRelRelatedMeasure",
    "occurrences": 1
  },
  {
    "ednKey": ":law.rel/repeals",
    "keyKind": "keyword",
    "namespace": "law.rel",
    "localName": "repeals",
    "osdkProperty": "lawRelRepeals",
    "occurrences": 1
  },
  {
    "ednKey": ":laws",
    "keyKind": "keyword",
    "localName": "laws",
    "osdkProperty": "laws",
    "occurrences": 4
  },
  {
    "ednKey": ":laws-with-text",
    "keyKind": "keyword",
    "localName": "laws-with-text",
    "osdkProperty": "lawsWithText",
    "occurrences": 4
  },
  {
    "ednKey": ":path",
    "keyKind": "keyword",
    "localName": "path",
    "osdkProperty": "path",
    "occurrences": 42
  },
  {
    "ednKey": ":present?",
    "keyKind": "keyword",
    "localName": "present?",
    "osdkProperty": "present",
    "occurrences": 4
  },
  {
    "ednKey": ":relation-kinds",
    "keyKind": "keyword",
    "localName": "relation-kinds",
    "osdkProperty": "relationKinds",
    "occurrences": 4
  },
  {
    "ednKey": ":relations",
    "keyKind": "keyword",
    "localName": "relations",
    "osdkProperty": "relations",
    "occurrences": 4
  },
  {
    "ednKey": ":relations-resolved",
    "keyKind": "keyword",
    "localName": "relations-resolved",
    "osdkProperty": "relationsResolved",
    "occurrences": 4
  },
  {
    "ednKey": ":sha256",
    "keyKind": "keyword",
    "localName": "sha256",
    "osdkProperty": "sha256",
    "occurrences": 42
  },
  {
    "ednKey": ":source-id",
    "keyKind": "keyword",
    "localName": "source-id",
    "osdkProperty": "sourceId",
    "occurrences": 4
  },
  {
    "ednKey": ":text-bytes",
    "keyKind": "keyword",
    "localName": "text-bytes",
    "osdkProperty": "textBytes",
    "occurrences": 4
  }
] as const;

export const EDN_TAGGED_VALUES = [] as const;

export const OSDK_SEED_RECORDS = [
  {
    "objectApiName": "CorpusManifestRecord",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#root",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#root",
      "corpusBuiltFrom": ":locked-datalad-source-datasets",
      "corpusNote": "Each :law entity addresses its full text by sha256 in the named dataset. This repository stores ZERO bytes of legislative text -- see :quality/text-bytes-held-here in data/quality-report.edn.",
      "corpusShards": "[{\":bytes\":7973376,\":dataset\":\"jp.go.e-gov.elaws\",\":entities\":9536,\":path\":\"data/corpus/jp.go.e-gov.elaws/laws-000.edn\",\":sha256\":\"47987f2bf3be6ffea7726c06dedad2f320aec17dba3c71c9840f73c0646920f6\"},{\":bytes\":2361735,\":dataset\":\"jp.go.e-gov.elaws\",\":entities\":7793,\":path\":\"data/corpus/jp.go.e-gov.elaws/relations-000.edn\",\":sha256\":\"d31563ae9c5ce34c14ce9100c3ccbea31a5597b0f9d18c7e18af0c94955e3e51\"},{\":bytes\":7293517,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/laws-000.edn\",\":sha256\":\"9507fedeb3f9e45c6635d419f3fdafeec20fced6377e7a40a1d94acef3dee386\"},{\":bytes\":7011992,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/laws-001.edn\",\":sha256\":\"2345c55a1295d57aca44acf4773d01261cf4af9f20574f686c1e7a99dd860ee4\"},{\":bytes\":7113777,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/laws-002.edn\",\":sha256\":\"b6b9cddbec1b3b11f75f656c30043412503e1d93164c357c2359bfa3d913b83c\"},{\":bytes\":1504536,\":dataset\":\"eu.europa.eur-lex\",\":entities\":4237,\":path\":\"data/corpus/eu.europa.eur-lex/laws-003.edn\",\":sha256\":\"acb41e3030ca1a0f91e4f5f332e83c41edc832d2b873e8699703e15463d3d22b\"},{\":bytes\":4486132,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-000.edn\",\":sha256\":\"c673b56441784c106f54e8042e74b85873ecca129674f9e107515ec8cb5bb0de\"},{\":bytes\":4414089,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-001.edn\",\":sha256\":\"6902deaca2fa6c2f84888c8accc626f584dbc7b0d8873319cbf220945c30353d\"},{\":bytes\":4330502,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-002.edn\",\":sha256\":\"439509094a05e2fc0fb6534cf568c2e796c604ee30864967135ce55465992232\"},{\":bytes\":4330214,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-003.edn\",\":sha256\":\"eef523e172959f16216274074f679af8d67ea3755e4ecd338f090266b3c70b2f\"},{\":bytes\":4338538,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-004.edn\",\":sha256\":\"e9df38113930c8fc2e9b8392fe8fc085059860093ae5c86a651ad7e8ef32fd91\"},{\":bytes\":4338387,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-005.edn\",\":sha256\":\"576be343ea18b1bef6150dcc1931e7124a1aa65f8eddb0d35983174320da63ce\"},{\":bytes\":4343160,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-006.edn\",\":sha256\":\"dccb1f1919ea2a9996bf88b7f05acb4670a7ec6becf3e8eb1b67a3d5585952b5\"},{\":bytes\":4347177,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-007.edn\",\":sha256\":\"ec7930f333ca33dfd35a8f1d857873265fa39930543fbe29bf921b2d7bdfd537\"},{\":bytes\":4345857,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-008.edn\",\":sha256\":\"f1d19688146cf6de6a483e1eea8939ac75ceea22cdcdd65a27ff36da3035e224\"},{\":bytes\":4348513,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-009.edn\",\":sha256\":\"85af97cb6b349c5831638546b4cefb4473e7b5b41ed9d137f9d307e5c4b6497b\"},{\":bytes\":4356980,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-010.edn\",\":sha256\":\"55fb1cda5bc010bbd9a0d15de2eaada2cb0625e8574ea7bb619e264584a3a5cb\"},{\":bytes\":4363159,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-011.edn\",\":sha256\":\"5e42e473a606bcf2fa9df44570336e281712591f42a57efad6d18c2cd26f2b87\"},{\":bytes\":4360899,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-012.edn\",\":sha256\":\"69bc06db4f6504f536c49e386c7cf831ba08d5918e6e181f6b44730ac3934ae4\"},{\":bytes\":4352880,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-013.edn\",\":sha256\":\"b06ed3c3f10097bbb95e8d8c20f86312de7b2a833e8554d3c0b0131710ca2202\"},{\":bytes\":4357061,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-014.edn\",\":sha256\":\"062188390b9f52b909034d682e7c7a319c7d8dddb01863c4c0bcf34b573bebae\"},{\":bytes\":4367109,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-015.edn\",\":sha256\":\"ff0f34aab7fd6a7ae7d8870bff232c225414b48e02967ad953e98f27639b084f\"},{\":bytes\":4357975,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-016.edn\",\":sha256\":\"d3109307eda6b63e5915ca241348dfa140ebe985f4c4e701b44c2e593d4ee14d\"},{\":bytes\":4350626,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-017.edn\",\":sha256\":\"79402f4f2619a7496138887fc391e54c1d1c0a4b36a0dd5fb0d76c4b13d344a3\"},{\":bytes\":4389816,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-018.edn\",\":sha256\":\"e76b51c62493616364f72320e7ab2780c5dabee74a3ccf0c0bc5d7b762f7f78d\"},{\":bytes\":4391111,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-019.edn\",\":sha256\":\"10e9447773e39f952020a58acd5eaeb7b04053b072b7b8f170df6dbb5d2e4b63\"},{\":bytes\":4417013,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-020.edn\",\":sha256\":\"4767ecf852920746d5f6200e9cc45d0b68740884d715c3585aada9c2a6d6aa1b\"},{\":bytes\":4426416,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-021.edn\",\":sha256\":\"9fa91101b0876f14c699256e2a67ec64cc3492014bb344e2f3d378a4d7327dda\"},{\":bytes\":4423586,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-022.edn\",\":sha256\":\"b82ebc581dad9bfee69153ed7ea8c4a78e9e4696ed5643f7cd139b902d8d9e94\"},{\":bytes\":4399773,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-023.edn\",\":sha256\":\"9345ea0193f3202ddd75969fad0a89d94e5a40ec335b508425c7a7d32f2c82e5\"},{\":bytes\":4421599,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-024.edn\",\":sha256\":\"e8a4dfe905d14ef526c0f8fbcecb71e21f57abbe4fd51e355a76480778bc1ecb\"},{\":bytes\":4411043,\":dataset\":\"eu.europa.eur-lex\",\":entities\":20000,\":path\":\"data/corpus/eu.europa.eur-lex/relations-025.edn\",\":sha256\":\"ebae1ef547fa0a3f9af63429654acbf503fdbc619246fab009db3ac8d57fe182\"},{\":bytes\":919436,\":dataset\":\"eu.europa.eur-lex\",\":entities\":4077,\":path\":\"data/corpus/eu.europa.eur-lex/relations-026.edn\",\":sha256\":\"3bd2681a549a58cc53d2a9211150045c95a949c15e8c7399228f469fcf8fe556\"},{\":bytes\":2048807,\":dataset\":\"uk.gov.legislation\",\":entities\":3267,\":path\":\"data/corpus/uk.gov.legislation/laws-000.edn\",\":sha256\":\"12ea5a6b119d2d1a46972b9f9dd0cc3e43a2540da1e712391d8770f73a162954\"},{\":bytes\":5449668,\":dataset\":\"uk.gov.legislation\",\":entities\":20000,\":path\":\"data/corpus/uk.gov.legislation/relations-000.edn\",\":sha256\":\"a4b10033395fc9d7368e7ea69291db1511fe9f98b63461bd797c07b01e2736a5\"},{\":bytes\":5297867,\":dataset\":\"uk.gov.legislation\",\":entities\":20000,\":path\":\"data/corpus/uk.gov.legislation/relations-001.edn\",\":sha256\":\"9a7a01dec77af83661c1c0f9d1e559ca65fd90214ef651342c8a4a435a848ff3\"},{\":bytes\":5376793,\":dataset\":\"uk.gov.legislation\",\":entities\":20000,\":path\":\"data/corpus/uk.gov.legislation/relations-002.edn\",\":sha256\":\"d055d3b2d01ec84d1885be85cc0cdae0a3c6a706e7527fdf9033813c70e56ea7\"},{\":bytes\":5643169,\":dataset\":\"uk.gov.legislation\",\":entities\":20000,\":path\":\"data/corpus/uk.gov.legislation/relations-003.edn\",\":sha256\":\"8770263e2fe752fc3237f8d588b5c66e74f1e35d77c1705766d24e3bfa870a93\"},{\":bytes\":5936744,\":dataset\":\"uk.gov.legislation\",\":entities\":20000,\":path\":\"data/corpus/uk.gov.legislation/relations-004.edn\",\":sha256\":\"e8dd31e0a993a67dbfeede05df20d2d51484b3ea6745d99a11b86367892b1178\"},{\":bytes\":985052,\":dataset\":\"uk.gov.legislation\",\":entities\":3333,\":path\":\"data/corpus/uk.gov.legislation/relations-005.edn\",\":sha256\":\"95b8c85a151f82c3ba095a451dcad52a5acee3b9946e3b176318be6d8e2e3208\"},{\":bytes\":13767087,\":dataset\":\"gov.govinfo.bulkdata\",\":entities\":18154,\":path\":\"data/corpus/gov.govinfo.bulkdata/laws-000.edn\",\":sha256\":\"3b726270210cfd17aebc9d46cb17345f83805633b96db27454e017cd735705ad\"},{\":bytes\":3045530,\":dataset\":\"gov.govinfo.bulkdata\",\":entities\":11265,\":path\":\"data/corpus/gov.govinfo.bulkdata/relations-000.edn\",\":sha256\":\"ca29be1400b5f6cf74d18e322b19c9c104505c76d2e1dbca34a5564d52c4333d\"}]",
      "corpusSources": "[{\":dataset\":\"jp.go.e-gov.elaws\",\":jurisdiction\":\"JPN\",\":laws\":9536,\":laws-with-text\":9523,\":present?\":true,\":relation-kinds\":{\":law.rel/amends\":7793},\":relations\":7793,\":relations-resolved\":7793,\":source-id\":\"jp-egov\",\":text-bytes\":1229999063},{\":dataset\":\"eu.europa.eur-lex\",\":jurisdiction\":\"EU\",\":laws\":64237,\":laws-with-text\":1114,\":present?\":true,\":relation-kinds\":{\":law.rel/amends\":64219,\":law.rel/based-on\":403151,\":law.rel/completes\":3489,\":law.rel/corrects\":29314,\":law.rel/implicitly-repeals\":9505,\":law.rel/repeals\":14399},\":relations\":524077,\":relations-resolved\":280742,\":source-id\":\"eu-eurlex\",\":text-bytes\":227301155},{\":dataset\":\"uk.gov.legislation\",\":jurisdiction\":\"GBR\",\":laws\":3267,\":laws-with-text\":3267,\":present?\":true,\":relation-kinds\":{\":law.rel/amends\":55505,\":law.rel/cites\":47828},\":relations\":103333,\":relations-resolved\":70766,\":source-id\":\"uk-legislation\",\":text-bytes\":1594186594},{\":dataset\":\"gov.govinfo.bulkdata\",\":jurisdiction\":\"USA\",\":laws\":18154,\":laws-with-text\":18066,\":present?\":true,\":relation-kinds\":{\":law.rel/became-law\":104,\":law.rel/identical-measure\":3911,\":law.rel/related-measure\":7250},\":relations\":11265,\":relations-resolved\":11250,\":source-id\":\"us-govinfo\",\":text-bytes\":373702595}]",
      "corpusVersion": 1
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[0]",
      "bytes": 7973376,
      "dataset": "jp.go.e-gov.elaws",
      "entities": 9536,
      "path": "data/corpus/jp.go.e-gov.elaws/laws-000.edn",
      "sha256": "47987f2bf3be6ffea7726c06dedad2f320aec17dba3c71c9840f73c0646920f6"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[1]",
      "bytes": 2361735,
      "dataset": "jp.go.e-gov.elaws",
      "entities": 7793,
      "path": "data/corpus/jp.go.e-gov.elaws/relations-000.edn",
      "sha256": "d31563ae9c5ce34c14ce9100c3ccbea31a5597b0f9d18c7e18af0c94955e3e51"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[2]",
      "bytes": 7293517,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/laws-000.edn",
      "sha256": "9507fedeb3f9e45c6635d419f3fdafeec20fced6377e7a40a1d94acef3dee386"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[3]",
      "bytes": 7011992,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/laws-001.edn",
      "sha256": "2345c55a1295d57aca44acf4773d01261cf4af9f20574f686c1e7a99dd860ee4"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[4]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[4]",
      "bytes": 7113777,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/laws-002.edn",
      "sha256": "b6b9cddbec1b3b11f75f656c30043412503e1d93164c357c2359bfa3d913b83c"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[5]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[5]",
      "bytes": 1504536,
      "dataset": "eu.europa.eur-lex",
      "entities": 4237,
      "path": "data/corpus/eu.europa.eur-lex/laws-003.edn",
      "sha256": "acb41e3030ca1a0f91e4f5f332e83c41edc832d2b873e8699703e15463d3d22b"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[6]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[6]",
      "bytes": 4486132,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-000.edn",
      "sha256": "c673b56441784c106f54e8042e74b85873ecca129674f9e107515ec8cb5bb0de"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[7]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[7]",
      "bytes": 4414089,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-001.edn",
      "sha256": "6902deaca2fa6c2f84888c8accc626f584dbc7b0d8873319cbf220945c30353d"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[8]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[8]",
      "bytes": 4330502,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-002.edn",
      "sha256": "439509094a05e2fc0fb6534cf568c2e796c604ee30864967135ce55465992232"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[9]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[9]",
      "bytes": 4330214,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-003.edn",
      "sha256": "eef523e172959f16216274074f679af8d67ea3755e4ecd338f090266b3c70b2f"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[10]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[10]",
      "bytes": 4338538,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-004.edn",
      "sha256": "e9df38113930c8fc2e9b8392fe8fc085059860093ae5c86a651ad7e8ef32fd91"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[11]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[11]",
      "bytes": 4338387,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-005.edn",
      "sha256": "576be343ea18b1bef6150dcc1931e7124a1aa65f8eddb0d35983174320da63ce"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[12]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[12]",
      "bytes": 4343160,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-006.edn",
      "sha256": "dccb1f1919ea2a9996bf88b7f05acb4670a7ec6becf3e8eb1b67a3d5585952b5"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[13]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[13]",
      "bytes": 4347177,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-007.edn",
      "sha256": "ec7930f333ca33dfd35a8f1d857873265fa39930543fbe29bf921b2d7bdfd537"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[14]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[14]",
      "bytes": 4345857,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-008.edn",
      "sha256": "f1d19688146cf6de6a483e1eea8939ac75ceea22cdcdd65a27ff36da3035e224"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[15]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[15]",
      "bytes": 4348513,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-009.edn",
      "sha256": "85af97cb6b349c5831638546b4cefb4473e7b5b41ed9d137f9d307e5c4b6497b"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[16]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[16]",
      "bytes": 4356980,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-010.edn",
      "sha256": "55fb1cda5bc010bbd9a0d15de2eaada2cb0625e8574ea7bb619e264584a3a5cb"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[17]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[17]",
      "bytes": 4363159,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-011.edn",
      "sha256": "5e42e473a606bcf2fa9df44570336e281712591f42a57efad6d18c2cd26f2b87"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[18]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[18]",
      "bytes": 4360899,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-012.edn",
      "sha256": "69bc06db4f6504f536c49e386c7cf831ba08d5918e6e181f6b44730ac3934ae4"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[19]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[19]",
      "bytes": 4352880,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-013.edn",
      "sha256": "b06ed3c3f10097bbb95e8d8c20f86312de7b2a833e8554d3c0b0131710ca2202"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[20]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[20]",
      "bytes": 4357061,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-014.edn",
      "sha256": "062188390b9f52b909034d682e7c7a319c7d8dddb01863c4c0bcf34b573bebae"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[21]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[21]",
      "bytes": 4367109,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-015.edn",
      "sha256": "ff0f34aab7fd6a7ae7d8870bff232c225414b48e02967ad953e98f27639b084f"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[22]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[22]",
      "bytes": 4357975,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-016.edn",
      "sha256": "d3109307eda6b63e5915ca241348dfa140ebe985f4c4e701b44c2e593d4ee14d"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[23]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[23]",
      "bytes": 4350626,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-017.edn",
      "sha256": "79402f4f2619a7496138887fc391e54c1d1c0a4b36a0dd5fb0d76c4b13d344a3"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[24]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[24]",
      "bytes": 4389816,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-018.edn",
      "sha256": "e76b51c62493616364f72320e7ab2780c5dabee74a3ccf0c0bc5d7b762f7f78d"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[25]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[25]",
      "bytes": 4391111,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-019.edn",
      "sha256": "10e9447773e39f952020a58acd5eaeb7b04053b072b7b8f170df6dbb5d2e4b63"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[26]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[26]",
      "bytes": 4417013,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-020.edn",
      "sha256": "4767ecf852920746d5f6200e9cc45d0b68740884d715c3585aada9c2a6d6aa1b"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[27]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[27]",
      "bytes": 4426416,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-021.edn",
      "sha256": "9fa91101b0876f14c699256e2a67ec64cc3492014bb344e2f3d378a4d7327dda"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[28]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[28]",
      "bytes": 4423586,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-022.edn",
      "sha256": "b82ebc581dad9bfee69153ed7ea8c4a78e9e4696ed5643f7cd139b902d8d9e94"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[29]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[29]",
      "bytes": 4399773,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-023.edn",
      "sha256": "9345ea0193f3202ddd75969fad0a89d94e5a40ec335b508425c7a7d32f2c82e5"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[30]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[30]",
      "bytes": 4421599,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-024.edn",
      "sha256": "e8a4dfe905d14ef526c0f8fbcecb71e21f57abbe4fd51e355a76480778bc1ecb"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[31]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[31]",
      "bytes": 4411043,
      "dataset": "eu.europa.eur-lex",
      "entities": 20000,
      "path": "data/corpus/eu.europa.eur-lex/relations-025.edn",
      "sha256": "ebae1ef547fa0a3f9af63429654acbf503fdbc619246fab009db3ac8d57fe182"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[32]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[32]",
      "bytes": 919436,
      "dataset": "eu.europa.eur-lex",
      "entities": 4077,
      "path": "data/corpus/eu.europa.eur-lex/relations-026.edn",
      "sha256": "3bd2681a549a58cc53d2a9211150045c95a949c15e8c7399228f469fcf8fe556"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[33]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[33]",
      "bytes": 2048807,
      "dataset": "uk.gov.legislation",
      "entities": 3267,
      "path": "data/corpus/uk.gov.legislation/laws-000.edn",
      "sha256": "12ea5a6b119d2d1a46972b9f9dd0cc3e43a2540da1e712391d8770f73a162954"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[34]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[34]",
      "bytes": 5449668,
      "dataset": "uk.gov.legislation",
      "entities": 20000,
      "path": "data/corpus/uk.gov.legislation/relations-000.edn",
      "sha256": "a4b10033395fc9d7368e7ea69291db1511fe9f98b63461bd797c07b01e2736a5"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[35]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[35]",
      "bytes": 5297867,
      "dataset": "uk.gov.legislation",
      "entities": 20000,
      "path": "data/corpus/uk.gov.legislation/relations-001.edn",
      "sha256": "9a7a01dec77af83661c1c0f9d1e559ca65fd90214ef651342c8a4a435a848ff3"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[36]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[36]",
      "bytes": 5376793,
      "dataset": "uk.gov.legislation",
      "entities": 20000,
      "path": "data/corpus/uk.gov.legislation/relations-002.edn",
      "sha256": "d055d3b2d01ec84d1885be85cc0cdae0a3c6a706e7527fdf9033813c70e56ea7"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[37]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[37]",
      "bytes": 5643169,
      "dataset": "uk.gov.legislation",
      "entities": 20000,
      "path": "data/corpus/uk.gov.legislation/relations-003.edn",
      "sha256": "8770263e2fe752fc3237f8d588b5c66e74f1e35d77c1705766d24e3bfa870a93"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[38]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[38]",
      "bytes": 5936744,
      "dataset": "uk.gov.legislation",
      "entities": 20000,
      "path": "data/corpus/uk.gov.legislation/relations-004.edn",
      "sha256": "e8dd31e0a993a67dbfeede05df20d2d51484b3ea6745d99a11b86367892b1178"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[39]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[39]",
      "bytes": 985052,
      "dataset": "uk.gov.legislation",
      "entities": 3333,
      "path": "data/corpus/uk.gov.legislation/relations-005.edn",
      "sha256": "95b8c85a151f82c3ba095a451dcad52a5acee3b9946e3b176318be6d8e2e3208"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[40]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[40]",
      "bytes": 13767087,
      "dataset": "gov.govinfo.bulkdata",
      "entities": 18154,
      "path": "data/corpus/gov.govinfo.bulkdata/laws-000.edn",
      "sha256": "3b726270210cfd17aebc9d46cb17345f83805633b96db27454e017cd735705ad"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusShardsItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[41]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/shards[41]",
      "bytes": 3045530,
      "dataset": "gov.govinfo.bulkdata",
      "entities": 11265,
      "path": "data/corpus/gov.govinfo.bulkdata/relations-000.edn",
      "sha256": "ca29be1400b5f6cf74d18e322b19c9c104505c76d2e1dbca34a5564d52c4333d"
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/sources[0]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/sources[0]",
      "dataset": "jp.go.e-gov.elaws",
      "jurisdiction": "JPN",
      "laws": 9536,
      "lawsWithText": 9523,
      "present": true,
      "relationKinds": "{\":law.rel/amends\":7793}",
      "relations": 7793,
      "relationsResolved": 7793,
      "sourceId": "jp-egov",
      "textBytes": 1229999063
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/sources[1]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/sources[1]",
      "dataset": "eu.europa.eur-lex",
      "jurisdiction": "EU",
      "laws": 64237,
      "lawsWithText": 1114,
      "present": true,
      "relationKinds": "{\":law.rel/amends\":64219,\":law.rel/based-on\":403151,\":law.rel/completes\":3489,\":law.rel/corrects\":29314,\":law.rel/implicitly-repeals\":9505,\":law.rel/repeals\":14399}",
      "relations": 524077,
      "relationsResolved": 280742,
      "sourceId": "eu-eurlex",
      "textBytes": 227301155
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/sources[2]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/sources[2]",
      "dataset": "uk.gov.legislation",
      "jurisdiction": "GBR",
      "laws": 3267,
      "lawsWithText": 3267,
      "present": true,
      "relationKinds": "{\":law.rel/amends\":55505,\":law.rel/cites\":47828}",
      "relations": 103333,
      "relationsResolved": 70766,
      "sourceId": "uk-legislation",
      "textBytes": 1594186594
    }
  },
  {
    "objectApiName": "CorpusManifestCorpusSourcesItem",
    "record": {
      "recordId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/sources[3]",
      "artifactId": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn",
      "title": "cloud-itonami/app-itonami-global-legislation-datoms::data/corpus/manifest.edn#:corpus/sources[3]",
      "dataset": "gov.govinfo.bulkdata",
      "jurisdiction": "USA",
      "laws": 18154,
      "lawsWithText": 18066,
      "present": true,
      "relationKinds": "{\":law.rel/became-law\":104,\":law.rel/identical-measure\":3911,\":law.rel/related-measure\":7250}",
      "relations": 11265,
      "relationsResolved": 11250,
      "sourceId": "us-govinfo",
      "textBytes": 373702595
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
          "name": "built-from",
          "ns": "corpus"
        },
        {
          "$edn": "kw",
          "name": "locked-datalad-source-datasets"
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "note",
          "ns": "corpus"
        },
        "Each :law entity addresses its full text by sha256 in the named dataset. This repository stores ZERO bytes of legislative text -- see :quality/text-bytes-held-here in data/quality-report.edn."
      ],
      [
        {
          "$edn": "kw",
          "name": "shards",
          "ns": "corpus"
        },
        {
          "$edn": "vec",
          "items": [
            {
              "$edn": "map",
              "entries": [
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
                    "name": "dataset"
                  },
                  "jp.go.e-gov.elaws"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entities"
                  },
                  9536
                ],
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  2361735
                ],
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
                    "name": "entities"
                  },
                  7793
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/jp.go.e-gov.elaws/relations-000.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "d31563ae9c5ce34c14ce9100c3ccbea31a5597b0f9d18c7e18af0c94955e3e51"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "dataset"
                  },
                  "eu.europa.eur-lex"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entities"
                  },
                  20000
                ],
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "dataset"
                  },
                  "eu.europa.eur-lex"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entities"
                  },
                  20000
                ],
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "dataset"
                  },
                  "eu.europa.eur-lex"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entities"
                  },
                  20000
                ],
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "dataset"
                  },
                  "eu.europa.eur-lex"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entities"
                  },
                  4237
                ],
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4486132
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-000.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "c673b56441784c106f54e8042e74b85873ecca129674f9e107515ec8cb5bb0de"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4414089
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-001.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "6902deaca2fa6c2f84888c8accc626f584dbc7b0d8873319cbf220945c30353d"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4330502
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-002.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "439509094a05e2fc0fb6534cf568c2e796c604ee30864967135ce55465992232"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4330214
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-003.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "eef523e172959f16216274074f679af8d67ea3755e4ecd338f090266b3c70b2f"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4338538
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-004.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "e9df38113930c8fc2e9b8392fe8fc085059860093ae5c86a651ad7e8ef32fd91"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4338387
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-005.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "576be343ea18b1bef6150dcc1931e7124a1aa65f8eddb0d35983174320da63ce"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4343160
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-006.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "dccb1f1919ea2a9996bf88b7f05acb4670a7ec6becf3e8eb1b67a3d5585952b5"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4347177
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-007.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "ec7930f333ca33dfd35a8f1d857873265fa39930543fbe29bf921b2d7bdfd537"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4345857
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-008.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "f1d19688146cf6de6a483e1eea8939ac75ceea22cdcdd65a27ff36da3035e224"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4348513
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-009.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "85af97cb6b349c5831638546b4cefb4473e7b5b41ed9d137f9d307e5c4b6497b"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4356980
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-010.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "55fb1cda5bc010bbd9a0d15de2eaada2cb0625e8574ea7bb619e264584a3a5cb"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4363159
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-011.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "5e42e473a606bcf2fa9df44570336e281712591f42a57efad6d18c2cd26f2b87"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4360899
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-012.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "69bc06db4f6504f536c49e386c7cf831ba08d5918e6e181f6b44730ac3934ae4"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4352880
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-013.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "b06ed3c3f10097bbb95e8d8c20f86312de7b2a833e8554d3c0b0131710ca2202"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4357061
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-014.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "062188390b9f52b909034d682e7c7a319c7d8dddb01863c4c0bcf34b573bebae"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4367109
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-015.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "ff0f34aab7fd6a7ae7d8870bff232c225414b48e02967ad953e98f27639b084f"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4357975
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-016.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "d3109307eda6b63e5915ca241348dfa140ebe985f4c4e701b44c2e593d4ee14d"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4350626
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-017.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "79402f4f2619a7496138887fc391e54c1d1c0a4b36a0dd5fb0d76c4b13d344a3"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4389816
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-018.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "e76b51c62493616364f72320e7ab2780c5dabee74a3ccf0c0bc5d7b762f7f78d"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4391111
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-019.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "10e9447773e39f952020a58acd5eaeb7b04053b072b7b8f170df6dbb5d2e4b63"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4417013
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-020.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "4767ecf852920746d5f6200e9cc45d0b68740884d715c3585aada9c2a6d6aa1b"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4426416
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-021.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "9fa91101b0876f14c699256e2a67ec64cc3492014bb344e2f3d378a4d7327dda"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4423586
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-022.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "b82ebc581dad9bfee69153ed7ea8c4a78e9e4696ed5643f7cd139b902d8d9e94"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4399773
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-023.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "9345ea0193f3202ddd75969fad0a89d94e5a40ec335b508425c7a7d32f2c82e5"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4421599
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-024.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "e8a4dfe905d14ef526c0f8fbcecb71e21f57abbe4fd51e355a76480778bc1ecb"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  4411043
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-025.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "ebae1ef547fa0a3f9af63429654acbf503fdbc619246fab009db3ac8d57fe182"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  919436
                ],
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
                    "name": "entities"
                  },
                  4077
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/eu.europa.eur-lex/relations-026.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "3bd2681a549a58cc53d2a9211150045c95a949c15e8c7399228f469fcf8fe556"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "dataset"
                  },
                  "uk.gov.legislation"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entities"
                  },
                  3267
                ],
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  5449668
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/uk.gov.legislation/relations-000.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "a4b10033395fc9d7368e7ea69291db1511fe9f98b63461bd797c07b01e2736a5"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  5297867
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/uk.gov.legislation/relations-001.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "9a7a01dec77af83661c1c0f9d1e559ca65fd90214ef651342c8a4a435a848ff3"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  5376793
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/uk.gov.legislation/relations-002.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "d055d3b2d01ec84d1885be85cc0cdae0a3c6a706e7527fdf9033813c70e56ea7"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  5643169
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/uk.gov.legislation/relations-003.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "8770263e2fe752fc3237f8d588b5c66e74f1e35d77c1705766d24e3bfa870a93"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  5936744
                ],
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
                    "name": "entities"
                  },
                  20000
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/uk.gov.legislation/relations-004.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "e8dd31e0a993a67dbfeede05df20d2d51484b3ea6745d99a11b86367892b1178"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  985052
                ],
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
                    "name": "entities"
                  },
                  3333
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/uk.gov.legislation/relations-005.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "95b8c85a151f82c3ba095a451dcad52a5acee3b9946e3b176318be6d8e2e3208"
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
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
                    "name": "dataset"
                  },
                  "gov.govinfo.bulkdata"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "entities"
                  },
                  18154
                ],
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
                ]
              ]
            },
            {
              "$edn": "map",
              "entries": [
                [
                  {
                    "$edn": "kw",
                    "name": "bytes"
                  },
                  3045530
                ],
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
                    "name": "entities"
                  },
                  11265
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "path"
                  },
                  "data/corpus/gov.govinfo.bulkdata/relations-000.edn"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "sha256"
                  },
                  "ca29be1400b5f6cf74d18e322b19c9c104505c76d2e1dbca34a5564d52c4333d"
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "sources",
          "ns": "corpus"
        },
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
                    "name": "laws"
                  },
                  9536
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "laws-with-text"
                  },
                  9523
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "present?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "relation-kinds"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "amends",
                          "ns": "law.rel"
                        },
                        7793
                      ]
                    ],
                    "defaultNs": "law.rel"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "relations"
                  },
                  7793
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "relations-resolved"
                  },
                  7793
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "source-id"
                  },
                  "jp-egov"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "text-bytes"
                  },
                  1229999063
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
                    "name": "laws"
                  },
                  64237
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "laws-with-text"
                  },
                  1114
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "present?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "relation-kinds"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "amends",
                          "ns": "law.rel"
                        },
                        64219
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "based-on",
                          "ns": "law.rel"
                        },
                        403151
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "completes",
                          "ns": "law.rel"
                        },
                        3489
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "corrects",
                          "ns": "law.rel"
                        },
                        29314
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "implicitly-repeals",
                          "ns": "law.rel"
                        },
                        9505
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "repeals",
                          "ns": "law.rel"
                        },
                        14399
                      ]
                    ],
                    "defaultNs": "law.rel"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "relations"
                  },
                  524077
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "relations-resolved"
                  },
                  280742
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "source-id"
                  },
                  "eu-eurlex"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "text-bytes"
                  },
                  227301155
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
                    "name": "laws"
                  },
                  3267
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "laws-with-text"
                  },
                  3267
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "present?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "relation-kinds"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "amends",
                          "ns": "law.rel"
                        },
                        55505
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "cites",
                          "ns": "law.rel"
                        },
                        47828
                      ]
                    ],
                    "defaultNs": "law.rel"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "relations"
                  },
                  103333
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "relations-resolved"
                  },
                  70766
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "source-id"
                  },
                  "uk-legislation"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "text-bytes"
                  },
                  1594186594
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
                    "name": "laws"
                  },
                  18154
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "laws-with-text"
                  },
                  18066
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "present?"
                  },
                  true
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "relation-kinds"
                  },
                  {
                    "$edn": "map",
                    "entries": [
                      [
                        {
                          "$edn": "kw",
                          "name": "became-law",
                          "ns": "law.rel"
                        },
                        104
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "identical-measure",
                          "ns": "law.rel"
                        },
                        3911
                      ],
                      [
                        {
                          "$edn": "kw",
                          "name": "related-measure",
                          "ns": "law.rel"
                        },
                        7250
                      ]
                    ],
                    "defaultNs": "law.rel"
                  }
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "relations"
                  },
                  11265
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "relations-resolved"
                  },
                  11250
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "source-id"
                  },
                  "us-govinfo"
                ],
                [
                  {
                    "$edn": "kw",
                    "name": "text-bytes"
                  },
                  373702595
                ]
              ]
            }
          ]
        }
      ],
      [
        {
          "$edn": "kw",
          "name": "version",
          "ns": "corpus"
        },
        1
      ]
    ],
    "defaultNs": "corpus"
  }
] as const;
