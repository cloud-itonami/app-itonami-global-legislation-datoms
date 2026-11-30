#!/usr/bin/env nbb
;; Displays catalog rows through the bounded SPARQL-subset or SQL-subset.
;;
;;   nbb bin/query-display.cljc sparql 'SELECT ?id ?name WHERE { ?e <ls:wave> "wave/w1" }'
;;   nbb bin/query-display.cljc sql "SELECT id, name FROM sources WHERE jurisdiction = 'JPN'"
;;
;; Run from the repository root. Reads data/datascript-tx.edn only.
;; Prints a TSV table (header + rows), or true/false for ASK.
;; Exit 0 = displayed, 1 = rejected query, 2 = input unreadable.
(ns query-display
  (:require [clojure.edn :as edn]
            [clojure.string :as string]
            [adapters.sparql :as sparql]
            [adapters.sql :as sql]))

(def fs (js/require "fs"))

(defn- load-catalog []
  (try
    (edn/read-string (.toString (.readFileSync fs "data/datascript-tx.edn")))
    (catch :default _
      (binding [*out* *err*]
        (println "REFUSED -- cannot read data/datascript-tx.edn"))
      (set! (.-exitCode js/process) 2)
      nil)))

(let [[mode & rest-args] *command-line-args*
      query (string/join " " rest-args)]
  (when-not (contains? #{"sparql" "sql"} mode)
    (binding [*out* *err*]
      (println "usage: nbb bin/query-display.cljc (sparql|sql) <query>"))
    (set! (.-exitCode js/process) 1))
  (when (contains? #{"sparql" "sql"} mode)
    (when-let [entities (load-catalog)]
      (try
        (if (= mode "sparql")
          (let [parsed (sparql/parse query)
                res (sparql/run parsed entities)]
            (if (= (:kind parsed) :ask)
              (println (str (:ask res)))
              (do (println (string/join "\t" (:vars res)))
                  (doseq [r (:rows res)] (println (string/join "\t" r)))
                  (when (:truncated res)
                    (binding [*out* *err*]
                      (println (str "note: capped at LIMIT " (:limited res))))))))
          (let [parsed (sql/parse query)
                res (sql/run parsed entities)]
            (println (string/join "\t" (:cols res)))
            (doseq [r (:rows res)] (println (string/join "\t" r)))
            (when (:truncated res)
              (binding [*out* *err*]
                (println (str "note: capped at LIMIT " (:limited res)))))))
        (catch :default e
          (binding [*out* *err*]
            (println (str "REJECTED -- " (ex-message e))))
          (set! (.-exitCode js/process) 1))))))
