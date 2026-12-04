export type UserRole = "student" | "client" | "admin";

export type VerificationBadgeType = 
  | "self_declared" 
  | "ai_verified" 
  | "portfolio_verified" 
  | "project_evidence";

export interface SkillItem {
  id: string;
  name: string;
  normalizedName: string;
  category: "AI/ML" | "Web Development" | "Cloud & DevOps" | "Data Science" | "Mobile" | "Cybersecurity" | "UI/UX" | "Core CS";
  score: number; // 0 to 100
  badge: VerificationBadgeType;
  evidence?: string;
  verifiedAt?: string;
}

export interface StudentProfile {
  id: string;
  userId: string;
  name: string;
  email: string;
  avatar: string;
  college: string;
  department: string;
  degree: string;
  year: string;
  bio: string;
  aiSummary?: string;
  domains: string[];
  primaryDomain?: string;
  split?: "train" | "test";
  interests: string[];
  resumeUrl?: string;
  resumeFileName?: string;
  
  // Verification
  verificationStatus: "unverified" | "in_progress" | "verified" | "rejected";
  overallCompetency: number; // 0 to 100
  technicalScore: number;
  problemSolvingScore: number;
  domainKnowledgeScore: number;
  communicationScore: number;
  
  // Skills
  skills: SkillItem[];
  skillVector?: number[]; // 40-dimensional numerical representation
  reducedVector?: number[]; // 6-dimensional PCA representation
  
  // Clustering
  clusterId: number; // 0 to 4
  clusterLabel: string;
  clusterSimilarity: number; // 0 to 100
  
  // Stats
  projectsCompleted: number;
  earnings: number;
  rating: number;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  createdAt: string;
}

export interface ClientProfile {
  id: string;
  userId: string;
  name: string;
  email: string;
  avatar: string;
  company: string;
  organizationType: "Startup" | "Enterprise" | "Academic Lab" | "Non-Profit" | "Individual";
  website: string;
  industry: string;
  description: string;
  projectsPosted: number;
  rating: number;
  location: string;
}

export interface ScreeningQuestion {
  id: string;
  domain: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  type: "mcq" | "code_analysis" | "scenario" | "problem_solving";
  question: string;
  codeSnippet?: string;
  options?: string[];
  correctAnswer?: number | string;
  skillEvaluated: string;
  explanation: string;
}

export interface ScreeningAttempt {
  id: string;
  studentId: string;
  studentName: string;
  domain: string;
  date: string;
  technicalScore: number;
  problemSolvingScore: number;
  domainKnowledgeScore: number;
  communicationScore: number;
  overallScore: number;
  status: "Passed" | "Failed";
  groundTruthStatus?: "Passed" | "Failed";
  split?: "train" | "test";
  verifiedSkills: string[];
  feedback: string;
}

export interface ProjectRequirement {
  domain: string;
  requiredSkills: string[];
  technologies: string[];
  complexity: "Beginner" | "Intermediate" | "Advanced";
  experienceLevel: "Entry" | "Intermediate" | "Expert";
  constraints: string[];
  expectedDeliverables: string[];
  requirementVector?: number[]; // 40-dimensional
  reducedVector?: number[]; // 6-dimensional
}

export interface ProjectItem {
  id: string;
  clientId: string;
  clientName: string;
  clientCompany: string;
  clientAvatar: string;
  title: string;
  description: string;
  budget: string;
  budgetNum: number;
  deadline: string;
  timelineWeeks: number;
  status: "Open" | "In Progress" | "Completed" | "Review";
  domain: string;
  complexity: "Beginner" | "Intermediate" | "Advanced";
  skills: string[];
  requirements: ProjectRequirement;
  applicantsCount: number;
  matchedClusterId: number;
  split?: "train" | "test";
  createdAt: string;
}

export interface RecommendationExplanation {
  skillMatchScore: number; // 0 to 100
  matchedSkills: string[];
  missingSkills: string[];
  clusterRelevanceScore: number;
  clusterLabel: string;
  competencyScore: number;
  experienceScore: number;
  relevantProjectsCount: number;
  projectSimilarityScore: number;
  reasons: string[];
}

export interface RecommendationResult {
  student: StudentProfile;
  finalScore: number; // 0 to 100
  rank: number;
  explanation: RecommendationExplanation;
}

export interface ApplicationItem {
  id: string;
  projectId: string;
  projectTitle: string;
  projectDomain: string;
  projectBudget: string;
  clientId: string;
  clientCompany: string;
  studentId: string;
  studentName: string;
  studentAvatar: string;
  studentCollege: string;
  studentCompetency: number;
  coverMessage: string;
  relevantSkills: string[];
  matchScore: number;
  status: "Pending" | "Shortlisted" | "Accepted" | "Rejected";
  appliedAt: string;
  updatedAt: string;
}

export interface ClusterInfo {
  clusterId: number;
  label: string;
  description: string;
  dominantSkills: { name: string; weight: number }[];
  studentCount: number;
  color: string;
  representativeVector: number[];
}

export interface ResearchMetrics {
  screening: {
    agreement: number;
    precision: number;
    recall: number;
    f1: number;
  };
  clustering: {
    kmeansDBI: number;
    gmmDBI: number;
    qkSpectralDBI: number;
    hybridDBI: number;
    kmeansSil: number;
    gmmSil: number;
    qkSpectralSil: number;
    hybridSil: number;
  };
  recommendation: {
    contentBased: { p5: number; r5: number; ndcg10: number };
    knn: { p5: number; r5: number; ndcg10: number };
    gnn: { p5: number; r5: number; ndcg10: number };
    hybridQML: { p5: number; r5: number; ndcg10: number };
  };
  coldStart: {
    newStudents: { baseline: number; proposed: number };
    limitedExp: { baseline: number; proposed: number };
    experienced: { baseline: number; proposed: number };
  };
  ablation: {
    mlOnly: number;
    plusGenAI: number;
    plusClustering: number;
    plusQML: number;
    fullFramework: number;
  };
}
