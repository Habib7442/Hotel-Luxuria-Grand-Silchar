/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MessageCircle, ArrowRight, ShieldCheck, Clock, Award, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { REVIEWS, ROOMS, WHATSAPP_LINK } from '../constants';
import RoomCard from '../components/RoomCard';
import ReviewCard from '../components/ReviewCard';

export default function Home() {
  const stats = [
    { label: "Rooms", count: "50+" },
    { label: "Free WiFi", count: "YES" },
    { label: "Room Service", count: "24/7" },
    { label: "Restaurant", count: "YES" },
  ];

  const features = [
    { title: "Prime Location", desc: "Located at NIT Road, conveniently accessible from all parts of Silchar.", icon: MapPin },
    { title: "Luxury Amenities", desc: "Premium facilities designed for your comfort and style.", icon: Award },
    { title: "Best Price", desc: "Unmatched luxury at the most competitive rates in town.", icon: ShieldCheck },
    { title: "24/7 Service", desc: "Dedicated staff ready to assist you at any hour of the day.", icon: Clock },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "linear" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1920" 
            alt="Luxury Hotel" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/60" />
        </motion.div>

        <div className="container mx-auto px-6 relative z-10 text-left md:px-16 pt-44 md:pt-52">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="font-serif text-6xl md:text-8xl font-bold mb-8 tracking-tight leading-[1.1]">
              Experience <span className="italic font-light text-white">Luxury</span> <br />
              in the Heart of <br />
              <span className="text-gold">Silchar.</span>
            </h1>
            <p className="text-gray-400 text-sm md:text-base mb-12 max-w-md font-light leading-relaxed tracking-wide">
              A sanctuary of elegance located on NIT Road. Discover refined comfort, world-class dining, and impeccable service designed for the modern connoisseur.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1faa4b] text-white px-10 py-5 text-xs font-bold uppercase tracking-widest shadow-2xl transition-all"
              >
                <MessageCircle size={20} fill="currentColor" />
                <span>Book on WhatsApp</span>
              </a>
              <Link 
                to="/rooms"
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-transparent border border-white/20 hover:border-gold px-10 py-5 text-xs font-bold uppercase tracking-widest transition-all"
              >
                <span>Explore Rooms</span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold opacity-50"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent to-gold" />
        </motion.div>
      </section>

      {/* Stats Bar */}
      <section className="bg-surface-dark border-y border-gold/10 py-10 relative z-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center group">
                <p className="text-gold font-serif text-3xl font-bold mb-1 group-hover:scale-110 transition-transform duration-300">{stat.count}</p>
                <p className="text-muted text-[10px] uppercase tracking-[0.2em]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-24 bg-bg-dark">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <p className="text-gold text-xs uppercase tracking-[0.3em] font-bold mb-4 italic">Our Accommodations</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight">Luxury Suites & Rooms</h2>
            </div>
            <Link to="/rooms" className="text-gold hover:text-gold-light flex items-center gap-2 group transition-all underline underline-offset-8">
              <span>View All Rooms</span>
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ROOMS.map((room) => (
              <RoomCard key={room.id} {...room} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-surface-dark/30">
        <div className="container mx-auto px-6 text-center mb-16">
          <p className="text-gold text-xs uppercase tracking-[0.3em] font-bold mb-4 italic">The Luxuria Experience</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight">Why Choose Luxuria Grand?</h2>
        </div>

        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-bg-dark p-10 border border-white/5 rounded-2xl text-center group hover:border-gold/30 transition-all duration-500"
            >
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold mx-auto mb-6 group-hover:scale-110 group-hover:bg-gold group-hover:text-bg-dark transition-all duration-500">
                <f.icon size={30} />
              </div>
              <h3 className="font-serif text-xl font-bold mb-4 tracking-wide">{f.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Guest Reviews */}
      <section className="py-24 bg-bg-dark overflow-hidden relative">
        {/* Subtle background decoration */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full -translate-y-1/2 -translate-x-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/5 blur-[120px] rounded-full translate-y-1/2 translate-x-1/2" />

        <div className="container mx-auto px-6 text-center mb-16">
          <p className="text-gold text-xs uppercase tracking-[0.3em] font-bold mb-4 italic">Testimonials</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight">What Our Guests Say</h2>
        </div>

        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, i) => (
            <ReviewCard key={i} {...review} />
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="bg-surface-dark border border-gold/20 p-12 md:p-20 rounded-3xl relative overflow-hidden text-center">
            <div className="absolute inset-0 opacity-10 blur-xl pointer-events-none">
               <div className="absolute inset-0 bg-gradient-to-r from-gold/30 via-transparent to-gold/30" />
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 relative z-10 tracking-tight">
              Ready for a <span className="text-gold italic">Grand</span> Experience?
            </h2>
            <p className="text-muted text-lg mb-12 max-w-xl mx-auto relative z-10 font-light tracking-wide">
              Book your stay today via WhatsApp or visit our contact page for more information. We look forward to welcoming you.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
              <a 
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1faa4b] text-white px-10 py-5 rounded-full font-bold transition-all duration-300 shadow-2xl scale-105 active:scale-100"
              >
                <MessageCircle size={24} fill="currentColor" />
                <span className="text-lg">Contact Reservation</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
