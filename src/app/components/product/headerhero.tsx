'use client';
import { motion } from 'framer-motion';

export default function HeaderHero() {
  return (
    <section className="relative w-full h-[80dvh] bg-[#FDFCF8] text-black overflow-hidden flex flex-col justify-center selection:bg-black selection:text-white">
      
      <div className="relative z-10 flex flex-col px-6 md:px-12 max-w-[90rem] mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-2 md:space-y-4"
        >
          <div className="overflow-hidden">
            <motion.h1 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-light tracking-tight leading-[0.95]"
            >
              Discover the <span className="font-semibold">Data.</span>
            </motion.h1>
          </div>
          
          <div className="overflow-hidden py-2">
            <motion.h1 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[0.95] flex flex-wrap gap-x-4 md:gap-x-6 items-baseline"
            >
              <span className="font-serif italic text-neutral-800">
                Predict the Outcome.
              </span>
              <span className="font-bold tracking-tighter uppercase opacity-90">
                Dominate.
              </span>
            </motion.h1>
          </div>

        </motion.div>
      </div>
    </section>
  );
}