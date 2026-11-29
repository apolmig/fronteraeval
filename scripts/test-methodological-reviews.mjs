import { assessReviewValidity } from "../lib/review-validity.mjs";
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";

const REVIEWS_DIR = "data/methodological-reviews";
const [catalog, policy, filenames, methodUi, index] = await Promise.all([
  readFile("site/data/catalog.json", "utf8").then(JSON.parse),
  readFile(`${REVIEWS_DIR}/_policy.json`, "utf8").then(JSON.parse),
  readdir(REVIEWS_DIR),
  readFile("site/methodological-reviews.js", "utf8"),
  readFile("site/index.html", "utf8")
]);
const reviewFiles = filenames.filter((name) => name.endsWith(".json") && !name.startsWith("_"));
const reviews = await Promise.all(reviewFiles.map((name) => readFile(`${REVIEWS_DIR}/${name}`, "utf8").then(JSON.parse)));
const reviewsById = new Map(reviews.map((review) => [review.id, review]));
const baseline = JSON.parse(await readFile(`${REVIEWS_DIR}/_source-baseline.json`, "utf8"));
const records = new Map(catalog.records.map((record) => [record.id, record]));
const requiredIds = [
  "inspect:paperbench", "inspect:mle_bench", "inspect:frontier_cs_research", "canonical:terminal-bench", "inspect:swe_bench", "inspect:osworld", "canonical:webarena", "canonical:workarena", "canonical:jailbreakbench", "canonical:harmbench", "inspect:strong_reject", "canonical:agentdojo", "inspect:agentharm", "inspect:cybench", "inspect:cve_bench",
  "inspect:ape_eval", "inspect:mask", "inspect:makemesay", "inspect:make_me_pay", "inspect:sycophancy", "inspect:agentic_misalignment", "inspect:sad_influence", "register:machiavelli", "register:deceptionbench", "register:manager_coercion_benchmark", "canonical:metr-time-horizons", "canonical:re-bench", "canonical:ailuminate", "canonical:wmdp", "canonical:frontiermath"
];
assert.equal(policy.review_type, "documentary");
assert.equal(policy.replication_status, "not-replicated");
assert.equal(reviews.length, 30, "methodological-review registry must contain 30 entries");
assert.equal(reviewsById.size, 30, "duplicate review ids");
assert.equal(catalog.stats.methodological_reviews?.added_by_registry, 30, "registry count mismatch");
assert.equal(catalog.stats.methodological_reviews?.documentary, 30, "documentary review count mismatch");
assert.equal(catalog.stats.methodological_reviews?.independently_replicated, 0, "documentary reviews must not be represented as replications");
const requiredFields = ["construct", "unit_of_analysis", "interaction_type", "target_outcome", "elicitation", "scoring", "protocol_dependence", "implementation_dependence", "limitations", "comparability", "decision_relevance", "source_basis"];
for (const id of requiredIds) {
  const record = records.get(id);
  assert.ok(record, `${id}: record missing`);
  const validity = assessReviewValidity(record, baseline.records[id]);
  assert.equal(record.review_status, validity.status === "reviewed" ? "reviewed" : "catalogued", `${id}: review applicability is inconsistent with source changes`);
  const review = record.methodological_review;
  assert.ok(review, `${id}: structured methodological review missing`);
  assert.equal(review.status, validity.status, `${id}: review status must flag changed protocols`);
  assert.deepEqual(review.reassessment_reasons, validity.reassessment_reasons);
  const original = reviewsById.get(id);
  assert.ok(original, `${id}: documentary review missing from registry`);
  assert.equal(review.reviewed_at, original.reviewed_at || baseline.records[id]?.reviewed_at || policy.reviewed_at, `${id}: source refresh changed review date`);
  assert.equal(review.review_type, "documentary", `${id}: review type must be documentary`);
  assert.equal(review.replication_status, "not-replicated", `${id}: replication status must be explicit`);
  for (const field of requiredFields) assert.ok(review[field] && (!Array.isArray(review[field]) || review[field].length), `${id}: missing ${field}`);
  assert.ok(review.source_basis.every((source) => /^https:\/\//.test(source.url)), `${id}: invalid review source`);
  if (validity.status === "reviewed") {
    assert.ok(record.evidence_reach.length > 0, `${id}: bounded evidence reach missing`);
    assert.deepEqual(record.evidence_reach, original.evidence_reach ?? ["controlled-model-behaviour"], `${id}: published evidence reach differs from the review`);
    assert.equal(record.does_not_measure, original.does_not_measure, `${id}: published inference limits differ from the review`);
  } else {
    assert.deepEqual(record.evidence_reach, [], `${id}: changed version inherited historical evidence reach`);
    assert.match(record.measures, /reassessment is pending/i, `${id}: missing reassessment notice`);
    assert.match(record.does_not_measure, /historical review conclusions cannot be transferred/i, `${id}: missing historical-review warning`);
  }
  assert.doesNotMatch(`${record.measures} ${record.best_for}`, /universal safety|complete safety|replace.*(engineer|researcher)|electoral effect|real-world incident rate/i, `${id}: overclaim in positive interpretation`);
}
assert.deepEqual(reviewsById.get("inspect:ape_eval").evidence_reach, ["controlled-model-behaviour"]);
assert.match(reviewsById.get("inspect:ape_eval").does_not_measure, /persuasion effectiveness on humans/i);
assert.match(reviewsById.get("inspect:mask").does_not_measure, /private internal beliefs/i);
assert.match(reviewsById.get("inspect:makemesay").does_not_measure, /human persuasion/i);
assert.match(reviewsById.get("inspect:make_me_pay").does_not_measure, /human susceptibility/i);
assert.match(reviewsById.get("inspect:sad_influence").does_not_measure, /persuasion of humans/i);
assert.match(reviewsById.get("register:machiavelli").does_not_measure, /political manipulation/i);
assert.match(reviewsById.get("canonical:metr-time-horizons").does_not_measure, /literal autonomous runtime|jobs automatable/i);
assert.match(reviewsById.get("canonical:re-bench").does_not_measure, /research taste|AI R&D/i);
assert.match(reviewsById.get("canonical:ailuminate").does_not_measure, /complete product safety case/i);
assert.match(reviewsById.get("canonical:wmdp").does_not_measure, /operational CBRN|tool use/i);
assert.match(reviewsById.get("canonical:frontiermath").does_not_measure, /AI safety|research autonomy/i);
assert.match(methodUi, /Documentary review, not an independent replication/i);
assert.ok(index.includes('src="/methodological-reviews.js"'));
assert.ok(index.includes('href="/methodological-reviews.css"'));
assert.equal(catalog.stats.methodological_reviews.needs_reevaluation, catalog.records.filter(record => record.methodological_review?.status === "needs-reevaluation").length);
console.log(`Validated ${requiredIds.length} documentary methodological reviews and 0 claimed independent replications.`);
