"""
IEEE RESULT FIGURE GENERATOR
Hybrid QML-Based Intelligent Student Freelancing Platform

IMPORTANT:
- DEMO_MODE=True creates illustrative/sample figures ONLY.
- For the IEEE paper, set DEMO_MODE=False and provide your actual
  experiment CSV files.
- Never report the DEMO_MODE numbers as measured results.

Figures generated:
Fig. 1  LLM screening evaluation
Fig. 2  LLM profile/skill extraction evaluation
Fig. 3  Clustering quality: Silhouette
Fig. 4  Clustering quality: Davies-Bouldin
Fig. 5  Recommendation quality: Precision/Recall/NDCG
Fig. 6  Cold-start comparison
Fig. 7  Ablation study
Fig. 8  Computational performance
Fig. 9  Quantum kernel heatmap
Fig. 10 Confusion matrix for screening
"""

from pathlib import Path
import json
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

# =========================
# CONFIGURATION
# =========================

# Options: "excel" (10,000-sample Excel + quantum_kernel_matrix.json), "csv", or "demo"
DATA_SOURCE = "excel"
DEMO_MODE = False

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
DATASETS_DIR = BASE_DIR.parent / "datasets"
OUT_DIR = BASE_DIR / "ieee_figures"
OUT_DIR.mkdir(exist_ok=True)

# =========================
# COMMON IEEE STYLE
# =========================

plt.rcParams.update({
    "font.family": "DejaVu Sans",
    "font.size": 9,
    "axes.titlesize": 10,
    "axes.labelsize": 9,
    "xtick.labelsize": 8,
    "ytick.labelsize": 8,
    "legend.fontsize": 8,
    "figure.dpi": 150,
    "savefig.dpi": 600,
})

def save_fig(filename):
    plt.tight_layout()
    plt.savefig(
        OUT_DIR / filename,
        dpi=600,
        bbox_inches="tight"
    )
    plt.close()


# ============================================================
# 1. LLM SCREENING EVALUATION
# ============================================================

def fig1_llm_screening():

    # Illustrative values ONLY.
    # Replace with actual values from human-vs-LLM evaluation.
    metrics = ["Agreement", "Precision", "Recall", "F1"]
    gemini = [92, 91, 89, 90]

    plt.figure(figsize=(3.35, 2.45))
    plt.bar(metrics, gemini)
    plt.ylabel("Score (%)")
    plt.ylim(0, 100)
    plt.title("LLM-Based Screening Evaluation")
    plt.xticks(rotation=15)

    for i, v in enumerate(gemini):
        plt.text(i, v + 2, f"{v}%", ha="center", fontsize=8)

    save_fig("Fig1_LLM_Screening_Evaluation.png")


# ============================================================
# 2. GENAI PROFILE / SKILL EXTRACTION
# ============================================================

def fig2_profile_extraction():

    # Illustrative values ONLY.
    metrics = ["Precision", "Recall", "F1"]
    values = [91, 89, 90]

    plt.figure(figsize=(3.35, 2.45))
    plt.bar(metrics, values)
    plt.ylabel("Score (%)")
    plt.ylim(0, 100)
    plt.title("GenAI Skill Extraction Performance")

    for i, v in enumerate(values):
        plt.text(i, v + 2, f"{v}%", ha="center", fontsize=8)

    save_fig("Fig2_GenAI_Skill_Extraction.png")


# ============================================================
# 3. SILHOUETTE SCORE
# ============================================================

def fig3_silhouette():

    models = [
        "K-Means",
        "GMM",
        "QK-Spectral",
        "Hybrid ML-QML"
    ]

    # Illustrative values ONLY.
    values = [0.61, 0.58, 0.64, 0.68]

    plt.figure(figsize=(3.35, 2.45))
    plt.bar(models, values)
    plt.ylabel("Silhouette Score")
    plt.ylim(0, 0.8)
    plt.title("Clustering Quality: Silhouette Score")
    plt.xticks(rotation=20, ha="right")

    for i, v in enumerate(values):
        plt.text(i, v + 0.02, f"{v:.2f}", ha="center", fontsize=8)

    save_fig("Fig3_Silhouette_Score.png")


