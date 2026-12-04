# SkillNest — Hybrid ML–QML Student Freelancing Platform

SkillNest is an intelligent student freelancing and talent-matching platform combining **GenAI technical screening**, **40-dimensional skill vectorization with 6-D PCA reduction**, **6-qubit `ZZFeatureMap` Fidelity Quantum Kernel similarity**, and **Quantum-Kernel Spectral Clustering (`QK-Spectral`)** with explainable multi-factor recommendations.

---

## Key Capabilities

- **Multi-Role Platform (`Student`, `Client`, `Admin`)**:
  - **Student Portal (`/student/*`)**: Skill management mapped to a 40-skill taxonomy, automated domain screening assessments, verification badges (`ai_verified`, `project_evidence`, `portfolio_verified`, `self_declared`), portfolio tracking, and project applications.
  - **Client Portal (`/client/*`)**: Natural-language project requirement extraction into 40-D/6-D vectors, top-N quantum-classical student ranking with explainable match breakdowns, and application management.
  - **Research & Admin Portal (`/admin/*`)**: Live platform metrics, 5-cluster QML Competency Explorer (`/admin/clusters`), screening logs (`/admin/screenings`), and the IEEE Research Evaluation Suite (`/admin/evaluation`).
- **Hybrid ML–QML Pipeline**:
  - **Vectorization & PCA**: Converts verified student skills and project requirements into 40-D taxonomy vectors and projects them into 6-D quantum rotation angles in `[0.05, π]`.
  - **Quantum Kernel & Spectral Clustering**: Evaluates pairwise state fidelity $K(x_i, x_j) = |\langle \Phi(x_i) | \Phi(x_j) \rangle|^2$ using a 6-qubit `ZZFeatureMap` (`reps = 2`, `Full` entanglement) and partitions talent into 5 competency clusters via normalized graph Laplacian spectral clustering.
  - **Explainable Recommendation Scoring**: Combines Skill Match (`0.35`), Cluster Relevance (`0.20`), Verified Competency (`0.20`), Experience (`0.15`), and Quantum Kernel Similarity (`0.10`).

---

## Experimental Setup

All dataset parameters and model configurations are defined in `src/data/datasets/experimental_setup.json`:

| Parameter | Configuration |
| :--- | :--- |
| Student profiles | 20 (`16` train / `4` test) |
| Client projects | 10 (`8` train / `2` test) |
| Skill features | 40 (`skill_taxonomy.json`) |
| Technical domains | 6 (`AI / Machine Learning`, `Data Science`, `Full Stack / Web Development`, `Cloud & DevOps`, `UI/UX & Frontend`, `Mobile Development`) |
| Screening samples | 30 (`24` train / `6` test) |
| Planned train/test split | `80:20` |
| Number of clusters | 5 |
| PCA components | 6 |
| Quantum feature map | `ZZFeatureMap` |
| Number of qubits | 6 |
| Feature-map repetitions | 2 |
| Entanglement | Full |
| Quantum kernel | Fidelity Quantum Kernel |
| Execution backend | Statevector simulator |
| Classical clustering baselines | K-Means, GMM |
| Quantum-kernel clustering baseline | QK-Spectral |
| Proposed clustering configuration | Hybrid ML–QML |
| Recommendation baselines | Content-Based, KNN, GNN |
| Proposed recommendation configuration | Hybrid ML–QML |

---

## Project Structure

```text
skillnest-mvp-showcase/
├── src/
│   ├── contexts/PlatformContext.tsx       # Application state & versioned localStorage sync
│   ├── data/datasets/                     # Bundled JSON datasets (students, projects, screenings, taxonomy, setup, 20x20 kernel matrix)
│   ├── pages/
│   │   ├── student/                       # Student dashboard, screening flow, skills & applications
│   │   ├── client/                        # Client dashboard, project analysis & QML recommendations
│   │   └── admin/                         # Admin telemetry, cluster explorer & IEEE evaluation suite
│   ├── services/
│   │   ├── quantumEngine.ts               # 40-D vectorization, 6-D PCA, Fidelity Quantum Kernel & ranking
│   │   ├── geminiService.ts               # Domain screening question bank & submission evaluator
│   │   └── mockData.ts                    # Dataset loaders & evaluation benchmark metrics
│   └── types/platform.ts                  # TypeScript domain models
├── ieee_figures/                          # Generated IEEE evaluation figures (Fig 1–Fig 10)
├── model.py                               # IEEE figure generator (supports 10k Excel + JSON datasets, CSV, or demo mode)
├── vercel.json                            # SPA fallback rewrites for Vercel deployment
└── package.json
```

In the parent workspace (`SkillNest/`), the Python ML/QML modules and FastAPI microservice include:
- `ml/preprocessing/skill_vectorizer.py` — 40-D skill vectorization & 6-D PCA angle reduction
- `qml/feature_map/zz_feature_map.py` — 6-qubit `ZZFeatureMap` (`reps=2`, `Full` entanglement) statevector circuit
- `qml/kernel/fidelity_kernel.py` — Fidelity Quantum Kernel matrix computation
- `qml/clustering/spectral_clustering.py` — Normalized symmetric Laplacian `QK-Spectral` clustering
- `ai-service/main.py` — FastAPI microservice exposing `/ai/*` and `/datasets/*` endpoints
- `datasets/skillnest_10000_samples.xlsx` — 10,000-sample synthetic benchmark workbook for `model.py` figure generation

---

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Python 3.10+ (optional, for `model.py`, `ai-service/main.py`, and QML scripts)

### Run Frontend Locally

```sh
npm install
npm run dev
```

### Build & Test

```sh
npm run build
npm run test
npm run lint
```

### Generate IEEE Figures (Python)

```sh
python model.py
```

Figures are saved to `ieee_figures/` (`Fig1_LLM_Screening_Evaluation.png` through `Fig10_Screening_Confusion_Matrix.png`).

---

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, React Router DOM, Recharts, Lucide Icons
- **ML / QML & API (Python)**: NumPy, Pandas, Matplotlib, OpenPyXL, FastAPI
- **Deployment**: Vercel (`vercel.json` SPA rewrites + `allowScripts` configured for `@swc/core` and `esbuild`)
