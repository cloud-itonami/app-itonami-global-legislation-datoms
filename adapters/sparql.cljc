#!/usr/bin/env nbb
;; Bounded SPARQL-subset reader over the committed catalog projection.
;;
;; Reads data only. It never writes, transacts, uploads, pins or fetches.
;;
;; Accepted grammar (and nothing else):
;;   SELECT ?a ?b WHERE { ?e <p:attr> ?a . ?e <q:attr2> ?b . ?e <r:attr3> "const" . } [LIMIT n]
;;   ASK [WHERE] { <same triple patterns> }
;; Every selected variable must be bound by a pattern; unbound selects are
;; rejected rather than returned empty.
;; A query is one basic graph pattern with a single shared subject variable.
;; Predicates come from a fixed allowlist below; objects are variables or
;; double-quoted string constants matched against each value's printed form
;; (so "tier/a" matches :tier/a and "USA" matches "USA").
;; Every predicate must be present. Repeated object variables require equal
;; values, and use of the subject variable as an object is unsupported.
;;
;; Rejected: writes, SERVICE, FROM/NAMED, UNION, OPTIONAL, FILTER, MINUS,
;; GRAPH, BIND, VALUES, aggregates, property paths, subqueries, GROUP/HAVING,
;; ORDER/OFFSET, DESCRIBE, CONSTRUCT, and anything outside the grammar.
;; This is NOT full SPARQL; responses carry no claim of compatibility.
;;
;; Bounds: query <= 2048 chars, <= 8 triple patterns, LIMIT 1..200
;; (default 100 rows). Anything over is rejected, never silently truncated.
(ns adapters.sparql
  (:require [clojure.string :as string]))

(def max-query-chars 2048)
(def max-patterns 8)
(def default-limit 100)
(def max-limit 200)

(def prefixes
  {"ls"   "legal-source"
   "leg"  "legislature"
   "court" "court"
   "j"    "jurisdiction"
   "ps"   "prohibited-source"})

(def allowed-attrs
  #{:legal-source/id :legal-source/name :legal-source/jurisdiction
    :legal-source/jurisdiction-kind :legal-source/family :legal-source/license
    :legal-source/license-tier :legal-source/license-provenance
    :legal-source/license-basis :legal-source/status :legal-source/wave
    :legal-source/url :legal-source/dataset :legal-source/sensor
    :legal-source/scrutiny :legal-source/provenance-doc
    :legal-source/hanrei-court-code :legal-source/url-provenance
    :legal-source/ingested-class
    :legislature/id :legislature/jurisdiction :legislature/name
    :legislature/official-url :legislature/wikidata
    :legislature/last-verified :legislature/ooyake-source-id
    :court/id :court/jurisdiction :court/name :court/official-url
    :court/wikidata :court/last-verified :court/ooyake-source-id
    :jurisdiction/code :jurisdiction/name :jurisdiction/kind
    :prohibited-source/id :prohibited-source/name :prohibited-source/reason})

(defn- fail [reason query]
  (throw (ex-info (str "sparql-subset rejected: " reason) {:display/error reason :query query})))

(defn vstr
  "Printed form used for constant matching and display."
  [v]
  (cond (keyword? v) (if-let [ns* (namespace v)] (str ns* "/" (name v)) (name v))
        (string? v) v
        (nil? v) ""
        :else (pr-str v)))

