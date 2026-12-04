import { StudentProfile, ClientProfile, ProjectItem, ApplicationItem, ScreeningAttempt, ResearchMetrics } from "@/types/platform";
import { createSkillVector, computePCA6D } from "./quantumEngine";
import studentsDatasetJson from "../../../datasets/students.json";
import projectsDatasetJson from "../../../datasets/projects.json";
import screeningsDatasetJson from "../../../datasets/screening_samples.json";
import experimentalSetupJson from "../../../datasets/experimental_setup.json";
import quantumKernelMatrixJson from "../../../datasets/quantum_kernel_matrix.json";

const STUDENT_AVATARS: Record<string, string> = {
  student_1: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  student_2: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
  student_3: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
  student_4: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
  student_5: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
};

const CLIENT_AVATARS: Record<string, string> = {
  client_1: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
  client_2: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
  client_3: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80"
};

function makeInitialsAvatar(name: string): string {
  const initials = name
    .split(" ")
    .map(p => p[0] || "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='120' height='120' rx='60' fill='#7c3aed'/><text x='50%' y='54%' dominant-baseline='middle' text-anchor='middle' fill='#ffffff' font-family='sans-serif' font-size='44' font-weight='bold'>${initials}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// ============================================================
// 0. EXPERIMENTAL SETUP & QUANTUM KERNEL MATRIX EXPORTS
// ============================================================

export const EXPERIMENTAL_SETUP = experimentalSetupJson;
export const QUANTUM_KERNEL_MATRIX_20X20 = quantumKernelMatrixJson;

// ============================================================
// 1. INITIAL STUDENTS (20 Profiles from datasets/students.json)
// ============================================================

export const INITIAL_STUDENTS: StudentProfile[] = (studentsDatasetJson as any[]).map(raw => {
  const skills = raw.skills.map((sk: any) => ({
    ...sk,
    category: sk.category as StudentProfile["skills"][number]["category"],
    badge: sk.badge as StudentProfile["skills"][number]["badge"]
  }));
  const skillVector = raw.skillVector || createSkillVector(skills);
  const reducedVector = raw.reducedVector || computePCA6D(skillVector);

  return {
    ...raw,
    avatar: STUDENT_AVATARS[raw.id] || makeInitialsAvatar(raw.name),
    aiSummary:
      raw.aiSummary ||
      `${raw.department} student at ${raw.college} specializing in ${raw.primaryDomain || raw.domains?.[0] || "Software Engineering"} with ${raw.overallCompetency}% AI-verified competency. Assigned to ${raw.clusterLabel} (${raw.clusterSimilarity}% Quantum Fidelity).`,
    verificationStatus: raw.verificationStatus as StudentProfile["verificationStatus"],
    skills,
    skillVector,
    reducedVector
  };
});

// ============================================================
// 2. INITIAL CLIENT ORGANIZATIONS
// ============================================================

export const INITIAL_CLIENTS: ClientProfile[] = [
  {
    id: "client_1",
    userId: "usr_rahul",
    name: "Rahul Verma",
    email: "rahul@startupx.io",
    avatar: CLIENT_AVATARS.client_1,
    company: "StartupX Technologies",
    organizationType: "Startup",
    website: "https://startupx.io",
    industry: "Fintech & AI",
    description: "Building next-generation intelligent financial portfolio management and automated risk advisory systems.",
    projectsPosted: 12,
    rating: 4.8,
    location: "Bengaluru, India"
  },
  {
    id: "client_2",
    userId: "usr_meera",
    name: "Dr. Meera Iyer",
    email: "m.iyer@healthai-labs.org",
    avatar: CLIENT_AVATARS.client_2,
    company: "HealthAI Research Labs",
    organizationType: "Academic Lab",
    website: "https://healthai-labs.org",
    industry: "Healthcare & AI",
    description: "Pioneering clinical AI research and medical imaging segmentation tools in collaboration with leading hospitals.",
    projectsPosted: 6,
    rating: 5.0,
    location: "Hyderabad, India"
  },
  {
    id: "client_3",
    userId: "usr_vikas",
    name: "Vikas Kapoor",
    email: "vikas@growthlabs.co",
    avatar: CLIENT_AVATARS.client_3,
    company: "GrowthLabs Digital",
    organizationType: "Enterprise",
    website: "https://growthlabs.co",
    industry: "E-Commerce SaaS",
    description: "Modern e-commerce optimization, storefront scaling, and conversion analytics platforms.",
    projectsPosted: 18,
    rating: 4.9,
    location: "Mumbai, India"
  }
];

// ============================================================
// 3. INITIAL PROJECTS (10 Projects from datasets/projects.json)
// ============================================================

export const INITIAL_PROJECTS: ProjectItem[] = (projectsDatasetJson as any[]).map(raw => ({
  ...raw,
  clientAvatar: CLIENT_AVATARS[raw.clientId] || makeInitialsAvatar(raw.clientName),
  status: raw.status as ProjectItem["status"],
  complexity: raw.complexity as ProjectItem["complexity"]
}));

// ============================================================
// 4. INITIAL APPLICATIONS
// ============================================================

export const INITIAL_APPLICATIONS: ApplicationItem[] = [
  {
    id: "app_1",
    projectId: "proj_1",
    projectTitle: "AI-Powered E-Commerce Recommendation System",
    projectDomain: "AI / Machine Learning",
    projectBudget: "₹18,000",
    clientId: "client_1",
    clientCompany: "StartupX Technologies",
    studentId: "student_1",
    studentName: "Priya Sharma",
    studentAvatar: STUDENT_AVATARS.student_1,
    studentCollege: "IIT Delhi",
    studentCompetency: 87,
    coverMessage: "I have deep expertise in building Scikit-Learn recommendation engines with sub-50ms inference times. My AI verification score of 91% in ML and past project history make me ideal for this deliverable.",
    relevantSkills: ["Python", "Machine Learning", "Scikit-Learn", "FastAPI"],
    matchScore: 94,
    status: "Shortlisted",
    appliedAt: "2025-03-29",
    updatedAt: "2025-03-30"
  },
  {
    id: "app_2",
    projectId: "proj_2",
    projectTitle: "Full-Stack SaaS Analytics Dashboard with React & Node",
    projectDomain: "Full Stack / Web Development",
    projectBudget: "₹22,000",
    clientId: "client_3",
    clientCompany: "GrowthLabs Digital",
    studentId: "student_2",
    studentName: "Arjun Patel",
    studentAvatar: STUDENT_AVATARS.student_2,
    studentCollege: "BITS Pilani",
    studentCompetency: 89,
    coverMessage: "I specialize in React 18 and PostgreSQL performance optimization. I have built 4 similar analytics platforms with Framer Motion charts and role-based access control.",
    relevantSkills: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    matchScore: 92,
    status: "Pending",
    appliedAt: "2025-03-28",
    updatedAt: "2025-03-28"
  },
  {
    id: "app_3",
    projectId: "proj_3",
    projectTitle: "Modern Fintech Landing Page & Figma Design System",
    projectDomain: "UI/UX & Frontend",
    projectBudget: "₹14,000",
    clientId: "client_1",
    clientCompany: "StartupX Technologies",
    studentId: "student_3",
    studentName: "Ananya Sen",
    studentAvatar: STUDENT_AVATARS.student_3,
    studentCollege: "NIT Trichy",
    studentCompetency: 91,
    coverMessage: "I have prepared design systems for 11 clients. I can deliver a comprehensive Figma component system with token variables and code the React frontend in under 10 days.",
    relevantSkills: ["Figma", "UI Design", "Tailwind CSS", "React"],
    matchScore: 95,
    status: "Accepted",
    appliedAt: "2025-03-29",
    updatedAt: "2025-03-31"
  }
];

// ============================================================
// 5. INITIAL SCREENING ATTEMPTS (30 Samples from datasets/screening_samples.json)
// ============================================================

export const INITIAL_SCREENINGS: ScreeningAttempt[] = (screeningsDatasetJson as any[]).map(raw => ({
  ...raw,
  status: raw.status as ScreeningAttempt["status"],
  groundTruthStatus: raw.groundTruthStatus as ScreeningAttempt["groundTruthStatus"]
}));

// ============================================================
// 6. RESEARCH EVALUATION BENCHMARK METRICS (10,000-Sample & IEEE Standard)
// ============================================================

export const INITIAL_RESEARCH_METRICS: ResearchMetrics = {
  screening: {
    agreement: 90.1,
    precision: 91.61,
    recall: 89.11,
    f1: 90.34
  },
  clustering: {
    kmeansDBI: 0.74,
    gmmDBI: 0.81,
    qkSpectralDBI: 0.63,
    hybridDBI: 0.56,
    kmeansSil: 0.61,
    gmmSil: 0.58,
    qkSpectralSil: 0.64,
    hybridSil: 0.68
  },
  recommendation: {
    contentBased: { p5: 0.72, r5: 0.65, ndcg10: 0.74 },
    knn: { p5: 0.76, r5: 0.69, ndcg10: 0.78 },
    gnn: { p5: 0.80, r5: 0.73, ndcg10: 0.82 },
    hybridQML: { p5: 0.84, r5: 0.78, ndcg10: 0.89 }
  },
  coldStart: {
    newStudents: { baseline: 0.51, proposed: 0.76 },
    limitedExp: { baseline: 0.64, proposed: 0.81 },
    experienced: { baseline: 0.78, proposed: 0.86 }
  },
  ablation: {
    mlOnly: 0.78,
    plusGenAI: 0.82,
    plusClustering: 0.85,
    plusQML: 0.87,
    fullFramework: 0.89
  }
};
