import React from 'react';
import { motion } from 'framer-motion';

const PROJECTS = [
  { id: 1, title: "IoT Smart Home", tech: "Arduino / ESP32", desc: "Real-time sensor monitoring system." },
  { id: 2, title: "Object Detection", tech: "Python / YOLOv8", desc: "Computer vision for security logs." },
  { id: 3, title: "DevOS Portfolio", tech: "React / Tailwind", desc: "The interactive OS you are using now." }
];

const Projects = () => {
  return (
    <section className="min-h-screen bg-black py-20 px-10 font-mono">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-3xl text-neon-pink mb-16 text-center tracking-widest"
      >
        [ EXPLORING_REPOS ]
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2 }}
            viewport={{ once: true }}
            className="glass p-8 border border-white/5 relative group cursor-pointer"
          >
            <div className="absolute top-0 right-0 p-2 text-[10px] text-gray-500">v1.0.4</div>
            <h3 className="text-xl text-white mb-2 group-hover:text-neon-cyan transition-colors">
              {project.title}
            </h3>
            <p className="text-xs text-neon-pink mb-4">{project.tech}</p>
            <p className="text-gray-400 text-sm leading-relaxed">
              {project.desc}
            </p>
            <div className="mt-6 flex items-center text-[10px] text-neon-cyan opacity-0 group-hover:opacity-100 transition-opacity">
              VIEW_SOURCE_CODE {">"}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;