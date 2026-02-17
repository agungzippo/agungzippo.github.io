"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function Projects() {
  const { t } = useLanguage()

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="glitch-title text-4xl mb-8" data-text={t.projects.title}>
        {t.projects.title}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {t.projects.list.map((project, index) => (
          <motion.article 
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="neo-card flex flex-col h-full bg-white group hover:-translate-x-1 hover:-translate-y-1 hover:shadow-neo-hover"
          >
            <div className={`p-4 border-b-4 border-black font-mono font-bold flex justify-between items-center ${project.headerColor}`}>
              <span className="uppercase">{project.title}</span>
              <span className="text-sm">{project.year}</span>
            </div>
            
            <div className="relative h-[200px] border-b-4 border-black bg-gray-200 overflow-hidden transition-all duration-300">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-top hover:scale-105 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-black/50 font-mono border-2 border-black/10 border-dashed m-4">
                   {t.projects.preview}
                </div>
              )}
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <p className="mb-4 leading-relaxed">{project.description}</p>
              <div className="mt-auto space-x-2 text-sm font-mono text-gray-600">
                {project.tags.map(tag => (
                   <span key={tag}>{tag} </span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
