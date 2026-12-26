import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Star, Play, Volume2, Maximize } from "lucide-react";
import { Link } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import { CosmicGalaxy } from "../components/CosmicGalaxy";

// ── Original hero background images ──────────────────────────────────────────
import bg1 from "../components/images/squidmaze.jpg";
import bg2 from "../components/images/group_phot_24.jpg";
import bg3 from "../components/images/sthings_dp.jpg";

// ─────────────────────────────────────────────────────────────────────────────
// Improved particle system — scoped to the hero section.
// pointer-events: none is enforced via inline style so nothing is ever blocked.
// ─────────────────────────────────────────────────────────────────────────────



// ─────────────────────────────────────────────────────────────────────────────
// Static data — verified from existing codebase only
// ─────────────────────────────────────────────────────────────────────────────

// Squid Maze is the only event explicitly marked featured: true in Events.tsx
const featuredEvent = {
  title: "Squid Maze",
  date: "February 27–28, 2025",
  location: "RCPIT, Shirpur",
  category: "Competition",
  description:
    "A flagship event of Converges 2k25, organised by Data Polaris in collaboration with SkillBhavan®. Inspired by Squid Game, it challenged participants through three engaging rounds of data and logic challenges.",
  image: "/images/Squid Maze Photos/WhatsApp Image 2025-03-01 at 12.54.14 AM.jpg",
};

const supportingEvents = [
  {
    title: "SkillSprint",
    date: "16 October 2023",
    category: "Workshop",
    description:
      "A bootcamp providing hands-on expertise in Artificial Intelligence, Machine Learning, and Data Science.",
    image: "/images/skillsprint/DSC05925.JPG",
  },
  {
    title: "MachineHack",
    date: "23 December 2022",
    category: "Championship",
    description:
      "The Machine Learning Championship in collaboration with MachineHack and Analytics India Magazine.",
    image: "/images/machinhack/machinehack1.JPG",
  },
];


