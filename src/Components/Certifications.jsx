import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);


const certs = [
  {
    title: "Agentic AI Certified Foundations Associate",
    category: "Artificial Intelligence",
    desc: "Earned an Agentic AI certification demonstrating foundational knowledge of agentic AI concepts.",
    file: "/Oracle_AI.pdf",
    type: "pdf",
  },
  {
    title: "Junior Software Engineer Intern — GradXpert",
    category: "Professional Experience",
    desc: "Completed a six-month internship from December 2025 to June 2026, gaining practical software engineering experience.",
    file: "/InternshipsMARELLAMAHESHBABU_1_.pdf",
    type: "pdf",
  },
  {
    title: "TCS CodeVita Season 13",
    category: "Competitive Programming",
    desc: "Achieved a global rank of 11,097 in TCS CodeVita Season 13.",
    file: "/BTECHTCS_CodeVita_Season13_mahi0319 (1).pdf",
    type: "pdf",
  },
  {
    title: "TFI Summer Internship",
    category: "Internship Experience",
    desc: "Summer internship experience with TFI. Refer to the certificate for additional details.",
    file: "/InternshipsTFI_Summer_internship.pdf",
    type: "pdf",
  },
  {
    title: "Vibe Coding — Top Performer",
    category: "Technical Achievement",
    desc: "Recognized for strong problem-solving and coding performance.",
    file: "/VIBE CODING.jpeg",
    type: "image",
  },
  {
    title: "Full Stack Development",
    category: "Technical Training",
    desc: "Completed a structured full-stack development training program.",
    file: "/Full stack 2-1.jpeg",
    type: "image",
  },

{
  title: "IoT Ideation & Hackathon Workshop",
  category: "Workshop & Technical Achievement",
  desc: "Successfully participated in a five-day workshop on Process Design and Prototype Development through Ideation & Hackathon using IoT, held from 16–20 September 2025 at KITS.",
  file: "/IoT_Hackathon_Workshop.jpeg",
  type: "image",
},


];


  return (
    <section
      id="Certifications"
      className="relative py-28 px-6 bg-black overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-green-500/10 blur-[140px] rounded-full top-0 right-0 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-green-400 uppercase tracking-[0.3em] text-sm mb-4">
            Achievements & Credentials
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Certifications &{" "}
            <span className="text-green-400">Achievements</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto leading-relaxed">
            Professional experience, AI credentials, coding achievements,
            and technical accomplishments.
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certs.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (index % 2) * 0.1 }}
              whileHover={{ y: -5 }}
              className="
                group relative overflow-hidden
                border border-green-500/20
                rounded-2xl p-7 md:p-8
                bg-gradient-to-br from-white/[0.06] to-white/[0.01]
                backdrop-blur-xl
                hover:border-green-400/70
                hover:shadow-[0_0_30px_rgba(34,197,94,0.12)]
                transition-colors duration-300
              "
            >
              {/* Decorative Glow */}
              <div className="absolute -top-16 -right-16 w-36 h-36 rounded-full bg-green-500/5 blur-3xl group-hover:bg-green-500/10 transition" />

              <div className="relative z-10">
                {/* Category */}
                <p className="text-green-400 text-xs font-semibold uppercase tracking-widest mb-4">
                  {cert.category}
                </p>

                {/* Certificate Title */}
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4 leading-snug">
                  {cert.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 leading-relaxed mb-7">
                  {cert.desc}
                </p>

                {/* View Button */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="
                    inline-flex items-center gap-2
                    px-5 py-3 rounded-xl
                    bg-green-400 text-black
                    font-semibold text-sm
                    hover:bg-green-300
                    hover:shadow-lg hover:shadow-green-400/20
                    transition duration-300
                  "
                >
                  View Credential
                  <span aria-hidden="true">↗</span>
                </button>

                {/* Bottom Accent */}
                <div className="mt-7 h-px w-full bg-gradient-to-r from-green-400/60 via-green-400/10 to-transparent" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            key="certificate-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="
              fixed inset-0 z-50
              bg-black/90 backdrop-blur-md
              flex items-center justify-center
              p-4
            "
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 15 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="
                relative w-full max-w-4xl
                bg-[#111] border border-green-500/20
                rounded-2xl p-4 md:p-6
                shadow-[0_0_50px_rgba(34,197,94,0.1)]
              "
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <p className="text-green-400 text-xs uppercase tracking-widest mb-2">
                    Credential Preview
                  </p>

                  <h3 className="text-white text-lg md:text-xl font-semibold">
                    {selectedCert.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="
                    shrink-0 w-10 h-10 rounded-full
                    border border-white/10
                    text-gray-300 text-xl
                    hover:bg-green-400 hover:text-black
                    transition
                  "
                >
                  &times;
                </button>
              </div>

              {/* PDF or Image Preview */}
              <div className="bg-white rounded-xl overflow-hidden">
                {selectedCert.type === "pdf" ? (
                  <iframe
                    src={encodeURI(selectedCert.file)}
                    title={selectedCert.title}
                    className="w-full h-[65vh] min-h-[350px]"
                  />
                ) : (
                  <img
                    src={encodeURI(selectedCert.file)}
                    alt={selectedCert.title}
                    className="w-full max-h-[65vh] object-contain"
                  />
                )}
              </div>

              {/* Open Original */}
              <div className="flex justify-end mt-5">
                <a
                  href={encodeURI(selectedCert.file)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    px-5 py-3 rounded-xl
                    border border-green-400/50
                    text-green-400 text-sm font-semibold
                    hover:bg-green-400 hover:text-black
                    transition
                  "
                >
                  Open Full Credential ↗
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Certificates;
