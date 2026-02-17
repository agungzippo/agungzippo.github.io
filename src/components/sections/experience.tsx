"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/lib/language-context"

export function Experience() {
  const { t } = useLanguage()

  return (
    <section className="container mx-auto px-4 py-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="neo-card bg-white border-4 border-black shadow-neo hover:shadow-neo-hover transition-all"
      >
        <div className="flex justify-between items-center bg-gray-200 border-b-4 border-black p-4 font-mono font-bold">
          <span>&gt; {t.experience.title}</span>
          <span>{t.experience.status}</span>
        </div>
        
        <div className="p-6 space-y-8">
          {t.experience.jobs.map((job, index) => (
            <div key={index} className="relative pl-6 border-l-4 border-gray-300 last:border-0">
              <div className="absolute -left-[10px] top-0 w-4 h-4 bg-black rounded-full border-2 border-white" />
              
              <div className="mb-2">
                <h3 className="text-xl font-bold font-mono uppercase">{job.role}</h3>
                <div className="flex flex-wrap gap-2 text-sm font-mono text-gray-600 mb-2">
                  <span className="bg-accent-yellow px-2 py-0.5 border border-black">{job.company}</span>
                  <span className="bg-gray-200 px-2 py-0.5 border border-black">{job.period}</span>
                </div>
              </div>

              <ul className="space-y-2 mb-4">
                {job.description.map((desc, i) => (
                  <li key={i} className="flex items-start text-sm md:text-base">
                    <span className="mr-2 text-accent-cyber font-bold">&gt;</span>
                    {desc}
                  </li>
                ))}
              </ul>

              {job.keyContributions.length > 0 && (
                <div className="bg-gray-50 p-4 border-2 border-dashed border-gray-300">
                  <h4 className="font-mono font-bold text-sm mb-2 text-accent-pink">{job.keyContributionsLabel}</h4>
                  <ul className="space-y-1">
                    {job.keyContributions.map((contribution, i) => (
                      <li key={i} className="text-sm flex items-start">
                        <span className="mr-2 text-gray-400">+</span>
                        {contribution}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
