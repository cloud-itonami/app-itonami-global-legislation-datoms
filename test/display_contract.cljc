#!/usr/bin/env nbb
;; Contract for the read-only display surfaces (adapters.sparql/adapters.sql).
;; Run from the repository root:  nbb test/display_contract.cljc
;; Exit 0 = holds, 1 = violated, 2 = refused (catalog unreadable).
;;
;; Catalog only (data/datascript-tx.edn). The corpus (95k laws) is out of
;; scope for this surface and is never loaded here.
(ns display-contract
  (:require [clojure.edn :as edn]
            [adapters.sparql :as sparql]
            [adapters.sql :as sql]))

(def fs (js/require "fs"))
(def problems (atom []))
(defn check [name cond*]
  (when-not cond* (swap! problems conj name)))
(defn throws? [f]
  (try (f) false (catch :default _ true)))

(let [entities (try
                 (edn/read-string (.toString (.readFileSync fs "data/datascript-tx.edn")))
                 (catch :default _
                   (println "REFUSED -- cannot read data/datascript-tx.edn")
                   (set! (.-exitCode js/process) 2)
                   nil))]
  (when entities
    ;; ── SPARQL happy paths ────────────────────────────────────────────
    (let [res (sparql/run (sparql/parse "SELECT ?id ?name WHERE { ?e <ls:id> ?id . ?e <ls:name> ?name . ?e <ls:wave> \"wave/w1\" }") entities)]
      (check "sparql wave-1 returns rows" (>= (count (:rows res)) 5))
      (check "sparql vars echoed" (= ["id" "name"] (:vars res)))
      (check "sparql default cap" (<= (count (:rows res)) 100)))
    (let [res (sparql/run (sparql/parse "SELECT ?id WHERE { ?e <ls:jurisdiction> \"JPN\" . ?e <ls:id> ?id }") entities)]
      (check "sparql JPN filter returns rows" (>= (count (:rows res)) 1))
      (check "sparql JPN rows are single-column" (every? #(= 1 (count %)) (:rows res))))
    (let [res (sparql/run (sparql/parse "ASK { ?e <ls:id> \"jp-egov\" }") entities)]
      (check "sparql ASK true" (true? (:ask res))))
    (let [res (sparql/run (sparql/parse "ASK WHERE { ?e <ls:id> \"no-such-source\" }") entities)]
      (check "sparql ASK false" (false? (:ask res))))
    (let [fixtures [{:legal-source/id "first" :legal-source/name "different"}
                    {:legal-source/id "equal" :legal-source/name "equal"}
                    {:legal-source/id "missing"}]
          query (sparql/parse "SELECT ?v WHERE { ?e <ls:id> ?v . ?e <ls:name> ?v }")]
      (check "sparql ASK with missing predicate is false"
             (false? (:ask (sparql/run (sparql/parse "ASK { ?e <ls:name> ?name }")
                                       [(last fixtures)]))))
      (check "sparql repeated variable with differing values yields no rows"
             (empty? (:rows (sparql/run query [(first fixtures)]))))
      (check "sparql repeated variable with equal values yields one row"
             (= [["equal"]] (:rows (sparql/run query fixtures)))))
    (let [res (sparql/run (sparql/parse "SELECT ?id WHERE { ?e <ls:id> ?id . ?e <ls:license-tier> \"tier/a\" } LIMIT 3") entities)]
      (check "sparql LIMIT honored" (= 3 (count (:rows res))))
      (check "sparql truncation flagged" (true? (:truncated res))))
    ;; ── SPARQL rejections ─────────────────────────────────────────────
    (doseq [[name q] {"insert" "INSERT DATA { ?e <ls:id> \"x\" }"
                      "service" "SELECT ?id WHERE { SERVICE <http://x> { ?e <ls:id> ?id } }"
                      "union" "SELECT ?id WHERE { ?e <ls:id> ?id } UNION { ?e <ls:name> ?id }"
                      "optional" "SELECT ?id WHERE { ?e <ls:id> ?id . OPTIONAL { ?e <ls:name> ?id } }"
                      "filter" "SELECT ?id WHERE { ?e <ls:id> ?id . FILTER(?id != \"x\") }"
                      "unknown-prefix" "SELECT ?id WHERE { ?e <xx:id> ?id }"
                      "unknown-predicate" "SELECT ?id WHERE { ?e <ls:nope> ?id }"
                      "unbound-var" "SELECT ?missing WHERE { ?e <ls:id> ?id }"
                      "two-subjects" "SELECT ?id WHERE { ?e <ls:id> ?id . ?f <ls:name> ?id }"
                      "subject-as-object" "ASK { ?e <ls:id> ?e }"
                      "nine-patterns" (str "SELECT ?id WHERE { "
                                           (apply str (repeat 9 "?e <ls:id> ?id . ")) "}")
                      "limit-201" "SELECT ?id WHERE { ?e <ls:id> ?id } LIMIT 201"
                      "limit-0" "SELECT ?id WHERE { ?e <ls:id> ?id } LIMIT 0"
                      "ask-with-limit" "ASK { ?e <ls:id> ?id } LIMIT 1"
                      "semicolon" "SELECT ?id WHERE { ?e <ls:id> ?id }; DELETE WHERE { ?s ?p ?o }"
                      "too-long" (str "SELECT ?id WHERE { ?e <ls:id> \""
                                      (apply str (repeat 2100 "x")) "\" }")}]
      (check (str "sparql rejects " name) (throws? #(sparql/parse q))))
    ;; ── SQL happy paths ───────────────────────────────────────────────
    (let [res (sql/run (sql/parse "SELECT id, name FROM sources WHERE jurisdiction = 'JPN'") entities)]
      (check "sql JPN sources return rows" (>= (count (:rows res)) 1))
      (check "sql cols echoed" (= ["id" "name"] (:cols res))))
    (let [fixtures [{:legal-source/id "jp" :legal-source/name "Research and Development"
                     :legal-source/jurisdiction "JPN"}
                    {:legal-source/id "us" :legal-source/name "Research and Development"
                     :legal-source/jurisdiction "USA"}
                    {:legal-source/id "other" :legal-source/name "Research"
                     :legal-source/jurisdiction "JPN"}]
          query "SELECT id FROM sources WHERE name = 'Research and Development'"]
      (check "sql quoted AND is part of the literal"
             (= [["jp"] ["us"]] (:rows (sql/run (sql/parse query) fixtures))))
      (check "sql unquoted AND conjoins both conditions"
             (= [["jp"]] (:rows (sql/run (sql/parse (str query " AND jurisdiction = 'JPN'")) fixtures)))))
    (let [res (sql/run (sql/parse "SELECT * FROM jurisdictions LIMIT 2") entities)]
      (check "sql star expands" (= ["code" "name" "kind"] (:cols res)))
      (check "sql LIMIT honored" (= 2 (count (:rows res)))))
    (let [res (sql/run (sql/parse "SELECT id FROM courts") entities)]
      (check "sql default cap" (= 100 (count (:rows res))))
      (check "sql truncation flagged" (true? (:truncated res))))
    ;; ── SQL rejections ────────────────────────────────────────────────
    (doseq [[name q] {"unknown-view" "SELECT id FROM planets"
                      "unknown-column-in-where" "SELECT name FROM legislatures WHERE kind = 'x'"
                      "unknown-column" "SELECT nope FROM sources"
                      "or" "SELECT id FROM sources WHERE jurisdiction = 'JPN' OR family = 'x'"
                      "semicolon" "SELECT id FROM sources; DELETE FROM sources"
                      "limit-500" "SELECT id FROM sources LIMIT 500"
                      "double-quotes" "SELECT id FROM sources WHERE jurisdiction = \"JPN\""
                      "join" "SELECT id FROM sources, legislatures"
                      "like" "SELECT id FROM sources WHERE name LIKE '%Code%'"
                      "parens" "SELECT (id) FROM sources"}]
      (check (str "sql rejects " name) (throws? #(sql/parse q))))
    ;; ── verdict ───────────────────────────────────────────────────────
    (if (seq @problems)
      (do (binding [*out* *err*]
            (println (str "FAIL -- " (count @problems) " problem(s):"))
            (doseq [p @problems] (println (str "  - " p))))
          (set! (.-exitCode js/process) 1))
      (println (str "OK -- display contract holds (" (count entities) " catalog entities)")))))
