import { motion } from "framer-motion";

const projects = [
  {
    name: "EduAI",
    badge: "🏆 IIT Bombay Finalist",
    type: "AI EdTech Platform",
    description:
      "Finalist project at IIT Bombay focused on transforming rural education through AI-driven multilingual learning solutions integrated into Medha AI ecosystem.",
    tech: ["React", "JavaScript"],
    github: "https://github.com/hevanharish-sys/EduAI-Rural-Web",
    featured: true,
  },
  {
    name: "Sentiment Classification Using Embeddings",
    type: "NLP / Embedding AI System",
    description:
      "Embedding-based sentiment classification engine analyzing large-scale tweet data to categorize positive, negative, or neutral sentiment for data-driven insights.",
    tech: ["Python", "Embeddings", "Machine Learning"],
    github:
      "https://github.com/hevanharish-sys/sentiment-classification-using-embeddings",
  },
  {
    name: "AquaVision AI",
    type: "Computer Vision System",
    description:
      "AI-powered environmental vision system focused on intelligent detection and analysis using computer vision techniques.",
    tech: ["Python", "Computer Vision", "AI"],
    github: "https://github.com/hevanharish-sys/aquavision-ai",
  },
];

export default function ProjectsSection() {
  return (
    <section className="relative py-32 px-8 text-white">

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl text-center font-light tracking-widest text-cyan-300 mb-20 drop-shadow-[0_0_20px_rgba(0,255,255,0.5)]"
      >
        PROJECT ARCHIVE
      </motion.h2>

      <div className="max-w-6xl mx-auto space-y-20">

        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            whileHover={{ scale: 1.02 }}
            className={`relative p-8 rounded-2xl border border-cyan-400/30 bg-white/5 backdrop-blur-xl shadow-[0_0_40px_rgba(0,255,255,0.15)] ${
              project.featured
                ? "shadow-[0_0_80px_rgba(0,255,255,0.3)] border-cyan-300"
                : ""
            }`}
          >
            {project.featured && (
              <div className="absolute top-4 right-4 px-4 py-1 text-xs tracking-widest bg-cyan-400/20 text-cyan-300 rounded-full border border-cyan-400/40">
                {project.badge}
              </div>
            )}

            <h3 className="text-2xl font-light mb-2">
              {project.name}
            </h3>

            <p className="text-sm text-cyan-400 mb-4">
              {project.type}
            </p>

            <p className="text-gray-300 leading-relaxed mb-6">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-3 mb-6">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="px-3 py-1 text-xs rounded-full border border-cyan-400/30 text-cyan-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              className="inline-block px-6 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-semibold shadow-lg hover:scale-105 transition"
            >
              View on GitHub
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
