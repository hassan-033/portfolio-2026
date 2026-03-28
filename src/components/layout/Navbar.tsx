import { MessageSquareText } from 'lucide-react';
import { NavItem } from '../../types';

interface NavbarProps {
  links: NavItem[];
  onChatClick: () => void;
}

const Navbar = ({ links, onChatClick }: NavbarProps) => (
  <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-space-950/65 backdrop-blur-xl">
    <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
      <a href="#home" className="text-sm font-semibold tracking-[0.2em] text-white">HASSAN.</a>
      <ul className="hidden items-center gap-6 md:flex">
        {links.map((link) => (
          <li key={link.id}>
            <a href={`#${link.id}`} className="text-sm text-slate-200 transition hover:text-nebula-400">{link.label}</a>
          </li>
        ))}
      </ul>
      <button onClick={onChatClick} className="inline-flex items-center gap-2 rounded-lg border border-nebula-400/60 bg-nebula-500/20 px-4 py-2 text-sm text-white transition hover:bg-nebula-500/35">
        <MessageSquareText size={16} /> Chat with AI
      </button>
    </nav>
  </header>
);

export default Navbar;
