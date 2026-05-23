import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Beranda', 'Menu', 'Tentang Kami', 'Galeri', 'Kontak'];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const navHrefs: Record<string, string> = {
    'Beranda': '#hero',
    'Menu': '#menu',
    'Tentang Kami': '#about',
    'Galeri': '#gallery',
    'Kontak': '#contact',
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled ? 'navbar-scrolled' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#hero" onClick={(e) => handleNavClick(e, '#hero')} className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gold rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
                <path d="M12 2c-1.1 0-2 .9-2 2v1c0 .55.45 1 1 1h2c.55 0 1-.45 1-1V4c0-1.1-.9-2-2-2z"/>
              </svg>
            </div>
            <span
              className={`font-playfair text-xl font-bold tracking-wide ${
                scrolled ? 'text-warm-brown' : 'text-white'
              }`}
            >
              La Farine
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link}
                href={navHrefs[link]}
                onClick={(e) => handleNavClick(e, navHrefs[link])}
                className={`font-inter text-sm font-medium tracking-wide transition-colors duration-200 hover:text-gold ${
                  scrolled ? 'text-warm-brown' : 'text-white/90'
                }`}
              >
                {link}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="btn-primary text-sm py-2.5 px-6"
            >
              Pesan Sekarang
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <div className={`space-y-1.5 ${scrolled ? '' : ''}`}>
              <span className={`block h-0.5 w-6 transition-all ${scrolled ? 'bg-warm-brown' : 'bg-white'}`} />
              <span className={`block h-0.5 w-6 transition-all ${scrolled ? 'bg-warm-brown' : 'bg-white'}`} />
              <span className={`block h-0.5 w-4 transition-all ${scrolled ? 'bg-warm-brown' : 'bg-white'}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-cream border-t border-amber-100 px-6 py-6 space-y-4 shadow-lg">
          {links.map((link) => (
            <a
              key={link}
              href={navHrefs[link]}
              onClick={(e) => handleNavClick(e, navHrefs[link])}
              className="block font-inter text-sm font-medium text-warm-brown hover:text-gold transition-colors"
            >
              {link}
            </a>
          ))}
          <a href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="btn-primary text-sm block text-center">
            Pesan Sekarang
          </a>
        </div>
      )}
    </nav>
  );
}