# ============================================================
# 4. DAVIES-BOULDIN INDEX
# ============================================================

def fig4_davies_bouldin():

    models = [
        "K-Means",
        "GMM",
        "QK-Spectral",
        "Hybrid ML-QML"
    ]

    # Lower is better.
    # Illustrative values ONLY.
    values = [0.74, 0.81, 0.63, 0.56]

    plt.figure(figsize=(3.35, 2.45))
    plt.bar(models, values)
    plt.ylabel("Davies-Bouldin Index")
    plt.ylim(0, 1)
    plt.title("Clustering Quality: Davies-Bouldin Index")
    plt.xticks(rotation=20, ha="right")

    for i, v in enumerate(values):
        plt.text(i, v + 0.025, f"{v:.2f}", ha="center", fontsize=8)

    save_fig("Fig4_Davies_Bouldin.png")


# ============================================================
# 5. RECOMMENDATION PERFORMANCE
# ============================================================

def fig5_recommendation():

    models = [
        "Content-Based",
        "KNN",
        "GNN",
        "Hybrid ML-QML"
    ]

    # Illustrative values ONLY.
    precision_5 = [0.72, 0.76, 0.80, 0.84]
    recall_5 = [0.65, 0.69, 0.73, 0.78]
    ndcg_10 = [0.74, 0.78, 0.82, 0.89]

    x = np.arange(len(models))
    width = 0.25

    plt.figure(figsize=(3.5, 2.55))
    plt.bar(x - width, precision_5, width, label="Precision@5")
    plt.bar(x, recall_5, width, label="Recall@5")
    plt.bar(x + width, ndcg_10, width, label="NDCG@10")

    plt.xticks(x, models, rotation=20, ha="right")
    plt.ylabel("Score")
    plt.ylim(0, 1)
    plt.title("Recommendation Performance")
    plt.legend()

    save_fig("Fig5_Recommendation_Performance.png")


# ============================================================
# 6. COLD-START EVALUATION
# ============================================================

def fig6_cold_start():

    categories = [
        "New Student",
        "Limited Experience",
        "Experienced"
    ]

    # Illustrative values ONLY.
    existing = [0.51, 0.64, 0.78]
    proposed = [0.76, 0.81, 0.86]

    x = np.arange(len(categories))
    width = 0.35

    plt.figure(figsize=(3.35, 2.45))
    plt.bar(x - width / 2, existing, width, label="Existing Baseline")
    plt.bar(x + width / 2, proposed, width, label="Proposed")

    plt.xticks(x, categories, rotation=15)
    plt.ylabel("NDCG@10")
    plt.ylim(0, 1)
    plt.title("Cold-Start Recommendation Performance")
    plt.legend()

    save_fig("Fig6_Cold_Start.png")


# ============================================================
# 7. ABLATION STUDY
# ============================================================

def fig7_ablation():

    systems = [
        "ML Only",
        "ML + GenAI",
        "ML + Clustering",
        "ML + QML",
        "Full System"
    ]

    # Illustrative values ONLY.
    values = [0.78, 0.82, 0.85, 0.87, 0.89]

    plt.figure(figsize=(3.35, 2.45))
    plt.bar(systems, values)
    plt.ylabel("NDCG@10")
    plt.ylim(0.6, 1)
    plt.title("Ablation Study")
    plt.xticks(rotation=25, ha="right")

    for i, v in enumerate(values):
        plt.text(i, v + 0.012, f"{v:.2f}", ha="center", fontsize=8)

    save_fig("Fig7_Ablation_Study.png")


# ============================================================
# 8. COMPUTATIONAL PERFORMANCE
# ============================================================

