import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Map, Compass, Home, Globe, Moon, Sun, Menu, X } from 'lucide-react';
import useStore from '../context/useStore';
import { t } from '../utils/translations';

const languages = [
  { code: 'en', label: 'EN', flag: '🇬🇧' },
  { code: 'fr', label: 'FR', flag: '🇫🇷' },
  { code: 'ar', label: 'AR', flag: '🇲🇦' },
];

export default function Navbar() {
  const { language, setLanguage, darkMode, toggleDarkMode, setSearchModalOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const navLinks = [
    { to: '/', label: t(language, 'nav.home'), icon: <Home size={16} /> },
    { to: '/explore', label: t(language, 'nav.explore'), icon: <Compass size={16} /> },
    { to: '/map', label: t(language, 'nav.map'), icon: <Map size={16} /> },
    { to: '/cities', label: t(language, 'nav.cities'), icon: <Globe size={16} /> },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-white/90 backdrop-blur-md shadow-sm py-3'
            : 'bg-transparent py-5'
        }`}
        dir={language === 'ar' ? 'rtl' : 'ltr'}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-terracotta flex items-center justify-center text-white">
              <span className="font-display font-bold text-xl italic">M</span>
            </div>
            <div>
              <span className="text-sand-900 font-display font-bold text-xl tracking-tight">Morocco</span>
              <span className="text-terracotta font-medium text-xl ml-1">Map</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  loc.pathname === link.to
                    ? 'bg-sand-100 text-terracotta'
                    : 'text-sand-800 hover:text-terracotta hover:bg-sand-50'
                }`}
              >
                {link.icon}
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchModalOpen(true)}
              className="p-2.5 rounded-full text-sand-800 hover:bg-sand-100 hover:text-terracotta transition-colors"
            >
              <Search size={18} />
            </button>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-full text-sand-800 hover:bg-sand-100 text-sm font-medium transition-colors"
              >
                <Globe size={16} />
                {language.toUpperCase()}
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    className="absolute top-full mt-2 right-0 bg-white rounded-xl overflow-hidden shadow-float min-w-[120px] border border-sand-200"
                  >
                    {languages.map(l => (
                      <button
                        key={l.code}
                        onClick={() => { setLanguage(l.code); setLangOpen(false); }}
                        className={`w-full flex items-center gap-2 px-4 py-3 text-sm transition-colors ${
                          language === l.code ? 'bg-sand-50 text-terracotta font-medium' : 'text-sand-800 hover:bg-sand-50 hover:text-terracotta'
                        }`}
                      >
                        <span>{l.flag}</span>
                        <span>{l.label}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2.5 rounded-full text-sand-800 hover:bg-sand-100 transition-colors"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t border-sand-200 mt-3"
            >
              <div className="px-4 py-4 flex flex-col gap-2 shadow-soft">
                {navLinks.map(link => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      loc.pathname === link.to
                        ? 'bg-sand-50 text-terracotta'
                        : 'text-sand-800 hover:bg-sand-50'
                    }`}
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Backdrop for lang dropdown */}
      {langOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setLangOpen(false)} />
      )}
    </>
  );
}
