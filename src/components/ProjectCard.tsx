import { motion } from 'framer-motion';
import { ExternalLink, Code2 } from 'lucide-react';
import { Project } from '../types/Project';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      className="bg-[#111] border border-gray-800 rounded-xl overflow-hidden hover:border-indigo-500/50 transition-colors group flex flex-col"
    >
      <div className="p-6 flex flex-col h-full space-y-4">
        <div className="flex justify-between items-start">
          <span className="text-xs font-mono text-indigo-400 uppercase tracking-wider bg-indigo-950/30 px-2 py-1 rounded">
            {project.category}
          </span>
          <div className="flex gap-3 text-gray-500">
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="hover:text-indigo-400 transition-colors">
                <Code2 size={18} />
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="hover:text-indigo-400 transition-colors">
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>

        <h3 className="text-xl font-bold text-gray-100 group-hover:text-indigo-300 transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed flex-grow">
          {project.description}
        </p>

        <ul className="flex flex-wrap gap-2 pt-4">
          {project.techStack.map((tech) => (
            <li key={tech} className="text-xs text-gray-300 bg-gray-900 px-2 py-1 rounded-md border border-gray-800">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
