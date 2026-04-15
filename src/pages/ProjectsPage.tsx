import { useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import { ScrollStack, ScrollStackItem } from "./ScrollStack";
import Prism from './Prism';

const projects = [
    // ... (projects array continues)
    // ... (projects array continues)
    {
        name: "EduAI",
        badge: "🏆 IIT Bombay Finalist",
        type: "AI EdTech Platform",
        description: "Finalist project at IIT Bombay focused on transforming rural education through AI-driven multilingual learning solutions integrated into Medha AI ecosystem.",
        tech: ["React", "JavaScript", "NLP", "i18next"],
        github: "https://github.com/hevanharish-sys/EduAI-Rural-Web",
        featured: true,
    },
    {
        name: "Sentiment Classification Using Embeddings",
        type: "NLP / Embedding AI System",
        description: "Embedding-based sentiment classification engine analyzing large-scale tweet data to categorize positive, negative, or neutral sentiment for data-driven insights.",
        tech: ["Python", "Embeddings", "HuggingFace", "PyTorch"],
        github: "https://github.com/hevanharish-sys/sentiment-classification-using-embeddings",
    },
    {
        name: "AquaVision AI",
        type: "Computer Vision System",
        description: "AI-powered environmental vision system focused on intelligent detection and analysis using computer vision techniques.",
        tech: ["Python", "Computer Vision", "OpenCV", "TensorFlow"],
        github: "https://github.com/hevanharish-sys/aquavision-ai",
    },
];

export default function ProjectsPage() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-cyan-500/30 overflow-x-hidden">
            <Navbar />

            {/* Prism Background */}
            <div className="fixed inset-0 pointer-events-none z-0 opacity-40">
                <div style={{ width: '100%', height: '100%', position: 'relative' }}>
                    <Prism
                        animationType="rotate"
                        timeScale={0.5}
                        height={3.5}
                        baseWidth={5.5}
                        scale={3.6}
                        hueShift={0}
                        colorFrequency={1}
                        noise={0}
                        glow={1}
                    />
                </div>
            </div>

            <main className="relative z-10 pt-32 pb-20 px-8 max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="mb-24 text-center"
                >
                    <span className="text-cyan-400 text-sm tracking-[0.3em] font-medium uppercase mb-4 block">
                        Portfolio
                    </span>
                    <h1 className="text-6xl md:text-8xl font-light tracking-tighter mb-8 leading-[0.9]">
                        Selected <br />
                        <span className="text-neutral-500 italic">Work.</span>
                    </h1>
                    <div className="w-px h-24 bg-gradient-to-b from-cyan-500 to-transparent mx-auto mt-12" />
                </motion.div>

                <ScrollStack
                    useWindowScroll={true}
                    itemStackDistance={40}
                    stackPosition="15%"
                    baseScale={0.9}
                    blurAmount={2}
                    itemDistance={200}
                >
                    {projects.map((project, index) => (
                        <ScrollStackItem key={index}>
                            <div className={`relative w-full flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center cursor-target p-12 rounded-[40px] border border-white/10 bg-[#0a0a0a]/80 backdrop-blur-3xl shadow-2xl overflow-hidden`}>
                                {/* Background Glow */}
                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-cyan-600/5 -z-10" />

                                <div className="flex-1 w-full group">
                                    <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/5 bg-neutral-900 group-hover:border-cyan-500/30 transition-all duration-500">
                                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 opacity-50 group-hover:opacity-100 transition-opacity" />
                                        <div className="absolute inset-0 flex items-center justify-center p-12">
                                            <span className="text-neutral-700 font-black text-6xl select-none group-hover:text-neutral-600 transition-colors uppercase italic tracking-tighter">
                                                {project.name.split(' ')[0]}
                                            </span>
                                        </div>
                                        <motion.div
                                            whileHover={{ scale: 1.05 }}
                                            className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-sm"
                                        >
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                className="px-8 py-4 bg-white text-black rounded-full font-medium hover:scale-110 transition-transform flex items-center gap-2"
                                            >
                                                View Source Code
                                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path d="M12 4l-8 8M12 4H6M12 4v6" />
                                                </svg>
                                            </a>
                                        </motion.div>
                                    </div>
                                </div>

                                <div className="flex-1 space-y-6">
                                    <div className="flex items-center gap-4">
                                        {project.badge && (
                                            <span className="px-4 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-semibold tracking-wider">
                                                {project.badge}
                                            </span>
                                        )}
                                        <span className="text-neutral-500 text-sm font-medium tracking-widest uppercase">
                                            {project.type}
                                        </span>
                                    </div>

                                    <h3 className="text-4xl md:text-5xl font-light tracking-tight group-hover:text-cyan-400 transition-colors">
                                        {project.name}
                                    </h3>

                                    <p className="text-gray-400 text-lg leading-relaxed font-light">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {project.tech.map((t: string, i: number) => (
                                            <span key={i} className="px-4 py-1.5 rounded-lg bg-white/5 border border-white/5 text-gray-400 text-sm">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </ScrollStackItem>
                    ))}
                </ScrollStack>
            </main>
        </div>
    );
}
