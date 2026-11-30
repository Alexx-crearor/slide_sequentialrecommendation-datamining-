"""Build the isolated course-benchmark edition from the original single-file deck."""
from argparse import ArgumentParser
from pathlib import Path
from statistics import mean, stdev
import csv
import json
import re
import subprocess

from build import ROOT, SECTION, data_uri, json_script

BENCH = ROOT / "final/benchmark"
ORIGINAL = ROOT / "sequential-recommendation-final.html"
OUTPUT = ORIGINAL
REPO = "https://github.com/Alexx-crearor/sequential-recommendation-benchmark"
REV = "ad39d7719bd088f12cd67847bbe3f31e44f42dab"
TIMES = (25, 25, 30, 75, 50, 30, 30, 5)
MODELS = ("mostpopular", "gru4rec_ce", "sasrec_bce", "sasrec_ce", "bert4rec", "fenrec")


def course_data(repo):
    actual = subprocess.check_output(["git", "-C", str(repo), "rev-parse", "HEAD"], text=True).strip()
    if actual != REV:
        raise ValueError(f"Expected the audited final benchmark revision {REV}, got {actual}")
    folder = repo / "results/tables/course_final"

    def csv_rows(name):
        with (folder / name).open(encoding="utf-8-sig", newline="") as src:
            return list(csv.DictReader(src))

    status = json.loads((folder / "course_results.json").read_text(encoding="utf-8"))
    report = (repo / "docs/COURSE_FINAL_REPORT_VI.md").read_text(encoding="utf-8")
    assert status["training_closed"] and "27/11/2026" in report
    metrics = {"E1": {}, "E2": {}}
    for row in csv_rows("metric_summary.csv"):
        if row["group"] != "full" or row["evaluation_split"] != "test" or row["design_complete"] != "True":
            continue
        ex = row["experiment"]
        key = row["model"] if ex == "E1" else row["variant"]
        metrics[ex].setdefault(key, {})[row["metric"]] = [
            float(row["mean"]), float(row["sd"]) if row["sd"] else None, int(row["n_runs"])
        ]
    for keys, exp in [(MODELS, "E1"), (("A1", "A2", "A3", "A4"), "E2")]:
        assert set(metrics[exp]) == set(keys) and all(len(m) == 7 for m in metrics[exp].values())

    ci = [dict(pair=row["left"]+" − "+row["right"], diff=float(row["difference"]),
               low=float(row["ci_low"]), high=float(row["ci_high"]), users=int(row["users"]))
          for row in csv_rows("paired_bootstrap.csv")
          if row["experiment"] == "E2" and row["group"] == "full" and row["metric"] == "ndcg@10"]
    assert [r["pair"] for r in ci] == ["A2 − A1", "A3 − A2", "A4 − A3"]
    runs = csv_rows("runs.csv")
    assert sum(r["experiment"] == "E1" for r in runs) == 16 and sum(r["experiment"] == "E2" for r in runs) == 12
    tuning = {key: [] for key in MODELS if key != "mostpopular"}
    with (folder.parent / "phase5c" / "tuning_trials.csv").open(encoding="utf-8-sig", newline="") as src:
        for row in csv.DictReader(src):
            tuning[row["model"]].append(dict(trial=int(row["trial"]), batch=row["batch_size"],
                                             dropout=row["dropout"], lr=row["learning_rate"],
                                             score=float(row["validation_ndcg@10"]), selected=row["selected"] == "True"))
    assert all(len(trials) == 3 and sum(t["selected"] for t in trials) == 1 for trials in tuning.values())
    costs = {}
    for model in MODELS:
        records = [row for row in runs if row["experiment"] == "E1" and row["model"] == model]
        stats = {}
        for name, field, factor in [("time", "training_seconds", 60), ("latency", "inference_mean_ms", 1),
                                    ("memory", "peak_gpu_memory_mib", 1)]:
            vals = [float(r[field]) / factor for r in records if r[field]]
            stats[name] = [mean(vals), stdev(vals) if len(vals) > 1 else None] if vals else [None, None]
        costs[model] = stats

    miss = [float(r["fraction"]) for r in csv_rows("e8_error_groups.csv") if r["category"] == "all_six_incorrect"]
    assert len(miss) == 3
    stages = {}
    for row in csv_rows("e8_segments.csv"):
        if row["metric"] != "recall@10" or row["model"] not in {"fenrec", "sasrec_ce"}:
            continue
        entry = stages.setdefault(row["dimension"], {}).setdefault(row["bin"], {"users": int(row["users"]), "scores": {}})
        assert entry["users"] == int(row["users"])
        entry["scores"].setdefault(row["model"], []).append(float(row["value"]))
    for bins in stages.values():
        assert sum(b["users"] for b in bins.values()) == 22363
        for entry in bins.values():
            assert all(len(v) == 3 for v in entry["scores"].values())
            entry["scores"] = {k: mean(v) for k, v in entry["scores"].items()}

    return dict(metrics=metrics, contrasts=ci, costs=costs, tuning=tuning, miss=mean(miss), segments=stages,
                repo=REPO, rev=REV, times=TIMES, archive=status["source_archive_sha256"])


