import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="py-32 px-8 text-white">

      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-4xl text-center text-cyan-300 mb-16 tracking-widest"
      >
        ABOUT ME
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto text-center text-gray-300 leading-relaxed"
      >
        <p>
          I am an AI-focused developer passionate about building intelligent systems
          that solve real-world problems. As an IIT Bombay finalist and AI engineer,
          I specialize in NLP, computer vision, and scalable web architectures.
        </p>

        <p className="mt-6">
          My work focuses on combining artificial intelligence with impactful
          applications in education, analytics, and system automation.
        </p>
      </motion.div>

    </section>
  );
}
