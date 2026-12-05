"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const team = [
  {
    name: "Reghunathan Menon",
    role: "Managing Director",
    lines: [
      "Managing Director of Kshetra Institute of Fine Arts Pvt. Ltd.",
      "Purchasing and exporting head for Kshetra Dance Company, UK.",
      "Management initiative at Kshetra.",
    ],
  },
  {
    name: "Santosh Menon",
    role: "Artistic Director",
    lines: [
      "Artistic director at Kshetra Dance Company, UK.",
      "Former teacher of Kalakshetra Foundation, Chennai.",
      "Website and creative initiative at Kshetra.",
    ],
  },
];

function Card({ member, index }: { member: typeof team[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="bg-brand-dark border border-brand-cream/10 p-5 sm:p-6 flex flex-col justify-center"
    >
      <h3 className="text-2xl sm:text-3xl font-semibold text-brand-coral tracking-wide">{member.name}</h3>
      <p className="text-xs sm:text-sm tracking-[0.2em] uppercase text-brand-gold mt-1 mb-4">{member.role}</p>
      <ul className="space-y-1.5">
        {member.lines.map((line) => (
          <li key={line} className="text-sm sm:text-base text-brand-cream/80 leading-relaxed">
            {line}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Team() {
  return (
    <section
      id="team"
      className="relative h-[calc(100svh-var(--header-h))] overflow-clip bg-brand-dark flex flex-col justify-start py-[var(--section-y)]"
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8 }}
        className="relative w-full flex-1 min-h-0"
      >
        <Image
          src="/images/group-stage.jpg"
          alt="Kshetra leadership and students on stage"
          fill
          className="object-cover"
          sizes="100vw"
          quality={95}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent" />
      </motion.div>

      <div className="w-full max-w-[1440px] mx-auto px-[var(--gutter)] pt-4 lg:pt-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="flex items-center gap-4 mb-3 lg:mb-4"
        >
          <div className="h-[1px] w-12 bg-brand-coral" />
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-wide text-brand-cream">Leadership</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {team.map((member, i) => (
            <Card key={member.name} member={member} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
