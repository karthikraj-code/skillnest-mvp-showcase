import React, { createContext, useContext, useState, useEffect } from "react";
import {
  UserRole,
  StudentProfile,
  ClientProfile,
  ProjectItem,
  ApplicationItem,
  ScreeningAttempt,
  ResearchMetrics,
  ProjectRequirement,
  SkillItem
} from "@/types/platform";
import {
  INITIAL_STUDENTS,
  INITIAL_CLIENTS,
  INITIAL_PROJECTS,
  INITIAL_APPLICATIONS,
  INITIAL_SCREENINGS,
  INITIAL_RESEARCH_METRICS
} from "@/services/mockData";
import {
  createSkillVector,
  computePCA6D,
  assignClusterByQuantumKernel,
  RecommendationWeights,
  DEFAULT_WEIGHTS
} from "@/services/quantumEngine";
import { toast } from "sonner";

interface PlatformContextType {
  // Auth & Roles
  role: UserRole;
  setRole: (role: UserRole) => void;
  currentStudent: StudentProfile;
  currentClient: ClientProfile;
  
  // Data
  students: StudentProfile[];
  clients: ClientProfile[];
  projects: ProjectItem[];
  applications: ApplicationItem[];
  screenings: ScreeningAttempt[];
  researchMetrics: ResearchMetrics;
  
  // Weights
  recommendationWeights: RecommendationWeights;
  setRecommendationWeights: (weights: RecommendationWeights) => void;
  
  // Actions - Student
  updateStudentProfile: (updates: Partial<StudentProfile>) => void;
  addStudentSkill: (skill: Omit<SkillItem, "id">) => void;
  submitStudentScreening: (result: {
    domain: string;
    overallScore: number;
    technicalScore: number;
    problemSolvingScore: number;
    domainKnowledgeScore: number;
    communicationScore: number;
    verifiedSkills: { name: string; score: number; evidence: string }[];
    feedback: string;
  }) => void;
  applyForProject: (projectId: string, coverMessage: string) => void;
  
  // Actions - Client
  createProject: (projectData: Partial<ProjectItem>, requirements: ProjectRequirement) => ProjectItem;
  updateApplicationStatus: (appId: string, status: ApplicationItem["status"]) => void;
  
  // Actions - Admin
  toggleStudentVerification: (studentId: string) => void;
  resetToDefaults: () => void;
}

const PlatformContext = createContext<PlatformContextType | undefined>(undefined);

const DATA_VERSION = "2.0.0";

function loadVersionedStorage<T>(key: string, fallback: T): T {
  const version = localStorage.getItem("skillnest_data_version");
  if (version !== DATA_VERSION) {
    return fallback;
  }
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : fallback;
}

