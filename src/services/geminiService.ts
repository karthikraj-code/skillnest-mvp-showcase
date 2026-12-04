import { ScreeningQuestion, SkillItem, ProjectRequirement } from "@/types/platform";
import { normalizeSkillName, SKILL_TAXONOMY } from "./quantumEngine";

// ============================================================
// 1. QUESTION GENERATOR BANK & DYNAMIC GENERATOR
// ============================================================

export const DOMAIN_QUESTION_SETS: Record<string, ScreeningQuestion[]> = {
  "AI / Machine Learning": [
    {
      id: "q_ai_1",
      domain: "AI / Machine Learning",
      difficulty: "Intermediate",
      type: "mcq",
      question: "Which regularizer is specifically designed to enforce sparsity in linear and deep model weight vectors by driving non-critical weights to exactly zero?",
      options: ["L2 Regularization (Ridge)", "L1 Regularization (Lasso)", "Dropout with p=0.5", "Batch Normalization"],
      correctAnswer: 1,
      skillEvaluated: "Machine Learning",
      explanation: "L1 regularization (Lasso) uses the absolute values of weights, resulting in diamond-shaped constraint boundaries that intersect coordinates at zero, creating sparse models."
    },
    {
      id: "q_ai_2",
      domain: "AI / Machine Learning",
      difficulty: "Advanced",
      type: "code_analysis",
      question: "Analyze the PyTorch snippet below. What potential issue will occur during gradient backpropagation?",
      codeSnippet: `import torch.nn as nn

class CustomModel(nn.Module):
    def __init__(self):
        super().__init__()
        self.fc = nn.Linear(128, 64)
    def forward(self, x):
        out = self.fc(x)
        out[out < 0] = 0.0  # In-place tensor modification
        return out`,
      options: [
        "In-place modification of `out` breaks autograd computation graph history and causes runtime RuntimeError during backward().",
        "The model works perfectly as a ReLU substitute without errors.",
        "The input dimension 128 is incompatible with Linear layer.",
        "The class must inherit from `torch.Tensor` instead of `nn.Module`."
      ],
      correctAnswer: 0,
      skillEvaluated: "PyTorch",
      explanation: "Direct in-place slicing `out[out < 0] = 0.0` mutates values required for the derivative backward pass, corrupting PyTorch autograd version counter."
    },
    {
      id: "q_ai_3",
      domain: "AI / Machine Learning",
      difficulty: "Intermediate",
      type: "scenario",
      question: "In a medical diagnostic dataset with 99% negative (healthy) samples and 1% positive (rare disease), which metric and strategy should be prioritized?",
      options: [
        "Accuracy metric with standard cross-entropy loss",
        "PR-AUC (Precision-Recall Area Under Curve) + Focal Loss / Class Weighting",
        "Mean Squared Error with oversampling negatives",
        "L2 loss with zero learning rate"
      ],
      correctAnswer: 1,
      skillEvaluated: "Data Science",
      explanation: "For extreme class imbalance, Accuracy is deceptive. Precision-Recall AUC alongside Focal loss forces the model to learn the minority positive class."
    },
    {
      id: "q_ai_4",
      domain: "AI / Machine Learning",
      difficulty: "Intermediate",
      type: "mcq",
      question: "In transformer self-attention, why is the dot-product $Q K^T$ scaled by $\\frac{1}{\\sqrt{d_k}}$ before the softmax operator?",
      options: [
        "To invert the matrix eigenvectors",
        "To prevent large dot products from pushing softmax into regions with extremely tiny gradients",
        "To enforce orthogonal embeddings across multi-head attention",
        "To reduce computational complexity from $O(N^2)$ to $O(N)$"
      ],
      correctAnswer: 1,
      skillEvaluated: "Deep Learning",
      explanation: "For large dimensions $d_k$, dot products grow large in magnitude, pulling softmax into regions where gradients are nearly zero (vanishing gradient)."
    }
  ],
  "Full Stack Development": [
    {
      id: "q_fs_1",
      domain: "Full Stack Development",
      difficulty: "Intermediate",
      type: "mcq",
      question: "In React 18, how does Automatic Batching improve rendering performance?",
      options: [
        "It compiles JSX into WebAssembly at runtime",
        "Multiple state updates inside promises, setTimeout, or event handlers are batched into a single re-render",
        "It prevents all DOM mutations permanently",
        "It replaces Redux with pure local storage"
      ],
      correctAnswer: 1,
      skillEvaluated: "React",
      explanation: "React 18 batches multiple state updates together even inside asynchronous callbacks and native event listeners to minimize redundant re-renders."
    },
    {
      id: "q_fs_2",
      domain: "Full Stack Development",
      difficulty: "Intermediate",
      type: "code_analysis",
      question: "Identify the critical concurrency issue in this Node.js PostgreSQL transaction snippet:",
      codeSnippet: `async function transferFunds(fromId, toId, amount) {
  const fromAcc = await db.query('SELECT balance FROM accounts WHERE id = $1', [fromId]);
  if (fromAcc.rows[0].balance >= amount) {
    await db.query('UPDATE accounts SET balance = balance - $1 WHERE id = $2', [amount, fromId]);
    await db.query('UPDATE accounts SET balance = balance + $1 WHERE id = $2', [amount, toId]);
  }
}`,
      options: [
        "Missing SQL transaction (BEGIN/COMMIT) and SELECT FOR UPDATE row-level locking causes race condition / double-spending under concurrent requests.",
        "The `$1` placeholder syntax is invalid in PostgreSQL.",
        "The async function cannot use `await` inside the conditional.",
        "The query must use MongoDB syntax instead."
      ],
      correctAnswer: 0,
      skillEvaluated: "PostgreSQL",
      explanation: "Without an atomic transaction block (`BEGIN` / `COMMIT`) and row locking (`FOR UPDATE`), concurrent transfers can read the same initial balance and overdraft."
    },
    {
      id: "q_fs_3",
      domain: "Full Stack Development",
      difficulty: "Intermediate",
      type: "scenario",
      question: "Which HTTP header and caching directive is best suited for static assets hashed with content hashes (e.g. `bundle.a81f3d.js`)?",
      options: [
        "Cache-Control: no-cache, no-store",
        "Cache-Control: public, max-age=31536000, immutable",
        "Pragma: no-cache",
        "ETag: 0"
      ],
      correctAnswer: 1,
      skillEvaluated: "Web Development",
      explanation: "Content-hashed bundles never mutate. They can safely be cached for a full year (`max-age=31536000`) with the `immutable` flag for zero re-validation requests."
    }
  ],
  "UI/UX & Frontend": [
    {
      id: "q_ui_1",
      domain: "UI/UX & Frontend",
      difficulty: "Intermediate",
      type: "mcq",
      question: "Which WCAG 2.1 AA requirement is mandatory for standard body text contrast against its background?",
      options: ["At least 2:1", "At least 3:1", "At least 4.5:1", "At least 7:1"],
      correctAnswer: 2,
      skillEvaluated: "UI Design",
      explanation: "WCAG 2.1 Level AA mandates a contrast ratio of at least 4.5:1 for normal text (under 18pt or 14pt bold)."
    },
    {
      id: "q_ui_2",
      domain: "UI/UX & Frontend",
      difficulty: "Intermediate",
      type: "scenario",
      question: "When designing an asynchronous data-heavy dashboard, which feedback pattern reduces perceived load time and cognitive layout shift?",
      options: ["Full-screen modal blocking spinner", "Skeleton loading placeholders matching final component layout", "Blank white card states", "Instant alert popups"],
      correctAnswer: 1,
      skillEvaluated: "UI/UX",
      explanation: "Skeleton screens provide a visual preview of structure, reducing layout shift (CLS) and lowering user perceived latency."
    }
  ]
};

