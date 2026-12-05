"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence, motion, MotionConfig, useInView, useMotionValue, useScroll, useSpring, useTransform
} from "framer-motion";
import {
  FaArrowRight, FaArrowUpRightFromSquare, FaBars, FaCheck, FaCloud, FaCode, FaCopy, FaDownload, FaEye,
  FaGamepad, FaGithub, FaGooglePlay, FaInstagram, FaLocationDot, FaMobileScreen, FaMoon, FaReact, FaSun,
  FaWhatsapp, FaXmark
} from "react-icons/fa6";
import { SiGmail, SiJavascript, SiLaravel, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiPhp } from "react-icons/si";
import "./Home.css";

/* ---------------------------------- CONFIG ---------------------------------- */
// Files inside the /public folder (the leading slash is required)
const RESUME_FILE = "/Rohan_Singh_Resume.pdf";
const RESUME_NAME = "Rohan_Singh_Resume.pdf";
const PHOTO_FILE = "/rohan.jpg";

const EMAIL = "rohansingh5594@gmail.com";
const WHATSAPP_NUMBER = "919324519782"; // country code + number, no plus sign
const WHATSAPP_DISPLAY = "+91 93245 19782";
const INSTAGRAM_USERNAME = "rohansingh._19";
const GITHUB_USERNAME = "rohan9324";

