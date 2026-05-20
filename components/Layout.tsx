
import React from 'react';
import { Moon, Sun } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  onAboutClick: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, darkMode, setDarkMode, onAboutClick }) => {
  return (
    <div className="min-h-screen text-heart-text-primary font-sans bg-heart-bg selection:bg-blue-500 selection:text-white transition-colors duration-500">
      <nav className="fixed top-0 left-0 right-0 z-50 h-20 px-6 md:px-12 flex items-center justify-between border-b border-heart-border bg-heart-bg/40 backdrop-blur-3xl transition-all duration-500">
        <button 
          onClick={onAboutClick}
          className="flex items-center gap-4 group haptic-touch"
        >
          <div className="w-11 h-11 bg-heart-text-primary rounded-2xl flex items-center justify-center text-heart-bg shadow-2xl transition-transform duration-500 group-hover:scale-105 group-active:scale-95">
            <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
          </div>
          <div className="flex flex-col text-left">
            <span className="text-xl font-display font-black tracking-tight leading-none text-heart-text-primary uppercase">
              Heart<span className="text-blue-500">Grade</span>
            </span>
            <span className="text-[10px] font-sans text-zinc-500 tracking-[0.2em] uppercase mt-0.5 font-bold">Health Assessment</span>
          </div>
        </button>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="w-10 h-10 rounded-full bg-heart-text-primary/5 flex items-center justify-center text-heart-text-secondary hover:text-heart-text-primary transition-all duration-300 haptic-touch border border-heart-border"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </nav>

      <main className="pt-32 pb-32 px-4 md:px-6 max-w-5xl mx-auto relative z-10 transition-all duration-500">
        {children}
      </main>

      <footer className="py-24 text-center border-t border-heart-border relative z-20">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(52,199,89,0.3)] animate-pulse"></div>
          <span className="text-[10px] font-sans text-zinc-500 tracking-[0.3em] uppercase font-bold">Clinical Standards Verified</span>
        </div>
        <p className="text-zinc-500 text-[11px] font-bold uppercase tracking-[0.2em] mb-2 opacity-40">
          © {new Date().getFullYear()} HeartGrade. Professional Cardiac Wellness Interface.
        </p>
      </footer>
    </div>
  );
};

export default Layout;
