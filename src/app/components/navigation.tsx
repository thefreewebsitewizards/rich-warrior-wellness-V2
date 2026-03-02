import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logoImage from '../../assets/6881a304c583d6bd0e57197fc5b18d22f7a87fba.png';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Programs' },
    { id: 'resources', label: 'Resources' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (pageId: string) => {
    onNavigate(pageId);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 shadow-2xl" style={{ background: '#0f1923' }}>
      {/* Top accent bar */}
      <div className="h-1 w-full" style={{ background: 'linear-gradient(90deg, #c17a47, #e8a855, #c17a47)' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 hover:opacity-90 transition-opacity"
          >
            <img
              src={logoImage}
              alt="Focused Warrior Wellness Logo"
              className="h-14 w-14 object-contain rounded-full"
            />
            <div className="flex flex-col items-start">
              <span
                className="text-lg tracking-widest uppercase"
                style={{ fontFamily: 'Montserrat, sans-serif', color: '#e8a855', letterSpacing: '0.12em' }}
              >
                Warrior Wellness
              </span>
              <span
                className="text-xs tracking-widest uppercase"
                style={{ color: '#7a9b8e', letterSpacing: '0.2em' }}
              >
                Colorado
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`relative text-sm tracking-widest uppercase transition-colors pb-1 ${
                  currentPage === link.id
                    ? 'text-cta'
                    : 'text-gray-300 hover:text-white'
                }`}
                style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.1em' }}
              >
                {link.label}
                {currentPage === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-cta rounded-full" />
                )}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('contact')}
              className="px-6 py-2.5 text-sm tracking-widest uppercase font-semibold text-white transition-all hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, #c17a47, #e8a855)',
                fontFamily: 'Montserrat, sans-serif',
                letterSpacing: '0.1em',
                borderRadius: '4px',
                boxShadow: '0 4px 15px rgba(193, 122, 71, 0.4)',
              }}
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-gray-300 hover:text-white"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 space-y-1 border-t border-white/10">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`block w-full text-left px-4 py-3 text-sm tracking-widest uppercase transition-colors ${
                  currentPage === link.id
                    ? 'text-cta bg-white/5'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
                style={{ fontFamily: 'Montserrat, sans-serif', letterSpacing: '0.1em' }}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('contact')}
              className="block w-full text-center mt-4 px-6 py-3 text-sm tracking-widest uppercase font-semibold text-white"
              style={{
                background: 'linear-gradient(135deg, #c17a47, #e8a855)',
                fontFamily: 'Montserrat, sans-serif',
                letterSpacing: '0.1em',
                borderRadius: '4px',
              }}
            >
              Get Started
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
