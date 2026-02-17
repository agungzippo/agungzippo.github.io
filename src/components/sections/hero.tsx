"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { LanguageToggle } from "@/components/language-toggle"

export function Hero() {
  const { t } = useLanguage()

  return (
    <section className="container mx-auto px-4 py-16 md:py-24 border-b-4 border-black relative">
      <LanguageToggle />
      <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-12 items-center">
        {/* Profile Image Column */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="relative group w-fit mx-auto md:mx-0"
        >
           <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 via-red-500 to-blue-600 rounded-none opacity-75 blur-sm group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
           <div className="relative border-4 border-black bg-white p-2">
            <div className="relative">
              <Image
                src="/23.jpg"
                alt="Agung Laksono"
                width={400}
                height={500}
                className="w-full h-auto max-w-[300px] md:max-w-[400px] object-contain transition-all duration-300 transform group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 100vw, 400px"
                priority
              />
            </div>
          </div>
          <div className="absolute -bottom-[18px] right-[-18px] md:bottom-[-20px] md:right-[-20px] bg-accent-blue border-4 border-black px-4 py-2 font-mono font-bold shadow-[4px_4px_0px_#000] text-sm md:text-base whitespace-nowrap z-20">
            {t.hero.badge}
          </div>
        </motion.div>

        {/* Content Column */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col text-center md:text-left"
        >
          <p className="font-mono tracking-[2px] mb-2 text-sm md:text-base">
            {t.hero.role}
          </p>
          
          <h1 className="glitch-title text-5xl md:text-6xl lg:text-8xl mb-8" data-text="AGUNG LAKSONO">
            AGUNG LAKSONO
          </h1>

          <p className="text-lg md:text-xl leading-relaxed max-w-[600px] mx-auto md:mx-0 mb-8">
            <span dangerouslySetInnerHTML={{ __html: t.hero.bio }} />
          </p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="flex flex-wrap gap-4 justify-center md:justify-start"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              href="mailto:atungzippo@gmail.com" 
              className="neo-btn bg-accent-yellow hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] active:shadow-none transition-all"
            >
              {t.hero.email}
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              href="https://github.com/agungzippo" 
              target="_blank" 
              className="neo-btn bg-white hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] active:shadow-none transition-all"
            >
              {t.hero.github}
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              href="https://www.linkedin.com/in/agung-zippo-53a833115/" 
              target="_blank" 
              className="neo-btn bg-[#0077b5] text-white hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] active:shadow-none transition-all"
            >
              {t.hero.linkedin}
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              href="https://wa.me/6282195447149" 
              target="_blank" 
              className="neo-btn bg-[#FF0000] text-white hover:shadow-[4px_4px_0px_rgba(0,0,0,1)] active:shadow-none transition-all"
            >
              {t.hero.whatsapp}
            </Link>
          </motion.div>
        </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
