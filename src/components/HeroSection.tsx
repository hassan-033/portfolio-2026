import { motion } from 'framer-motion';

interface HeroSectionProps {
  onViewProjects: () => void;
  onOpenChat: () => void;
}

const floating = Array.from({ length: 18 }, (_, index) => index);

const HeroSection = ({ onViewProjects, onOpenChat }: HeroSectionProps) => (
  <section className="relative overflow-hidden px-6 pb-24 pt-20 md:pt-28">
    <div className="absolute inset-0 bg-grid" />
    <div className="absolute inset-0 bg-gradient-to-b from-space-900/40 via-space-950 to-space-950" />
    <div className="relative mx-auto max-w-6xl">
      <div className="max-w-3xl">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-nebula-400">Hassan Olaitan</p>
        <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
          Full-Stack AI Engineer & Computational Physicist
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-300">
          Building intelligent systems and simulation-inspired products where AI logic meets physics intuition.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <button onClick={onViewProjects} className="rounded-lg bg-nebula-500 px-6 py-3 font-medium text-white shadow-neon transition hover:bg-nebula-400">View Projects</button>
          <button onClick={onOpenChat} className="rounded-lg border border-slate-700 bg-space-900/60 px-6 py-3 font-medium text-slate-100 transition hover:border-nebula-400">Chat with my AI</button>
        </div>
      </div>
      <div className="pointer-events-none absolute -right-10 top-8 hidden h-80 w-80 md:block">
        {floating.map((item) => (
          <motion.span
            key={item}
            className="absolute h-2 w-2 rounded-full bg-nebula-400/70"
            initial={{ x: Math.random() * 260, y: Math.random() * 260, opacity: 0.2 }}
            animate={{ y: [null, -18, 0], opacity: [0.15, 0.7, 0.15] }}
            transition={{ duration: 4 + (item % 5), repeat: Infinity, ease: 'easeInOut', delay: item * 0.12 }}
          />
        ))}
      </div>
    </div>
  </section>
);

export default HeroSection;
