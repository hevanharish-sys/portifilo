import { useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import FloatingLines from "./FloatingLines";
import DecryptedText from "./DecryptedText";
import ElectricBorder from "./ElectricBorder";

export default function ContactPage() {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-[#050505] text-white selection:bg-cyan-500/30 overflow-hidden relative">
            <Navbar />

            {/* Background Animation */}
            <div className="absolute inset-0 z-0 opacity-40">
                <FloatingLines
                    enabledWaves={["top", "middle", "bottom"]}
                    lineCount={5}
                    lineDistance={5}
                    bendRadius={5}
                    bendStrength={-0.5}
                    interactive={true}
                    parallax={true}
                />
            </div>

            <main className="pt-48 pb-20 px-6 max-w-4xl mx-auto flex flex-col items-center justify-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                >
                    <span className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-400 text-sm font-light mb-8">
                        <DecryptedText text="AVAILABLE FOR COLLABORATION" animateOn="view" revealDirection="center" />
                    </span>
                    <h1 className="text-6xl md:text-8xl font-light tracking-tighter mb-12 leading-tight">
                        <DecryptedText text="Let's build" animateOn="view" revealDirection="start" sequential /> <br />
                        <span className="italic bg-gradient-to-r from-cyan-400 via-cyan-300 to-cyan-500 bg-clip-text text-transparent">
                            <DecryptedText text="something great." animateOn="view" revealDirection="end" sequential />
                        </span>
                    </h1>

                    <p className="text-xl text-neutral-400 max-w-2xl mx-auto font-light leading-relaxed mb-16">
                        Open to AI research roles, product engineering, and innovative startup collaborations.
                        Currently based in India, working on scalable AI systems.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full max-w-4xl">
                        <ElectricBorder color="#06b6d4" speed={0.8} chaos={0.1} borderRadius={40}>
                            <motion.a
                                whileHover={{ y: -5, scale: 1.02 }}
                                href="https://linkedin.com"
                                className="group flex flex-col items-center p-12 bg-neutral-900/40 backdrop-blur-3xl shadow-2xl rounded-[40px] border border-white/5 hover:border-cyan-500/30 transition-all cursor-target w-full"
                            >
                                <span className="text-neutral-500 text-xs font-semibold tracking-widest uppercase mb-4">Connect on</span>
                                <span className="text-3xl font-medium group-hover:text-cyan-400 transition-colors tracking-tight">LinkedIn</span>
                            </motion.a>
                        </ElectricBorder>

                        <ElectricBorder color="#06b6d4" speed={0.8} chaos={0.1} borderRadius={40}>
                            <motion.a
                                whileHover={{ y: -5, scale: 1.02 }}
                                href="https://github.com/hevanharish-sys"
                                className="group flex flex-col items-center p-12 bg-neutral-900/40 backdrop-blur-3xl shadow-2xl rounded-[40px] border border-white/5 hover:border-cyan-500/30 transition-all cursor-target w-full"
                            >
                                <span className="text-neutral-500 text-xs font-semibold tracking-widest uppercase mb-4">Code with me on</span>
                                <span className="text-3xl font-medium group-hover:text-cyan-400 transition-colors tracking-tight">GitHub</span>
                            </motion.a>
                        </ElectricBorder>
                    </div>

                    <div className="mt-24">
                        <a
                            href="mailto:contact@hevanharish.com"
                            className="text-2xl text-neutral-500 hover:text-white transition-colors tracking-tight border-b border-neutral-800 pb-2 cursor-target"
                        >
                            contact@hevanharish.com
                        </a>
                    </div>
                </motion.div>
            </main>

            <footer className="fixed bottom-10 left-0 w-full text-center text-neutral-600 text-xs tracking-widest font-medium uppercase z-10">
                © 2026 HEVAN HARISH — DESIGN + AI
            </footer>
        </div>
    );
}
