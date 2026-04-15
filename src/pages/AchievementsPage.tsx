import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import Navbar from "./Navbar";

const AchievementCard = ({ cert, index }: { cert: { title: string; img: string }; index: number }) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 20, stiffness: 200 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    // Subtle 3D tilt effect
    const rotateX = useTransform(springY, [-100, 100], [5, -5]);
    const rotateY = useTransform(springX, [-100, 100], [-5, 5]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        mouseX.set(x);
        mouseY.set(y);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    // Bento grid sizing logic
    const getGridSpan = (i: number) => {
        if (i % 7 === 0) return "md:col-span-2 md:row-span-2";
        if (i % 7 === 3) return "md:col-span-2 md:row-span-1";
        if (i % 7 === 5) return "md:col-span-1 md:row-span-2";
        return "md:col-span-1 md:row-span-1";
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ perspective: 1000 }}
            className={`group relative rounded-3xl overflow-hidden cursor-target border border-white/5 bg-neutral-950/40 backdrop-blur-xl transition-all hover:border-cyan-500/40 ${getGridSpan(index)}`}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <motion.div
                ref={cardRef}
                style={{ rotateX, rotateY }}
                className="w-full h-full relative p-6 flex flex-col justify-between"
            >
                {/* Spotlight Background Glow */}
                <motion.div
                    className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                    style={{
                        background: `radial-gradient(600px circle at ${springX.get() + (cardRef.current?.offsetWidth || 0) / 2}px ${springY.get() + (cardRef.current?.offsetHeight || 0) / 2}px, rgba(6, 182, 212, 0.15), transparent 40%)`
                    }}
                />

                {/* Holographic Shimmer Effect */}
                <div className="absolute inset-0 z-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-cyan-600/5 opacity-30 pointer-events-none" />

                <div className="relative z-10 flex flex-col h-full">
                    <div className="mb-4">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-1 h-1 rounded-full bg-cyan-400" />
                            <span className="text-[10px] tracking-[0.3em] uppercase text-neutral-500 font-medium">Certification</span>
                        </div>
                        <h3 className="text-xl font-light tracking-tight group-hover:text-cyan-400 transition-colors duration-300 leading-tight">
                            {cert.title}
                        </h3>
                    </div>

                    <div className="mt-auto relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/5 group-hover:border-cyan-500/20 transition-all duration-500 shadow-2xl">
                        <img
                            src={cert.img}
                            alt={cert.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                            <span className="px-5 py-2 bg-white text-black text-[10px] font-bold uppercase tracking-widest rounded-full transition-all hover:scale-105 active:scale-95">
                                Expand View
                            </span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default function AchievementsPage() {
    const [selected, setSelected] = useState<{ title: string; img: string } | null>(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const certificates = [
        { title: "IIT Bombay – Jane Street Algo Trading", img: "/certificates/Techfest X Jane Street Algo Trading-IIT Bombay_page-0001.jpg" },
        { title: "IIT Madras – Quantified Dilemma (Shaastra 2026)", img: "/certificates/(IIT), Madras.- Quantified Dilemma_page-0001.jpg" },
        { title: "IIT Madras – Reverse Coding (Shaastra 2026)", img: "/certificates/(IIT), Madras.-Reverse Coding_page-0001.jpg" },
        { title: "IIT Madras – MOSIP Decode Hackathon", img: "/certificates/(IIT),Madras-MOSIP Decode hackathon_page-0001.jpg" },
        { title: "IIT Madras – Capture The Flag (Shaastra 2026)", img: "/certificates/(IIT), Madras.-Capture flag 2026_page-0001.jpg" },
        { title: "IIT Madras – NeuroHack", img: "/certificates/(IIT),Madras-NeuroHack_page-0001.jpg" },
        { title: "IIM Calcutta – Veritas 2025 (7 Lakes Fest)", img: "/certificates/(IIM), Calcutta-Veritas 2025_page-0001.jpg" },
        { title: "IIM Indore – Prodylitics 2025", img: "/certificates/(IIM), Indore- Prodylitics 2025_page-0001.jpg" },
        { title: "Symbiosis (SIBM) – Online Quiz (Proelio v11.0)", img: "/certificates/Symbiosis Institute of Business Management (SIBM)_page-0001.jpg" },
        { title: "Anna University – K Hack 3.0", img: "/certificates/Anna University (AU)- K Hack 3.0_page-0001.jpg" },
        { title: "Google – BitQuiz", img: "/certificates/google BitQuiz_page-0001.jpg" },
        { title: "TATA Crucible – Campus Quiz 2025", img: "/certificates/TATA Crucible campus Quiz 2025_page-0001.jpg" },
        { title: "NxtWave – Base44 App Building Workshop", img: "/certificates/NIAT-Base44.jpeg" },
        { title: "NxtWave – Breaking into IoT Workshop", img: "/certificates/NIAT-workshop.jpeg" },
        { title: "Rajasthan Royals – Achievement", img: "/certificates/Rajasthan Royals._page-0001.jpg" },
        { title: "Idea Hub Networks – Achievement", img: "/certificates/IDEA HUB NETWORKS_page-0001.jpg" },
        { title: "Hack With India – Achievement", img: "/certificates/Hack With India.jpeg" },
    ];

    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-cyan-500/30 overflow-x-hidden">
            <Navbar />

            {/* Apple-style background blobs */}
            <div className="fixed top-0 left-0 w-full h-full pointer-events-none -z-10">
                <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyan-500/5 rounded-full blur-[150px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-600/5 rounded-full blur-[150px]" />
            </div>

            <main className="pt-40 pb-32 px-6 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center mb-24"
                >
                    <div className="flex flex-col items-center gap-6">
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="h-[1px] w-24 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
                        />
                        <h1 className="text-7xl md:text-9xl font-light tracking-tighter leading-none">
                            Curated <br />
                            <span className="text-neutral-500 italic">Excellence.</span>
                        </h1>
                        <p className="text-neutral-400 max-w-xl mx-auto text-lg font-light tracking-wide mt-4">
                            A showcase of academic research and technical prowess across India's premier institutes.
                        </p>
                    </div>
                </motion.div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 auto-rows-fr gap-4">
                    {certificates.map((cert, i) => (
                        <div key={i} onClick={() => setSelected(cert)} className="contents">
                            <AchievementCard cert={cert} index={i} />
                        </div>
                    ))}
                </div>
            </main>

            <AnimatePresence>
                {selected && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl"
                        onClick={() => setSelected(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.9, y: 20, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative max-w-5xl w-full bg-neutral-900/50 border border-white/10 p-2 rounded-[2rem] overflow-hidden shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelected(null)}
                                className="absolute top-8 right-8 z-10 p-5 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-md cursor-target"
                            >
                                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5">
                                    <path d="M15 5L5 15M5 5l10 10" />
                                </svg>
                            </button>
                            <div className="aspect-auto max-h-[70vh] overflow-hidden rounded-[1.5rem]">
                                <img src={selected.img} alt={selected.title} className="w-full h-full object-contain" />
                            </div>
                            <div className="p-10 text-center">
                                <span className="text-[10px] tracking-[0.5em] uppercase text-cyan-400 font-bold mb-4 block">Achievement Verified</span>
                                <h3 className="text-3xl font-light tracking-tight text-white mb-2">{selected.title}</h3>
                                <p className="text-neutral-500 text-sm italic">Digital Credential – 2021-2026</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
