import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navigation } from './Navigation';
import { Footer } from './Footer';
import { ChatWidget } from './ChatWidget';

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-black selection:bg-accent/30 selection:text-white">
      {/* Background gradients for modern look */}
      <div className="absolute top-[-20%] left-[10%] w-[60%] h-[60%] bg-accent/20 rounded-full blur-[150px] pointer-events-none mix-blend-screen opacity-50" />
      <div className="absolute bottom-[-10%] right-[10%] w-[50%] h-[50%] bg-accent-blue/15 rounded-full blur-[150px] pointer-events-none mix-blend-screen opacity-50" />
      
      <Navigation />
      
      {/* pt-28 to account for the floating navbar */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12 relative z-10 flex flex-col">
        <Outlet />
      </main>

      <Footer />
      <ChatWidget />
    </div>
  );
}
