export type ProjectCategory = 'all' | 'ai' | 'physics' | 'fullstack';

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  description: string;
  stack: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  summary: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface ContactFormState {
  name: string;
  email: string;
  message: string;
}

export interface ContactLink {
  id: string;
  label: string;
  value: string;
  href: string;
}
