import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'sysserve-llm',
    title: 'Sysserve LLM Integrations',
    category: 'ai',
    description: 'Built retrieval-powered assistants and automation pipelines for enterprise workflows.',
    stack: ['TypeScript', 'Node.js', 'LangChain', 'Vector DB'],
  },
  {
    id: 'visiox',
    title: 'VisioX Smart Glasses Prototype',
    category: 'physics',
    description: 'Designed simulation-driven optical models for context-aware smart glasses interactions.',
    stack: ['Python', 'Numerical Methods', 'Signal Processing', 'Embedded AI'],
  },
  {
    id: 'jahmo',
    title: 'Jahmo Startup Platform',
    category: 'fullstack',
    description: 'Delivered a scalable platform for startup operations with modern frontend architecture.',
    stack: ['React', 'TypeScript', 'Supabase', 'Tailwind'],
  },
  {
    id: 'ramlad',
    title: 'Ramlad Global Technologies Corporate Site',
    category: 'fullstack',
    description: 'Crafted a high-performance corporate website with conversion-optimized UX patterns.',
    stack: ['React', 'Framer Motion', 'SEO', 'Design Systems'],
  },
];
