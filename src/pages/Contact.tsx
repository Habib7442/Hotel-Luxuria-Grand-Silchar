/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, MessageCircle, Send } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

export default function Contact() {
  return (
    <div className="pt-44 pb-24">
      <div className="container mx-auto px-6 mb-20 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-gold text-xs uppercase tracking-[0.3em] font-bold mb-4 italic"
        >
          Get In Touch
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-serif text-5xl md:text-6xl font-bold tracking-tight mb-8"
        >
          Contact <span className="text-gold italic">Us</span>
        </motion.h1>
      </div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-12"
          >
            <div>
              <p className="text-muted text-lg mb-8 font-light leading-relaxed">
                Have questions or ready to book your stay? Reach out to us through any of the channels below. Our team is available 24/7 to assist you.
              </p>
              
              <div className="flex flex-col gap-8">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-bold mb-1">Our Location</h4>
                    <p className="text-muted text-sm leading-relaxed">NIT Road, Silchar, Assam 788010, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-bold mb-1">Phone Number</h4>
                    <p className="text-muted text-sm leading-relaxed">+91-XXXXXXXXXX</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold shrink-0">
                    <Mail size={28} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl font-bold mb-1">Email Support</h4>
                    <p className="text-muted text-sm leading-relaxed">info@luxuriagrand.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-white/5">
              <h4 className="font-serif text-xl font-bold mb-6 tracking-wide">Follow Us</h4>
              <div className="flex gap-4">
                {[Facebook, Instagram, Twitter].map((Icon, idx) => (
                  <a 
                    key={idx} 
                    href="#" 
                    className="w-12 h-12 rounded-xl border border-white/10 flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold transition-all duration-300"
                  >
                    <Icon size={22} />
                  </a>
                ))}
              </div>
            </div>
            
            <a 
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366] text-white py-5 rounded-2xl font-bold transition-all duration-300 hover:bg-[#1faa4b] shadow-xl group"
            >
              <MessageCircle size={24} fill="currentColor" className="group-hover:rotate-12 transition-transform" />
              <span className="text-lg">Chat with us on WhatsApp</span>
            </a>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-surface-dark border border-white/5 p-8 md:p-12 rounded-3xl"
          >
            <h3 className="font-serif text-2xl font-bold mb-8 tracking-wide">Send a Message</h3>
            <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[9px] uppercase tracking-[0.2em] text-gold font-bold ml-1">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="bg-bg-dark/50 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold transition-colors text-xs text-white"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[9px] uppercase tracking-[0.2em] text-gold font-bold ml-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="bg-bg-dark/50 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold transition-colors text-xs text-white"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[9px] uppercase tracking-[0.2em] text-gold font-bold ml-1">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="+91-XXXXXXXXXX"
                  className="bg-bg-dark/50 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold transition-colors text-xs text-white"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-[9px] uppercase tracking-[0.2em] text-gold font-bold ml-1">Your Message</label>
                <textarea 
                  rows={5}
                  placeholder="How can we help you?"
                  className="bg-bg-dark/50 border border-white/10 rounded-xl px-5 py-4 focus:outline-none focus:border-gold transition-colors text-xs text-white resize-none"
                />
              </div>
              <button 
                type="submit"
                className="bg-gold text-black py-5 rounded-2xl font-bold text-[10px] uppercase tracking-widest hover:bg-gold-light transition-all flex items-center justify-center gap-3 group"
              >
                <span>Send Message</span>
                <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
        
        {/* Map Placeholder */}
        <div className="mt-24 w-full h-[500px] bg-surface-dark border border-white/5 rounded-3xl overflow-hidden relative">
          <div className="absolute inset-0 bg-gray-900 flex items-center justify-center grayscale opacity-50">
            <div className="text-center">
              <MapPin size={48} className="text-gold mx-auto mb-4" />
              <p className="text-muted text-sm font-light uppercase tracking-widest">Google Maps Embed Area</p>
              <p className="text-muted text-[10px] font-bold mt-2">NIT Road, Silchar, Assam</p>
            </div>
          </div>
          {/* In a real scenario, you'd use the Google Maps iframe here */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14478.291395561571!2d92.784577!3d24.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x374e498c8c5c4533%3A0x7d377484d093e7f4!2sNIT%20Road%2C%20Silchar%2C%20Assam!5e0!3m2!1sen!2sin!4v1655000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
