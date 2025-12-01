import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  // Close mobile menu on Escape and click outside
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };

    const onClickOutside = (e: MouseEvent) => {
      if (!isMobileMenuOpen) return;
      const target = e.target as Node;
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(target)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, [isMobileMenuOpen]);

  const navItems = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Nosotros', href: '#nosotros' },
    { label: 'Testimonios', href: '#testimonios' },
    { label: 'Contacto', href: '#contacto' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/95 backdrop-blur-md shadow-md' : 'bg-transparent'
      }`}
    >
      <nav
        className={`container mx-auto px-4 ${isScrolled ? 'py-2' : 'py-4'} flex items-center justify-between transition-all duration-300`}
      >
        {/* Logo */}
        <a
          href="#inicio"
          onClick={() => scrollToSection('#inicio')}
          className="flex items-center space-x-3 focus:outline-none focus:ring-2 focus:ring-accent rounded-lg transition-shadow hover:shadow-lg"
          aria-label="Ir al inicio"
        >
          <img
            src="/logo.png"
            alt="JLC Grupo Consultor"
            title="JLC Grupo Consultor"
            className="w-28 sm:w-36 md:w-44 h-auto object-contain rounded-2xl transition-transform duration-200 hover:scale-105"
            loading="lazy"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = 'none';
            }}
          />

        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => scrollToSection(item.href)}
              className="text-sm font-medium text-foreground hover:text-accent transition-colors duration-200 px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <Button
            onClick={() => scrollToSection('#contacto')}
            className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-accent focus:outline-none focus:ring-2 focus:ring-accent"
          >
            Agenda tu asesoría
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          ref={menuButtonRef}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
          aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 lg:hidden flex items-start justify-center bg-background/80 backdrop-blur-sm py-8 animate-fade-in-up"
          >
            <div className="w-full max-w-md bg-card rounded-xl shadow-lg overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b">
                <div className="flex items-center gap-3">
                  <img src="/logo.png" alt="JLC" className="w-10 h-auto object-contain rounded-md" />
                  <div>
                    <div className="font-semibold text-sm">JLC Grupo Consultor</div>
                    <div className="text-xs text-muted-foreground">Asesorias contables y financieras</div>
                  </div>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded hover:bg-muted transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
                  aria-label="Cerrar menú móvil"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex flex-col px-4 py-4 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => scrollToSection(item.href)}
                    className="block w-full text-left px-3 py-3 text-sm font-medium text-foreground hover:bg-muted rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    {item.label}
                  </button>
                ))}
                <div className="pt-2">
                  <Button
                    onClick={() => scrollToSection('#contacto')}
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    Agenda tu asesoría
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
