"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { experiences } from "@/data/resume";
import {
  Code,
  Smartphone,
  Server,
  Database,
  Layers,
  Terminal,
  Briefcase,
  Calendar,
  LucideIcon,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  code: Code,
  smartphone: Smartphone,
  server: Server,
  database: Database,
  layers: Layers,
  terminal: Terminal,
};

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="experience" className="py-20 px-4 bg-gradient-to-b from-transparent to-purple-900/10" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
            Experience Quest
          </span>
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-purple-500 via-pink-500 to-red-500 rounded-full" />

          {/* Experience cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const Icon = iconMap[exp.icon] || Briefcase;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: index * 0.15 }}
                  className={`relative flex items-center ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center z-10 shadow-lg shadow-purple-500/50">
                    <Icon className="w-6 h-6 text-white" />
                  </div>

                  {/* Card */}
                  <div className={`ml-16 md:ml-0 ${isLeft ? "md:mr-auto md:pr-12 md:text-right" : "md:ml-auto md:pl-12 md:text-left"} w-full md:w-5/12`}>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300"
                    >
                      <div className="flex items-center gap-2 mb-2 md:justify-start">
                        <Calendar className="w-4 h-4 text-purple-400" />
                        <span className="text-sm text-purple-400">{exp.period}</span>
                      </div>

                      <h3 className="text-xl font-bold text-white mb-1">{exp.title}</h3>
                      <p className="text-pink-400 font-medium mb-4">{exp.company}</p>

                      <ul className="space-y-2 mb-4 text-gray-300 text-sm">
                        {exp.description.map((desc, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-purple-400 mt-1">▹</span>
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 md:justify-start">
                        {exp.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs font-medium border border-purple-500/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
