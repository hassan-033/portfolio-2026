import { useState, useMemo } from 'react';
import { ProjectCategory } from '../types/Project';
import { projects } from '../data/projects';

export function useProjects() {
  const [filter, setFilter] = useState<ProjectCategory | 'All'>('All');

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return projects;
    return projects.filter((project) => project.category === filter);
  }, [filter]);

  const categories: ('All' | ProjectCategory)[] = [
    'All',
    'AI / ML Engineering',
    'Computational Physics',
    'Full-Stack / Frontend',
  ];

  return {
    projects: filteredProjects,
    filter,
    setFilter,
    categories,
  };
}
