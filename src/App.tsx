import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import AIChatPanel from './components/AIChatPanel';
import { useAIChat } from './hooks/useAIChat';

const App = () => {
  const chat = useAIChat();

  const scrollToProjects = (): void => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-space-950 text-slate-100">
      <HeroSection onViewProjects={scrollToProjects} onOpenChat={chat.openChat} />
      <main>
        <ProjectsSection />
        <ExperienceSection />
      </main>
      <AIChatPanel chat={chat} />
    </div>
  );
};

export default App;
