import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: 'Universes', path: '/' },
    { name: 'Timelines', path: '/timelines' },
    { name: 'Community', path: '/community' },
    { name: 'Theories', path: '/theories' },
  ];

  return (
    <nav className="flex items-center justify-between px-10 py-6 border-b border-white/10 z-50 bg-cine-black">
      <div className="flex items-center gap-12">
        <Link to="/" className="text-3xl font-black tracking-tighter text-cine-red italic">
          CINEVERSE
        </Link>
        <div className="flex gap-8 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "hover:text-white transition-colors",
                location.pathname === item.path && "text-cine-red"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-cine-red to-[#800000] border border-white/20"></div>
      </div>
    </nav>
  );
}