(def ^:private forbidden
  #"(?i)\b(insert|delete|load|clear|create|drop|copy|move|add|with|service|from|named|union|optional|filter|minus|graph|bind|values|group\s+by|having|order\s+by|offset|distinct|reduced|describe|construct)\b")

(defn- strip-strings [s]
  (string/replace s #"\"[^\"]*\"" "\"\""))

(defn- resolve-pred [p local query]
  (let [ns* (get prefixes p)]
    (when-not ns* (fail (str "unknown prefix <" p ":>") query))
    (let [attr (keyword ns* local)]
      (when-not (contains? allowed-attrs attr)
        (fail (str "predicate not in the published allowlist: <" p ":" local ">") query))
      attr)))

(def ^:private triple-re
  #"^\?([A-Za-z][\w-]*)\s+<([A-Za-z][\w-]*):([A-Za-z][\w-]*)>\s+(\?[A-Za-z][\w-]*|\"[^\"]*\")$")

(defn- split-patterns [body query]
  (loop [chars (seq body) cur [] acc [] in-str false]
    (cond (nil? chars)
          (let [tail (string/trim (apply str cur))]
            (cond-> acc (not (string/blank? tail)) (conj tail)))
          (= \" in-str (first chars))
          (recur (next chars) (conj cur (first chars)) acc (not in-str))
          (and (= \. (first chars)) (not in-str))
          (let [pat (string/trim (apply str cur))]
            (when (string/blank? pat) (fail "empty triple pattern" query))
            (recur (next chars) [] (conj acc pat) false))
          :else (recur (next chars) (conj cur (first chars)) acc in-str))))

(defn- parse-pattern [pat query]
  (let [m (re-matches triple-re (string/trim pat))]
    (when-not m (fail (str "not a ?s <p:attr> ?o|\"const\" pattern: " pat) query))
    (let [[_ subj prefix local obj] m
          attr (resolve-pred prefix local query)]
      (when (= obj (str "?" subj))
        (fail "the subject variable cannot appear as an object" query))
      {:subject subj
       :attr attr
       :bind (if (string/starts-with? obj "?") {:var (subs obj 1)} {:const (subs obj 1 (dec (count obj)))})})))

(defn parse
  "Parses a SPARQL-subset query into {:kind :select/:ask :vars [...] :patterns [...] :limit n}."
  [query]
  (when (> (count query) max-query-chars) (fail "query exceeds 2048 characters" query))
  (when (re-find #";" (strip-strings query)) (fail "statement separator is not part of the subset" query))
  (when (re-find forbidden (strip-strings query)) (fail "keyword outside the subset" query))
  (when (re-find #"[\(\)\^\|\!]" (strip-strings query)) (fail "expression syntax outside the subset" query))
  (let [q (string/trim query)]
    (cond
      (re-find #"(?i)^SELECT\b" q)
      (let [m (re-matches #"(?is)^SELECT\s+(.+?)\s+WHERE\s*\{\s*([\s\S]*?)\s*\}\s*(?:LIMIT\s+(\d+))?\s*$" q)]
        (when-not m (fail "malformed SELECT ... WHERE { ... } [LIMIT n]" query))
        (let [[_ vars body lim] m
              var-names (string/split (string/trim vars) #"\s+")]
          (doseq [v var-names]
            (when-not (re-matches #"^\?[A-Za-z][\w-]*$" v)
              (fail (str "bad select variable: " v) query)))
          (let [patterns (mapv #(parse-pattern % query) (split-patterns body query))
                bound (set (keep (comp :var :bind) patterns))]
            (when (> (count patterns) max-patterns) (fail "more than 8 triple patterns" query))
            (when (empty? patterns) (fail "empty WHERE block" query))
            (doseq [v (map #(subs % 1) var-names)]
              (when-not (contains? bound v)
                (fail (str "unbound select variable: ?" v) query)))
            (let [subjects (distinct (map :subject patterns))]
              (when (> (count subjects) 1)
                (fail "only one shared subject variable is supported" query)))
            (let [limit (if lim (js/parseInt lim 10) default-limit)]
              (when (or (< limit 1) (> limit max-limit))
                (fail "LIMIT must be 1..200" query))
              {:kind :select
               :vars (mapv #(subs % 1) var-names)
               :patterns patterns
               :limit limit}))))
      (re-find #"(?i)^ASK\b" q)
      (let [m (re-matches #"(?is)^ASK\s+(?:WHERE\s*)?\{\s*([\s\S]*?)\s*\}\s*$" q)]
        (when-not m (fail "malformed ASK [WHERE] { ... }" query))
        (let [patterns (mapv #(parse-pattern % query) (split-patterns (nth m 1) query))]
          (when (> (count patterns) max-patterns) (fail "more than 8 triple patterns" query))
          (when (empty? patterns) (fail "empty ASK block" query))
          (let [subjects (distinct (map :subject patterns))]
            (when (> (count subjects) 1)
              (fail "only one shared subject variable is supported" query)))
          {:kind :ask :patterns patterns}))
      :else (fail "only SELECT and ASK are supported" query))))

(defn- bindings-for [patterns entity]
  (reduce (fn [bindings {:keys [attr bind]}]
            (let [value (get entity attr)
                  {:keys [var const]} bind]
              (cond
                (not (contains? entity attr)) (reduced nil)
                const (if (= (vstr value) const) bindings (reduced nil))
                (contains? bindings var)
                (if (= (get bindings var) value) bindings (reduced nil))
                :else (assoc bindings var value))))
          {}
          patterns))

(defn run
  "Runs a parsed query over a vector of entity maps."
  [{:keys [kind vars patterns limit]} entities]
  (let [bind (partial bindings-for patterns)]
    (if (= kind :ask)
      {:ask (boolean (some bind entities))}
      (let [rows (into [] (comp (keep bind)
                                (map (fn [bindings]
                                       (mapv #(vstr (get bindings %)) vars))))
                       entities)
            capped (vec (take limit rows))]
        {:vars vars :rows capped :limited limit :truncated (> (count rows) limit)}))))
