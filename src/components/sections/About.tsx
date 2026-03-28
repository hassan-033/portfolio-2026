import { motion } from 'framer-motion';
import SectionHeader from '../SectionHeader';

const aboutCopy = `I am Hassan Olaitan, a Full-Stack AI Engineer and a 300-level Physics student at the Air Force Institute of Technology (AFIT) in Kaduna. My journey sits at the intersection of computational physics, modern web development, and artificial intelligence.

Currently, as an intern at Sysserve, I focus on integrating Large Language Models into production environments and building scalable, SEO-optimized frontends. My academic background in quantum and computational physics heavily influences my approach to software engineering—treating complex systems, whether physical or digital, as puzzles to be solved with clean, modular logic.

Beyond the code and the lab, I'm deeply interested in financial engineering and entrepreneurship. When I need to disconnect, you'll likely find me watching Formula 1, keeping up with anime like Jujutsu Kaisen and Blue Lock, or practicing my Hausa.`;

const About = () => (
  <section id="about" className="px-6 py-16">
    <SectionHeader eyebrow="About" title="Bridging AI Engineering & Physics" subtitle="A systems-first builder focused on scalable, explainable software." />
    <div className="mx-auto grid max-w-6xl gap-6 rounded-2xl border border-space-700 bg-space-900/60 p-6 md:grid-cols-2 md:p-8">
      <article className="space-y-4 text-sm leading-7 text-slate-200 md:text-base">
        {aboutCopy.split('\n\n').map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </article>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-xl border border-space-700 bg-space-950 p-5"
      >
        <p className="mb-3 text-xs uppercase tracking-[0.25em] text-nebula-400">Tech Stack Snapshot</p>
        <pre className="overflow-x-auto rounded-lg bg-space-900 p-4 text-xs text-slate-200 md:text-sm">{`const stack = {
  frontend: ['React', 'TypeScript', 'Tailwind', 'Framer Motion'],
  aiEngineering: ['LLM Integrations', 'Prompt Pipelines', 'RAG Systems'],
  scientificCore: ['Computational Physics', 'Numerical Methods'],
  ethos: ['Clean Architecture', 'Reusable Components', 'Custom Hooks']
};`}</pre>
      </motion.div>
    </div>
  </section>
);

export default About;
