import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      // If not on home page, navigate to home first then scroll
      window.location.href = `/#${sectionId}`;
      return;
    }

    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { id: 'home', label: 'Home', path: '/', isSection: true },
    { id: 'about', label: 'About', isSection: true },
    { id: 'skills', label: 'Skills', isSection: true },
    { id: 'projects', label: 'Projects', path: '/projects', isSection: false },
    { id: 'blog', label: 'Blog', path: '/blog', isSection: false },
    { id: 'awards', label: 'Awards', path: '/awards', isSection: false },
    { id: 'contact', label: 'Contact', isSection: true }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-lg shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-slate-900 hover:text-cyan-500 transition-colors duration-200"
          >
            AR<span className="text-cyan-500">.</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => {
              if (link.isSection) {
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm font-medium text-slate-600 hover:text-cyan-500 transition-colors duration-200 uppercase tracking-wide"
                  >
                    {link.label}
                  </button>
                );
              } else {
                return (
                  <Link
                    key={link.id}
                    to={link.path}
                    className="text-sm font-medium text-slate-600 hover:text-cyan-500 transition-colors duration-200 uppercase tracking-wide"
                  >
                    {link.label}
                  </Link>
                );
              }
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-900 hover:bg-slate-100 transition-colors duration-200"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 shadow-lg">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => {
              if (link.isSection) {
                return (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="block w-full text-left px-4 py-3 text-base font-medium text-slate-600 hover:text-cyan-500 hover:bg-slate-50 rounded-lg transition-colors duration-200 uppercase tracking-wide"
                  >
                    {link.label}
                  </button>
                );
              } else {
                return (
                  <Link
                    key={link.id}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full text-left px-4 py-3 text-base font-medium text-slate-600 hover:text-cyan-500 hover:bg-slate-50 rounded-lg transition-colors duration-200 uppercase tracking-wide"
                  >
                    {link.label}
                  </Link>
                );
              }
            })}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
