"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  { src: "/images/dancer.jpg", alt: "Bharatanatyam dancer" },
  { src: "/images/group-stage.jpg", alt: "Kshetra group on stage" },
  { src: "/images/backstage.jpg", alt: "Kshetra dancers backstage" },
  { src: "/images/hero-bg.jpg", alt: "Kshetra stage performance" },
];

function Tile({ src, alt, index }: { src: string; alt: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.03 }}
      className="relative h-full min-h-0 overflow-hidden bg-brand-charcoal cursor-pointer"
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transition-transform duration-700 hover:scale-110"
        sizes="(max-width: 768px) 50vw, 25vw"
        quality={95}
      />
    </motion.div>
  );
}

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="relative h-[calc(100svh-var(--header-h))] overflow-clip bg-brand-charcoal flex flex-col justify-center py-[var(--section-y)]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[var(--gutter)] h-full flex flex-col">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-4 lg:mb-6"
        >
          <div className="h-[1px] w-12 bg-brand-coral" />
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-wide text-brand-cream">Gallery</h2>
        </motion.div>

        <div className="grid grid-cols-2 grid-rows-2 md:grid-cols-4 md:grid-rows-1 gap-1 flex-1 min-h-0 h-full">
          {images.map((img, i) => (
            <Tile key={img.src} {...img} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
