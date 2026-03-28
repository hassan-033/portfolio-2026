import { motion } from 'framer-motion';
import { experience } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const ExperienceSection = () => (
  <section className="px-6 py-16">
    <SectionHeader eyebrow="Journey" title="Experience Timeline" subtitle="A focused path through AI engineering, client delivery, and data science rigor." />
    <div className="mx-auto max-w-4xl">
      {experience.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ delay: index * 0.1 }}
          className="relative border-l border-space-700 pl-7"
        >
          <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-nebula-400" />
          <p className="text-xs uppercase tracking-wide text-nebula-400">{item.period}</p>
          <h3 className="mt-1 text-lg font-semibold text-white">{item.role}</h3>
          <p className="text-sm text-slate-300">{item.organization}</p>
          <p className="pb-8 pt-2 text-sm text-slate-300">{item.summary}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default ExperienceSection;
