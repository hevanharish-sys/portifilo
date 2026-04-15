import { motion } from "framer-motion";

export default function ResumeSection() {
  return (
    <section className="py-24 text-center text-white">

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="inline-block p-12 rounded-2xl border border-cyan-400/30 bg-white/5 backdrop-blur-xl shadow-[0_0_40px_rgba(0,255,255,0.2)]"
      >
        <h3 className="text-2xl text-cyan-300 mb-6 tracking-widest">
          DOWNLOAD RESUME
        </h3>

        <a
          href="/resume.pdf"
          download
          className="px-8 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-semibold hover:scale-105 transition"
        >
          Download PDF
        </a>
      </motion.div>

    </section>
  );
}