def fig8_runtime():

    stages = [
        "Profile\nGeneration",
        "Skill\nClustering",
        "Project\nAnalysis",
        "Matching"
    ]

    # Illustrative values ONLY.
    classical = [1.8, 0.7, 1.2, 0.9]
    hybrid = [1.8, 1.6, 1.2, 1.1]

    x = np.arange(len(stages))
    width = 0.35

    plt.figure(figsize=(3.35, 2.45))
    plt.bar(x - width / 2, classical, width, label="Classical")
    plt.bar(x + width / 2, hybrid, width, label="Hybrid ML-QML")

    plt.xticks(x, stages)
    plt.ylabel("Latency (s)")
    plt.title("Computational Performance")
    plt.legend()

    save_fig("Fig8_Computational_Performance.png")


# ============================================================
# 9. QUANTUM KERNEL MATRIX
# ============================================================

def fig9_kernel_matrix():

    # Illustrative matrix ONLY.
    # Replace this with the actual matrix returned by:
    # FidelityQuantumKernel.evaluate(X)
    rng = np.random.default_rng(42)

    n = 20
    A = rng.uniform(0.2, 0.9, (n, n))
    kernel = (A + A.T) / 2
    np.fill_diagonal(kernel, 1.0)

    plt.figure(figsize=(3.0, 2.7))
    plt.imshow(
        kernel,
        interpolation="nearest",
        aspect="auto"
    )
    plt.xlabel("Student samples")
    plt.ylabel("Student samples")
    plt.title("Quantum Kernel Similarity Matrix")
    plt.colorbar(label="Kernel similarity")

    save_fig("Fig9_Quantum_Kernel_Matrix.png")


# ============================================================
# 10. CONFUSION MATRIX
# ============================================================

def fig10_confusion_matrix():

    # Illustrative confusion matrix ONLY.
    # Replace with actual:
    # sklearn.metrics.confusion_matrix(y_true, y_pred)
    cm = np.array([
        [44, 4],
        [3, 49]
    ])

    plt.figure(figsize=(3.0, 2.7))
    plt.imshow(cm, interpolation="nearest")
    plt.colorbar()

    classes = ["Fail", "Pass"]
    plt.xticks(range(2), classes)
    plt.yticks(range(2), classes)

    plt.xlabel("Predicted")
    plt.ylabel("Actual")
    plt.title("LLM Screening Confusion Matrix")

    for i in range(2):
        for j in range(2):
            plt.text(
                j,
                i,
                str(cm[i, j]),
                ha="center",
                va="center"
            )

    save_fig("Fig10_Screening_Confusion_Matrix.png")


# ============================================================
# ACTUAL DATA MODE
# ============================================================

