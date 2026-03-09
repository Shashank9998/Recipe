import React from 'react';
import { motion } from 'framer-motion';

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative">
        {/* Outer Ring */}
        <div className="w-16 h-16 border-4 border-white/5 rounded-full"></div>
        
        {/* Animated Gradient Spinner */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="absolute top-0 left-0 w-16 h-16 border-4 border-t-emerald-500 border-r-amber-500 border-b-transparent border-l-transparent rounded-full shadow-[0_0_15px_rgba(16,185,129,0.3)]"
        />
      </div>
      
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="mt-6 text-sm font-medium tracking-widest text-gray-400 uppercase"
      >
        Preparing Excellence
      </motion.p>
    </div>
  );
};

export default Loader; // This line fixes your error!