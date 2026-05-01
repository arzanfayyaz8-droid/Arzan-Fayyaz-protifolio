"use client";
import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";


/* ===================== PARTICLES (UNCHANGED) ===================== */
const Particles = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const dots = useMemo(() => {
    return Array.from({ length: isMobile ? 120 : 260 }).map(() => {
      const layer = Math.random();

      return {
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: layer > 0.7 ? 5 : layer > 0.4 ? 3 : 1.8,
        duration: 6 + Math.random() * 6,
        delay: Math.random() * 3,
        driftX: Math.random() * 120 - 60,
        driftY: Math.random() * 120 - 60,
        opacity: layer > 0.7 ? 1 : layer > 0.3 ? 0.5 : 0.25,
      };
    });
  }, [isMobile]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-white">
      {dots.map((d, i) => (
        <motion.div
          key={i}
          className="absolute bg-blue-600 rounded-full shadow-[0_0_12px_rgba(37,99,235,0.7)]"
          style={{
            width: d.size,
            height: d.size,
            left: `${d.x}%`,
            top: `${d.y}%`,
            opacity: d.opacity,
          }}
          animate={{
            x: [0, d.driftX, 0],
            y: [0, d.driftY, 0],
            scale: [1, 1.25, 1],
          }}
          transition={{
            duration: d.duration,
            repeat: Infinity,
            delay: d.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

/* ===================== TYPEWRITER (UNCHANGED) ===================== */
const Typewriter = () => {
  const words = [
    "Full Stack Developer",
    "Landing Pages",
    "Business Websites",
    "Ecommerce Stores",
    "Portfolio Systems",
    "Modern Web Apps",
  ];

  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!deleting && subIndex < words[index].length) {
        setText((p) => p + words[index][subIndex]);
        setSubIndex((p) => p + 1);
      } else if (deleting && subIndex > 0) {
        setText((p) => p.slice(0, -1));
        setSubIndex((p) => p - 1);
      } else if (!deleting && subIndex === words[index].length) {
        setTimeout(() => setDeleting(true), 900);
      } else if (deleting && subIndex === 0) {
        setDeleting(false);
        setIndex((p) => (p + 1) % words.length);
      }
    }, deleting ? 35 : 80);

    return () => clearTimeout(timeout);
  }, [subIndex, deleting, index]);

  return (
    <span className="text-blue-600 font-semibold">
      {text}
      <span className="animate-pulse">|</span>
    </span>
  );
};

/* ===================== NAVBAR (UPDATED MOBILE LOGIC) ===================== */
const Navbar = () => {
  const [open, setOpen] = useState(false);
  const links = ["About", "Work", "Services", "Contact"];

  return (
    <>
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[92%] md:w-[80%] z-[999] flex justify-between items-center px-5 py-2 bg-white/70 backdrop-blur-2xl border border-black/5 rounded-2xl shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 text-white flex items-center justify-center rounded-lg font-bold text-xs">
            AF
          </div>
          <div className="leading-tight">
            <div className="text-sm font-bold uppercase">Arzan Fayyaz</div>
            <div className="text-[9px] tracking-[0.3em] uppercase text-blue-600 font-medium">
              Full Stack Dev
            </div>
          </div>
        </div>

        <div className="hidden md:flex gap-6 items-center">
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-xs uppercase text-black/60 hover:text-blue-600 transition-colors font-medium"
            >
              {l}
            </a>
          ))}
          <a href="#contact">
          <button className="px-4 py-1.5 text-xs bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-colors">
            Hire Me
          </button>
          </a>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="md:hidden text-xl p-1"
          aria-label="Open Menu"
        >
          ☰
        </button>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[1000] bg-white flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-black text-xl tracking-tighter">AF.</span>
              <button
                onClick={() => setOpen(false)}
                className="text-3xl font-light"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-col gap-8">
              {links.map((l, i) => (
                <motion.a
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  key={l}
                  href={`#${l.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="text-4xl font-black uppercase hover:text-blue-600 transition-colors"
                >
                  {l}
                </motion.a>
              ))}
            </div>

            <div className="mt-auto">
              <button className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-blue-600/20">
                Start a Project
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

/* ===================== TRUST SECTION (AUTO SMOOTH SLIDER) ===================== */
const TrustSection = () => {
  const items = [
    "⚡ Fast Delivery",
    "💎 Clean Code",
    "🚀 High Performance",
    "📱 Mobile Friendly",
    "🔒 Secure Systems",
    "🎯 Pixel Perfect UI",
  ];

  // Double items for seamless looping
  const loopItems = [...items, ...items];

  return (
    <section className="py-16 relative z-10 overflow-hidden">
      <div className="text-center mb-10 px-6">
        <h2 className="text-3xl md:text-5xl font-black">
          Why Work With Me
        </h2>
        <p className="text-black/60 mt-3">
          Speed, quality and modern design approach
        </p>
      </div>

      <div className="relative flex items-center overflow-hidden">
        <motion.div
          className="flex gap-4 px-4 flex-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
        >
          {loopItems.map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-6 py-4 rounded-2xl bg-white border border-black/10 shadow-sm backdrop-blur-xl text-xs md:text-sm font-bold text-center"
            >
              {item}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

/* ===================== TOOLS (AUTO SMOOTH SLIDER) ===================== */
const Tools = () => {
  const tools = [
    { name: "React", icon: "⚛️" },
    { name: "Next.js", icon: "▲" },
    { name: "TypeScript", icon: "TS" },
    { name: "Node.js", icon: "🟢" },
    { name: "Express", icon: "EX" },
    { name: "MongoDB", icon: "🍃" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "Tailwind", icon: "🌊" },
    { name: "Framer", icon: "🎞️" },
    { name: "Three.js", icon: "3D" },
    { name: "Redux", icon: "🔺" },
    { name: "Prisma", icon: "🔷" },
  ];

  const loopTools = [...tools, ...tools];

  return (
    <section className="py-20 md:py-28 relative z-10 overflow-hidden">
      <div className="text-center mb-10 md:mb-14 px-6">
        <h2 className="text-4xl md:text-6xl font-black">
          Tools & Tech
        </h2>
        <p className="text-black/60 mt-3">
          Technologies I use to build scalable systems
        </p>
      </div>

      <div className="md:max-w-6xl md:mx-auto">
        <div className="hidden md:grid md:grid-cols-6 gap-5">
          {tools.map((t, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center aspect-square rounded-full bg-white border border-black/10 shadow-sm hover:scale-110 transition duration-300"
            >
              <div className="text-2xl">{t.icon}</div>
              <div className="text-[10px] mt-2 font-black uppercase tracking-tighter">{t.name}</div>
            </div>
          ))}
        </div>

        <div className="md:hidden flex overflow-hidden">
          <motion.div
            className="flex gap-4 px-4 flex-nowrap"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25,
                ease: "linear",
              }
            }}
          >
            {loopTools.map((t, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[100px] flex flex-col items-center justify-center aspect-square rounded-2xl bg-white border border-black/10 shadow-sm"
              >
                <div className="text-xl">{t.icon}</div>
                <div className="text-[9px] mt-2 font-black uppercase tracking-tighter">{t.name}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

/* ===================== PROJECTS (UNCHANGED) ===================== */
const Projects = () => {
  const projects = [
    {
      title: "Rear Find Reserve",
      type: "Luxury Antique Ecommerce",
      desc: "A high-end ecommerce system with full admin control, user panel, orders, payments and inventory management.",
      features: [
        "🛒 Full Ecommerce System",
        "👤 User & Admin Panel",
        "💳 Payment Integration Ready",
        "📊 Analytics Dashboard",
      ],
      tech: "Next.js • Node.js • MongoDB",
      link: "https://rarefindsreserve.com",
    },
    {
      title: "Fagas Natural Products",
      type: "Business Ecosystem",
      desc: "Complete business management for products, staff, accounts, and real-time profit/loss tracking.",
      features: [
        "🔐 Secure Authentication",
        "📦 Inventory System",
        "💰 Profit & Loss tracking",
        "👨‍💼 Staff Management",
      ],
      tech: "MERN Stack",
      link: "https://fagasnaturalproducts.com",
    },
    {
      title: "Fagas Products Showcase",
      type: "Frontend UI Prototype",
      desc: "Modern UI prototype focusing on high-speed product showcase and responsive brand layout.",
      features: [
        "🏠 Premium Hero UI",
        "🛍️ Product Showcase",
        "🎨 Modern Responsive Design",
        "⚡ Optimized Performance",
      ],
      tech: "Next.js • Tailwind",
      link: "https://fagasnaturalproucts.netlify.app/",
    },
    {
      title: "Arsicualt Bakery",
      type: "Luxury Brand Site",
      desc: "Elegant bakery website with smooth UI/UX and modern luxury brand presentation.",
      features: [
        "🍞 Product Gallery",
        "📱 Fully Responsive",
        "🎯 Luxury UX/UI",
        "✨ Smooth Animations",
      ],
      tech: "React • Tailwind",
      link: "https://arsicualtbakery.netlify.app/",
    },
  ];

  return (
    <section id="work" className="py-28 px-6 md:px-14 relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-black">
          Featured Projects
        </h2>
        <p className="text-black/60 mt-3">
          Premium systems built with modern architecture
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
        {projects.map((p, i) => (
          <div
            key={i}
            className="
              group relative overflow-hidden
              rounded-[2.5rem] border border-black/5
              bg-white/40 backdrop-blur-2xl
              p-8 md:p-12
              shadow-[0_10px_40px_rgba(0,0,0,0.04)]
              hover:shadow-[0_40px_80px_rgba(37,99,235,0.15)]
              transition-all duration-700
              hover:-translate-y-3
            "
          >
            <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-600/10 blur-[100px] group-hover:bg-blue-600/20 transition-all duration-700 rounded-full" />

            <div className="relative">
              <div className="inline-block px-3 py-1 rounded-full bg-blue-600/10 text-blue-600 text-[10px] font-bold uppercase tracking-widest mb-4">
                {p.type}
              </div>
              <h3 className="text-3xl md:text-4xl font-black tracking-tight mb-4">
                {p.title}
              </h3>
              <p className="text-black/60 text-sm leading-relaxed mb-6">
                {p.desc}
              </p>

              <div className="grid grid-cols-1 gap-3 mb-8">
                {p.features.map((f, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-medium text-black/70">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    {f}
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-6 mt-10">
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-10 py-4 bg-black text-white text-center text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-blue-600 transition-colors shadow-xl shadow-black/10 hover:shadow-blue-600/30"
                >
                  View Now
                </a>
                <span className="text-[10px] font-bold text-black/30 uppercase tracking-widest">
                  {p.tech}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
/* ===================== WEB DEVELOPMENT PRICING ===================== */
/* ===================== PREMIUM WEB DEVELOPMENT PRICING ===================== */
const WebPricing = () => {
  const whatsappNumber = "+923146630682";

  const tiers = [
    {
      name: "Starter",
      price: "99",
      desc: "Perfect for personal brands and simple portfolios.",
      features: [
        "High-Conversion Landing Page",
        "Modern UI/UX Design",
        "Fully Responsive Layout",
        "Lightning Fast Performance",
        "Social Media Integration",
        "Basic SEO Setup",
        "3 Days Delivery"
      ],
      highlight: false
    },
    {
      name: "Business Pro",
      price: "199",
      desc: "Advanced sites for startups and growing businesses.",
      features: [
        "Up to 10 Custom Pages",
        "Next.js / React Framework",
        "CMS (Manage your own content)",
        "Advanced Motion Animations",
        "Google Analytics Integration",
        "Contact Forms & Lead Gen",
        "15 Days Priority Support"
      ],
      highlight: true
    },
    {
      name: "Enterprise",
      price: "399",
      desc: "Full-scale custom systems and web applications.",
      features: [
        "Unlimited Scalable Pages",
        "E-commerce & Payment Setup",
        "Custom Database Architecture",
        "Advanced API Integrations",
        "User Auth / Admin Dashboard",
        "Premium Cloud Hosting Setup",
        "Lifetime VIP Support"
      ],
      highlight: false
    }
  ];

 const openWhatsApp = (msg: string) => {
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
};

  return (
    <section id="pricing" className="py-20 md:py-28 px-4 md:px-14 relative z-10 bg-black/5">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-600 text-[10px] font-black uppercase tracking-[0.3em] mb-4"
          >
            Service Packages
          </motion.div>
          <h2 className="text-4xl md:text-7xl font-black tracking-tight text-black leading-tight">
            Web Development <br />
            <span className="text-blue-600">Investment.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {tiers.map((tier, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className={`relative p-8 md:p-10 rounded-[2.5rem] flex flex-col transition-all duration-500 ${tier.highlight
                  ? "bg-black text-white shadow-2xl shadow-blue-600/20 z-20 md:scale-105"
                  : "bg-white text-black border border-black/5 z-10"
                }`}
            >
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[9px] font-black px-5 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                  Most Requested
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
                <p className={`text-xs leading-relaxed min-h-[32px] ${tier.highlight ? "text-white/50" : "text-black/50"}`}>
                  {tier.desc}
                </p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-5xl font-black tracking-tighter">${tier.price}</span>
                  <span className={`text-sm font-bold ${tier.highlight ? "text-white/30" : "text-black/30"}`}>USD</span>
                </div>
              </div>

              <div className={`h-px w-full mb-8 ${tier.highlight ? "bg-white/10" : "bg-black/5"}`} />

              <ul className="space-y-4 mb-10 flex-grow">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${tier.highlight ? "bg-blue-600 text-white" : "bg-blue-600/10 text-blue-600"}`}>
                      ✓
                    </span>
                    <span className={tier.highlight ? "text-white/80" : "text-black/70"}>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => openWhatsApp(`Hello Arzan, I'm interested in the ${tier.name} package ($${tier.price} USD). I'd like to get started!`)}
                className={`w-full py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all active:scale-95 ${tier.highlight
                    ? "bg-blue-600 text-white hover:bg-blue-700 shadow-xl shadow-blue-600/20"
                    : "bg-black text-white hover:bg-black/80"
                  }`}
              >
                Choose {tier.name}
              </button>
            </motion.div>
          ))}
        </div>

        {/* Custom Project Button */}
        <div className="mt-16 flex flex-col items-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openWhatsApp("Hey Arzan, I have a custom web project with specific requirements. Let's discuss!")}
            className="group relative flex items-center gap-4 px-8 py-5 bg-white border border-black/10 rounded-full shadow-sm hover:shadow-xl transition-all"
          >
            <div className="text-left">
              <p className="text-[10px] font-black uppercase text-black/40 tracking-widest">Need something custom?</p>
              <p className="text-sm font-bold text-black">Let's build a bespoke solution together</p>
            </div>
            <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform">
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" height="1.2em" width="1.2em" xmlns="http://www.w3.org/2000/svg"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L32 512l144.8-37.9c32.7 18 69.4 27.6 107.1 27.6 122.4 0 222-99.6 222-222 0-59.3-23.1-115.1-65-157.1zM223.9 445.5c-33.1 0-65.5-8.9-93.7-25.7l-6.7-4-69.8 18.3 18.6-68-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.5-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 54 81.2 54 130.4 0 101.7-82.8 184.5-184.5 184.5zm100.5-137.6c-5.5-2.8-32.6-16.1-37.7-18-5.1-1.9-8.8-2.8-12.4 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.1-16.4-14.6-27.4-32.7-30.6-38.1-3.2-5.5-.3-8.4 2.4-11.2 2.5-2.5 5.5-6.4 8.3-9.6 2.8-3.2 3.7-5.5 5.5-9.2 1.9-3.7.9-6.9-.5-9.6-1.4-2.8-12.4-29.9-17.1-41.2-4.5-10.9-9.1-9.4-12.4-9.6-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.5 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.5 32.6-13.3 37.2-26.2 4.6-12.9 4.6-24 3.2-26.2-1.3-2.3-5-3.6-10.5-6.4z"></path></svg>
            </div>
          </motion.button>
        </div>
      </div>
    </section>
  );
};
/* ===================== ABOUT ME SECTION ===================== */
const AboutMe = () => {
  return (
    <section id="about-me" className="py-28 px-6 md:px-14 relative z-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side: Branding/Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-blue-600/5 blur-3xl rounded-full" />
            <div className="relative bg-white/40 backdrop-blur-3xl border border-black/5 p-10 rounded-[3rem] shadow-xl">
              <h2 className="text-6xl md:text-8xl font-black text-black/5 absolute -top-10 -left-5 select-none">
                HELLO
              </h2>
              <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center text-white text-3xl mb-8 shadow-lg shadow-blue-600/20">
                🚀
              </div>
              <h3 className="text-4xl font-black leading-tight mb-4">
                I'm <span className="text-blue-600">Arzan Fayyaz</span>, <br />
                based in Multan.
              </h3>
              <p className="text-black/60 font-medium leading-relaxed">
                A Full Stack Developer and Video Editor dedicated to crafting
                high-end digital experiences. I blend technical logic with
                visual storytelling.
              </p>
            </div>
          </motion.div>

          {/* Right Side: Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div>
              <h4 className="text-xs uppercase tracking-[0.3em] font-black text-blue-600 mb-4">Background</h4>
              <p className="text-lg text-black/80 leading-relaxed">
                With a strong foundation in the <b>MERN stack</b> and <b>Next.js</b>,
                I build systems that aren't just functional—they're fast and
                scalable. From Multan, Pakistan, I work with clients globally
                to transform complex ideas into seamless web applications.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 bg-black/5 rounded-2xl border border-black/5">
                <div className="text-2xl font-black">3+</div>
                <div className="text-[10px] uppercase font-bold text-black/40 tracking-widest">Years Experience</div>
              </div>
              <div className="p-6 bg-black/5 rounded-2xl border border-black/5">
                <div className="text-2xl font-black">20+</div>
                <div className="text-[10px] uppercase font-bold text-black/40 tracking-widest">Projects Done</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {["Problem Solver", "UI/UX Focused", "Clean Coder", "Visual Editor"].map((tag) => (
                <span key={tag} className="px-4 py-2 bg-white border border-black/10 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
/* ===================== CONTACT SECTION ===================== */
/* ===================== PREMIUM CONTACT SECTION ===================== */
const Contact = () => {
  const whatsappNumber = "+923146630682";
  const message = encodeURIComponent("Hello Arzan, I saw your portfolio and would like to discuss a project.");

  return (
    <section id="contact" className="py-20 md:py-28 px-4 md:px-14 relative z-10">
      <div className="max-w-6xl mx-auto">

        {/* Header Area */}
        <div className="text-center mb-10 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/5 text-blue-600 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] mb-4 md:mb-6 border border-blue-600/10"
          >
            Get In Touch
          </motion.div>
          <h2 className="text-3xl md:text-7xl font-black tracking-tight text-black leading-tight">
            Ready to start your <br />
            <span className="text-blue-600">next big project?</span>
          </h2>
        </div>

        {/* Contact Grid - Optimized for Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">

          {/* WhatsApp Card */}
          <motion.a
            whileHover={{ y: -5 }}
            href={`https://wa.me/${whatsappNumber}?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] bg-white border border-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-xl hover:shadow-green-500/10 transition-all duration-500"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 bg-green-500/10 rounded-xl md:rounded-2xl flex items-center justify-center text-green-600 text-xl md:text-2xl mb-4 md:mb-6">
              <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L32 512l144.8-37.9c32.7 18 69.4 27.6 107.1 27.6 122.4 0 222-99.6 222-222 0-59.3-23.1-115.1-65-157.1zM223.9 445.5c-33.1 0-65.5-8.9-93.7-25.7l-6.7-4-69.8 18.3 18.6-68-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.5-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 54 81.2 54 130.4 0 101.7-82.8 184.5-184.5 184.5zm100.5-137.6c-5.5-2.8-32.6-16.1-37.7-18-5.1-1.9-8.8-2.8-12.4 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.1-16.4-14.6-27.4-32.7-30.6-38.1-3.2-5.5-.3-8.4 2.4-11.2 2.5-2.5 5.5-6.4 8.3-9.6 2.8-3.2 3.7-5.5 5.5-9.2 1.9-3.7.9-6.9-.5-9.6-1.4-2.8-12.4-29.9-17.1-41.2-4.5-10.9-9.1-9.4-12.4-9.6-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 13.2 5.8 23.5 9.2 31.5 11.8 13.3 4.2 25.4 3.6 35 2.2 10.7-1.5 32.6-13.3 37.2-26.2 4.6-12.9 4.6-24 3.2-26.2-1.3-2.3-5-3.6-10.5-6.4z"></path></svg>
            </div>
            <div className="text-[9px] font-black uppercase text-black/30 tracking-widest mb-1">Fast Response</div>
            <div className="text-lg md:text-xl font-bold mb-1">WhatsApp</div>
            <p className="text-xs md:text-sm text-black/50 leading-tight">Instant chat & queries.</p>
          </motion.a>

          {/* Email Card */}
          <motion.a
            whileHover={{ y: -5 }}
            href="mailto:arzanfayyaz8@gmail.com"
            className="group p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] bg-white border border-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-xl hover:shadow-blue-600/10 transition-all duration-500"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 bg-blue-600/10 rounded-xl md:rounded-2xl flex items-center justify-center text-blue-600 text-xl md:text-2xl mb-4 md:mb-6">
              ✉️
            </div>
            <div className="text-[9px] font-black uppercase text-black/30 tracking-widest mb-1">Official Mail</div>
            <div className="text-lg md:text-xl font-bold mb-1">Email</div>
            <p className="text-xs md:text-sm text-black/50 leading-tight break-all">arzanfayyaz8@gmail.com</p>
          </motion.a>

          {/* Phone Card - Now White & Responsive */}
          <motion.a
            whileHover={{ y: -5 }}
            href="tel:+923146630682"
            className="group p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] bg-white border border-black/5 shadow-[0_10px_30px_rgba(0,0,0,0.02)] hover:shadow-xl hover:shadow-blue-600/10 transition-all duration-500 sm:col-span-2 lg:col-span-1"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 bg-black/5 rounded-xl md:rounded-2xl flex items-center justify-center text-black text-xl md:text-2xl mb-4 md:mb-6">
              📞
            </div>
            <div className="text-[9px] font-black uppercase text-black/30 tracking-widest mb-1">Direct Line</div>
            <div className="text-lg md:text-xl font-bold mb-1">Call Me</div>
            <p className="text-xs md:text-sm text-black/50 leading-tight">+92 314 6630682</p>
          </motion.a>

        </div>

        {/* Minimal Footer Info */}
        <div className="mt-12 md:mt-20 flex flex-col items-center">
          <div className="h-px w-12 bg-black/10 mb-6" />
          <p className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.4em] text-black/20 text-center">
            Based in Multan, Pakistan • Working Worldwide
          </p>
        </div>
      </div>
    </section>
  );
};
/* ===================== PREMIUM REVIEWS & STATS SECTION ===================== */

const StatCounter = ({ value = "0", label = "" }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const safeValue = value || "0";
  const numericValue = parseInt(safeValue.toString().replace(/\D/g, ""), 10) || 0;

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const increment = numericValue / (duration / 16);

    const timer = setInterval(() => {
      start += increment;

      if (start >= numericValue) {
        setDisplayValue(numericValue);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, numericValue]);

  const suffix = safeValue.includes("+")
    ? "+"
    : safeValue.includes("%")
    ? "%"
    : "";

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className="text-4xl md:text-6xl font-black text-black tracking-tighter mb-1">
        {displayValue}
        {suffix}
      </div>
      <div className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] text-center">
        {label}
      </div>
    </div>
  );
};
// --- 2. MAIN REVIEWS SECTION ---
const Reviews = () => {
  const testimonials = [
    { name: "Fayyaz Ahmed Awan", role: "CEO, Fagas Natural Products", text: "Arzan's work on our veterinary platform was exceptional. He optimized our entire Google presence and indexing.", project: "Fagas Natural Products" },
    { name: "Luxury Curator", role: "Founder, Rare Find Reserve", text: "The 'Vault' aesthetic Arzan created for our luxury boutique is stunning. High-end transitions and secure payment.", project: "Rare Find Reserve" },
    { name: "Gaming Tech", role: "Gaming Website Owner", text: "The website for my gaming website was insane. Creative typography and perfect pacing. Top-tier work.", project: "Video Editing" },
    { name: "Sarah Jenkins", role: "E-com Strategist", text: "Delivered a high-performance React store. His attention to detail in the checkout flow is unmatched.", project: "Fiverr Client" },
    { name: "Tech Lead", role: "Digital Agency", text: "The custom article and blog system he built handles technical content beautifully. Clean code and fast.", project: "Web App" }
  ];

  // Double the array to create a seamless "infinite" loop
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section id="reviews" className="py-24 md:py-32 px-4 md:px-14 bg-transparent overflow-hidden relative z-10">
      
      {/* Background Particles to match other sections */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-600 rounded-full"
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: Math.random() * 5 + 3,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-blue-600 text-[10px] font-black uppercase tracking-[0.4em] mb-6"
          >
            Verified Testimonials
          </motion.div>
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter text-black leading-none mb-10">
            What My <br />
            <span className="text-blue-600">Client Says.</span>
          </h2>
        </div>

        {/* --- INFINITE MARQUEE SLIDER --- */}
        <div className="relative flex overflow-hidden py-10 mask-gradient">
          <motion.div
            className="flex whitespace-nowrap gap-6"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 25, // Lower this number (e.g., 15) to make it even faster
              ease: "linear",
              repeat: Infinity,
            }}
          >
            {duplicatedTestimonials.map((review, index) => (
              <div
                key={index}
                className="w-[350px] md:w-[450px] p-10 rounded-[2.5rem] bg-white border border-black/5 shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between shrink-0"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex text-yellow-500 text-[8px] gap-0.5">★★★★★</div>
                    <div className="text-[7px] font-black uppercase tracking-widest px-2 py-1 bg-blue-600/5 text-blue-600 rounded-full border border-blue-600/10">
                      {review.project}
                    </div>
                  </div>
                  <p className="text-black/80 text-sm md:text-base leading-relaxed font-medium mb-8 whitespace-normal">
                    "{review.text}"
                  </p>
                </div>
                <div className="pt-6 border-t border-black/5">
                  <h4 className="text-sm font-black text-black tracking-tight">{review.name}</h4>
                  <p className="text-[9px] text-black/40 font-bold uppercase tracking-widest mt-1">{review.role}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="mt-20 md:mt-32 grid grid-cols-2 md:grid-cols-4 gap-12 py-16 border-t border-black/5">
           <StatCounter value="50+" label="Projects Completed" />
           <StatCounter value="30+" label="Global Clients" />
           <StatCounter value="100%" label="Success Rate" />
           <StatCounter value="12+" label="Countries Reached" />
        </div>
      </div>

      <style jsx>{`
        .mask-gradient {
          mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
        }
      `}</style>
    </section>
  );
};
/* ===================== MAIN HOME PAGE ===================== */
/* ===================== MAIN HOME PAGE ===================== */
export default function Home() {
  return (
    <main className="bg-white text-black overflow-x-hidden selection:bg-blue-600 selection:text-white">
      <Particles />
      <Navbar />

      {/* HERO */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-14 pt-24 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-5xl"
        >
          <h1 className="text-4xl md:text-7xl font-black leading-[1.05]">
            Building Modern <br />
            <span className="text-blue-700">Digital Websites</span>
          </h1>

          <div className="mt-6 text-lg min-h-[28px]">
            <Typewriter />
          </div>

          <p className="mt-4 text-black/60 max-w-xl mx-auto text-sm md:text-base">
            High-performance scalable web apps with modern UI.
          </p>

          <div className="flex gap-4 justify-center mt-8 flex-col sm:flex-row relative z-20">
  <a href="#work">
    <button className="w-full sm:w-auto px-8 py-4 bg-black text-white rounded-full font-bold hover:scale-105 transition active:scale-95">
      View Work
    </button>
  </a>
  
  <a href="#contact">
    <button className="w-full sm:w-auto px-8 py-4 border border-black/20 rounded-full font-bold hover:bg-black/5 transition">
      Contact
    </button>
  </a>
</div>
        </motion.div>
      </section>

      <div id="about">
        <TrustSection />
      </div>

      <div id="services">
        <Tools />
      </div>

      {/* FIXED PROJECTS LIST */}
      <Projects />
      <WebPricing />
      {/* FIXED ABOUT ME SECTION - No space in tag */}
      <AboutMe />
      <Reviews />
      {/* ADD THIS NOW */}
      <Contact />


    </main>
  );
}
