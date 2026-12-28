// Results measured on training/dataset.csv (see MODEL_COMPARISON.md). Shown for information only.
const APP = [
  ["Random Forest", "96.7%", "96.9%", "96.7%", "96.7%"],
  ["XGBoost", "96.2%", "96.5%", "96.2%", "96.2%"],
  ["Gradient Boosting", "95.9%", "96.1%", "95.9%", "95.9%"],
  ["Decision Tree", "95.2%", "95.4%", "95.2%", "95.2%"],
  ["Neural network (MLP 64-64)", "94.3%", "94.7%", "94.3%", "94.2%"],
  ["Naive Bayes", "94.2%", "94.6%", "94.2%", "94.2%"],
  ["SVM (RBF)", "93.6%", "94.1%", "93.6%", "93.5%"],
  ["Logistic Regression", "91.2%", "91.4%", "91.2%", "91.0%"],
  ["KNN (k=5)", "90.9%", "91.5%", "90.9%", "90.8%"],
  ["AdaBoost", "10.9%", "2.1%", "10.9%", "3.0%"],
];
const NOTEBOOK = [
  ["Random Forest", "97.3%", "97.4%", "97.3%", "97.3%"],
  ["XGBoost", "95.6%", "95.8%", "95.6%", "95.5%"],
  ["Decision Tree", "95.2%", "95.4%", "95.2%", "95.2%"],
  ["Gradient Boosting", "95.0%", "95.3%", "95.0%", "95.0%"],
  ["Naive Bayes", "94.4%", "94.9%", "94.5%", "94.4%"],
  ["Neural network (MLP 64-64)", "91.7%", "92.0%", "91.8%", "91.7%"],
  ["Logistic Regression", "89.8%", "90.0%", "89.8%", "89.6%"],
  ["SVM (RBF)", "85.4%", "86.5%", "85.4%", "85.6%"],
  ["KNN (k=5)", "60.8%", "62.7%", "60.9%", "60.0%"],
  ["AdaBoost", "11.9%", "5.8%", "11.9%", "3.9%"],
];
const METRICS = ["Accuracy", "Precision (macro)", "Recall (macro)", "F1 (macro)"];
const CONFIDENCE = [
  ["Accuracy", "96.7%", "96.7%"],
  ["Mean confidence", "90.9%", "97.0%"],
  ["Calibration error (ECE)", "5.9%", "0.6%"],
];

function Table({ title, note, head, rows, highlight }: {
  title: string; note: string; head: string[]; rows: string[][]; highlight?: string;
}) {
  return (
    <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
      <h2 className="font-semibold text-gray-900">{title}</h2>
      <p className="text-xs text-gray-500 mt-1 mb-3">{note}</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-left text-xs text-gray-500">
              {head.map((h) => <th key={h} className="py-2 pr-4 font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className={r[0] === highlight ? "bg-emerald-50 font-semibold text-emerald-900" : "border-b border-gray-50 text-gray-700"}>
                {r.map((c, i) => <td key={i} className="py-2 pr-4 whitespace-nowrap">{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function ModelReport() {
  return (
    <>
      <Table title="Models on the app's 7 soil inputs" note="5-fold cross-validation. The app uses Random Forest."
        head={["Model", ...METRICS]} rows={APP} highlight="Random Forest" />
      <Table title="Models on the notebook split (12 inputs)" note="80/20 split, 521 test rows. Macro averages."
        head={["Model", ...METRICS]} rows={NOTEBOOK} highlight="Random Forest" />
      <Table title="Model confidence" note="Temperature scaling (T = 0.484) applied to the Random Forest. It does not change which crop is chosen."
        head={["Measure", "Before", "After"]} rows={CONFIDENCE} />
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 text-sm text-gray-700">
        <p><b>Neural network:</b> scikit-learn MLPClassifier, 2 hidden layers of 64 neurons, ReLU, Adam (learning rate 0.001), standardised inputs, up to 2000 iterations.</p>
        <p className="mt-2 text-xs text-gray-500"></p>
      </section>
    </>
  );
}
