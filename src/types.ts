import { LucideIcon } from "lucide-react";

export interface Project {
  id: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  details: string[];
  githubUrl?: string; // e.g. "https://github.com/..."
  demoUrl?: string; // e.g. live link or "Simulated Assistant Demo"
  imageName?: string; // decorative styling or placeholder gradients
}

export interface SkillCategory {
  title: string;
  iconName: string; // Used to dynamically map Lucide icons
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  gpa: string;
  skillsAcquired: string[];
}

export interface AchievementItem {
  title: string;
  badge: string;
  description: string;
  details: string;
}

export interface Testimonial {
  id: string;
  name: string;
  title: string;
  projectName: string;
  projectDescription: string;
  quote: string;
  avatarInitials: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}
