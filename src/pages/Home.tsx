import { useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import LogoLoop from './LogoLoop';
import TypingText from "./TypingText";
import GridScan from './GridScan';
import { SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiFramer, SiThreedotjs, SiPython, SiSupabase } from 'react-icons/si';

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    window.scrollTo(0, 0);
  }, []);

  const techLogos = [
    { node: <SiReact />, title: "React", href: "https://react.dev" },
    { node: <SiNextdotjs />, title: "Next.js", href: "https://nextjs.org" },
    { node: <SiTypescript />, title: "TypeScript", href: "https://www.typescriptlang.org" },
    { node: <SiTailwindcss />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
    { node: <SiFramer />, title: "Framer Motion", href: "https://www.framer.com/motion/" },
    { node: <SiThreedotjs />, title: "Three.js", href: "https://threejs.org" },
    { node: <SiPython />, title: "Python", href: "https://www.python.org" },
    { node: <SiSupabase />, title: "Supabase", href: "https://supabase.com" },
  ];

  return (
    <div className="relative bg-[#050505] text-white overflow-x-hidden min-h-screen">
      <Navbar />

      {/* GridScan Background */}
      <div className="absolute inset-x-0 top-0 h-[800px] pointer-events-none opacity-50 z-0">
        <GridScan
          sensitivity={0.55}
          lineThickness={1}
          linesColor="#083344"
          gridScale={0.1}
          scanColor="#06b6d4"
          scanOpacity={0.4}
          enablePost
          bloomIntensity={0.6}
          chromaticAberration={0.002}
          noiseIntensity={0.01}
        />
      </div>

      {/* ---------------- HERO ---------------- */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-medium tracking-widest uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            <TypingText text="Available for Full-time Roles" speed={70} delay={1000} />
          </div>
          <h1 className="text-7xl md:text-9xl font-light tracking-tighter leading-[1.1] mb-8">
            AI Systems <br />
            <span className="text-neutral-500 italic">That Scale.</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-6 text-neutral-400 max-w-xl text-lg font-light tracking-wide"
        >
          Finalist at IIT Bombay building scalable AI systems,
          computer vision models, and enterprise intelligence.
        </motion.p>

        <div className="flex gap-6 mt-12 mb-24">
          <button
            onClick={() => navigate("/projects")}
            className="px-10 py-4 bg-white text-black rounded-full font-medium hover:scale-105 transition-transform cursor-target"
          >
            Explore Work
          </button>

          <a
            href="/resume.pdf"
            className="px-10 py-4 border border-white/10 bg-white/5 rounded-full font-medium hover:bg-white/10 transition-all backdrop-blur-sm cursor-target"
          >
            Resume
          </a>
        </div>

        <div className="w-full max-w-4xl px-6 border-t border-white/5 pt-16">
          <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-neutral-600 mb-10">
            Core Technical Stack
          </p>
          <LogoLoop
            logos={techLogos}
            speed={40}
            direction="left"
            logoHeight={28}
            gap={80}
            fadeOut
            fadeOutColor="transparent"
            pauseOnHover
            scaleOnHover
          />
        </div>
      </section>

      {/* ---------------- INFO SECTION ---------------- */}
      <section className="py-40 px-6 max-w-5xl mx-auto border-t border-white/5 relative z-10">
        <div className="grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-light leading-tight">
              Bridging Research <br />
              & Production.
            </h2>
            <p className="text-neutral-400 text-lg font-light leading-relaxed">
              I specialize in building intelligent systems that solve real-world
              problems in education, vision, and scale. My work spans from
              IIT-level research to production-ready AI infrastructures.
            </p>
            <button
              onClick={() => navigate("/contact")}
              className="text-cyan-400 font-medium border-b border-cyan-400/20 pb-1 hover:border-cyan-400 transition-all cursor-target"
            >
              Learn more about my process →
            </button>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-square bg-white/5 rounded-3xl border border-white/5 flex flex-col items-center justify-center p-8">
              <span className="text-4xl font-light mb-2">17+</span>
              <span className="text-[10px] text-neutral-500 uppercase tracking-widest text-center">National Achievements</span>
            </div>
            <div className="aspect-square bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-3xl border border-cyan-500/20 flex flex-col items-center justify-center p-8 mt-10">
              <span className="text-4xl font-light mb-2">IITB</span>
              <span className="text-[10px] text-neutral-500 uppercase tracking-widest text-center">Finalist</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="text-center py-20 text-neutral-600 text-[10px] tracking-[0.5em] uppercase border-t border-white/5 mx-20 relative z-10">
        © 2026 HEVAN HARISH
      </footer>
    </div>
  );
}