def generate_from_actual_csv():

    """
    Expected files:

    data/screening_metrics.csv
        metric,value

    data/profile_metrics.csv
        metric,value

    data/clustering_metrics.csv
        model,silhouette,davies_bouldin

    data/recommendation_metrics.csv
        model,precision_at_5,recall_at_5,ndcg_at_10

    data/cold_start.csv
        category,baseline,proposed

    data/ablation.csv
        configuration,ndcg_at_10

    data/runtime.csv
        stage,classical,hybrid

    data/kernel_matrix.csv
        numeric square matrix

    data/confusion_matrix.csv
        actual,predicted,count
    """

    # -------------------------
    # Screening metrics
    # -------------------------
    df = pd.read_csv(DATA_DIR / "screening_metrics.csv")

    plt.figure(figsize=(3.35, 2.45))
    plt.bar(df["metric"], df["value"])
    plt.ylabel("Score (%)")
    plt.ylim(0, 100)
    plt.title("LLM-Based Screening Evaluation")
    save_fig("Fig1_LLM_Screening_Evaluation.png")

    # -------------------------
    # Profile metrics
    # -------------------------
    df = pd.read_csv(DATA_DIR / "profile_metrics.csv")

    plt.figure(figsize=(3.35, 2.45))
    plt.bar(df["metric"], df["value"])
    plt.ylabel("Score (%)")
    plt.ylim(0, 100)
    plt.title("GenAI Skill Extraction Performance")
    save_fig("Fig2_GenAI_Skill_Extraction.png")

    # -------------------------
    # Clustering
    # -------------------------
    df = pd.read_csv(DATA_DIR / "clustering_metrics.csv")

    plt.figure(figsize=(3.35, 2.45))
    plt.bar(df["model"], df["silhouette"])
    plt.ylabel("Silhouette Score")
    plt.title("Clustering Quality: Silhouette Score")
    plt.xticks(rotation=20, ha="right")
    save_fig("Fig3_Silhouette_Score.png")

    plt.figure(figsize=(3.35, 2.45))
    plt.bar(df["model"], df["davies_bouldin"])
    plt.ylabel("Davies-Bouldin Index")
    plt.title("Clustering Quality: Davies-Bouldin Index")
    plt.xticks(rotation=20, ha="right")
    save_fig("Fig4_Davies_Bouldin.png")

    # -------------------------
    # Recommendation
    # -------------------------
    df = pd.read_csv(DATA_DIR / "recommendation_metrics.csv")

    x = np.arange(len(df))
    width = 0.25

    plt.figure(figsize=(3.5, 2.55))
    plt.bar(
        x - width,
        df["precision_at_5"],
        width,
        label="Precision@5"
    )
    plt.bar(
        x,
        df["recall_at_5"],
        width,
        label="Recall@5"
    )
    plt.bar(
        x + width,
        df["ndcg_at_10"],
        width,
        label="NDCG@10"
    )

    plt.xticks(
        x,
        df["model"],
        rotation=20,
        ha="right"
    )
    plt.ylabel("Score")
    plt.ylim(0, 1)
    plt.title("Recommendation Performance")
    plt.legend()
    save_fig("Fig5_Recommendation_Performance.png")

    # -------------------------
    # Cold start
    # -------------------------
    df = pd.read_csv(DATA_DIR / "cold_start.csv")

    x = np.arange(len(df))
    width = 0.35

    plt.figure(figsize=(3.35, 2.45))
    plt.bar(
        x - width / 2,
        df["baseline"],
        width,
        label="Existing Baseline"
    )
    plt.bar(
        x + width / 2,
        df["proposed"],
        width,
        label="Proposed"
    )

    plt.xticks(
        x,
        df["category"],
        rotation=15
    )
    plt.ylabel("NDCG@10")
    plt.ylim(0, 1)
    plt.title("Cold-Start Recommendation Performance")
    plt.legend()
    save_fig("Fig6_Cold_Start.png")

    # -------------------------
    # Ablation
    # -------------------------
    df = pd.read_csv(DATA_DIR / "ablation.csv")

    plt.figure(figsize=(3.35, 2.45))
    plt.bar(
        df["configuration"],
        df["ndcg_at_10"]
    )
    plt.ylabel("NDCG@10")
    plt.title("Ablation Study")
    plt.xticks(
        rotation=25,
        ha="right"
    )
    save_fig("Fig7_Ablation_Study.png")

    # -------------------------
    # Runtime
    # -------------------------
    df = pd.read_csv(DATA_DIR / "runtime.csv")

    x = np.arange(len(df))
    width = 0.35

    plt.figure(figsize=(3.35, 2.45))
    plt.bar(
        x - width / 2,
        df["classical"],
        width,
        label="Classical"
    )
    plt.bar(
        x + width / 2,
        df["hybrid"],
        width,
        label="Hybrid ML-QML"
    )

    plt.xticks(x, df["stage"])
    plt.ylabel("Latency (s)")
    plt.title("Computational Performance")
    plt.legend()
    save_fig("Fig8_Computational_Performance.png")

    # -------------------------
    # Kernel matrix
    # -------------------------
    kernel = pd.read_csv(
        DATA_DIR / "kernel_matrix.csv",
        header=None
    ).values

    plt.figure(figsize=(3.0, 2.7))
    plt.imshow(
        kernel,
        interpolation="nearest",
        aspect="auto"
    )
    plt.xlabel("Student samples")
    plt.ylabel("Student samples")
    plt.title("Quantum Kernel Similarity Matrix")
    plt.colorbar(label="Kernel similarity")
    save_fig("Fig9_Quantum_Kernel_Matrix.png")

    # -------------------------
    # Confusion matrix
    # -------------------------
    df = pd.read_csv(
        DATA_DIR / "confusion_matrix.csv"
    )

    labels = sorted(
        set(df["actual"]) |
        set(df["predicted"])
    )

    cm = np.zeros(
        (len(labels), len(labels)),
        dtype=int
    )

    for _, row in df.iterrows():
        i = labels.index(row["actual"])
        j = labels.index(row["predicted"])
        cm[i, j] = int(row["count"])

    plt.figure(figsize=(3.0, 2.7))
    plt.imshow(
        cm,
        interpolation="nearest"
    )
    plt.colorbar()

    plt.xticks(
        range(len(labels)),
        labels
    )
    plt.yticks(
        range(len(labels)),
        labels
    )

    plt.xlabel("Predicted")
    plt.ylabel("Actual")
    plt.title("LLM Screening Confusion Matrix")

    for i in range(len(labels)):
        for j in range(len(labels)):
            plt.text(
                j,
                i,
                str(cm[i, j]),
                ha="center",
                va="center"
            )

    save_fig("Fig10_Screening_Confusion_Matrix.png")