// What Drives Us — verified values from About.tsx
const whatDrivesUs = [
  {
    label: "Excellence",
    text: "We strive for excellence in everything we do, pushing boundaries and raising standards.",
  },
  {
    label: "Collaboration",
    text: "We believe the best results emerge from diverse perspectives working together.",
  },
  {
    label: "Innovation",
    text: "We encourage creative thinking and new approaches to the toughest challenges.",
  },
  {
    label: "Inclusivity",
    text: "We welcome individuals of all backgrounds, creating a diverse and supportive community.",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Component
// ─────────────────────────────────────────────────────────────────────────────

const Index: React.FC = () => {
  // Background slideshow — original behaviour
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = [bg2, bg1, bg3];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <PageTransition>
      <CosmicGalaxy />
      {/* Changed bg-club-dark to bg-transparent so CosmicGalaxy shows through */}
      <main className="relative min-h-screen bg-transparent overflow-x-hidden">

        {/* ══════════════════════════════════════════════════════════════
            ORIGINAL HERO — exactly as it was
        ══════════════════════════════════════════════════════════════ */}
        <section className="relative min-h-screen">

          {/* Background slideshow — original */}
          <div className="absolute inset-0 z-0 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.1, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: -20 }}
                transition={{ duration: 1.4, ease: "easeOut" }}
              >
                <img
                  src={images[currentIndex]}
                  alt="Background"
                  className="w-full h-full object-cover"
                />
                {/* Dark overlay — original */}
                <div className="absolute inset-0 bg-black/40" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Hero content — original, z-index above canvas */}
          <div
            className="relative flex flex-col items-center justify-start min-h-screen pt-[28vh] md:pt-[32vh]"
            style={{ zIndex: 2 }}
          >
            <div className="absolute inset-0 bg-gradient-radial from-transparent to-club-dark" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">

              {/* Pill — original */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-4 inline-flex items-center bg-white/5 backdrop-blur-sm rounded-full px-4 py-1 border border-white/10"
              >
                <Star className="h-4 w-4 text-club-accent mr-2" />
                <span className="text-sm font-medium text-white/90">
                  Innovate. Connect. Inspire.
                </span>
              </motion.div>

              {/* Headline — original */}
              <motion.h1
                className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 font-display"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              >
                <span className="text-glow">Welcome to</span> <br />
                <span className="text-orange-500">
                  Data <span className="text-sky-500">Polaris</span>
                </span>
              </motion.h1>

              {/* Subtitle — original */}
              <motion.p
                className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto mb-12"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              >
                Where Data Meets Discovery &amp; Innovation Thrives.
              </motion.p>

              {/* Buttons — original */}
              <motion.div
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              >
                <Link
                  to="/about"
                  className="inline-flex items-center bg-club-accent hover:bg-club-accent/80 text-white font-medium rounded-full px-8 py-3 transition-all duration-300 hover:shadow-lg hover:shadow-club-accent/20"
                >
                  Learn More <ArrowRight className="ml-2 h-5 w-5" />
                </Link>

                <a
                  href="https://chat.whatsapp.com/DYS9BFXhNcEHTHS4T2H8Qp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-transparent hover:bg-white/5 border border-white/20 hover:border-white/40 text-white font-medium rounded-full px-8 py-3 transition-all duration-300"
                >
                  Join Us
                </a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            NEW — Who We Are / More Than a Club (Video Placeholder)
        ══════════════════════════════════════════════════════════════ */}
        <section className="relative -mt-[10vh] md:-mt-[15vh] pb-24 md:pb-32 overflow-hidden flex flex-col items-center justify-center z-20">

          {/* Subtle particle background effect like the image */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-40 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(circle at center, rgba(100,210,255,0.05) 0%, transparent 70%)',
            }}
          />

          <div className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 z-10 flex flex-col items-center">

            {/* Scroll indicator (optional, like in the image) */}
            <motion.div
              className="text-white/30 text-[10px] tracking-widest uppercase mt-12 md:mt-16 mb-12 flex flex-col items-center gap-2"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              SCROLL
              <span className="w-px h-4 bg-white/20"></span>
            </motion.div>

            <motion.h2
              className="text-3xl md:text-4xl lg:text-5xl font-medium text-white mb-8 text-center tracking-tight font-display"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              More than a club. A community.
            </motion.h2>

            {/* Video Player */}
            <motion.div
              className="w-full max-w-4xl bg-[#0a0a0a] border border-white/10 rounded-lg overflow-hidden flex flex-col shadow-2xl relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Terminal Header */}
              <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-[#111] text-[10px] font-mono text-white/40">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></div>
                  </div>
                  <span className="ml-3">data-polaris-runtime :: club-trailer</span>
                </div>
                <div className="flex items-center gap-1.5 text-[#27c93f]">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#27c93f] animate-pulse"></div>
                  STANDBY
                </div>
              </div>

              {/* Video Area */}
              <div className="relative w-full aspect-video bg-black">
                <iframe
                  className="w-full h-full border-0"
                  src="https://www.youtube-nocookie.com/embed/JTYSSZcOKhc?autoplay=1&mute=1&playsinline=1&loop=1&playlist=JTYSSZcOKhc&rel=0"
                  title="Data Polaris Club Trailer"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </motion.div>

            {/* Description Text */}
            <motion.div
              className="max-w-3xl mt-12 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-4">
                Data Polaris is a student-driven community where curiosity turns into skills, ideas turn into projects, and students grow together.
              </p>
              <p className="text-sm md:text-base text-white/50 leading-relaxed">
                Just as Polaris — the North Star — guides explorers across uncharted territories, Data Polaris lights the way for students navigating the realms of Data Science and Machine Learning. A thriving hub where passion meets purpose, rooted in exploration, collaboration, and continuous learning. It sets a new frontier on learning, handling the most demanding projects with unmatched enthusiasm, accuracy, and judgment.
              </p>
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
            NEW — Our Foundation / What Drives Us
        ══════════════════════════════════════════════════════════════ */}
        <section className="relative py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <motion.div
              className="mb-16"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-xs font-semibold tracking-[0.25em] uppercase text-club-accent mb-4">
                Our Foundation
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-display">
                What Drives <span className="text-orange-500">Us</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {whatDrivesUs.map((item, i) => (
                <motion.div
                  key={item.label}
                  className="group relative border border-white/[0.07] rounded-2xl p-8 bg-white/[0.02] hover:bg-white/[0.04] hover:border-club-accent/25 transition-all duration-500 cursor-default"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="absolute top-0 left-0 w-7 h-7 border-t border-l border-club-accent/40 rounded-tl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <p className="text-4xl font-black text-white/[0.06] mb-5 font-display leading-none select-none">
                    0{i + 1}
                  </p>
                  <h3 className="text-base font-bold text-white mb-3 group-hover:text-club-accent transition-colors duration-300">
                    {item.label}
                  </h3>
                  <p className="text-sm text-white/45 leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>


        {/* ══════════════════════════════════════════════════════════════
            NEW — Community Events
        ══════════════════════════════════════════════════════════════ */}
        <section className="relative py-24 md:py-32 border-t border-white/[0.05]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <motion.div
              className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div>
                <p className="text-xs font-semibold tracking-[0.25em] uppercase text-club-accent mb-4">
                  Past Events
                </p>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-display">
                  Community <span className="text-orange-500">Events</span>
                </h2>
              </div>
              <Link
                to="/events"
                className="inline-flex items-center gap-1.5 text-sm text-white/40 hover:text-white transition-colors duration-300 flex-shrink-0"
              >
                View All <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
              {/* Featured card */}
              <motion.div
                className="lg:col-span-3 group relative rounded-2xl overflow-hidden border border-white/[0.07] hover:border-white/20 transition-all duration-500 bg-white/[0.02]"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <div className="relative h-72 sm:h-96 overflow-hidden">
                  <img
                    src={featuredEvent.image}
                    alt={featuredEvent.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/placeholder.svg";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <span className="absolute top-4 left-4 text-xs font-bold tracking-widest uppercase bg-orange-500 text-white px-3 py-1.5 rounded-full">
                    {featuredEvent.category}
                  </span>
                  <span className="absolute top-4 right-4 text-xs text-white/60 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    Featured
                  </span>
                </div>
                <div className="p-7">
                  <p className="text-xs text-white/35 mb-2 tracking-wide">
                    {featuredEvent.date} &nbsp;·&nbsp; {featuredEvent.location}
                  </p>
                  <h3 className="text-2xl font-bold text-white mb-3">{featuredEvent.title}</h3>
                  <p className="text-sm text-white/55 leading-relaxed mb-6">
                    {featuredEvent.description}
                  </p>
                  <Link
                    to="/events"
                    className="inline-flex items-center gap-1.5 text-sm text-club-accent hover:text-white transition-colors duration-300 font-semibold"
                  >
                    Explore Event <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>

              {/* Supporting cards */}
              <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
                {supportingEvents.map((ev, i) => (
                  <motion.div
                    key={ev.title}
                    className="group relative rounded-2xl overflow-hidden border border-white/[0.07] hover:border-white/20 transition-all duration-500 bg-white/[0.02]"
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: i * 0.12 }}
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img
                        src={ev.image}
                        alt={ev.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/placeholder.svg";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                      <span className="absolute top-3 left-3 text-xs font-semibold tracking-widest uppercase bg-club-accent/15 border border-club-accent/25 text-club-accent px-2.5 py-1 rounded-full">
                        {ev.category}
                      </span>
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-white/35 mb-1.5 tracking-wide">{ev.date}</p>
                      <h3 className="text-base font-bold text-white mb-2">{ev.title}</h3>
                      <p className="text-xs text-white/45 leading-relaxed line-clamp-2">
                        {ev.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>



        {/* ══════════════════════════════════════════════════════════════
            NEW — Final CTA "Find Your North"
        ══════════════════════════════════════════════════════════════ */}
        <section className="relative py-32 md:py-44 border-t border-white/[0.05] overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 90% 65% at 50% 50%, #64D2FF, transparent)",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(100,210,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(100,210,255,1) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />

          <div className="relative max-w-4xl mx-auto px-6 text-center">
            <motion.p
              className="text-xs font-semibold tracking-[0.25em] uppercase text-club-accent mb-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Join the Community
            </motion.p>

            <motion.h2
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-tight mb-6 font-display"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              Find Your{" "}
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage: "linear-gradient(90deg, #64D2FF 0%, #f97316 100%)",
                }}
              >
                North.
              </span>
            </motion.h2>

            <motion.p
              className="text-base sm:text-lg text-white/50 max-w-xl mx-auto mb-12 leading-relaxed"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Learn something new. Build something meaningful. Find your place in Data
              Polaris.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <a
                href="https://chat.whatsapp.com/DYS9BFXhNcEHTHS4T2H8Qp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-club-accent text-club-dark font-bold rounded-full px-10 py-4 text-sm hover:bg-club-accent/90 transition-all duration-300 hover:shadow-xl hover:shadow-club-accent/20 hover:-translate-y-0.5"
              >
                Join Data Polaris <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/events"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white font-medium rounded-full px-10 py-4 text-sm transition-all duration-300"
              >
                Explore Events
              </Link>
            </motion.div>
          </div>
        </section>

      </main>
    </PageTransition>
  );
};

export default Index;
