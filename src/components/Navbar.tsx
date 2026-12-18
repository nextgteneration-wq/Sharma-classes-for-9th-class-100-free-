import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';

export type PageView =
  | 'home'
  | 'books'
  | 'subject'
  | 'chapter'
  | 'sample-papers'
  | 'tests'
  | 'visuals'
  | 'progress'
  | 'admin';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const { lang, user, isAdmin, signInWithGoogle, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageView; labelEn: string; labelHi: string }[] = [
    { id: 'books', labelEn: 'Schools & Books', labelHi: 'स्कूल व पुस्तकें' },
    { id: 'subject', labelEn: 'Subjects', labelHi: 'विषय' },
    { id: 'sample-papers', labelEn: 'Sample Papers', labelHi: 'सैंपल पेपर' },
    { id: 'tests', labelEn: 'Online Tests', labelHi: 'ऑनलाइन टेस्ट' },
    { id: 'admin', labelEn: isAdmin ? 'Admin CMS' : 'Admin', labelHi: isAdmin ? 'एडमिन CMS' : 'एडमिन' },
  ];

  const handleNav = (id: PageView) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-8">
        {/* Zone 1: Brand emblem + single-line wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="inline-flex items-center gap-2.5 font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-600 rounded"
        >
          <BrandLogo size="sm" />
          <span>Sharma Classes for Ninth Class</span>
        </button>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {navItems.map((item) => {
            const active =
              currentPage === item.id || (item.id === 'subject' && currentPage === 'chapter');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
                  active
                    ? 'text-blue-700 border-blue-600'
                    : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {lang === 'hi' ? item.labelHi : item.labelEn}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="hidden lg:flex items-center shrink-0">
          {user ? (
            <button
              type="button"
              onClick={() => handleNav('progress')}
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {lang === 'hi' ? 'मेरी प्रगति' : 'My Progress'}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {lang === 'hi' ? 'साइन इन करें' : 'Sign In'}
            </button>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-700 hover:text-slate-900 rounded-lg"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium min-h-[44px] ${
              currentPage === 'home' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            {lang === 'hi' ? 'होम' : 'Home'}
          </button>
          {navItems.map((item) => {
            const active =
              currentPage === item.id || (item.id === 'subject' && currentPage === 'chapter');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium min-h-[44px] ${
                  active ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {lang === 'hi' ? item.labelHi : item.labelEn}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNav('visuals')}
            className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium min-h-[44px] ${
              currentPage === 'visuals' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            {lang === 'hi' ? 'चित्र व मॉडल (Visual Lab)' : 'Visual Lab & Diagrams'}
          </button>
          <button
            type="button"
            onClick={() => handleNav('progress')}
            className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium min-h-[44px] ${
              currentPage === 'progress' ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            {lang === 'hi' ? 'मेरी प्रगति व स्कोरकार्ड' : 'My Progress & Scorecards'}
          </button>
          <div className="pt-2 border-t border-slate-100">
            {user ? (
              <button
                type="button"
                onClick={() => {
                  void logout();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 px-4 text-sm font-semibold text-slate-700 border border-slate-300 rounded-lg hover:bg-slate-50 min-h-[44px]"
              >
                {lang === 'hi' ? `लॉग आउट (${user.displayName?.split(' ')[0] || 'छात्र'})` : `Sign Out (${user.displayName?.split(' ')[0] || 'Student'})`}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  void signInWithGoogle();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 min-h-[44px]"
              >
                {lang === 'hi' ? 'Google से साइन इन करें' : 'Sign In with Google'}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
