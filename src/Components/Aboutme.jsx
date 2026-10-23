import React from "react";
import { motion } from "framer-motion";

function About() {
  const skills = [
    { name: "Python", width: "75%" },
    { name: "Artificial Intelligence", width: "65%" },
    { name: "Generative AI & LLMs", width: "65%" },
    { name: "React", width: "70%" },
    { name: "JavaScript", width: "75%" },
    { name: "Tailwind CSS", width: "80%" },
  ];

  return (
    <section
      id="About"
      className="relative py-32 px-6 bg-black text-white overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute w-72 h-72 bg-green-500 opacity-10 blur-3xl rounded-full top-20 left-10 pointer-events-none" />

      <div className="absolute w-72 h-72 bg-green-500 opacity-10 blur-3xl rounded-full bottom-10 right-10 pointer-events-none" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 lg:gap-20 items-center relative z-10">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Section Label */}
          <p className="text-green-400 uppercase tracking-[0.3em] text-sm font-semibold mb-4">
            Get to Know Me
          </p>

          {/* Heading */}
          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            About <span className="text-green-400">Me</span>
          </h2>

          {/* Introduction */}
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            I'm <span className="text-white font-semibold">
              Mahesh Babu Marella
            </span>
            , a Computer Science Engineering student passionate about
            Artificial Intelligence, Generative AI, and software development.
            I'm interested in building intelligent applications that solve
            real-world problems.
          </p>

          <p className="text-gray-400 leading-relaxed mb-6">
            My current interests include Large Language Models (LLMs),
            Retrieval-Augmented Generation (RAG), AI-powered applications,
            and Computer Vision. I enjoy experimenting with modern AI tools
            and turning ideas into practical projects using Python and
            other development technologies.
          </p>

          <p className="text-gray-400 leading-relaxed mb-10">
            Alongside AI, I'm strengthening my Data Structures and Algorithms
            skills and software engineering fundamentals. Through projects,
            internships, and technical challenges, I'm working toward becoming
            a capable AI Engineer who can build, understand, and deploy
            reliable intelligent systems.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 sm:gap-8">

            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-green-400">
                9+
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                Portfolio Projects
              </p>
            </div>

            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-green-400">
                6+
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                Months Internship
              </p>
            </div>

            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-green-400">
                AI
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                Career Focus
              </p>
            </div>

          </div>
        </motion.div>

        {/* RIGHT SIDE CARD */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="
            bg-white/[0.04]
            backdrop-blur-lg
            border border-green-500/20
            rounded-3xl
            p-7 sm:p-10
            shadow-xl
            hover:shadow-green-500/10
            hover:border-green-500/40
            transition duration-500
          "
        >
          {/* Card Heading */}
          <p className="text-green-400 uppercase tracking-[0.25em] text-xs font-semibold mb-3">
            My Technical Toolkit
          </p>

          <h3 className="text-2xl md:text-3xl font-semibold text-white mb-10">
            Skills & Technologies
          </h3>

          {/* Skills */}
          <div className="space-y-7">

            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
              >
                <div className="flex justify-between items-center gap-3 text-gray-300 mb-3">
                  <span className="text-sm sm:text-base">
                    {skill.name}
                  </span>

                  <span className="text-green-400 text-sm font-medium">
                    {skill.width}
                  </span>
                </div>

                <div className="w-full bg-gray-800 h-2 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: skill.width }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 1,
                      delay: index * 0.1,
                      ease: "easeOut",
                    }}
                    className="bg-gradient-to-r from-green-500 to-green-300 h-full rounded-full"
                  />
                </div>
              </motion.div>
            ))}

          </div>

          {/* AI Interests */}
          <div className="mt-10 pt-7 border-t border-white/10">

            <h4 className="text-white font-semibold mb-4">
              Currently Exploring
            </h4>

            <div className="flex flex-wrap gap-2">
              {[
                "LLMs",
                "RAG",
                "Hugging Face",
                "ChromaDB",
                "Computer Vision",
                "OpenCV",
                "DSA",
              ].map((item) => (
                <span
                  key={item}
                  className="
                    px-3 py-2
                    rounded-lg
                    text-xs sm:text-sm
                    text-green-300
                    bg-green-400/[0.07]
                    border border-green-500/20
                    hover:border-green-400/60
                    transition duration-300
                  "
                >
                  {item}
                </span>
              ))}
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default About;