export const PlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRoleState] = useState<UserRole>(() => {
    return (localStorage.getItem("skillnest_role") as UserRole) || "student";
  });

  const [students, setStudents] = useState<StudentProfile[]>(() =>
    loadVersionedStorage("skillnest_students", INITIAL_STUDENTS)
  );

  const [clients, setClients] = useState<ClientProfile[]>(() =>
    loadVersionedStorage("skillnest_clients", INITIAL_CLIENTS)
  );

  const [projects, setProjects] = useState<ProjectItem[]>(() =>
    loadVersionedStorage("skillnest_projects", INITIAL_PROJECTS)
  );

  const [applications, setApplications] = useState<ApplicationItem[]>(() =>
    loadVersionedStorage("skillnest_applications", INITIAL_APPLICATIONS)
  );

  const [screenings, setScreenings] = useState<ScreeningAttempt[]>(() =>
    loadVersionedStorage("skillnest_screenings", INITIAL_SCREENINGS)
  );

  const [recommendationWeights, setRecommendationWeights] = useState<RecommendationWeights>(() =>
    loadVersionedStorage("skillnest_weights", DEFAULT_WEIGHTS)
  );

  const [researchMetrics] = useState<ResearchMetrics>(INITIAL_RESEARCH_METRICS);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("skillnest_data_version", DATA_VERSION);
  }, []);
  useEffect(() => {
    localStorage.setItem("skillnest_role", role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem("skillnest_students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("skillnest_projects", JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem("skillnest_applications", JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem("skillnest_weights", JSON.stringify(recommendationWeights));
  }, [recommendationWeights]);

  const currentStudent = students[0] || INITIAL_STUDENTS[0];
  const currentClient = clients[0] || INITIAL_CLIENTS[0];

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    toast.success(`Switched active view to ${newRole.toUpperCase()} mode`);
  };

  // Student Actions
  const updateStudentProfile = (updates: Partial<StudentProfile>) => {
    setStudents(prev => {
      const updated = prev.map(s => {
        if (s.id === currentStudent.id) {
          const newStudent = { ...s, ...updates };
          const vec = createSkillVector(newStudent.skills);
          const red = computePCA6D(vec);
          const clusterResult = assignClusterByQuantumKernel(red);
          newStudent.skillVector = vec;
          newStudent.reducedVector = red;
          newStudent.clusterId = clusterResult.clusterId;
          newStudent.clusterLabel = clusterResult.label;
          newStudent.clusterSimilarity = clusterResult.similarity;
          return newStudent;
        }
        return s;
      });
      return updated;
    });
    toast.success("Student profile updated successfully");
  };

  const addStudentSkill = (skill: Omit<SkillItem, "id">) => {
    const newSkill: SkillItem = {
      ...skill,
      id: `skill_${Date.now()}`
    };
    setStudents(prev => {
      return prev.map(s => {
        if (s.id === currentStudent.id) {
          const updatedSkills = [...s.skills, newSkill];
          const vec = createSkillVector(updatedSkills);
          const red = computePCA6D(vec);
          const clusterResult = assignClusterByQuantumKernel(red);
          return {
            ...s,
            skills: updatedSkills,
            skillVector: vec,
            reducedVector: red,
            clusterId: clusterResult.clusterId,
            clusterLabel: clusterResult.label,
            clusterSimilarity: clusterResult.similarity
          };
        }
        return s;
      });
    });
    toast.success(`Added skill ${skill.name}`);
  };

  const submitStudentScreening = (result: {
    domain: string;
    overallScore: number;
    technicalScore: number;
    problemSolvingScore: number;
    domainKnowledgeScore: number;
    communicationScore: number;
    verifiedSkills: { name: string; score: number; evidence: string }[];
    feedback: string;
  }) => {
    const isVerified = result.overallScore >= 70;

    // Add screening attempt log
    const newAttempt: ScreeningAttempt = {
      id: `scr_${Date.now()}`,
      studentId: currentStudent.id,
      studentName: currentStudent.name,
      domain: result.domain,
      date: new Date().toISOString().split("T")[0],
      technicalScore: result.technicalScore,
      problemSolvingScore: result.problemSolvingScore,
      domainKnowledgeScore: result.domainKnowledgeScore,
      communicationScore: result.communicationScore,
      overallScore: result.overallScore,
      status: isVerified ? "Passed" : "Failed",
      verifiedSkills: result.verifiedSkills.map(s => s.name),
      feedback: result.feedback
    };

    setScreenings(prev => [newAttempt, ...prev]);

    // Update current student
    setStudents(prev => {
      return prev.map(s => {
        if (s.id === currentStudent.id) {
          // Merge verified skills
          const updatedSkills = [...s.skills];
          result.verifiedSkills.forEach(vs => {
            const existingIdx = updatedSkills.findIndex(
              sk => sk.name.toLowerCase() === vs.name.toLowerCase()
            );
            if (existingIdx !== -1) {
              updatedSkills[existingIdx] = {
                ...updatedSkills[existingIdx],
                score: vs.score,
                badge: "ai_verified",
                evidence: vs.evidence,
                verifiedAt: new Date().toISOString()
              };
            } else {
              updatedSkills.push({
                id: `skill_${Date.now()}_${Math.random()}`,
                name: vs.name,
                normalizedName: vs.name,
                category: "AI/ML",
                score: vs.score,
                badge: "ai_verified",
                evidence: vs.evidence,
                verifiedAt: new Date().toISOString()
              });
            }
          });

          const vec = createSkillVector(updatedSkills);
          const red = computePCA6D(vec);
          const clusterResult = assignClusterByQuantumKernel(red);

          return {
            ...s,
            verificationStatus: isVerified ? "verified" : s.verificationStatus,
            overallCompetency: result.overallScore,
            technicalScore: result.technicalScore,
            problemSolvingScore: result.problemSolvingScore,
            domainKnowledgeScore: result.domainKnowledgeScore,
            communicationScore: result.communicationScore,
            skills: updatedSkills,
            skillVector: vec,
            reducedVector: red,
            clusterId: clusterResult.clusterId,
            clusterLabel: clusterResult.label,
            clusterSimilarity: clusterResult.similarity
          };
        }
        return s;
      });
    });

    if (isVerified) {
      toast.success(`Congratulations! You passed the screening with ${result.overallScore}% and received verified credentials.`);
    } else {
      toast.error(`Screening score was ${result.overallScore}%. You can retake the test after further practice.`);
    }
  };

  const applyForProject = (projectId: string, coverMessage: string) => {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    const existing = applications.find(
      a => a.projectId === projectId && a.studentId === currentStudent.id
    );
    if (existing) {
      toast.warning("You have already submitted an application for this project.");
      return;
    }

    const newApp: ApplicationItem = {
      id: `app_${Date.now()}`,
      projectId: project.id,
      projectTitle: project.title,
      projectDomain: project.domain,
      projectBudget: project.budget,
      clientId: project.clientId,
      clientCompany: project.clientCompany,
      studentId: currentStudent.id,
      studentName: currentStudent.name,
      studentAvatar: currentStudent.avatar,
      studentCollege: currentStudent.college,
      studentCompetency: currentStudent.overallCompetency,
      coverMessage,
      relevantSkills: currentStudent.skills.slice(0, 4).map(s => s.name),
      matchScore: 92,
      status: "Pending",
      appliedAt: new Date().toISOString().split("T")[0],
      updatedAt: new Date().toISOString().split("T")[0]
    };

    setApplications(prev => [newApp, ...prev]);
    setProjects(prev =>
      prev.map(p => (p.id === projectId ? { ...p, applicantsCount: p.applicantsCount + 1 } : p))
    );

    toast.success("Application submitted successfully to " + project.clientCompany);
  };

  // Client Actions
  const createProject = (projectData: Partial<ProjectItem>, requirements: ProjectRequirement): ProjectItem => {
    const matchedClusterId = requirements.domain.includes("AI") ? 0 :
      requirements.domain.includes("Full Stack") ? 1 :
      requirements.domain.includes("UI") ? 2 :
      requirements.domain.includes("Data") ? 3 : 4;

    const newProj: ProjectItem = {
      id: `proj_${Date.now()}`,
      clientId: currentClient.id,
      clientName: currentClient.name,
      clientCompany: currentClient.company,
      clientAvatar: currentClient.avatar,
      title: projectData.title || "New Project",
      description: projectData.description || "",
      budget: projectData.budget || "₹15,000",
      budgetNum: projectData.budgetNum || 15000,
      deadline: projectData.deadline || new Date(Date.now() + 14 * 86400000).toISOString().split("T")[0],
      timelineWeeks: projectData.timelineWeeks || 2,
      status: "Open",
      domain: requirements.domain,
      complexity: requirements.complexity,
      skills: requirements.requiredSkills,
      requirements,
      applicantsCount: 0,
      matchedClusterId,
      createdAt: new Date().toISOString().split("T")[0]
    };

    setProjects(prev => [newProj, ...prev]);
    setClients(prev =>
      prev.map(c => (c.id === currentClient.id ? { ...c, projectsPosted: c.projectsPosted + 1 } : c))
    );

    toast.success("Project created and published successfully!");
    return newProj;
  };

  const updateApplicationStatus = (appId: string, status: ApplicationItem["status"]) => {
    setApplications(prev =>
      prev.map(a => (a.id === appId ? { ...a, status, updatedAt: new Date().toISOString().split("T")[0] } : a))
    );
    toast.success(`Application marked as ${status}`);
  };

  // Admin Actions
  const toggleStudentVerification = (studentId: string) => {
    setStudents(prev =>
      prev.map(s => {
        if (s.id === studentId) {
          const nextStatus = s.verificationStatus === "verified" ? "unverified" : "verified";
          return { ...s, verificationStatus: nextStatus };
        }
        return s;
      })
    );
    toast.success("Updated student verification status");
  };

  const resetToDefaults = () => {
    setStudents(INITIAL_STUDENTS);
    setClients(INITIAL_CLIENTS);
    setProjects(INITIAL_PROJECTS);
    setApplications(INITIAL_APPLICATIONS);
    setScreenings(INITIAL_SCREENINGS);
    setRecommendationWeights(DEFAULT_WEIGHTS);
    localStorage.clear();
    localStorage.setItem("skillnest_data_version", DATA_VERSION);
    toast.success("Reset platform data to clean defaults");
  };

  return (
    <PlatformContext.Provider
      value={{
        role,
        setRole,
        currentStudent,
        currentClient,
        students,
        clients,
        projects,
        applications,
        screenings,
        researchMetrics,
        recommendationWeights,
        setRecommendationWeights,
        updateStudentProfile,
        addStudentSkill,
        submitStudentScreening,
        applyForProject,
        createProject,
        updateApplicationStatus,
        toggleStudentVerification,
        resetToDefaults
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
};

export const usePlatform = () => {
  const context = useContext(PlatformContext);
  if (!context) {
    throw new Error("usePlatform must be used within a PlatformProvider");
  }
  return context;
};
