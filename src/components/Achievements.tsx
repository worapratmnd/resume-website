"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { achievements } from "@/data/resume";
import {
  Trophy,
  Layers,
  Building,
  Smartphone,
  Cloud,
  Zap,
  Users,
  Puzzle,
  Lock,
} from "lucide-react";

// Seeded random for consistency
const seededRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

const generateSparkles = (count: number, baseSeed: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    top: Math.floor(20 + seededRandom(baseSeed + i * 111) * 60),
    left: Math.floor(20 + seededRandom(baseSeed + i * 222) * 60),
  }));
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  trophy: Trophy,
  layers: Layers,
  building: Building,
  smartphone: Smartphone,
  cloud: Cloud,
  zap: Zap,
  users: Users,
  puzzle: Puzzle,
};

export default function Achievements() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [hoveredAchievement, setHoveredAchievement] = useState<number | null>(null);

  return (
    <section id="achievements" className="py-20 px-4 bg-gradient-to-b from-transparent to-pink-900/10" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
            Achievements Unlocked
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="text-center text-gray-400 mb-16"
        >
          Milestones and accomplishments throughout the journey
        </motion.p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = iconMap[achievement.icon] || Trophy;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
                animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
                transition={{
                  delay: 0.2 + index * 0.1,
                  type: "spring",
                  stiffness: 200,
                  damping: 20,
                }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                onHoverStart={() => setHoveredAchievement(index)}
                onHoverEnd={() => setHoveredAchievement(null)}
                className="relative"
              >
                <div
                  className={`bg-gradient-to-br ${
                    achievement.unlocked
                      ? "from-purple-600/30 to-pink-600/30"
                      : "from-gray-700/30 to-gray-800/30"
                  } backdrop-blur-lg rounded-2xl p-6 border ${
                    achievement.unlocked
                      ? "border-purple-500/50 shadow-lg shadow-purple-500/20"
                      : "border-gray-600/30"
                  } transition-all duration-300`}
                >
                  {/* Glow effect */}
                  {achievement.unlocked && (
                    <motion.div
                      animate={{
                        opacity: hoveredAchievement === index ? [0.5, 1, 0.5] : 0.3,
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl -z-10"
                    />
                  )}

                  {/* Icon */}
                  <div className="relative mb-4">
                    <motion.div
                      animate={
                        achievement.unlocked
                          ? {
                              rotate: [0, 5, -5, 0],
                              scale: hoveredAchievement === index ? 1.2 : 1,
                            }
                          : {}
                      }
                      transition={{ duration: 2, repeat: Infinity }}
                      className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center ${
                        achievement.unlocked
                          ? "bg-gradient-to-br from-purple-500 to-pink-500"
                          : "bg-gray-700"
                      }`}
                    >
                      {achievement.unlocked ? (
                        <Icon className="w-8 h-8 text-white" />
                      ) : (
                        <Lock className="w-8 h-8 text-gray-500" />
                      )}
                    </motion.div>

                    {/* Sparkles for unlocked achievements */}
                    {achievement.unlocked && (
                      <>
                        {generateSparkles(3, index * 1000).map((sparkle) => (
                          <motion.div
                            key={sparkle.id}
                            className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                            animate={{
                              opacity: [0, 1, 0],
                              scale: [0, 1, 0],
                            }}
                            transition={{
                              duration: 1.5,
                              repeat: Infinity,
                              delay: sparkle.id * 0.3,
                            }}
                            style={{
                              top: `${sparkle.top}%`,
                              left: `${sparkle.left}%`,
                            }}
                          />
                        ))}
                      </>
                    )}
                  </div>

                  {/* Title */}
                  <h3
                    className={`text-center font-bold mb-1 ${
                      achievement.unlocked ? "text-white" : "text-gray-500"
                    }`}
                  >
                    {achievement.title}
                  </h3>

                  {/* Status badge */}
                  <div className="flex justify-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        achievement.unlocked
                          ? "bg-green-500/20 text-green-400 border border-green-500/30"
                          : "bg-gray-700/50 text-gray-500 border border-gray-600/30"
                      }`}
                    >
                      {achievement.unlocked ? "✓ Unlocked" : "🔒 Locked"}
                    </span>
                  </div>
                </div>

                {/* Tooltip */}
                {hoveredAchievement === index && achievement.unlocked && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-sm px-4 py-2 rounded-lg whitespace-nowrap border border-purple-500/30 z-20"
                  >
                    Achievement Unlocked!
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full border-8 border-transparent border-t-gray-900" />
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Progress Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-gradient-to-br from-purple-600/20 to-pink-600/20 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/30">
            <div className="text-6xl mb-4">🏆</div>
            <h3 className="text-2xl font-bold text-white mb-2">
              {achievements.filter((a) => a.unlocked).length} / {achievements.length} Achievements
            </h3>
            <p className="text-gray-400 mb-4">Keep pushing to unlock more!</p>
            <div className="h-4 bg-gray-700 rounded-full overflow-hidden max-w-md mx-auto">
              <motion.div
                initial={{ width: 0 }}
                animate={
                  isInView
                    ? {
                        width: `${
                          (achievements.filter((a) => a.unlocked).length / achievements.length) *
                          100
                        }%`,
                      }
                    : { width: 0 }
                }
                transition={{ delay: 1.2, duration: 1 }}
                className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-yellow-500 rounded-full"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
