import forest from "@/lib/model/forest.json";
import meta from "@/lib/model/model_meta.json";

// The same Random Forest the Raspberry Pi runs (see tools/export_model.py).
const TREES = forest as number[][][];
export const FEATURES = meta.features;
const pct = (v: number) => `${(v * 100).toFixed(1)}%`;
export const MODEL_NAME =
  `Random Forest (5-fold CV: accuracy ${pct(meta.cv_accuracy)}, precision ${pct(meta.cv_precision)}, ` +
  `recall ${pct(meta.cv_recall)}, F1 ${pct(meta.cv_f1)})`;

// Temperature scaling, fitted on out-of-fold predictions. The ranking does not change.
function calibrate(probs: number[]) {
  const p = probs.map((v) => v ** (1 / meta.calibration_T));
  const sum = p.reduce((a, b) => a + b, 0);
  return p.map((v) => Math.min(v / sum, 0.99));
}

export function predict(values: Record<string, number>, top = 4) {
  const x = FEATURES.map((f) => Math.fround(values[f]));
  const probs: number[] = new Array(meta.classes.length).fill(0);
  for (const tree of TREES) {
    let node = tree[0];
    while (node[0] !== -1) node = tree[x[node[0]] <= node[1] ? node[2] : node[3]];
    for (let i = 1; i < node.length; i += 2) probs[node[i]] += node[i + 1];
  }
  const min = meta.train_min as Record<string, number>;
  const max = meta.train_max as Record<string, number>;
  const warnings = FEATURES.filter((f) => values[f] < min[f] || values[f] > max[f])
    .map((f) => ({ feature: f, value: values[f], min: min[f], max: max[f] }));
  // calibration was only measured inside the training data
  const ranked = (warnings.length ? probs : calibrate(probs))
    .map((p, i) => ({ crop: meta.classes[i], confidence: Math.round(p * 10000) / 10000 }))
    .sort((a, b) => b.confidence - a.confidence);
  return {
    recommended_crop: ranked[0].crop,
    confidence: ranked[0].confidence,
    top: ranked.slice(0, top),
    warnings,
    input_features: values,
    model_name: MODEL_NAME,
  };
}
