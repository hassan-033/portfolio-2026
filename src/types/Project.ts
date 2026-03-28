export type ProjectCategory = 'AI / ML Engineering' | 'Computational Physics' | 'Full-Stack / Frontend';

export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  techStack: string[];
  imageUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
}
