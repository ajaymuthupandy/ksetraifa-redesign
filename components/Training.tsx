"use client";

import { motion } from "framer-motion";

const sections = [
  {
    title: "Courses",
    desc: "Structured programmes in classical dance, music and visual arts.",
    items: ["Bharathanatyam", "Carnatic Vocal", "Veena", "Drawing, Painting & Craft", "Classical Fusion"],
  },
  {
    title: "Classes",
    desc: "Flexible batches designed for every age and schedule.",
    items: ["Weekdays Batches", "Weekend Batches", "One to One Classes", "Online Classes"],
  },
  {
    title: "Workshops",
    desc: "Intensive sessions with renowned performing artists.",
    items: ["Conducted by high-graded professional artists", "Announced as per schedule"],
  },
];

function Card({ title, desc, items, index }: { title: string; desc: string; items: string[]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: "easeOut" }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="relative group bg-brand-charcoal border border-brand-cream/10 p-6 sm:p-8 lg:p-10 flex flex-col justify-between h-full min-h-0"
    >
      <div className="absolute left-0 top-0 h-full w-1 bg-brand-coral origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />
      <div>
        <h3 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-brand-cream mb-3 tracking-wide">{title}</h3>
        <p className="text-sm lg:text-base text-brand-cream/60 leading-relaxed">{desc}</p>
      </div>
      <ul className="space-y-3 lg:space-y-4 mt-4">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-brand-cream/90 text-base lg:text-lg leading-relaxed">
            <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-brand-gold shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Training() {
  return (
    <section
      id="training"
      className="relative min-h-[calc(100svh-var(--header-h))] lg:h-[calc(100svh-var(--header-h))] overflow-clip bg-brand-charcoal flex flex-col justify-center pt-[var(--section-y)] pb-3"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[var(--gutter)] h-full flex flex-col justify-between">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-2 lg:mb-3"
        >
          <div className="h-[1px] w-12 bg-brand-coral" />
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-wide text-brand-cream">Training</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 flex-1 min-h-0 h-full">
          {sections.map((s, i) => (
            <Card key={s.title} {...s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
