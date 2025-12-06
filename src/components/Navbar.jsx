import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X, ShoppingBag } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';
import { cn } from '../utils/cn'; // Need to create this utility or just use template literals

const Navbar = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.services'), path: '/services' },
    { name: t('nav.shop'), path: '/shop' },
    { name: t('nav.contact'), path: '/contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-lg border-b border-black/5 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-serif font-bold tracking-wider text-brand-black">
          KEKE<span className="text-brand-gold">.</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-brand-gold ${
                location.pathname === link.path ? 'text-brand-gold' : 'text-gray-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <LanguageSwitcher />
          <a
            href="https://wa.me/96566586965"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-brand-gold text-brand-black font-semibold rounded-full hover:bg-white transition-colors duration-300"
          >
            {t('nav.book')}
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-brand-black hover:text-brand-gold transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-black/10 p-6 flex flex-col gap-4 animate-in slide-in-from-top-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-lg font-medium text-gray-700 hover:text-brand-gold"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center justify-between mt-4">
            <LanguageSwitcher />
            <a
              href="https://wa.me/96566586965"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-brand-gold text-brand-black font-semibold rounded-full"
            >
              {t('nav.book')}
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
