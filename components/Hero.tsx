"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-svh min-h-svh overflow-clip flex items-center justify-center bg-brand-charcoal"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.jpg"
          alt="Kshetra dancers on stage"
          fill
          priority
          className="object-cover"
          sizes="100vw"
          quality={95}
        />
        <div className="absolute inset-0 bg-brand-charcoal/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-charcoal/50 via-transparent to-brand-charcoal/80" />
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-[var(--gutter)] pt-[var(--header-h)] pb-12 text-center flex flex-col items-center justify-center h-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-[0.12em] text-brand-cream leading-[0.9]">
            KSHETRA
          </h1>
          <p className="mt-4 text-lg sm:text-xl md:text-2xl tracking-[0.18em] text-brand-gold uppercase">
            Institute of Fine Arts
          </p>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-brand-cream/80 max-w-xl mx-auto">
            Traditional Kalakshetra style Bharatanatyam, Carnatic vocal, veena and fine arts training for all ages across India and the world.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#training"
              onClick={(e) => { e.preventDefault(); document.getElementById("training")?.scrollIntoView({ behavior: "smooth" }); }}
              className="inline-flex items-center justify-center px-7 py-3 bg-brand-coral text-brand-dark font-semibold tracking-widest uppercase text-sm hover:bg-brand-gold transition-colors"
            >
              Explore Training
            </a>
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="inline-flex items-center justify-center px-7 py-3 border border-brand-cream/40 text-brand-cream font-semibold tracking-widest uppercase text-sm hover:border-brand-coral hover:text-brand-coral transition-colors"
            >
              Enquire Now
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-brand-cream/60 text-[10px] tracking-[0.3em] uppercase"
        >
          <span>Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            className="w-[1px] h-8 bg-brand-cream/40"
          />
        </motion.div>
      </div>
    </section>
  );
}
