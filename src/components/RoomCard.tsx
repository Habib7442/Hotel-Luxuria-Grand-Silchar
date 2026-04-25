/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Check, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

interface RoomCardProps {
  id?: string;
  name: string;
  price: string;
  image: string;
  amenities: string[];
  description: string;
  key?: any;
}

export default function RoomCard({ name, price, image, amenities, description }: RoomCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-[#111111] group overflow-hidden border border-white/5 hover:border-gold/30 transition-all duration-700"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-dark">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-dark/80 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-6 text-gold font-serif italic text-xl tracking-wide">
          {price} <span className="text-[10px] font-sans uppercase not-italic tracking-widest text-white/60 ml-1">/ night</span>
        </div>
      </div>
      
      <div className="p-8">
        <h3 className="font-serif text-2xl font-bold text-[#f5f5f5] mb-2 tracking-wide uppercase italic">{name}</h3>
        <p className="text-[#888888] text-xs mb-6 italic leading-relaxed">{description}</p>
        
        <div className="flex flex-wrap gap-4 mb-8">
          {amenities.slice(0, 3).map((item) => (
            <div key={item} className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#666]">
              <span className="text-gold">◈</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
        
        <a 
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          className="w-full flex items-center justify-center gap-3 border border-white/10 text-white hover:border-gold hover:text-gold py-4 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-500 group/btn"
        >
          <MessageCircle size={14} className="group-hover/btn:rotate-12 transition-transform" />
          <span>Inquire & Reserve</span>
        </a>
      </div>
    </motion.div>
  );
}
