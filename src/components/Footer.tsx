/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Hotel } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2">
              <Hotel className="text-gold" size={24} />
              <span className="font-serif text-xl font-bold tracking-widest text-gold text-nowrap">
                LUXURIA GRAND
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Redefining luxury in the heart of Silchar. Experience world-class hospitality and premium amenities at NIT Road.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold font-serif text-lg mb-6 tracking-wide">Quick Links</h4>
            <ul className="flex flex-col gap-4">
              {['Home', 'Rooms', 'Amenities', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <Link to={`/${item === 'Home' ? '' : item.toLowerCase()}`} className="text-sm text-muted hover:text-gold transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-gold font-serif text-lg mb-6 tracking-wide">Contact Us</h4>
            <ul className="flex flex-col gap-4 text-sm text-muted">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-gold shrink-0 mt-1" />
                <span>NIT Road, Silchar, Assam 788010, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-gold shrink-0" />
                <span>+91-XXXXXXXXXX</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-gold shrink-0" />
                <span>info@luxuriagrand.com</span>
              </li>
            </ul>
          </div>

          {/* Stay Updated */}
          <div>
            <h4 className="text-gold font-serif text-lg mb-6 tracking-wide">Newsletter</h4>
            <p className="text-sm text-muted mb-4">Subscribe to receive special offers and updates.</p>
            <div className="flex border border-white/10 rounded overflow-hidden">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-transparent px-4 py-2 text-xs w-full focus:outline-none"
              />
              <button className="bg-gold text-bg-dark px-4 py-2 text-xs font-bold uppercase tracking-widest hover:bg-gold-light transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex gap-12">
            <div className="flex flex-col">
              <span className="text-[9px] uppercase text-gold font-bold mb-2 tracking-[0.2em]">Location</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">NIT Road, Silchar, Assam 788010</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[9px] uppercase text-gold font-bold mb-2 tracking-[0.2em]">Inquiries</span>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">+91-XXXXXXXXXX</span>
            </div>
          </div>
          
          <div className="flex gap-12 items-center h-full sm:border-l border-white/5 sm:pl-12">
             <div className="text-center">
               <div className="text-2xl font-serif text-[#f5f5f5] italic">50+</div>
               <div className="text-[8px] uppercase tracking-[0.2em] text-gray-500 font-bold">Luxury Rooms</div>
             </div>
             <div className="text-center">
               <div className="text-2xl font-serif text-[#f5f5f5] italic">24/7</div>
               <div className="text-[8px] uppercase tracking-[0.2em] text-gray-500 font-bold">Concierge</div>
             </div>
             <div className="text-center">
               <div className="text-2xl font-serif text-[#f5f5f5] italic">4.8</div>
               <div className="text-[8px] uppercase tracking-[0.2em] text-gray-500 font-bold">Guest Rating</div>
             </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[9px] text-gray-600 uppercase tracking-[0.3em] font-medium">
            © {currentYear} Luxuria Grand Silchar. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-[9px] text-gray-600 uppercase tracking-[0.3em] hover:text-gold transition-colors">Privacy</a>
            <a href="#" className="text-[9px] text-gray-600 uppercase tracking-[0.3em] hover:text-gold transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
