import { useMemo, useState } from 'react';
import { projects } from '../data/portfolioData';
import { Project, ProjectCategory } from '../types';

interface UseProjectsResult {
  activeCategory: ProjectCategory;
  filteredProjects: Project[];
  setCategory: (category: ProjectCategory) => void;
}

export const useProjects = (): UseProjectsResult => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return projects;
    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory]);

  return {
    activeCategory,
    filteredProjects,
    setCategory: setActiveCategory,
  };
};
