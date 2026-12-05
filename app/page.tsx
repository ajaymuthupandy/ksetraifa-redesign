"use client";

import TopNav from "@/components/TopNav";
import Hero from "@/components/Hero";
import Training from "@/components/Training";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Team from "@/components/Team";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <TopNav />
      <main className="flex flex-col">
        <Hero />
        <Training />
        <About />
        <Gallery />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
