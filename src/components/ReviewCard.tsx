/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Star } from 'lucide-react';
import { motion } from 'motion/react';

interface ReviewCardProps {
  name: string;
  rating: number;
  comment: string;
  id?: string;
  key?: any;
}

export default function ReviewCard({ name, rating, comment }: ReviewCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="bg-surface-dark p-8 border-l-2 border-gold rounded-r-xl transition-all duration-500 group"
    >
      <div className="flex gap-1 mb-6">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={12} 
            fill={i < rating ? "currentColor" : "none"} 
            className={i < rating ? "text-gold" : "text-gray-700"} 
          />
        ))}
      </div>
      
      <p className="text-gray-400 italic text-sm leading-relaxed mb-6 font-light">
        "{comment}"
      </p>
      
      <div className="flex justify-between items-center">
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-200">{name}</span>
        <span className="text-gold text-[10px] uppercase font-bold tracking-widest">Verified Guest</span>
      </div>
    </motion.div>
  );
}