def setup_data(repo):
    tables = repo / "results/tables"
    tuning = {model: {trial: [] for trial in range(3)} for model in MODELS[1:]}
    with (tables/"phase5c/validation_curves.csv").open(encoding="utf-8-sig", newline="") as src:
        for row in csv.DictReader(src):
            tuning[row["model"]][int(row["trial"])].append([int(row["epoch_display"]), float(row["ndcg@10"])])
    assert all(all(curves.values()) for curves in tuning.values())

    final = tables/"course_final"
    training = {}
    with (final/"runs.csv").open(encoding="utf-8-sig", newline="") as src:
        for row in csv.DictReader(src):
            model = row["model"]
            if row["experiment"] == "E1" and row["seed"] == "7" and model != "mostpopular":
                training[model] = dict(best=int(row["best_epoch"]), epochs=int(row["epochs_completed"]),
                                       early=row["stopped_for_patience"] == "True", validation=[], loss=[])
    with (final/"epoch_history.csv").open(encoding="utf-8-sig", newline="") as src:
        for row in csv.DictReader(src):
            if row["experiment"] != "E1" or row["seed"] != "7" or row["model"] not in training:
                continue
            out = training[row["model"]]
            epoch = int(row["epoch"]) + 1
            out["loss"].append([epoch, float(row["train_loss"])])
            if row["validation_ndcg@10"]:
                out["validation"].append([epoch, float(row["validation_ndcg@10"])])
    for record in training.values():
        record["loss"].sort()
        record["validation"].sort()
        assert len(record["loss"]) == record["epochs"]
        assert max(record["validation"], key=lambda point: point[1])[0] == record["best"]
    reviews = json.loads((BENCH/"assets/beauty-review-sample.json").read_text(encoding="utf-8"))
    return dict(tuning=tuning, training=training, reviews=reviews)


def build(repo):
    source = ORIGINAL.read_text(encoding="utf-8")
    existing = '<script id="course-script">' in source
    source = re.sub(r'(?s)<(?:style|script) id="course-(?:style|script)">.*?</(?:style|script)>\n?', "", source)
    old_sections = {m[1]: m[0] for m in SECTION.finditer(source)}
    new_sections = {m[1]: m[0] for m in SECTION.finditer((BENCH/"course.html").read_text(encoding="utf-8"))}
    assert set(new_sections) == {str(i) for i in range(23, 31)}
    source = SECTION.sub(lambda m: new_sections.get(m[1], m[0]), source)
    atlas = ".course{--beauty-atlas:url(" + data_uri(BENCH/"assets/beauty-products.png") + ");}\n"
    source = source.replace("</head>", '<style id="course-style">\n'+atlas+(BENCH/"course.css").read_text(encoding="utf-8")+"\n</style>\n</head>", 1)

    if not existing:
        original_eval = (ROOT/"final/src/full-evaluation.js").read_text(encoding="utf-8")
        assert source.count(original_eval) == 1
        source = source.replace(original_eval, "", 1)
        source = source.replace("  renderExperiment();\n", "", 1)

    chunks = ["const courseData = "+json_script(course_data(repo))+";",
              "const setupData = "+json_script(setup_data(repo))+";",
              (BENCH/"course-core.js").read_text(encoding="utf-8"),
              (BENCH/"course-metrics.js").read_text(encoding="utf-8"),
              (BENCH/"course-experiment.js").read_text(encoding="utf-8"),
              (BENCH/"course-setup-data.js").read_text(encoding="utf-8"),
              (BENCH/"course-setup-models.js").read_text(encoding="utf-8"),
              (BENCH/"course-setup-training.js").read_text(encoding="utf-8"),
              (BENCH/"course-results.js").read_text(encoding="utf-8"),
              (BENCH/"course-synthesis.js").read_text(encoding="utf-8")]
    script = '<script id="course-script">\n' + "\n\n".join(chunks) + "\n</script>\n"
    source = source.replace("</body>", ("" if existing else "\n") + script + "</body>")
    new = {m[1]:m[0] for m in SECTION.finditer(source)}
    assert len(new) == 30 and all(new[f"{i:02}"] == old_sections[f"{i:02}"] for i in range(1,23))
    OUTPUT.write_text(source, encoding="utf-8", newline="\n")
    print(f"{OUTPUT.name} · {OUTPUT.stat().st_size:,} bytes")


if __name__ == "__main__":
    cli = ArgumentParser(description=__doc__)
    cli.add_argument("--repo", type=Path, required=True)
    build(cli.parse_args().repo)
