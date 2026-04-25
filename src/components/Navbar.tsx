/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Hotel } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavLinkProps {
  to: string;
  children: ReactNode;
  onClick?: () => void;
  key?: any;
}

const NavLink = ({ to, children, onClick }: NavLinkProps) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link 
      to={to} 
      onClick={onClick}
      className={`relative px-4 py-2 transition-all duration-300 uppercase tracking-[0.2em] text-[11px] font-medium ${
        isActive ? 'text-gold' : 'text-gray-400 hover:text-gold'
      }`}
    >
      {children}
      {isActive && (
        <motion.div 
          layoutId="nav-underline"
          className="absolute bottom-0 left-4 right-4 h-[1px] bg-gold"
        />
      )}
    </Link>
  );
};

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Rooms', path: '/rooms' },
    { name: 'Amenities', path: '/amenities' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-bg-dark/95 backdrop-blur-md shadow-xl' : 'bg-transparent'
      }`}
    >
      {/* Top Bar */}
      <div className={`border-b border-white/5 transition-all duration-500 ${scrolled ? 'h-0 opacity-0 overflow-hidden' : 'py-3'}`}>
        <div className="container mx-auto px-6 text-center">
          <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-medium">
            Premier Boutique Hotel • NIT ROAD SILCHAR
          </span>
        </div>
      </div>

      <div className={`container mx-auto px-6 flex justify-between items-center transition-all duration-500 ${scrolled ? 'py-4' : 'py-6'}`}>
        <Link to="/" className="flex items-center gap-2 group">
          <span className="font-serif text-2xl font-bold tracking-widest text-gold italic uppercase">
            LUXURIA GRAND
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center">
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path}>
                {item.name}
              </NavLink>
            ))}
          </div>
          <a href="/contact" className="ml-4 bg-gold text-black px-6 py-2.5 text-[10px] uppercase font-bold tracking-widest hover:bg-gold-light transition-all duration-300 shadow-lg hover:shadow-gold/20">
            Book Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-gold p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-bg-dark/98 backdrop-blur-xl border-t border-gold/10 flex flex-col items-center py-8 gap-6 shadow-2xl"
          >
            {navItems.map((item) => (
              <NavLink key={item.path} to={item.path} onClick={() => setIsOpen(false)}>
                {item.name}
              </NavLink>
            ))}
            <a href="/contact" className="mt-4 bg-gold text-black px-8 py-3 text-xs uppercase font-bold tracking-widest">
              Book Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
