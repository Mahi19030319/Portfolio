import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Code2 } from "lucide-react";

function Hero() {
  return (
    <section
      id="Home"
      className="relative flex min-h-[80vh] items-center overflow-hidden bg-black px-4 py-24 sm:px-6"
    >
      {/* Animated purple gradient */}
      <motion.div
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute inset-0 bg-gradient-to-r from-indigo-950 via-purple-950 to-black bg-[length:200%_200%]"
      />

      {/* Purple glow effects */}
      <div className="pointer-events-none absolute right-5 top-20 h-80 w-80 rounded-full bg-purple-600 opacity-20 blur-3xl" />

      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-indigo-600 opacity-10 blur-3xl" />

      {/* Main container */}
      <div className="relative z-10 mx-auto grid w-full max-w-5xl items-center gap-12 md:grid-cols-2 md:gap-10">

        {/* LEFT SIDE TEXT */}
        <div>
          {/* Introduction */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 text-sm uppercase tracking-widest text-purple-400"
          >
            AI & Software Developer
          </motion.p>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl font-bold leading-tight text-white sm:text-5xl"
          >
            Hi, I'm{" "}
            <span className="text-yellow-300">Mahesh</span>
            <br />
            Building Ideas Into
            <br />
            <span className="bg-gradient-to-r from-purple-300 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              Digital Reality.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 max-w-md leading-7 text-gray-400"
          >
            I'm a Computer Science student passionate about Artificial
            Intelligence, Generative AI, and software development. I build
            practical applications that combine intelligent technology with
            thoughtful user experiences.
          </motion.p>

          {/* Focus tags */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-5 flex flex-wrap gap-2"
          >
            {["Python", "Generative AI", "React.js", "RAG"].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1.5 text-xs text-gray-300"
              >
                {skill}
              </span>
            ))}
          </motion.div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <motion.a
              href="#Projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-purple-700"
            >
              View Projects
              <ArrowUpRight size={18} />
            </motion.a>

            <motion.a
              href="#Contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full border border-purple-400/40 bg-white/[0.03] px-6 py-3 font-semibold text-white transition-colors hover:bg-purple-500/10"
            >
              Contact Me
              <ArrowUpRight size={18} className="text-yellow-300" />
            </motion.a>
          </motion.div>

          {/* Supporting text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.7 }}
            className="mt-8 flex items-center gap-2 text-sm text-gray-500"
          >
            <Sparkles size={16} className="text-yellow-300" />
            Learning, building, and growing through technology.
          </motion.div>
        </div>

        {/* RIGHT SIDE PHOTO */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center"
        >
          {/* Purple glow behind image */}
          <div className="absolute inset-5 rounded-3xl bg-purple-600/20 blur-3xl" />

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative w-56 sm:w-64 md:w-72"
          >
            {/* Photo frame */}
            <div className="rounded-3xl border border-purple-400/30 bg-gradient-to-br from-purple-500/20 via-white/5 to-indigo-500/10 p-2 shadow-2xl shadow-purple-900/30">
              <img
                src="/MY_IMAGE.png"
                alt="Mahesh Babu"
                fetchPriority="high"
                className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
              />
            </div>

            {/* Floating AI badge */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-5 top-10 rounded-2xl border border-purple-400/20 bg-[#111] p-4 shadow-xl shadow-purple-950/30 sm:-left-8"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
                  <Sparkles size={20} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    AI & GenAI
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Learning & building
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Bottom badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="absolute -bottom-5 right-0 rounded-xl border border-white/10 bg-[#111]/95 px-4 py-3 shadow-xl backdrop-blur-xl sm:-right-5"
            >
              <div className="flex items-center gap-2">
                <Code2 size={18} className="text-yellow-300" />

                <span className="text-sm font-medium text-gray-200">
                  Software Developer
                </span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
