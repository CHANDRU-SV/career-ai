// Personal Information
export type PersonalInfo = {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
  linkedin?: string;
  github?: string;
};

// Education
export type Education = {
  id: string;
  school: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  currentlyStudying: boolean;
  description?: string;
};

// Skills
export type Skill = {
  id: string;
  category: string;
  skills: string; // comma-separated
};

// Projects
export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string; // comma-separated
  link?: string;
  startDate: string;
  endDate?: string;
};

// Experience
export type Experience = {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate?: string;
  currentlyWorking: boolean;
  description?: string;
};

// Certifications
export type Certification = {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
};

// Achievements
export type Achievement = {
  id: string;
  title: string;
  description: string;
  date: string;
};

// Complete Resume Content
export type ResumeContent = {
  personalInfo: PersonalInfo;
  education: Education[];
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  certifications: Certification[];
  achievements: Achievement[];
};

// Resume Record from Database
export type Resume = {
  id: string;
  user_id: string;
  title: string;
  content: ResumeContent;
  created_at: string;
  updated_at: string;
};

// Form submission type
export type ResumeFormData = {
  title: string;
  personalInfo: PersonalInfo;
  education: Education[];
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  certifications: Certification[];
  achievements: Achievement[];
};
