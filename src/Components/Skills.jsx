import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Globe,
  BrainCircuit,
  Database,
  Wrench,
  Terminal,
  Cpu,
  Layers,
} from "lucide-react";

function Skills() {
  const skillGroups = [
    {
      title: "Programming Languages",
      icon: <Code2 size={22} />,
      skills: ["Python", "Java", "C", "JavaScript"],
      desc: "Building programming fundamentals, problem-solving skills, and object-oriented applications.",
    },
    {
      title: "Frontend Development",
      icon: <Globe size={22} />,
      skills: ["HTML", "CSS", "React.js", "Tailwind CSS"],
      desc: "Creating responsive interfaces and modern web experiences with reusable components.",
    },
    {
      title: "AI & Generative AI",
      icon: <BrainCircuit size={22} />,
      skills: ["LLMs", "Prompt Engineering", "Groq API", "RAG"],
      desc: "Exploring LLM-powered applications, document question answering, and AI integration.",
    },
    {
      title: "Data & Vector Storage",
      icon: <Database size={22} />,
      skills: ["ChromaDB", "SQL Fundamentals", "Embeddings"],
      desc: "Working with vector storage and semantic retrieval for AI-powered applications.",
    },
    {
      title: "Machine Learning & Vision",
      icon: <Cpu size={22} />,
      skills: ["YOLOv8", "OpenCV", "Hugging Face"],
      desc: "Exploring computer vision, object detection, and pretrained AI models.",
    },
    {
      title: "Tools & Development",
      icon: <Wrench size={22} />,
      skills: ["Git", "GitHub", "VS Code", "Streamlit"],
      desc: "Building, testing, and managing projects using everyday development tools.",
    },
  ];

  return (
    <section
      id="Skills"
      className="relative overflow-hidden bg-black px-6 py-28 md:py-36"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-green-500/10 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-20 -right-32 h-96 w-96 rounded-full bg-emerald-400/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center md:mb-20"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
            What I Work With
          </p>

          <h2 className="mb-6 text-4xl font-bold tracking-tight text-white md:text-6xl">
            My <span className="text-green-400">Skills</span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            My growing technical toolkit across software development,
            artificial intelligence, and modern web technologies.
          </p>
        </motion.div>

        {/* Skills grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <motion.article
              key={group.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: (index % 3) * 0.08,
              }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl transition-colors duration-300 hover:border-green-400/40 hover:bg-green-400/[0.04] md:p-8"
            >
              {/* Hover glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-36 w-36 rounded-full bg-green-400/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative z-10">
                {/* Icon */}
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-green-400/20 bg-green-400/10 text-green-400 transition-colors duration-300 group-hover:bg-green-400/15">
                  {group.icon}
                </div>

                {/* Title */}
                <h3 className="mb-3 text-xl font-semibold text-white">
                  {group.title}
                </h3>

                {/* Description */}
                <p className="mb-6 min-h-[72px] text-sm leading-6 text-gray-400">
                  {group.desc}
                </p>

                {/* Skill tags */}
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-gray-300 transition-colors duration-300 hover:border-green-400/30 hover:text-green-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Bottom accent */}
                <div className="mt-7 h-px w-full origin-left scale-x-40 bg-gradient-to-r from-green-400/70 via-green-400/20 to-transparent transition-transform duration-500 group-hover:scale-x-100" />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 flex items-center justify-center gap-3 text-center text-sm text-gray-500"
        >
          <Terminal size={17} className="shrink-0 text-green-400" />
          <span>
            Continuously learning, building projects, and strengthening my
            engineering fundamentals.
          </span>
        </motion.div>
      </div>
    </section>
  );
}

export default Skills;