const WA_MESSAGE = "Hi Rohan, I saw your portfolio and would like to connect.";
const MAIL_SUBJECT = "Hello Rohan";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`;
const INSTAGRAM_LINK = `https://ig.me/m/${INSTAGRAM_USERNAME}`;
const GITHUB_LINK = `https://github.com/${GITHUB_USERNAME}`;
const MAILTO_LINK = `mailto:${EMAIL}?subject=${encodeURIComponent(MAIL_SUBJECT)}`;
const GMAIL_LINK = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${encodeURIComponent(MAIL_SUBJECT)}`;

const ROLES = ["Full Stack Developer", "Next.js & React Developer", "PHP & MySQL Engineer", "API Integrator"];
const NAV = ["About", "Skills", "Projects", "Journey", "Contact"];
const EASE = [0.22, 0.8, 0.2, 1];

/* ----------------------------------- DATA ----------------------------------- */
const skills = [
  { name: "JavaScript", icon: SiJavascript, cat: "Frontend" },
  { name: "React.js", icon: FaReact, cat: "Frontend" },
  { name: "Next.js", icon: SiNextdotjs, cat: "Frontend" },
  { name: "React Native / Expo", icon: FaMobileScreen, cat: "Frontend" },
  { name: "PHP", icon: SiPhp, cat: "Backend" },
  { name: "Laravel", icon: SiLaravel, cat: "Backend" },
  { name: "Node.js / Express", icon: SiNodedotjs, cat: "Backend" },
  { name: "REST APIs", icon: FaCode, cat: "Backend" },
  { name: "MySQL / SQL", icon: SiMysql, cat: "Database" },
  { name: "MongoDB", icon: SiMongodb, cat: "Database" },
  { name: "AWS S3 / CloudFront", icon: FaCloud, cat: "Cloud & Tools" },
  { name: "Git & GitHub", icon: FaGithub, cat: "Cloud & Tools" }
];
const CATS = ["Frontend", "Backend", "Database", "Cloud & Tools"];

const projects = [
  {
    title: "User Profile & Task Manager", kind: "Personal project", tone: "t1",
    text: "A responsive PHP application with registration and login, session handling, profile photo uploads, user-detail updates and full task CRUD.",
    points: ["Registration & login", "Session handling", "Profile photo uploads", "Task CRUD"],
    stack: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    links: [{ label: "Personal project", href: "" }]
  },
  {
    title: "RWITC Website & Admin Platform", kind: "Professional work", tone: "t2",
    text: "Full frontend and backend work on the Royal Western India Turf Club platform: Next.js pages, PHP admin modules, API integration, access control, article management, media delivery and performance troubleshooting.",
    points: ["Next.js pages", "PHP admin modules", "API integration", "Media delivery via S3"],
    stack: ["Next.js", "PHP", "MySQL", "AWS S3", "CloudFront"],
    links: [{ label: "Visit website", href: "https://rwitc.com/" }]
  },
  {
    title: "Intucate", kind: "Professional work", tone: "t3",
    text: "An education platform available on web and mobile. My work was mostly on the frontend for both the web app and the Android app.",
    points: ["Web frontend", "Mobile app frontend", "Responsive UI"],
    stack: ["Web", "Android app", "Frontend"],
    links: [
      { label: "Play Store", href: "https://play.google.com/store/apps/details?id=com.tech.intucate", icon: FaGooglePlay },
      { label: "Web app", href: "https://register.intucate.com" }
    ]
  },
  {
    title: "Battle Wheels", kind: "Personal project", tone: "t4",
    text: "A browser-based 3D multiplayer kart combat game with solo mode, interactive maps, weapons, private rooms with room codes and server-side match start.",
    points: ["Solo & multiplayer rooms", "Weapons & maps", "REST APIs for game state"],
    stack: ["React", "Three.js", "React Three Fiber", "Vite", "PHP", "MySQL"],
    links: [
      { label: "Play live", href: "https://battlewheels.freehosting.dev/", icon: FaGamepad },
      { label: "Source", href: "https://github.com/rohan9324/battle-wheels", icon: FaGithub }
    ]
  }
];

const experience = [
  { date: "2025 – Present", title: "Full Stack Developer", place: "ENATS LLP, Mumbai", text: "Building and maintaining web and mobile features, integrating APIs, developing admin modules, managing database-driven functionality and troubleshooting production issues." },
  { date: "Jul 2025", title: "Full Stack Developer Training", place: "SDAC InfoTech, Grade A", text: "Full Stack Developer training and practical software development foundations.", link: "https://drive.google.com/file/d/1oFL0dVD5p2PNPjLd4ORSGhscVOissay1/view" },
  { date: "2024", title: "B.Sc. Information Technology", place: "Smt. K. G. Mittal Institute of Management, Information Technology and Research", text: "Graduated with 6.95 / 10." },
  { date: "2021 / 2019", title: "HSC & SSC", place: "P. D. Turakhia Junior College / Shivaji Vidya Mandir High School", text: "HSC: 72.67%, SSC: 63.40%." }
];

const stats = [
  { to: 1.5, suffix: "+", label: "Year of experience" },
  { to: 4, suffix: "", label: "Projects showcased" },
  { to: 12, suffix: "", label: "Core technologies" }
];

const isMobile = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
const openGmail = (e) => {
  if (isMobile()) return;
  e.preventDefault();
  window.open(GMAIL_LINK, "_blank", "noopener,noreferrer");
};

const channels = [
  { key: "wa", name: "WhatsApp", value: WHATSAPP_DISPLAY, hint: "Direct chat", href: WHATSAPP_LINK, icon: FaWhatsapp, external: true },
  { key: "ig", name: "Instagram", value: `@${INSTAGRAM_USERNAME}`, hint: "Direct message", href: INSTAGRAM_LINK, icon: FaInstagram, external: true },
  { key: "gm", name: "Gmail", value: EMAIL, hint: "New mail", href: MAILTO_LINK, icon: SiGmail, onClick: openGmail },
  { key: "gh", name: "GitHub", value: `@${GITHUB_USERNAME}`, hint: "See my code", href: GITHUB_LINK, icon: FaGithub, external: true }
];

/* ------------------------------- ANIMATION BITS ------------------------------ */
const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: i * 0.08, ease: EASE } })
};
const inView = { initial: "hidden", whileInView: "visible", viewport: { once: true, amount: 0.2 } };

// Heading that reveals line by line from behind a mask
function Heading({ lines, className = "" }) {
  return (
    <h2 className={`heading ${className}`}>
      {lines.map((l, i) => (
        <span className="mask" key={l}>
          <motion.span
            className="mask-in" initial={{ y: "110%" }} whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.8 }} transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
          >{l}</motion.span>
        </span>
      ))}
    </h2>
  );
}

// Moves its child slightly towards the cursor
function Magnetic({ children, strength = 0.25 }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 });
  const sy = useSpring(y, { stiffness: 220, damping: 16 });
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * strength);
    y.set((e.clientY - r.top - r.height / 2) * strength);
  };
  return (
    <motion.div ref={ref} className="magnetic" style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}

// 3D tilt that follows the cursor (mouse only, so touch scrolling is never blocked)
function Tilt({ children, className = "", max = 7 }) {
  const ref = useRef(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [max, -max]), { stiffness: 150, damping: 16 });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-max, max]), { stiffness: 150, damping: 16 });
  const move = (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  return (
    <motion.div ref={ref} className={className} style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }} onPointerMove={move} onPointerLeave={() => { px.set(0); py.set(0); }}>
      {children}
    </motion.div>
  );
}

// Card spotlight that follows the mouse
const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

function CountUp({ to, suffix = "" }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / 1600);
      setV(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return <span ref={ref}>{v}{suffix}</span>;
}

function ResumeButtons() {
  return (
    <div className="btn-row">
      <Magnetic><a href={RESUME_FILE} target="_blank" rel="noreferrer" className="btn btn-solid"><FaEye /> View resume</a></Magnetic>
      <Magnetic><a href={RESUME_FILE} download={RESUME_NAME} className="btn btn-line"><FaDownload /> Download resume</a></Magnetic>
    </div>
  );
}

/* ------------------------------------ HOOKS ------------------------------------ */
// Light / dark theme: saved choice first, otherwise the device setting
function useTheme() {
  const [theme, setTheme] = useState("dark");
  useEffect(() => {
    let t = "dark";
    try {
      const saved = localStorage.getItem("rs_theme");
      if (saved === "light" || saved === "dark") t = saved;
      else if (window.matchMedia("(prefers-color-scheme: light)").matches) t = "light";
    } catch {}
    setTheme(t);
  }, []);
  const toggle = () => setTheme((t) => {
    const n = t === "dark" ? "light" : "dark";
    try { localStorage.setItem("rs_theme", n); } catch {}
    return n;
  });
  return [theme, toggle];
}

// Rotating role text with a typing effect
function useTyping(words) {
  const [text, setText] = useState("");
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setText(words[0]); return; }
    let w = 0, c = 0, del = false, timer;
    const step = () => {
      const word = words[w];
      c += del ? -1 : 1;
      setText(word.slice(0, c));
      let wait = del ? 35 : 70;
      if (!del && c === word.length) { del = true; wait = 1500; }
      else if (del && c === 0) { del = false; w = (w + 1) % words.length; wait = 350; }
      timer = setTimeout(step, wait);
    };
    timer = setTimeout(step, 600);
    return () => clearTimeout(timer);
  }, [words]);
  return text;
}

function useMumbaiTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" });
    const update = () => setTime(fmt.format(new Date()).toUpperCase());
    update();
    const id = setInterval(update, 20000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/* ------------------------------- ANIMATED BACKGROUND ------------------------------ */
// Falling code rain that lights up near the cursor, plus drifting glows and a soft cursor spotlight.
// Colours follow the theme. Paused when the tab is hidden, static when reduced motion is on.
const RAIN_CHARS = "{}[]()<>/=;:+-*#$&01_";

function Background({ theme }) {
  const canvasRef = useRef(null);
  const bgRef = useRef(null);
  const rgbRef = useRef("120,170,255");

  useEffect(() => { rgbRef.current = theme === "dark" ? "120,170,255" : "37,99,235"; }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -9999, y: -9999 };
    const FS = 15;      // font size in px
    const COL_W = 26;   // column spacing in px
    let w = 0, h = 0, raf = 0, drops = [];

    const seed = () => {
      const n = Math.ceil(w / COL_W);
      drops = Array.from({ length: n }, (_, i) => ({
        x: i * COL_W + 6,
        y: Math.random() * h,
        speed: 0.5 + Math.random() * 1.1,
        len: 8 + Math.floor(Math.random() * 14),
        off: Math.floor(Math.random() * RAIN_CHARS.length)
      }));
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const widthChanged = window.innerWidth !== w;
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `500 ${FS}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textBaseline = "top";
      if (widthChanged || !drops.length) seed();
    };
    const draw = () => {
      const c = rgbRef.current;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < drops.length; i++) {
        const d = drops[i];
        if (!reduce) d.y += d.speed;
        const row = Math.floor(d.y / FS);
        for (let k = 0; k < d.len; k++) {
          const cy = d.y - k * FS;
          if (cy < -FS || cy > h) continue;
          let a = (1 - k / d.len) * 0.28;
          if (k === 0) a = 0.55;
          const dist = Math.hypot(d.x - mouse.x, cy - mouse.y);
          if (dist < 170) a += (1 - dist / 170) * 0.55;
          ctx.fillStyle = `rgba(${c},${Math.min(a, 0.95)})`;
          ctx.fillText(RAIN_CHARS[(row - k + i * 13 + d.off + RAIN_CHARS.length * 50) % RAIN_CHARS.length], d.x, cy);
        }
        if (d.y - d.len * FS > h) {
          d.y = -Math.random() * h * 0.4;
          d.speed = 0.5 + Math.random() * 1.1;
          d.len = 8 + Math.floor(Math.random() * 14);
        }
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    const onMove = (e) => {
      mouse.x = e.clientX; mouse.y = e.clientY;
      if (bgRef.current) {
        bgRef.current.style.setProperty("--cx", `${e.clientX}px`);
        bgRef.current.style.setProperty("--cy", `${e.clientY}px`);
      }
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden && !reduce) raf = requestAnimationFrame(draw);
    };

    resize(); draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div className="bg" ref={bgRef} aria-hidden="true">
      <i className="glow g1" /><i className="glow g2" /><i className="glow g3" />
      <div className="bg-grid" />
      <canvas ref={canvasRef} className="bg-canvas" />
      <div className="bg-spot" />
    </div>
  );
}

