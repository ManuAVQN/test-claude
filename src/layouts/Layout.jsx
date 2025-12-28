import React from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Cpu, BarChart2, Zap, BrainCircuit } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Layout = ({ children }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const links = [
    { to: "/", label: "Home", icon: <Cpu className="w-5 h-5" /> },
    { to: "/dashboard", label: "Dashboard", icon: <BarChart2 className="w-5 h-5" /> },
    { to: "/automation", label: "Automation", icon: <Zap className="w-5 h-5" /> },
    { to: "/ai", label: "Intelligence", icon: <BrainCircuit className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <nav className="fixed top-0 w-full z-50 glass-panel border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary font-bold text-2xl tracking-tighter cursor-pointer">
                NEXUS.AI
              </div>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) =>
                      `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                        isActive
                          ? 'bg-primary/20 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)] border border-primary/30'
                          : 'text-slate-400 hover:text-white hover:bg-white/5'
                      }`
                    }
                  >
                    {link.icon}
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </div>
            <div className="-mr-2 flex md:hidden">
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-white/10 focus:outline-none"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass-panel border-b border-white/5 overflow-hidden"
            >
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                {links.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3 py-2 rounded-md text-base font-medium ${
                        isActive
                          ? 'bg-primary/20 text-white'
                          : 'text-slate-400 hover:text-white hover:bg-white/5'
                      }`
                    }
                  >
                    {link.icon}
                    {link.label}
                  </NavLink>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
         {/* Ambient Background Glow */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none -z-10" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[128px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto py-6">
          {children}
        </div>
      </main>

      <footer className="glass-panel mt-auto border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>&copy; 2024 NEXUS.AI - Automation & Intelligence. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
