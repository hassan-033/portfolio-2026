import AIChatPanel from './components/AIChatPanel';
import ExperienceSection from './components/ExperienceSection';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import Layout from './components/layout/Layout';
import About from './components/sections/About';
import Contact from './components/sections/Contact';
import { useAIChat } from './hooks/useAIChat';
import { NavItem } from './types';

const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const App = () => {
  const chat = useAIChat();

  const scrollToProjects = (): void => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Layout navItems={navItems} onChatClick={chat.openChat}>
      <HeroSection onViewProjects={scrollToProjects} onOpenChat={chat.openChat} />
      <About />
      <ProjectsSection />
      <ExperienceSection />
      <Contact />
      <AIChatPanel chat={chat} />
    </Layout>
  );
};

export default App;
