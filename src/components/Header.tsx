import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, MessageSquare, Menu, X, ShoppingCart } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onCartToggle: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Header({ cartCount, onCartToggle, activeSection, onNavigate }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Restaurant', id: 'restaurant-info' },
    { name: 'Banquet Hall', id: 'banquet-info' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Menu', id: 'menu' },
    { name: 'Reviews', id: 'reviews' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        id="navbar-header"
        className={`fixed top-0 left-0 w-full z-45 transition-all duration-300 max-w-full overflow-hidden ${
          isScrolled
            ? 'bg-charcoal-dark/95 backdrop-blur-md py-3 shadow-lg border-b border-gold/20'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full overflow-hidden">
          <div className="flex items-center justify-between gap-3 w-full">
            
            {/* Left: Logo */}
            <div id="logo-container" className="flex-shrink-0 cursor-pointer" onClick={() => handleLinkClick('home')}>
              <div className="flex flex-col">
                <span className="font-display text-lg sm:text-2xl font-bold tracking-wider text-gold hover:text-gold-light transition-colors">
                  ALKA
                </span>
                <span className="text-[8px] sm:text-[9px] font-mono uppercase tracking-[0.25em] text-white/70">
                  RESTAURANT & BANQUET
                </span>
              </div>
            </div>

            {/* Center: Navigation Menu */}
            <nav id="desktop-nav" className="hidden min-[992px]:flex items-center gap-3 xl:gap-4 mx-auto max-w-full overflow-hidden">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`px-2 py-2 xl:px-3 text-xs xl:text-sm font-medium tracking-wide uppercase transition-all duration-200 relative cursor-pointer ${
                    activeSection === link.id
                      ? 'text-gold'
                      : 'text-white/80 hover:text-gold'
                  }`}
                >
                  {link.name}
                  {activeSection === link.id && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-2 right-2 xl:left-3 xl:right-3 h-0.5 bg-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </nav>

            {/* Right: Cart, Call Button, WhatsApp Button, and hamburger trigger */}
            <div id="action-buttons" className="flex items-center gap-3 min-[1200px]:gap-4 max-[1199px]:gap-2.5 max-[767px]:gap-2 flex-shrink-0 max-w-full overflow-hidden">
              
              {/* Shopping Cart button */}
              <button
                id="cart-toggle-btn"
                onClick={onCartToggle}
                className="relative p-2 rounded-full border border-gold/30 hover:border-gold hover:bg-gold/10 text-white transition-all cursor-pointer flex-shrink-0"
                aria-label="View Cart"
              >
                <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-gold-light" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gradient-to-r from-gold-dark to-gold text-charcoal-dark font-mono text-[10px] font-bold w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center animate-bounce">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Call Button */}
              <a
                id="call-now-header"
                href="tel:8252250914"
                className="flex items-center justify-center gap-1.5 min-[1200px]:gap-2 bg-gradient-to-r from-gold-dark to-gold text-charcoal-dark font-semibold text-xs py-2 px-3 min-[1200px]:px-4 max-[1199px]:px-2.5 max-[1199px]:py-1.5 max-[1199px]:text-[11px] max-[767px]:p-2 rounded-full shadow-md hover:shadow-gold/30 hover:shadow-lg hover:scale-105 transition-all flex-shrink-0"
              >
                <Phone className="w-3.5 h-3.5" />
                <span className="max-[767px]:hidden">82522 50914</span>
              </a>

              {/* WhatsApp Button */}
              <a
                id="whatsapp-now-header"
                href="https://wa.me/918252250914"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 min-[1200px]:gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold text-xs py-2 px-3 min-[1200px]:px-4 max-[1199px]:px-2.5 max-[1199px]:py-1.5 max-[1199px]:text-[11px] max-[767px]:p-2 rounded-full shadow-md hover:scale-105 transition-all flex-shrink-0"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span className="max-[767px]:hidden">WhatsApp</span>
              </a>

              {/* Mobile Menu Toggle Button */}
              <button
                id="mobile-nav-toggle"
                onClick={() => setIsOpen(!isOpen)}
                className="min-[992px]:hidden p-2 rounded-md hover:bg-charcoal-light text-gold transition-colors cursor-pointer flex-shrink-0"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>

            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-charcoal-dark/95 z-40 min-[992px]:hidden flex flex-col justify-center px-6"
          >
            <div className="absolute top-6 right-6">
              <button
                id="close-mobile-nav"
                onClick={() => setIsOpen(false)}
                className="p-2 text-gold transition-colors cursor-pointer"
              >
                <X className="w-8 h-8" />
              </button>
            </div>

            <nav id="mobile-nav-links" className="flex flex-col space-y-5 text-center my-auto">
              <span className="font-display text-2xl text-gold tracking-widest block mb-4">
                ALKA VENUES
              </span>
              <div className="h-px bg-gold/20 max-w-[100px] mx-auto w-full mb-4"></div>
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  id={`mobile-link-${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-lg font-medium tracking-widest uppercase transition-colors py-1 cursor-pointer ${
                    activeSection === link.id ? 'text-gold text-xl font-bold' : 'text-white'
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </nav>

            <div className="mt-auto mb-12 flex flex-col gap-4 text-center">
              <a
                id="mobile-nav-call"
                href="tel:8252250914"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-gold-dark to-gold text-charcoal-dark font-bold py-3.5 px-6 rounded-full w-full uppercase tracking-wider text-sm shadow-lg shadow-gold/10"
              >
                <Phone className="w-4 h-4" />
                <span>Call LSKD Mall Offce</span>
              </a>
              <p className="text-[11px] text-white/50 font-mono uppercase tracking-[0.2em]">
                Station Road, Dighwa Dubauli North
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
