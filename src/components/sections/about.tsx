"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/lib/language-context"

const skills = [
  { name: "React / Next.js", level: 80, color: "bg-accent-cyber" },
  { name: "TypeScript", level: 90, color: "bg-accent-pink" },
  { name: "Node.js", level: 85, color: "bg-accent-yellow" },
  { name: "PostgreSQL", level: 92, color: "bg-accent-blue" },
  { name: "MySQL", level: 90, color: "bg-accent-cyber" },
  { name: "Laravel", level: 70, color: "bg-accent-pink" },
]

export function About() {
  const { t } = useLanguage()

  return (
    <section className="container mx-auto px-4 py-12 space-y-12">
      {/* Core Competencies Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="neo-card bg-white border-4 border-black shadow-neo hover:shadow-neo-hover transition-all relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-accent-yellow/20 rounded-full blur-[50px] -z-0 pointer-events-none" />
        
        <div className="flex justify-between items-center bg-black text-white border-b-4 border-black p-4 font-mono font-bold relative z-10">
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 bg-accent-pink rounded-full animate-pulse" />
            {t.about.competenciesTitle}
          </span>
          <span>{t.about.competenciesStatus}</span>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
          {t.about.competencies.map((group, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <h3 className="font-mono font-bold mb-3 uppercase text-accent-cyber">
                // {group.category}
              </h3>
              <ul className="space-y-1">
                {group.items.map((item, i) => (
                  <motion.li 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + (i * 0.05) }}
                    className="font-mono text-sm flex items-start hover:text-accent-pink transition-colors cursor-default"
                  >
                    <span className="mr-2 text-gray-400">&gt;</span>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Skills / Tech Stack Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="neo-card bg-white border-4 border-black shadow-neo hover:shadow-neo-hover transition-all"
      >
        <div className="flex justify-between items-center bg-accent-yellow border-b-4 border-black p-4 font-mono font-bold">
          <span>&gt; {t.about.skillsTitle}</span>
          <span>{t.about.skillsStatus}</span>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
          {skills.map((skill, index) => (
            <div key={index} className="space-y-2">
              <div className="flex justify-between font-mono font-bold text-sm">
                <span>{skill.name}</span>
                <span>{skill.level}%</span>
              </div>
              <div className="h-4 border-2 border-black bg-gray-200 relative overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 + (index * 0.1), ease: "easeOut" }}
                  className={`h-full ${skill.color} border-r-2 border-black`}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
