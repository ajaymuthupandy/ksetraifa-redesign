"use client";

import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative min-h-[calc(100svh-var(--header-h)-var(--footer-h))] lg:h-[calc(100svh-var(--header-h)-var(--footer-h))] overflow-clip bg-brand-charcoal flex flex-col justify-center py-[var(--section-y)]"
    >
      <div className="w-full max-w-[1440px] mx-auto px-[var(--gutter)] h-full flex flex-col justify-between">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="mb-4 lg:mb-5"
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-wide text-brand-cream mb-3">Contact</h2>
          <div className="h-[2px] w-16 bg-brand-coral" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 flex-1 min-h-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="bg-brand-dark/60 border border-brand-cream/10 p-4 lg:p-5 hover:-translate-y-1 transition-transform duration-300">
              <p className="text-xs tracking-[0.2em] uppercase text-brand-gold mb-2">Email</p>
              <a href="mailto:2017kshetra@gmail.com" className="text-base lg:text-lg hover:text-brand-coral transition-colors text-brand-cream">
                2017kshetra@gmail.com
              </a>
              <p className="text-xs tracking-[0.2em] uppercase text-brand-gold mt-4 mb-2">Phone</p>
              <a href="tel:+919962303089" className="text-base lg:text-lg hover:text-brand-coral transition-colors text-brand-cream">
                +91 99623 03089
              </a>
            </div>

            <div className="bg-brand-dark/60 border border-brand-cream/10 p-4 lg:p-5 hover:-translate-y-1 transition-transform duration-300">
              <p className="text-xs tracking-[0.2em] uppercase text-brand-gold mb-2">Besant Nagar</p>
              <p className="text-sm lg:text-base leading-snug text-brand-cream/90">
                67/3 second floor<br />
                7th avenue, Annai Velankanni road<br />
                MG Road, Besant Nagar<br />
                Chennai
              </p>
            </div>

            <div className="bg-brand-dark/60 border border-brand-cream/10 p-4 lg:p-5 hover:-translate-y-1 transition-transform duration-300 sm:col-span-2">
              <p className="text-xs tracking-[0.2em] uppercase text-brand-gold mb-2">Thoraipakkam</p>
              <p className="text-sm lg:text-base leading-snug text-brand-cream/90">
                No 62, 4th Street Kumaran kudil<br />
                4th cross street, Mettukuppam<br />
                Thoraipakkam<br />
                Chennai
              </p>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="bg-brand-dark/60 border border-brand-cream/10 p-4 lg:p-5 flex flex-col gap-3"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Name"
                className="w-full bg-brand-charcoal border border-brand-cream/20 px-3 py-2.5 text-sm text-brand-cream placeholder:text-brand-cream/40 focus:border-brand-coral outline-none"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-brand-charcoal border border-brand-cream/20 px-3 py-2.5 text-sm text-brand-cream placeholder:text-brand-cream/40 focus:border-brand-coral outline-none"
              />
            </div>
            <input
              type="tel"
              placeholder="Phone"
              className="w-full bg-brand-charcoal border border-brand-cream/20 px-3 py-2.5 text-sm text-brand-cream placeholder:text-brand-cream/40 focus:border-brand-coral outline-none"
            />
            <textarea
              rows={3}
              placeholder="Message"
              className="w-full bg-brand-charcoal border border-brand-cream/20 px-3 py-2.5 text-sm text-brand-cream placeholder:text-brand-cream/40 focus:border-brand-coral outline-none resize-none flex-1"
            />
            <button
              type="submit"
              className="self-start px-8 py-3 bg-brand-coral text-brand-dark font-semibold tracking-widest uppercase text-sm hover:bg-brand-gold transition-colors"
            >
              Send
            </button>
          </motion.form>
        </div>

        <div className="mt-4 lg:mt-5 flex flex-wrap items-center gap-5 lg:gap-6">
          <span className="text-xs tracking-[0.2em] uppercase text-brand-gold">Follow us</span>
          <div className="flex gap-5 text-base tracking-widest uppercase text-brand-cream">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-brand-coral transition-colors">Facebook</a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-brand-coral transition-colors">Instagram</a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-brand-coral transition-colors">Youtube</a>
          </div>
        </div>
      </div>
    </section>
  );
}
