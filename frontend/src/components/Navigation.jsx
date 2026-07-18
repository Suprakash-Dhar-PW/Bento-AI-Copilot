import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, Briefcase } from 'lucide-react';
import { cn } from '../utils/cn';

export function Navigation() {
  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/discover', label: 'Discover' },
    { to: '/portfolio', label: 'Portfolio' },
  ];

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 animate-in fade-in slide-in-from-top-4 duration-700">
      <nav className="flex items-center space-x-1 sm:space-x-8 px-2 sm:px-6 py-2 rounded-full bg-[var(--color-card-bg)] backdrop-blur-xl border border-[var(--color-card-border)] shadow-2xl">
        
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 mr-2 sm:mr-4 group">
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-accent to-accent-blue flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.5)] group-hover:shadow-[0_0_25px_rgba(124,58,237,0.8)] transition-shadow duration-300">
            <span className="text-white font-bold text-sm leading-none">B</span>
          </div>
          <span className="hidden sm:block text-sm font-semibold text-white tracking-wide">
            Bento AI
          </span>
        </Link>
        
        {/* Nav Links */}
        <div className="flex items-center space-x-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300",
                isActive 
                  ? "bg-white/10 text-white shadow-inner" 
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden sm:block pl-2">
          <Link to="/discover" className="px-4 py-1.5 rounded-full text-sm font-medium text-white bg-white/10 border border-white/10 hover:bg-white/20 transition-colors shadow-lg">
            Launch App
          </Link>
        </div>
      </nav>
    </div>
  );
}
