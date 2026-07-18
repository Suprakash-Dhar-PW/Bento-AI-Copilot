import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-black mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex flex-col items-center md:items-start space-y-2">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-accent to-accent-blue flex items-center justify-center">
              <span className="text-white font-bold text-xs leading-none">B</span>
            </div>
            <span className="font-semibold text-white tracking-wide">
              Bento AI Copilot
            </span>
          </div>
          <p className="text-sm text-slate-500">
            Intelligent market analysis and portfolio management.
          </p>
        </div>
        
        <div className="flex space-x-8 text-sm text-slate-400">
          <div className="flex flex-col space-y-2">
            <h4 className="font-medium text-slate-200">Products</h4>
            <Link to="/market" className="hover:text-white transition-colors">Markets</Link>
            <Link to="/portfolio" className="hover:text-white transition-colors">Portfolio</Link>
          </div>
          <div className="flex flex-col space-y-2">
            <h4 className="font-medium text-slate-200">Company</h4>
            <a href="#" className="hover:text-white transition-colors">About</a>
            <a href="#" className="hover:text-white transition-colors">Blog</a>
          </div>
          <div className="flex flex-col space-y-2">
            <h4 className="font-medium text-slate-200">Legal</h4>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
      <div className="text-center pb-6 text-xs text-slate-600">
        &copy; {new Date().getFullYear()} Bento AI Copilot. All rights reserved.
      </div>
    </footer>
  );
}
