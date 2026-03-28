import { motion } from 'framer-motion';

export function Hero({ onChatOpen }: { onChatOpen: () => void }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#050505] text-white">
      {/* Background Wave Function Animation */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" className="w-full h-full text-indigo-500/30 fill-current">
          <motion.path
            d="M0,500 C150,300 350,700 500,500 C650,300 850,700 1000,500 V1000 H0 Z"
            animate={{
              d: [
                "M0,500 C150,300 350,700 500,500 C650,300 850,700 1000,500 V1000 H0 Z",
                "M0,500 C150,700 350,300 500,500 C650,700 850,300 1000,500 V1000 H0 Z",
                "M0,500 C150,300 350,700 500,500 C650,300 850,700 1000,500 V1000 H0 Z",
              ]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      </div>

      <div className="z-10 text-center px-4 max-w-4xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-4"
        >
          <h2 className="text-indigo-400 font-mono tracking-widest uppercase text-sm md:text-base">
            Hassan Olaitan
          </h2>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white drop-shadow-lg">
            Bridging <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">AI Logic</span> & <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Physical Systems</span>.
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Full-Stack AI Engineer & Computational Physicist building intelligent, scalable interfaces and integrations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6"
        >
          <a href="#projects" className="w-full sm:w-auto px-8 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-colors ring-1 ring-indigo-500/50 hover:ring-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-[#050505]">
            View Projects
          </a>
          <button
            onClick={onChatOpen}
            className="w-full sm:w-auto px-8 py-3 rounded-full bg-[#111] hover:bg-[#1a1a1a] text-gray-200 font-medium transition-colors border border-gray-800 hover:border-gray-700 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-[#050505]"
          >
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Chat with my AI
          </button>
        </motion.div>
      </div>
    </section>
  );
}
