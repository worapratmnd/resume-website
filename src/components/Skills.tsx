"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { skills } from "@/data/resume";
import { Code, Database, Cloud, Zap } from "lucide-react";

const skillCategories = [
  { key: "languages", title: "Languages", icon: Code, color: "from-purple-500 to-pink-500" },
  { key: "frameworks", title: "Frameworks", icon: Code, color: "from-blue-500 to-cyan-500" },
  { key: "databases", title: "Databases", icon: Database, color: "from-green-500 to-emerald-500" },
  { key: "cloudTools", title: "Cloud & Tools", icon: Cloud, color: "from-orange-500 to-red-500" },
  { key: "other", title: "Other Skills", icon: Zap, color: "from-indigo-500 to-purple-500" },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" className="py-20 px-4" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
            Skills & Expertise
          </span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => {
            const Icon = category.icon;
            const categorySkills = skills[category.key as keyof typeof skills] as Array<{
              name: string;
              level: number;
            }>;

            return (
              <motion.div
                key={category.key}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: categoryIndex * 0.1 }}
                className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {categorySkills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-1">
                        <span
                          className="text-sm font-medium text-gray-300"
                          onMouseEnter={() => setHoveredSkill(skill.name)}
                          onMouseLeave={() => setHoveredSkill(null)}
                        >
                          {skill.name}
                        </span>
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={isInView ? { opacity: 1 } : {}}
                          transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 + 0.5 }}
                          className="text-sm text-purple-400"
                        >
                          {skill.level}%
                        </motion.span>
                      </div>
                      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{
                            delay: categoryIndex * 0.1 + skillIndex * 0.05 + 0.3,
                            duration: 0.8,
                            ease: "easeOut",
                          }}
                          className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* XP Level Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gradient-to-br from-purple-600/20 to-pink-600/20 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/30">
            <div className="text-6xl mb-2">🎮</div>
            <h3 className="text-2xl font-bold text-white mb-2">Level 6+ Developer</h3>
            <p className="text-gray-400">6+ Years of Experience</p>
            <div className="mt-4 h-4 bg-gray-700 rounded-full overflow-hidden max-w-md mx-auto">
              <motion.div
                initial={{ width: 0 }}
                animate={isInView ? { width: "75%" } : { width: 0 }}
                transition={{ delay: 0.7, duration: 1 }}
                className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-500"
              />
            </div>
            <p className="text-sm text-gray-500 mt-2">XP Progress: 75% to Level 7</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