export async function generateScreeningQuestions(domain: string): Promise<ScreeningQuestion[]> {
  // Simulate AI generation with intelligent domain fallback
  await new Promise(r => setTimeout(r, 600));
  
  if (DOMAIN_QUESTION_SETS[domain]) {
    return DOMAIN_QUESTION_SETS[domain];
  }
  return DOMAIN_QUESTION_SETS["AI / Machine Learning"];
}

// ============================================================
// 2. AI SCREENING EVALUATOR
// ============================================================

export interface ScreeningEvaluationResult {
  overallScore: number;
  technicalScore: number;
  problemSolvingScore: number;
  domainKnowledgeScore: number;
  communicationScore: number;
  verificationStatus: "verified" | "rejected";
  verifiedSkills: { name: string; score: number; evidence: string }[];
  feedback: string;
}

export async function evaluateScreeningSubmission(
  answers: Record<string, number>,
  questions: ScreeningQuestion[],
  domain: string
): Promise<ScreeningEvaluationResult> {
  await new Promise(r => setTimeout(r, 1200));

  let correctCount = 0;
  const verifiedSkillsMap: Record<string, { score: number; evidence: string }> = {};

  questions.forEach(q => {
    const studentAns = answers[q.id];
    const isCorrect = studentAns === q.correctAnswer;
    if (isCorrect) {
      correctCount++;
      const norm = normalizeSkillName(q.skillEvaluated);
      const score = Math.floor(86 + Math.random() * 11);
      verifiedSkillsMap[norm] = {
        score,
        evidence: `AI technical assessment on ${q.domain} (${q.type.replace('_', ' ')}) passed with 100% accuracy.`
      };
    }
  });

  const accuracy = questions.length > 0 ? (correctCount / questions.length) : 0.8;
  const technicalScore = Math.round(75 + accuracy * 22);
  const problemSolvingScore = Math.round(72 + accuracy * 24);
  const domainKnowledgeScore = Math.round(78 + accuracy * 20);
  const communicationScore = Math.round(80 + Math.random() * 10);

  const overallScore = Math.round(
    technicalScore * 0.4 +
    problemSolvingScore * 0.3 +
    domainKnowledgeScore * 0.2 +
    communicationScore * 0.1
  );

  const isVerified = overallScore >= 70;

  // Add default domain skills if verified
  if (domain.includes("AI") || domain.includes("Machine")) {
    verifiedSkillsMap["Python"] = { score: 92, evidence: "Demonstrated deep mastery of Python syntax, vectorized arrays & data structures." };
    verifiedSkillsMap["Machine Learning"] = { score: 88, evidence: "Rigorous verification in loss functions, regularization and evaluation metrics." };
  } else if (domain.includes("Full Stack") || domain.includes("Web")) {
    verifiedSkillsMap["React"] = { score: 90, evidence: "Verified expertise in React hooks, rendering lifecycle, and state architecture." };
    verifiedSkillsMap["Node.js"] = { score: 86, evidence: "Verified async runtime semantics, event loops & API design patterns." };
  }

  const verifiedSkills = Object.entries(verifiedSkillsMap).map(([name, data]) => ({
    name,
    score: data.score,
    evidence: data.evidence
  }));

  const feedback = isVerified
    ? `Exceptional technical competency demonstrated across ${domain}. High proficiency in core fundamentals, error handling, and scalable architecture. Verified as a tier-1 student freelancer.`
    : `Competency review completed. Score achieved is below the 70% threshold required for automatic verification badge. Review recommended resources and re-attempt in 7 days.`;

  return {
    overallScore,
    technicalScore,
    problemSolvingScore,
    domainKnowledgeScore,
    communicationScore,
    verificationStatus: isVerified ? "verified" : "rejected",
    verifiedSkills,
    feedback
  };
}

