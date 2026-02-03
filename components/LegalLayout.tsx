import React from 'react';
import { NavLink, Outlet, ScrollRestoration } from 'react-router-dom';
import { APP_NAME } from '../constants';

const LegalLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight text-slate-900">
            {APP_NAME} <span className="text-slate-500 font-normal text-base">Legal</span>
          </div>
          <nav className="flex space-x-1 bg-slate-100 p-1 rounded-lg">
            <NavLink 
              to="/privacy" 
              className={({ isActive }) => 
                `px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                  isActive 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`
              }
            >
              Privacy
            </NavLink>
            <NavLink 
              to="/terms" 
              className={({ isActive }) => 
                `px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                  isActive 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`
              }
            >
              Terms
            </NavLink>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
          <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-sm border border-slate-100">
             <Outlet />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-4xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LegalLayout;