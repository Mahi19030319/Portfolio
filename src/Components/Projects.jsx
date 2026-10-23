import React from "react";

function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      category: "Web Development",
      tech: "HTML, CSS, JavaScript, React",
      desc: "A personal portfolio website built to showcase my skills, projects, and contact information with a fully responsive modern UI.",
      liveLink: "https://digital-portfolio-mm.netlify.app/",
      githubLink: "https://github.com/Mahi19030319/Portfolio"
    },
    {
      title: "Task-Manager",
      category: "Website",
      tech: "React, Tailwind CSS",
      desc: "A task management web application allowing users to create, edit, and delete tasks with a clean and intuitive interface.",
      liveLink: "https://task-managerm.netlify.app/",
      githubLink: "https://github.com/Mahi19030319/Task-Manager"
    },
    {
      title: "KIVO — Kids Integrated Value-Oriented Mobile",
      category: "Concept Web App",
      tech: "HTML, CSS, JavaScript",
      desc: "A value-oriented web platform designed for children, focusing on structured learning and a clean user interface.",
      liveLink: "https://kids-guard-tales.lovable.app/?utm_source=lovable-editor",
      githubLink: "https://github.com/Mahi19030319/KIVO"
    },
    {
      title: "Skill-Exchange Platform",
      category: "Web Application",
      tech: "React, Tailwind CSS, Node.js",
      desc: "A skill-exchange web application connecting users to share and learn new skills through a modern and responsive interface.",
      liveLink: "https://skill-ep.netlify.app/",
      githubLink: "https://github.com/Mahi19030319/Skill-Exchange"
    },
    {
      title: "Farmer Soil Testing Kit",
      category: "IoT Hardware",
      tech: "Arduino, Soil Sensors, Blynk, ThingSpeak",
      desc: "An IoT-based soil testing system measuring soil parameters and sending data to cloud platforms for visualization.",
      liveLink: "#",
      githubLink: "#"
    },

    // AI PROJECT 1: AI Chatbot
    {
      title: "Mahesh AI — Intelligent Chatbot",
      category: "Generative AI",
      tech: "Python, Streamlit, Groq API, LLMs",
      desc: "An AI-powered conversational chatbot designed to answer user questions through an interactive interface. The application uses a large language model to generate responses and provides a conversational experience through a Streamlit interface.",
      liveLink: "https://maheshchatbot-gu2gnmrgegd9agrbuesoap.streamlit.app/",
      githubLink: "#"
    },

    // AI PROJECT 2: Text Summarizer
    {
      title: "SummarAI — AI Text Summarizer",
      category: "Natural Language Processing",
      tech: "Python, Streamlit, Groq API, LLMs",
      desc: "An AI-powered text summarization application that transforms lengthy text into concise, readable summaries. Designed to make information easier to understand and review.",
      liveLink: "https://textsummarization-xppnryyfu4yhxtfswdexzg.streamlit.app/",
      githubLink: "#"
    },

    // AI PROJECT 3: RAG Application
    {
      title: "RAG-Based Document Q&A System",
      category: "Retrieval-Augmented Generation",
      tech: "Python, Streamlit, Hugging Face, ChromaDB, Groq",
      desc: "A document question-answering application that allows users to upload PDF and TXT files and ask questions about their content. It uses embeddings, vector search, and retrieval-augmented generation to produce context-grounded answers from uploaded documents.",
      liveLink: "https://maheshrag-yakbmsxmi4vvz3t4rplztd.streamlit.app/",
      githubLink: "#"
    },

    // AI PROJECT 4: Object Detection
    {
      title: "Real-Time Object Detection",
      category: "Computer Vision",
      tech: "Python, YOLOv8, OpenCV, Streamlit",
      desc: "A computer vision application built around YOLOv8 for detecting and identifying objects in visual input. The project explores object localization, bounding boxes, class labels, and confidence scores.",
      liveLink: "#",
      githubLink: "#"
    }
  ];

  return (
    <section
      id="Projects"
      className="relative py-36 px-6 bg-[#0a0a0a] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute w-[400px] h-[400px] bg-green-500/10 blur-[140px] rounded-full top-0 right-0"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            My <span className="text-green-400">Projects</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            A collection of projects showcasing my skills in web
            development, artificial intelligence, generative AI,
            computer vision, and IoT engineering.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="
                group
                bg-white/5
                backdrop-blur-lg
                border border-green-500/20
                rounded-3xl
                p-10
                hover:border-green-400
                hover:-translate-y-3
                hover:shadow-green-500/10
                transition duration-500
              "
            >
              {/* Category */}
              <p className="text-green-400 text-sm font-semibold mb-3">
                {project.category}
              </p>

              {/* Title */}
              <h3 className="text-3xl font-bold text-white mb-4">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed mb-6">
                {project.desc}
              </p>

              {/* Tech */}
              <div className="text-sm text-gray-500 mb-8">
                <span className="text-green-400 font-medium">
                  Tech:
                </span>{" "}
                {project.tech}
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4">
                {/* Live Demo Button */}
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (project.liveLink === "#") {
                      e.preventDefault();
                    }
                  }}
                  aria-disabled={project.liveLink === "#"}
                  className={
                    project.liveLink === "#"
                      ? "pointer-events-none opacity-40"
                      : ""
                  }
                >
                  <button
                    disabled={project.liveLink === "#"}
                    className="
                      px-6 py-3
                      border border-green-400
                      rounded-xl
                      text-green-400
                      hover:bg-green-400
                      hover:text-black
                      hover:scale-105
                      hover:shadow-lg
                      hover:shadow-green-400/30
                      transition duration-300
                      disabled:cursor-not-allowed
                    "
                  >
                    Live Demo
                  </button>
                </a>

                {/* Source Code Button */}
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (project.githubLink === "#") {
                      e.preventDefault();
                    }
                  }}
                  aria-disabled={project.githubLink === "#"}
                  className={
                    project.githubLink === "#"
                      ? "pointer-events-none opacity-40"
                      : ""
                  }
                >
                  <button
                    disabled={project.githubLink === "#"}
                    className="
                      px-6 py-3
                      bg-green-400
                      text-black
                      rounded-xl
                      font-semibold
                      hover:scale-105
                      hover:shadow-lg
                      hover:shadow-green-400/30
                      transition duration-300
                      disabled:cursor-not-allowed
                    "
                  >
                    Source Code
                  </button>
                </a>
              </div>

              {/* Bottom Glow Line */}
              <div className="mt-8 h-[2px] w-full bg-gradient-to-r from-transparent via-green-400 to-transparent opacity-40"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;