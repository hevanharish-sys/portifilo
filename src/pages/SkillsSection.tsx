import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "AI / Machine Learning",
    skills: [
      "Python",
      "Embeddings",
      "Natural Language Processing",
      "Computer Vision",
      "Model Integration",
    ],
  },
  {
    title: "Frontend Engineering",
    skills: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Responsive Design",
      "UI Architecture",
    ],
  },
  {
    title: "Backend & Systems",
    skills: [
      "Node.js",
      "API Integration",
      "Authentication Systems",
      "REST Architecture",
      "Database Handling",
    ],
  },
  {
    title: "Core Engineering",
    skills: [
      "Data Structures",
      "Algorithm Design",
      "Problem Solving",
      "System Thinking",
      "Optimization",
    ],
  },
];

export default function SkillsSection() {
  return (
    <section className="relative py-32 px-8 text-white">

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl text-center font-light tracking-widest text-cyan-300 mb-20 drop-shadow-[0_0_20px_rgba(0,255,255,0.5)]"
      >
        SKILL MATRIX
      </motion.h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">

        {skillCategories.map((category, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            whileHover={{ scale: 1.02 }}
            className="relative p-8 rounded-2xl border border-cyan-400/30 bg-white/5 backdrop-blur-xl shadow-[0_0_40px_rgba(0,255,255,0.15)] hover:shadow-[0_0_80px_rgba(0,255,255,0.35)] transition-all"
          >
            <h3 className="text-xl font-light mb-6 text-cyan-400 tracking-wider">
              {category.title}
            </h3>

            <div className="flex flex-wrap gap-3">
              {category.skills.map((skill, i) => (
                <span
                  key={i}
                  className="px-4 py-2 text-xs rounded-full border border-cyan-400/30 text-cyan-300 bg-cyan-400/10 hover:bg-cyan-400/20 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}

      </div>
    </section>
  );
}
