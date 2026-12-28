"""Export the Pi's ONNX forest to JSON so the web app predicts exactly the same.

pip install onnx
python tools/export_model.py path/to/agrisense-pi/backend/models
"""
import json
import sys
from pathlib import Path

import onnx

src = Path(sys.argv[1])
out = Path(__file__).resolve().parent.parent / "lib" / "model"
node = next(n for n in onnx.load(src / "crop_model.onnx").graph.node if n.op_type == "TreeEnsembleClassifier")
a = {x.name: onnx.helper.get_attribute_value(x) for x in node.attribute}

trees = {}
for t, n, f, v, m, yes, no in zip(a["nodes_treeids"], a["nodes_nodeids"], a["nodes_featureids"], a["nodes_values"],
                                  a["nodes_modes"], a["nodes_truenodeids"], a["nodes_falsenodeids"]):
    assert m in (b"BRANCH_LEQ", b"LEAF")
    trees.setdefault(t, {})[n] = [] if m == b"LEAF" else [f, v, yes, no]
for t, n, c, w in zip(a["class_treeids"], a["class_nodeids"], a["class_ids"], a["class_weights"]):
    if w:
        trees[t][n] += [c, w]
leaves = {(t, n) for t, n, m in zip(a["nodes_treeids"], a["nodes_nodeids"], a["nodes_modes"]) if m == b"LEAF"}
forest = [[[-1, *trees[t][i]] if (t, i) in leaves else trees[t][i] for i in range(len(trees[t]))] for t in sorted(trees)]
(out / "forest.json").write_text(json.dumps(forest, separators=(",", ":")))
for name in ("model_meta.json", "ideal_parameters.json"):
    (out / name).write_text((src / name).read_text())
