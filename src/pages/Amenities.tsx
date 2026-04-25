/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AMENITIES } from '../constants';
import * as Icons from 'lucide-react';
import { motion } from 'motion/react';

export default function Amenities() {
  return (
    <div className="pt-44 pb-24">
      <div className="container mx-auto px-6 mb-20 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-gold text-xs uppercase tracking-[0.3em] font-bold mb-4 italic"
        >
          Our Facilities
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-serif text-5xl md:text-6xl font-bold tracking-tight mb-8"
        >
          Refined <span className="text-gold italic">Leisure</span>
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
          Indulge in our collection of world-class amenities designed to make your stay seamless and memorable.
        </motion.p>
      </div>

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {AMENITIES.map((amenity, i) => {
            const Icon = (Icons as any)[amenity.icon];
            return (
              <motion.div
                key={amenity.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-surface-dark p-10 border border-white/5 rounded-2xl group hover:border-gold/30 transition-all duration-500"
              >
                <div className="w-16 h-16 rounded-2xl bg-gold/5 flex items-center justify-center text-gold mb-8 group-hover:bg-gold group-hover:text-bg-dark transition-all duration-500">
                  <Icon size={32} />
                </div>
                <h3 className="font-serif text-xl font-bold mb-4 tracking-wide group-hover:text-gold transition-colors italic uppercase">{amenity.name}</h3>
                <p className="text-[#888888] text-xs leading-relaxed italic">{amenity.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
      
      {/* Featured Amenity - Dining */}
      <section className="mt-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-surface-dark border border-white/5 rounded-3xl overflow-hidden">
            <div className="order-2 lg:order-1 p-12 lg:p-20">
              <p className="text-gold text-xs uppercase tracking-[0.3em] font-bold mb-4 italic">Culinary Excellence</p>
              <h2 className="font-serif text-4xl font-bold mb-8 tracking-tight">Gourmet Dining at Its Finest</h2>
              <p className="text-muted text-lg mb-8 font-light leading-relaxed">
                Our in-house restaurant offers a journey through diverse culinary traditions. From authentic North-Easter flavors to international classics, every dish is prepared with the finest ingredients by our master chefs.
              </p>
              <div className="flex gap-4">
                <button className="bg-gold text-bg-dark px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-gold-light transition-colors">View Menu</button>
                <button className="border border-gold text-gold px-8 py-3 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-gold/10 transition-colors">Book a Table</button>
              </div>
            </div>
            <div className="order-1 lg:order-2 h-full aspect-square lg:aspect-auto">
              <img 
                src="https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=1000" 
                alt="Fine Dining" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
