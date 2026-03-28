import { useRef } from 'react';
import { Hero } from './components/Hero';
import { ProjectsGrid } from './components/ProjectsGrid';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { AIChat } from './components/AIChat';
import { motion, useScroll, useSpring } from 'framer-motion';

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const chatToggleRef = useRef<{ toggleChat: () => void } | null>(null);

  const handleChatOpen = () => {
    if (chatToggleRef.current) {
      chatToggleRef.current.toggleChat();
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-gray-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Main Sections */}
      <main>
        <Hero onChatOpen={handleChatOpen} />
        <ProjectsGrid />
        <ExperienceTimeline />
      </main>

      {/* Footer */}
      <footer className="py-8 text-center border-t border-gray-900 bg-[#020202]">
        <p className="text-gray-500 text-sm font-mono">
          &copy; {new Date().getFullYear()} Hassan Olaitan. Built with React, Tailwind & Framer Motion.
        </p>
      </footer>

      {/* AI Assistant Chatbot */}
      <AIChat ref={chatToggleRef} />
    </div>
  );
}

export default App;
