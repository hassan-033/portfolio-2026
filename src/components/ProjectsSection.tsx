import { ReactElement } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrainCircuit, Code2, FlaskConical } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { useProjects } from '../hooks/useProjects';
import { ProjectCategory } from '../types';

const filters: { label: string; value: ProjectCategory; icon: ReactElement }[] = [
  { label: 'All', value: 'all', icon: <Code2 size={15} /> },
  { label: 'AI / ML', value: 'ai', icon: <BrainCircuit size={15} /> },
  { label: 'Computational Physics', value: 'physics', icon: <FlaskConical size={15} /> },
  { label: 'Full-Stack', value: 'fullstack', icon: <Code2 size={15} /> },
];

const ProjectsSection = () => {
  const { activeCategory, filteredProjects, setCategory } = useProjects();

  return (
    <section id="projects" className="px-6 py-16">
      <SectionHeader eyebrow="Selected Work" title="Project Systems" subtitle="Production work spanning LLM architecture, physics-heavy prototypes, and full-stack delivery." />
      <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
        {filters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => setCategory(filter.value)}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm transition ${
              activeCategory === filter.value ? 'border-nebula-400 bg-nebula-500/20 text-white' : 'border-space-700 bg-space-900/70 text-slate-300'
            }`}
          >
            {filter.icon}
            {filter.label}
          </button>
        ))}
      </div>
      <motion.div layout className="mx-auto mt-8 grid max-w-6xl gap-5 md:grid-cols-2">
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="rounded-xl border border-space-700 bg-space-900/70 p-6"
            >
              <p className="text-xs uppercase tracking-widest text-nebula-400">{project.category}</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{project.title}</h3>
              <p className="mt-3 text-sm text-slate-300">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="rounded-md border border-space-700 bg-space-800/80 px-2 py-1 text-xs text-slate-200">{tech}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
};

export default ProjectsSection;
