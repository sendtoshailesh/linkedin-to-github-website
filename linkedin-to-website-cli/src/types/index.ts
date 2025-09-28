export interface ProfileData {
  name: string;
  title: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: string[];
  location?: string;
  email?: string;
}

export interface Experience {
  company: string;
  role: string;
  duration: string;
  description: string;
  location?: string;
}

export interface Education {
  school: string;
  degree: string;
  year: string;
  field?: string;
}

export interface WebsiteContent {
  hero: {
    headline: string;
    tagline: string;
    name: string;
    title: string;
  };
  about: {
    summary: string;
    highlights: string[];
  };
  experience: Experience[];
  education: Education[];
  skills: {
    technical: string[];
    soft: string[];
  };
  contact: {
    email?: string;
    location?: string;
    linkedin?: string;
  };
}

export interface GitHubConfig {
  username: string;
  token: string;
  customDomain?: string;
  usePersonalSite: boolean;
}

export interface DeploymentOptions {
  type: 'github-pages' | 'static-files' | 'custom-domain';
  github?: GitHubConfig;
  outputDir?: string;
}
