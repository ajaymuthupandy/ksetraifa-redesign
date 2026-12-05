"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative min-h-[calc(100svh-var(--header-h))] lg:h-[calc(100svh-var(--header-h))] overflow-clip bg-brand-cream text-brand-charcoal flex flex-col justify-center py-[var(--section-y)]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[var(--gutter)] h-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch h-full min-h-0">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="relative h-full min-h-[300px] lg:min-h-0 overflow-hidden"
          >
            <Image
              src="/images/backstage.jpg"
              alt="Kshetra dancers"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={95}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-wide mb-4 lg:mb-6">About Kshetra</h2>
            <div className="h-[2px] w-16 bg-brand-coral mb-6" />
            <p className="text-base lg:text-lg leading-relaxed text-brand-charcoal/80 mb-4">
              Kshetra Institute of Fine Arts (KIFA) is a dance company founded by Amritha R Menon, an alumna of Kalakshetra College of Fine Arts, Chennai.
            </p>
            <p className="text-base lg:text-lg leading-relaxed text-brand-charcoal/80 mb-4">
              We promote the traditional Kalakshetra style of Bharatanatyam through training, workshops and performances across South India and beyond.
            </p>
            <p className="text-base lg:text-lg leading-relaxed text-brand-charcoal/80">
              Training builds cultural knowledge, mental wellbeing, physical fitness, self-confidence and communication skills, preparing students for their Arangetram.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