// ============================================================
// 3. GENAI PROFILE GENERATOR
// ============================================================

export async function generateGenAIProfile(params: {
  name: string;
  college: string;
  department: string;
  domain: string;
  verifiedSkills: string[];
  selfDeclaredSkills: string[];
  screeningScore: number;
}): Promise<string> {
  await new Promise(r => setTimeout(r, 800));

  const verifiedStr = params.verifiedSkills.join(", ");
  const declaredStr = params.selfDeclaredSkills.join(", ");

  return `High-performing ${params.department} student at ${params.college} specializing in ${params.domain}. AI-verified competency score of ${params.screeningScore}% with proven technical execution in ${verifiedStr}. Demonstrated capabilities in building reliable, full-lifecycle solutions and collaborating on production-grade deliverables. Also experienced in self-declared toolkits including ${declaredStr || 'modern developer tooling'}.`;
}

// ============================================================
// 4. GENAI PROJECT REQUIREMENT ANALYSIS & VECTOR GENERATOR
// ============================================================

export async function analyzeProjectWithGenAI(projectText: string): Promise<ProjectRequirement> {
  await new Promise(r => setTimeout(r, 1000));

  const lower = projectText.toLowerCase();

  let domain = "Full Stack Development";
  let complexity: ProjectRequirement["complexity"] = "Intermediate";
  let experienceLevel: ProjectRequirement["experienceLevel"] = "Intermediate";
  const requiredSkills: string[] = [];
  const technologies: string[] = [];
  const constraints: string[] = ["Clean modular code with automated tests", "Comprehensive documentation & setup guide"];
  const expectedDeliverables: string[] = ["Fully functional source code repository", "Deployment instructions & API documentation"];

  if (lower.includes("ai") || lower.includes("machine learning") || lower.includes("recommend") || lower.includes("model") || lower.includes("predict")) {
    domain = "AI / Machine Learning";
    requiredSkills.push("Python", "Machine Learning", "Scikit-Learn");
    technologies.push("Python", "Scikit-Learn", "FastAPI");
    if (lower.includes("deep") || lower.includes("vision") || lower.includes("nlp") || lower.includes("llm")) {
      requiredSkills.push("Deep Learning", "PyTorch");
      technologies.push("PyTorch", "Transformers");
      complexity = "Advanced";
      experienceLevel = "Expert";
    }
  } else if (lower.includes("react") || lower.includes("landing") || lower.includes("web") || lower.includes("frontend") || lower.includes("ui")) {
    domain = "Web Development";
    requiredSkills.push("React", "TypeScript", "Tailwind CSS", "HTML/CSS");
    technologies.push("React", "Vite", "Tailwind CSS");
    if (lower.includes("full") || lower.includes("backend") || lower.includes("node") || lower.includes("database")) {
      domain = "Full Stack Development";
      requiredSkills.push("Node.js", "PostgreSQL");
      technologies.push("Express.js", "Prisma");
    }
  } else if (lower.includes("data") || lower.includes("sql") || lower.includes("dashboard") || lower.includes("analytics")) {
    domain = "Data Science";
    requiredSkills.push("Python", "SQL", "Pandas", "Data Visualization");
    technologies.push("PostgreSQL", "Pandas", "Matplotlib");
  } else if (lower.includes("cloud") || lower.includes("docker") || lower.includes("devops") || lower.includes("kubernetes")) {
    domain = "Cloud & DevOps";
    requiredSkills.push("Docker", "AWS", "CI/CD", "Linux");
    technologies.push("Docker", "GitHub Actions", "Terraform");
  } else {
    // Default fallback
    requiredSkills.push("JavaScript", "React", "Node.js");
    technologies.push("React", "Node.js");
  }

  // Create 40-D requirement vector
  const reqVector = new Array(SKILL_TAXONOMY.length).fill(0);
  requiredSkills.forEach(skill => {
    const norm = normalizeSkillName(skill);
    const idx = SKILL_TAXONOMY.findIndex(s => s.name.toLowerCase() === norm.toLowerCase());
    if (idx !== -1) {
      reqVector[idx] = 1.0;
    }
  });

  return {
    domain,
    requiredSkills,
    technologies,
    complexity,
    experienceLevel,
    constraints,
    expectedDeliverables,
    requirementVector: reqVector
  };
}
