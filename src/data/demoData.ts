export interface Project {
  id: string;
  title: string;
  description: string;
  skills: string[];
  budget: string;
  timeline: string;
  difficulty: "Beginner" | "Intermediate";
  status: "Open" | "In Progress" | "Completed" | "Review";
  postedBy: string;
  applicants: number;
  assignedTo?: string;
}

export interface StudentProfile {
  name: string;
  email: string;
  college: string;
  skills: string[];
  rating: number;
  verified: boolean;
  projectsCompleted: number;
  earnings: number;
  avatar: string;
}

export interface BusinessProfile {
  name: string;
  email: string;
  company: string;
  projectsPosted: number;
  rating: number;
  avatar: string;
}

export const demoStudentProfile: StudentProfile = {
  name: "Priya Sharma",
  email: "student@skillnest.com",
  college: "IIT Delhi",
  skills: ["React", "Figma", "Python", "Data Entry"],
  rating: 4.5,
  verified: true,
  projectsCompleted: 8,
  earnings: 24500,
  avatar: "PS",
};

export const demoBusinessProfile: BusinessProfile = {
  name: "Rahul Verma",
  email: "business@skillnest.com",
  company: "StartupX Technologies",
  projectsPosted: 12,
  rating: 4.8,
  avatar: "RV",
};

export const demoProjects: Project[] = [
  {
    id: "1",
    title: "Logo Design for Startup",
    description: "Design a modern, minimalist logo for a fintech startup.",
    skills: ["Figma", "Illustrator"],
    budget: "₹3,000",
    timeline: "3 days",
    difficulty: "Beginner",
    status: "Open",
    postedBy: "StartupX Technologies",
    applicants: 5,
  },
  {
    id: "2",
    title: "Build Landing Page in React",
    description: "Create a responsive landing page using React and Tailwind CSS.",
    skills: ["React", "Tailwind CSS", "TypeScript"],
    budget: "₹8,000",
    timeline: "7 days",
    difficulty: "Intermediate",
    status: "Open",
    postedBy: "GrowthLabs",
    applicants: 12,
  },
  {
    id: "3",
    title: "Instagram Content Design",
    description: "Design 15 social media posts for an e-commerce brand.",
    skills: ["Canva", "Figma"],
    budget: "₹2,500",
    timeline: "5 days",
    difficulty: "Beginner",
    status: "In Progress",
    postedBy: "ShopEasy",
    applicants: 8,
    assignedTo: "Priya Sharma",
  },
  {
    id: "4",
    title: "Data Entry for SME",
    description: "Organize and input 500+ product entries into a spreadsheet.",
    skills: ["Excel", "Data Entry"],
    budget: "₹1,500",
    timeline: "2 days",
    difficulty: "Beginner",
    status: "Completed",
    postedBy: "LocalMart",
    applicants: 3,
    assignedTo: "Priya Sharma",
  },
  {
    id: "5",
    title: "Python Automation Script",
    description: "Write a script to automate email follow-ups from a CSV list.",
    skills: ["Python", "Automation"],
    budget: "₹5,000",
    timeline: "4 days",
    difficulty: "Intermediate",
    status: "Open",
    postedBy: "TechVentures",
    applicants: 7,
  },
  {
    id: "6",
    title: "WordPress Blog Setup",
    description: "Set up a WordPress blog with custom theme and 5 sample posts.",
    skills: ["WordPress", "Content Writing"],
    budget: "₹4,000",
    timeline: "5 days",
    difficulty: "Beginner",
    status: "Open",
    postedBy: "ContentFirst",
    applicants: 4,
  },
];

export const matchedStudents = [
  { name: "Priya Sharma", college: "IIT Delhi", skills: ["React", "Figma"], rating: 4.5, match: 95 },
  { name: "Arjun Patel", college: "BITS Pilani", skills: ["React", "Node.js"], rating: 4.2, match: 88 },
  { name: "Sneha Gupta", college: "NIT Trichy", skills: ["Python", "React"], rating: 4.7, match: 82 },
];
