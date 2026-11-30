#!/usr/bin/env nbb
;; Bounded SQL-subset reader over the committed catalog projection.
;;
;; Reads data only. It never writes, transacts, uploads, pins or fetches.
;;
;; Accepted grammar (and nothing else):
;;   SELECT c1, c2 FROM <view> [WHERE c = 'v' [AND c2 = 'v2']] [LIMIT n]
;; <view> is one of the four fixed tables below; columns are the fixed
;; column set of that table, or *. WHERE holds equality tests on string
;; constants only, joined by AND. This is NOT full SQL; responses carry
;; no claim of compatibility.
;;
;; Bounds: query <= 2048 chars, LIMIT 1..200 (default 100 rows).
;; Anything over is rejected, never silently truncated.
(ns adapters.sql
  (:require [clojure.string :as string]))

(def max-query-chars 2048)
(def default-limit 100)
(def max-limit 200)

(def views
  {"sources"
   {:type :legal-source
    :cols ["id" "name" "jurisdiction" "jurisdiction-kind" "family" "license"
           "license-tier" "status" "wave" "url" "dataset" "sensor"]}
   "legislatures"
   {:type :legislature
    :cols ["id" "jurisdiction" "name" "official-url" "wikidata" "last-verified"]}
   "courts"
   {:type :court
    :cols ["id" "jurisdiction" "name" "official-url" "wikidata" "last-verified"]}
   "jurisdictions"
   {:type :jurisdiction
    :cols ["code" "name" "kind"]}})

(defn- fail [reason query]
  (throw (ex-info (str "sql-subset rejected: " reason) {:display/error reason :query query})))

(defn vstr
  "Printed form used for constant matching and display."
  [v]
  (cond (keyword? v) (if-let [ns* (namespace v)] (str ns* "/" (name v)) (name v))
        (string? v) v
        (nil? v) ""
        :else (pr-str v)))

(def ^:private forbidden
  #"(?i)\b(insert|update|delete|drop|create|alter|truncate|grant|revoke|union|join|into|values|like|or|not|null|is|in|between|exists|case|when|then|else|end|as|distinct|group\s+by|having|order\s+by|offset)\b")

(defn- strip-strings [s]
  (string/replace s #"'[^']*'" "''"))

(defn- col-attr [view col query]
  (let [cols (get-in views [view :cols])]
    (when-not (contains? (set cols) col)
      (fail (str "unknown column for " view ": " col) query))
    (keyword (name (get-in views [view :type])) col)))

(defn parse
  "Parses a SQL-subset query into {:view :cols [...] :filters [[attr const]] :limit n}."
  [query]
  (when (> (count query) max-query-chars) (fail "query exceeds 2048 characters" query))
  (let [bare (strip-strings query)]
    (when (re-find #";" bare) (fail "statement separator is not part of the subset" query))
    (when (re-find #"--|/\*|\*/" bare) (fail "comments are not part of the subset" query))
    (when (re-find forbidden bare) (fail "keyword outside the subset" query))
    (when (re-find #"[\(\)]" bare) (fail "parentheses are not part of the subset" query))
    (when (re-find #"\"" bare) (fail "double quotes are not part of the subset; use single quotes" query)))
  (let [m (re-matches #"(?is)^\s*SELECT\s+(.+?)\s+FROM\s+([A-Za-z_][\w-]*)\s*(?:WHERE\s+([\s\S]+?))?\s*(?:LIMIT\s+(\d+))?\s*$"
                      (string/trim query))]
    (when-not m (fail "malformed SELECT ... FROM ... [WHERE ...] [LIMIT n]" query))
    (let [[_ cols view where lim] m]
      (when-not (contains? views view)
        (fail (str "unknown view (sources|legislatures|courts|jurisdictions): " view) query))
      (let [col-names (map string/trim (string/split (string/trim cols) #","))
            _ (when (empty? col-names) (fail "empty SELECT list" query))
            star? (= ["*"] col-names)
            _ (doseq [c col-names]
                (when-not (or star? (re-matches #"^[A-Za-z_][\w-]*$" c))
                  (fail (str "bad column name: " c) query))
                (when-not (or star? (contains? (set (get-in views [view :cols])) c))
                  (fail (str "unknown column for " view ": " c) query)))
            filters (if (nil? where)
                      []
                      ;; Only a separator followed by balanced quotes is
                      ;; outside a literal. Each part still has to match col = 'value'.
                      (let [parts (string/split where #"(?i)\s+AND\s+(?=(?:[^']*'[^']*')*[^']*$)" -1)]
                        (mapv (fn [p]
                                (let [cm (re-matches #"^\s*([A-Za-z_][\w-]*)\s*=\s*'([^']*)'\s*$" p)]
                                  (when-not cm
                                    (fail (str "WHERE holds col = 'value' joined by AND only: " p) query))
                                  [(col-attr view (nth cm 1) query) (nth cm 2)]))
                              parts)))
            limit (if lim (js/parseInt lim 10) default-limit)]
        (when (or (< limit 1) (> limit max-limit))
          (fail "LIMIT must be 1..200" query))
        {:view view
         :cols (if star? (get-in views [view :cols]) (vec col-names))
         :filters filters
         :limit limit}))))

(defn run
  "Runs a parsed query over a vector of entity maps."
  [{:keys [view cols filters limit]} entities]
  (let [tns (name (get-in views [view :type]))
        attrs (mapv #(keyword tns %) cols)
        of-type? (fn [e] (boolean (some #(= (namespace %) tns) (keys e))))
        match? (fn [e]
                 (and (of-type? e)
                      (every? (fn [[a c]] (= (vstr (get e a)) c)) filters)))
        rows (into [] (comp (filter match?)
                            (map (fn [e] (mapv #(vstr (get e %)) attrs))))
                       entities)
        capped (vec (take limit rows))]
    {:cols cols :rows capped :limited limit :truncated (> (count rows) limit)}))