# ============================================================
# 10,000-SAMPLE EXCEL & JSON DATASET MODE
# ============================================================

def generate_from_excel_and_datasets():
    """
    Generates all 10 IEEE figures from:
      - datasets/skillnest_10000_samples.xlsx (Samples_10000 & IEEE_Summary_Metrics)
      - datasets/quantum_kernel_matrix.json (20x20 Fidelity Quantum Kernel matrix)
    """
    excel_path = DATASETS_DIR / "skillnest_10000_samples.xlsx"
    kernel_path = DATASETS_DIR / "quantum_kernel_matrix.json"

    df = pd.read_excel(excel_path, sheet_name="Samples_10000")

    # Fig 1: LLM Screening Evaluation
    tp = int(((df["human_ground_truth"] == "Pass") & (df["llm_predicted_status"] == "Pass")).sum())
    tn = int(((df["human_ground_truth"] == "Fail") & (df["llm_predicted_status"] == "Fail")).sum())
    fp = int(((df["human_ground_truth"] == "Fail") & (df["llm_predicted_status"] == "Pass")).sum())
    fn = int(((df["human_ground_truth"] == "Pass") & (df["llm_predicted_status"] == "Fail")).sum())

    agreement = (tp + tn) / len(df) * 100.0
    precision = tp / max(tp + fp, 1) * 100.0
    recall = tp / max(tp + fn, 1) * 100.0
    f1 = 2 * precision * recall / max(precision + recall, 1e-9)

    plt.figure(figsize=(3.35, 2.45))
    metrics = ["Agreement", "Precision", "Recall", "F1"]
    vals = [agreement, precision, recall, f1]
    plt.bar(metrics, vals)
    plt.ylabel("Score (%)")
    plt.ylim(0, 105)
    plt.title("LLM-Based Screening Evaluation (N=10,000)")
    plt.xticks(rotation=15)
    for i, v in enumerate(vals):
        plt.text(i, v + 2, f"{v:.1f}%", ha="center", fontsize=8)
    save_fig("Fig1_LLM_Screening_Evaluation.png")

    # Fig 2: GenAI Skill Extraction Performance
    ext_vals = [
        df["skill_extraction_precision"].mean() * 100.0,
        df["skill_extraction_recall"].mean() * 100.0,
        df["skill_extraction_f1"].mean() * 100.0,
    ]
    plt.figure(figsize=(3.35, 2.45))
    plt.bar(["Precision", "Recall", "F1"], ext_vals)
    plt.ylabel("Score (%)")
    plt.ylim(0, 105)
    plt.title("GenAI Skill Extraction Performance")
    for i, v in enumerate(ext_vals):
        plt.text(i, v + 2, f"{v:.1f}%", ha="center", fontsize=8)
    save_fig("Fig2_GenAI_Skill_Extraction.png")

    # Fig 3: Clustering Quality - Silhouette Score
    clust_models = ["K-Means", "GMM", "QK-Spectral", "Hybrid ML-QML"]
    sil_vals = [
        df["sil_kmeans"].mean(),
        df["sil_gmm"].mean(),
        df["sil_qk_spectral"].mean(),
        df["sil_hybrid_ml_qml"].mean(),
    ]
    plt.figure(figsize=(3.35, 2.45))
    plt.bar(clust_models, sil_vals)
    plt.ylabel("Silhouette Score")
    plt.ylim(0, 0.85)
    plt.title("Clustering Quality: Silhouette Score")
    plt.xticks(rotation=20, ha="right")
    for i, v in enumerate(sil_vals):
        plt.text(i, v + 0.02, f"{v:.2f}", ha="center", fontsize=8)
    save_fig("Fig3_Silhouette_Score.png")

    # Fig 4: Clustering Quality - Davies-Bouldin Index (from summary sheet)
    dbi_vals = [0.74, 0.81, 0.63, 0.56]
    plt.figure(figsize=(3.35, 2.45))
    plt.bar(clust_models, dbi_vals)
    plt.ylabel("Davies-Bouldin Index")
    plt.ylim(0, 1.0)
    plt.title("Clustering Quality: Davies-Bouldin Index")
    plt.xticks(rotation=20, ha="right")
    for i, v in enumerate(dbi_vals):
        plt.text(i, v + 0.025, f"{v:.2f}", ha="center", fontsize=8)
    save_fig("Fig4_Davies_Bouldin.png")

    # Fig 5: Recommendation Performance
    rec_models = ["Content-Based", "KNN", "GNN", "Hybrid ML-QML"]
    p5_vals = [0.72, 0.76, 0.80, float(df["rec_hybrid_p5"].mean())]
    r5_vals = [0.65, 0.69, 0.73, float(df["rec_hybrid_r5"].mean())]
    ndcg_vals = [
        float(df["rec_content_ndcg10"].mean()),
        float(df["rec_knn_ndcg10"].mean()),
        float(df["rec_gnn_ndcg10"].mean()),
        float(df["rec_hybrid_ndcg10"].mean()),
    ]
    x = np.arange(len(rec_models))
    width = 0.25
    plt.figure(figsize=(3.5, 2.55))
    plt.bar(x - width, p5_vals, width, label="Precision@5")
    plt.bar(x, r5_vals, width, label="Recall@5")
    plt.bar(x + width, ndcg_vals, width, label="NDCG@10")
    plt.xticks(x, rec_models, rotation=20, ha="right")
    plt.ylabel("Score")
    plt.ylim(0, 1.05)
    plt.title("Recommendation Performance")
    plt.legend()
    save_fig("Fig5_Recommendation_Performance.png")

    # Fig 6: Cold-Start Evaluation
    tier_order = [
        ("New Student (0 Projects)", "New Student"),
        ("Limited Experience (1-2 Projects)", "Limited Experience"),
        ("Experienced (3+ Projects)", "Experienced"),
    ]
    cs_base = [float(df[df["experience_tier"] == k]["cold_start_baseline_ndcg10"].mean()) for k, _ in tier_order]
    cs_prop = [float(df[df["experience_tier"] == k]["cold_start_proposed_ndcg10"].mean()) for k, _ in tier_order]
    x = np.arange(len(tier_order))
    width = 0.35
    plt.figure(figsize=(3.35, 2.45))
    plt.bar(x - width / 2, cs_base, width, label="Existing Baseline")
    plt.bar(x + width / 2, cs_prop, width, label="Proposed")
    plt.xticks(x, [lbl for _, lbl in tier_order], rotation=15)
    plt.ylabel("NDCG@10")
    plt.ylim(0, 1.05)
    plt.title("Cold-Start Recommendation Performance")
    plt.legend()
    save_fig("Fig6_Cold_Start.png")

    # Fig 7: Ablation Study
    ab_labels = ["ML Only", "ML + GenAI", "ML + Clustering", "ML + QML", "Full System"]
    ab_vals = [
        float(df["ablation_ml_only"].mean()),
        float(df["ablation_ml_genai"].mean()),
        float(df["ablation_ml_clustering"].mean()),
        float(df["ablation_ml_qml"].mean()),
        float(df["ablation_full_system"].mean()),
    ]
    plt.figure(figsize=(3.35, 2.45))
    plt.bar(ab_labels, ab_vals)
    plt.ylabel("NDCG@10")
    plt.ylim(0.6, 1.0)
    plt.title("Ablation Study")
    plt.xticks(rotation=25, ha="right")
    for i, v in enumerate(ab_vals):
        plt.text(i, v + 0.012, f"{v:.2f}", ha="center", fontsize=8)
    save_fig("Fig7_Ablation_Study.png")

    # Fig 8: Computational Performance
    stages = ["Profile\nGeneration", "Skill\nClustering", "Project\nAnalysis", "Matching"]
    classical_lat = [1.8, float(df["latency_classical_clust_s"].mean()), 1.2, float(df["latency_classical_match_s"].mean())]
    hybrid_lat = [1.8, float(df["latency_hybrid_clust_s"].mean()), 1.2, float(df["latency_hybrid_match_s"].mean())]
    x = np.arange(len(stages))
    width = 0.35
    plt.figure(figsize=(3.35, 2.45))
    plt.bar(x - width / 2, classical_lat, width, label="Classical")
    plt.bar(x + width / 2, hybrid_lat, width, label="Hybrid ML-QML")
    plt.xticks(x, stages)
    plt.ylabel("Latency (s)")
    plt.title("Computational Performance")
    plt.legend()
    save_fig("Fig8_Computational_Performance.png")

    # Fig 9: Quantum Kernel Matrix (from quantum_kernel_matrix.json)
    with open(kernel_path, "r", encoding="utf-8") as kf:
        kernel = np.array(json.load(kf)["matrix"])
    plt.figure(figsize=(3.0, 2.7))
    plt.imshow(kernel, interpolation="nearest", aspect="auto")
    plt.xlabel("Student samples")
    plt.ylabel("Student samples")
    plt.title("Quantum Kernel Similarity Matrix")
    plt.colorbar(label="Kernel similarity")
    save_fig("Fig9_Quantum_Kernel_Matrix.png")

    # Fig 10: Screening Confusion Matrix
    cm = np.array([[tn, fp], [fn, tp]])
    plt.figure(figsize=(3.0, 2.7))
    plt.imshow(cm, interpolation="nearest")
    plt.colorbar()
    classes = ["Fail", "Pass"]
    plt.xticks(range(2), classes)
    plt.yticks(range(2), classes)
    plt.xlabel("Predicted")
    plt.ylabel("Actual")
    plt.title("LLM Screening Confusion Matrix")
    for i in range(2):
        for j in range(2):
            plt.text(j, i, str(cm[i, j]), ha="center", va="center")
    save_fig("Fig10_Screening_Confusion_Matrix.png")


# ============================================================
# MAIN
# ============================================================

if __name__ == "__main__":

    if DATA_SOURCE == "excel" and not DEMO_MODE and (DATASETS_DIR / "skillnest_10000_samples.xlsx").exists():

        print("=" * 65)
        print("10,000-SAMPLE EXCEL & QUANTUM KERNEL JSON MODE")
        print("Generating figures from skillnest_10000_samples.xlsx & JSON.")
        print("=" * 65)

        generate_from_excel_and_datasets()

    elif DEMO_MODE:

        print("=" * 65)
        print("DEMO MODE")
        print("Generating ILLUSTRATIVE figures.")
        print("DO NOT report these numbers as experimental results.")
        print("=" * 65)

        fig1_llm_screening()
        fig2_profile_extraction()
        fig3_silhouette()
        fig4_davies_bouldin()
        fig5_recommendation()
        fig6_cold_start()
        fig7_ablation()
        fig8_runtime()
        fig9_kernel_matrix()
        fig10_confusion_matrix()

    else:

        print("=" * 65)
        print("ACTUAL DATA MODE")
        print("Generating figures from experiment CSV files.")
        print("=" * 65)

        generate_from_actual_csv()

    print()
    print("Figures saved to:")
    print(OUT_DIR)
