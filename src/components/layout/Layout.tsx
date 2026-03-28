import { ReactNode } from 'react';
import Navbar from './Navbar';
import { NavItem } from '../../types';

interface LayoutProps {
  children: ReactNode;
  navItems: NavItem[];
  onChatClick: () => void;
}

const Layout = ({ children, navItems, onChatClick }: LayoutProps) => (
  <div className="min-h-screen bg-space-950 text-slate-100">
    <Navbar links={navItems} onChatClick={onChatClick} />
    <div className="pt-16">{children}</div>
  </div>
);

export default Layout;
