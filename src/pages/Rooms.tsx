/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ROOMS } from '../constants';
import RoomCard from '../components/RoomCard';
import { motion } from 'motion/react';

export default function Rooms() {
  return (
    <div className="pt-44 pb-24">
      <div className="container mx-auto px-6 mb-20 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-gold text-xs uppercase tracking-[0.3em] font-bold mb-4 italic"
        >
          Accommodation
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-serif text-5xl md:text-6xl font-bold tracking-tight mb-8"
        >
          Luxurious <span className="text-gold italic">Refuge</span>
        </motion.h1>
        <motion.div 
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: '100px' }}
          transition={{ delay: 0.3 }}
          className="h-[1px] bg-gold mx-auto mb-10"
        />
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-muted max-w-2xl mx-auto font-light tracking-wide text-lg"
        >
          Whether you're visiting Silchar for business or leisure, our meticulously designed rooms offer the perfect blend of modern comfort and classic luxury.
        </motion.p>
      </div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {ROOMS.map((room) => (
            <RoomCard key={room.id} {...room} />
          ))}
        </div>
      </div>
      
      {/* Experience Section */}
      <section className="mt-32 border-t border-white/5 pt-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800" 
                  alt="Room Service" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 bg-gold/20 backdrop-blur-xl border border-gold/30 p-8 rounded-2xl hidden md:block">
                <p className="font-serif text-3xl font-bold text-gold">24/7</p>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">In-Room Dining</p>
              </div>
            </motion.div>
            
            <div>
              <p className="text-gold text-xs uppercase tracking-[0.3em] font-bold mb-4 italic">Personalized Service</p>
              <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-8">Comfort Beyond <br /> Expectation</h2>
              <p className="text-muted text-lg mb-8 font-light leading-relaxed">
                At Luxuria Grand, we believe luxury is in the details. From high-thread count linens to personalized room settings, everything is designed around your ultimate satisfaction.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
                {['Smart HVAC Control', 'Pillow Menu', 'Concierge Service', 'In-Room Mini Bar', 'Evening Turndown', 'Luxury Toiletries'].map(item => (
                  <li key={item} className="flex items-center gap-3 text-sm text-gray-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
