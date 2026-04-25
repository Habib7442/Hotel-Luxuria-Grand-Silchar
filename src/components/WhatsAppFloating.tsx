/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../constants';

export default function WhatsAppFloating() {
  return (
    <motion.a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-[100] bg-[#25D366] p-4 rounded-full shadow-2xl flex items-center justify-center text-white"
    >
      <MessageCircle size={30} fill="currentColor" />
      <span className="absolute right-full mr-4 bg-white text-black px-3 py-1 rounded-lg text-xs font-bold shadow-lg opacity-0 transition-opacity pointer-events-none whitespace-nowrap lg:group-hover:opacity-100">
        Book on WhatsApp
      </span>
    </motion.a>
  );
}
