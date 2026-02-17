"use client"

import { useLanguage } from "@/lib/language-context"
import { motion } from "framer-motion"

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="fixed top-4 right-4 z-50 flex gap-2">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setLanguage("id")}
        className={`neo-btn text-xs md:text-sm px-3 py-1 ${language === "id" ? "bg-accent-yellow" : "bg-white"}`}
      >
        ID
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setLanguage("en")}
        className={`neo-btn text-xs md:text-sm px-3 py-1 ${language === "en" ? "bg-accent-yellow" : "bg-white"}`}
      >
        EN
      </motion.button>
    </div>
  )
}