/* ----------------------------------- PAGE ----------------------------------- */
export default function Home() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("home");
  const [showTop, setShowTop] = useState(false);
  const [hideNav, setHideNav] = useState(false);
  const [imgOk, setImgOk] = useState(true);
  const [cat, setCat] = useState(CATS[0]);
  const [toast, setToast] = useState("");
  const lastY = useRef(0);
  const toastTimer = useRef(null);

  const [theme, toggleTheme] = useTheme();
  const role = useTyping(ROLES);
  const time = useMumbaiTime();

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const photoY = useTransform(scrollY, [0, 700], [0, -40]);

  const timelineRef = useRef(null);
  const { scrollYProgress: tlp } = useScroll({ target: timelineRef, offset: ["start 75%", "end 60%"] });
  const tlScale = useSpring(tlp, { stiffness: 100, damping: 25 });

  const showToast = useCallback((m) => {
    setToast(m);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2200);
  }, []);

  const copyEmail = useCallback(async () => {
    try { await navigator.clipboard.writeText(EMAIL); showToast("Email copied to clipboard"); }
    catch { showToast(EMAIL); }
  }, [showToast]);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menu]);

  // Back-to-top visibility, and navbar hides on scroll down / shows on scroll up
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowTop(y > 600);
      setHideNav(y > 120 && y > lastY.current);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link of the section currently in view
  useEffect(() => {
    const ids = ["home", ...NAV.map((n) => n.toLowerCase())];
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const shown = skills.filter((s) => s.cat === cat);

  return (
    <MotionConfig reducedMotion="user">
      <main className="portfolio" id="home" data-theme={theme}>
        <Background theme={theme} />

        {/* NAVBAR */}
        <motion.header className="nav" initial={{ y: -80, opacity: 0 }} animate={{ y: hideNav && !menu ? -110 : 0, opacity: 1 }} transition={{ duration: 0.45, ease: EASE }}>
          <div className="nav-inner">
            <a className="logo" href="#home">Rohan<span>.</span></a>
            <nav className="nav-links">
              {NAV.map((x) => {
                const id = x.toLowerCase();
                return (
                  <a key={x} href={`#${id}`} className={active === id ? "active" : ""}>
                    {active === id && <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                    <span>{x}</span>
                  </a>
                );
              })}
            </nav>
            <div className="nav-right">
              <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span key={theme} className="icon-swap" initial={{ rotate: -90, opacity: 0, scale: 0.5 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: 90, opacity: 0, scale: 0.5 }} transition={{ duration: 0.25 }}>
                    {theme === "dark" ? <FaSun /> : <FaMoon />}
                  </motion.span>
                </AnimatePresence>
              </button>
              <a className="nav-cta" href="#contact">Let&apos;s talk <FaArrowRight /></a>
              <button className="burger" onClick={() => setMenu(true)} aria-label="Open menu"><FaBars /></button>
            </div>
            <motion.i className="nav-progress" style={{ scaleX: progress }} />
          </div>
        </motion.header>

        <AnimatePresence>
          {menu && (
            <motion.div className="drawer" initial={{ clipPath: "circle(0% at 92% 4%)" }} animate={{ clipPath: "circle(150% at 92% 4%)" }} exit={{ clipPath: "circle(0% at 92% 4%)" }} transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}>
              <button className="drawer-close" onClick={() => setMenu(false)} aria-label="Close menu"><FaXmark /></button>
              <nav className="drawer-links">
                {NAV.map((x, i) => (
                  <motion.a key={x} href={`#${x.toLowerCase()}`} onClick={() => setMenu(false)} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.07, duration: 0.5, ease: EASE }}>
                    {x}
                  </motion.a>
                ))}
              </nav>
              <p className="drawer-foot">{EMAIL}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* HERO */}
        <section className="hero">
          <div className="hero-layout">
            <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}>
              <motion.p variants={reveal} className="status"><i className="dot" /> Available for opportunities</motion.p>
              <motion.h1 variants={reveal}>Hi, I&apos;m <span className="grad-text">Rohan Singh.</span></motion.h1>
              <motion.p variants={reveal} className="role-line"><span className="prompt">&gt;</span> I&apos;m a <span className="role">{role}</span><span className="caret" /></motion.p>
              <motion.p variants={reveal} className="intro">I build fast, responsive web and mobile products, from the Next.js interface to the PHP and MySQL services behind it. Currently at ENATS LLP in Mumbai.</motion.p>
              <motion.div variants={reveal}><ResumeButtons /></motion.div>
              <motion.div variants={reveal} className="socials">
                {channels.map((c) => {
                  const Icon = c.icon;
                  return <a key={c.key} className={`social ${c.key}`} href={c.href} onClick={c.onClick} aria-label={c.name} {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}><Icon /></a>;
                })}
              </motion.div>
            </motion.div>

            <motion.div className="hero-art" initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1, delay: 0.4, ease: EASE }}>
              <motion.div className="photo-wrap" style={{ y: photoY }}>
                <Tilt className="photo-tilt">
                  <div className="ide">
                    <div className="ide-in">
                      <div className="ide-bar">
                        <i /><i /><i />
                        <span className="ide-file">rohan.jsx</span>
                        <span className="ide-live"><i className="dot" /> live</span>
                      </div>
                      <div className="photo-frame">
                        {imgOk ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img className="photo" src={PHOTO_FILE} alt="Rohan Singh" onError={() => setImgOk(false)} />
                        ) : (
                          <div className="photo-fallback">RS</div>
                        )}
                        <div className="photo-tint" />
                        <div className="photo-shade" />
                        <i className="scan" />
                        <i className="corner tl" /><i className="corner tr" /><i className="corner bl" /><i className="corner br" />
                        <div className="photo-caption">
                          <h3>Rohan Singh</h3>
                          <p>Full Stack Developer, ENATS LLP</p>
                        </div>
                      </div>
                      <div className="ide-code" aria-hidden="true">
                        <span className="ln"><span className="k">const</span> <span className="f">rohan</span> = {"{"}</span>
                        <span className="ln">{"  "}role: <span className="s">&quot;Full Stack Dev&quot;</span>,</span>
                        <span className="ln">{"  "}stack: [<span className="s">&quot;Next&quot;</span>, <span className="s">&quot;PHP&quot;</span>],</span>
                        <span className="ln">{"  "}openToWork: <span className="n">true</span>,</span>
                        <span className="ln">{"}"};</span>
                        <span className="ln"><span className="cm">// </span><span className="f">shipIt</span>()<span className="caret" /></span>
                      </div>
                    </div>
                  </div>
                </Tilt>
                <motion.div className="fchip c1" animate={{ y: [0, -8, 0] }} transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}><SiNextdotjs /> Next.js</motion.div>
                <motion.div className="fchip c2" animate={{ y: [0, 8, 0] }} transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}><SiPhp /> PHP &amp; MySQL</motion.div>
                <motion.div className="fchip c3" animate={{ y: [0, -6, 0] }} transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}><FaLocationDot /> Mumbai {time && `· ${time}`}</motion.div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* TECH MARQUEE */}
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((k) =>
              skills.map((s) => {
                const Icon = s.icon;
                return <span className="marquee-item" key={`${s.name}-${k}`}><Icon /> {s.name}</span>;
              })
            )}
          </div>
        </div>

        {/* ABOUT */}
        <section className="section about" id="about">
          <div className="about-grid">
            <div>
              <Heading lines={["Curious first,", "practical always."]} />
              <motion.div className="about-text" variants={reveal} {...inView}>
                <p>I&apos;m a Full Stack Developer at <strong>ENATS LLP</strong>, working across web and mobile features, PHP backend services, APIs, databases and deployment troubleshooting.</p>
                <p>I like taking a real requirement, understanding the problem underneath it and turning it into something responsive, maintainable and easy to use.</p>
                <a className="text-link" href="#journey">See my journey <FaArrowRight /></a>
              </motion.div>
            </div>
            <div className="stats">
              {stats.map((s, i) => (
                <motion.div className="stat spot" key={s.label} onMouseMove={spot} variants={reveal} custom={i} {...inView}>
                  <strong><CountUp to={s.to} suffix={s.suffix} /></strong>
                  <span>{s.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section" id="skills">
          <div className="split">
            <Heading lines={["The tools I use", "to build things."]} />
            <motion.p className="summary" variants={reveal} {...inView}>Languages, frameworks and platforms I use to build interfaces, connect services and work with data.</motion.p>
          </div>
          <div className="tabs" role="tablist">
            {CATS.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} className={`tab ${cat === c ? "on" : ""}`} onClick={() => setCat(c)}>
                {cat === c && <motion.span layoutId="tab-pill" className="tab-pill" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span>{c}</span>
              </button>
            ))}
          </div>
          <motion.div className="skills-grid" layout>
            <AnimatePresence mode="popLayout">
              {shown.map((s, i) => {
                const Icon = s.icon;
                return (
                  <motion.div key={s.name} className="skill spot" layout onMouseMove={spot}
                    initial={{ opacity: 0, scale: 0.92, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.4, delay: i * 0.05, ease: EASE }} whileHover={{ y: -5 }}>
                    <Icon className="skill-icon" />
                    <span>{s.name}</span>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* PROJECTS */}
        <section className="section" id="projects">
          <div className="split">
            <Heading lines={["Work I'm proud of,", "from real projects."]} />
            <motion.p className="summary" variants={reveal} {...inView}>Professional platforms and personal builds, with what I did on each.</motion.p>
          </div>
          <div className="projects">
            {projects.map((p, i) => (
              <motion.article key={p.title} className={`project spot ${p.tone}`} onMouseMove={spot} variants={reveal} {...inView}>
                <div className="project-head">
                  <span className="project-kind">{p.kind}</span>
                  <span className="project-idx">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3>{p.title}</h3>
                <p className="project-text">{p.text}</p>
                <ul className="project-points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
                <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
                <div className="project-links">
                  {p.links.map((l) => {
                    const Icon = l.icon || FaArrowUpRightFromSquare;
                    return l.href
                      ? <a key={l.label} className="project-link" href={l.href} target="_blank" rel="noreferrer"><Icon /> {l.label}</a>
                      : <span key={l.label} className="project-link muted">{l.label}</span>;
                  })}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* JOURNEY */}
        <section className="section" id="journey">
          <Heading lines={["Every step", "builds the next."]} />
          <div className="timeline" ref={timelineRef}>
            <div className="timeline-line"><motion.div className="timeline-fill" style={{ scaleY: tlScale }} /></div>
            {experience.map((e) => (
              <motion.div className="timeline-row" key={e.title} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.7, ease: EASE }}>
                <span className="timeline-dot" />
                <span className="timeline-date">{e.date}</span>
                <div>
                  <h3>{e.title}</h3>
                  <p className="timeline-place">{e.place}</p>
                  <p>{e.text}</p>
                  {e.link && <a className="text-link" href={e.link} target="_blank" rel="noreferrer">View certificate <FaArrowUpRightFromSquare /></a>}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact" id="contact">
          <div className="contact-panel">
            <i className="cp-glow" />
            <div className="contact-left">
              <motion.p className="status" variants={reveal} {...inView}><i className="dot" /> Open to new opportunities</motion.p>
              <Heading lines={["Got an idea?", "Let's talk."]} className="heading-lg" />
              <motion.p className="contact-text" variants={reveal} custom={2} {...inView}>Choose whichever is easiest. WhatsApp and Instagram open a direct chat with me, and Gmail opens a ready-to-send mail.</motion.p>
              <motion.div className="btn-row" variants={reveal} custom={3} {...inView}>
                <button className="btn btn-solid" onClick={copyEmail}><FaCopy /> Copy email</button>
                <span className="contact-loc"><FaLocationDot /> Mumbai {time && `· ${time}`}</span>
              </motion.div>
              <motion.div className="contact-resume" variants={reveal} custom={4} {...inView}>
                <p>Want the full story?</p>
                <ResumeButtons />
              </motion.div>
            </div>
            <div className="contact-right">
              {channels.map((c, i) => {
                const Icon = c.icon;
                return (
                  <motion.a key={c.key} className={`row ${c.key}`} href={c.href} onClick={c.onClick}
                    {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    variants={reveal} custom={i + 1} {...inView}>
                    <span className="row-ico"><Icon /></span>
                    <span className="row-main"><span className="row-name">{c.name}</span><span className="row-value">{c.value}</span></span>
                    <span className="row-hint">{c.hint}</span>
                    <span className="row-arrow"><FaArrowUpRightFromSquare /></span>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </section>

        <footer className="footer">
          <a className="logo" href="#home">Rohan<span>.</span></a>
          <span>Designed and built by Rohan Singh</span>
          <span>© 2026</span>
        </footer>

        <AnimatePresence>
          {showTop && (
            <motion.a href="#home" className="to-top" aria-label="Back to top" initial={{ opacity: 0, scale: 0.5, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.5, y: 20 }} whileHover={{ y: -4 }}>
              <svg viewBox="0 0 48 48" className="ring" aria-hidden="true">
                <circle cx="24" cy="24" r="22" className="ring-bg" />
                <motion.circle cx="24" cy="24" r="22" className="ring-fg" style={{ pathLength: progress }} />
              </svg>
              <FaArrowRight style={{ transform: "rotate(-90deg)" }} />
            </motion.a>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {toast && (
            <motion.div className="toast" initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.95 }} transition={{ duration: 0.3, ease: EASE }}>
              <FaCheck /> {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}