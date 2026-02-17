"use client"

import { useLanguage } from "@/lib/language-context"

export function Footer() {
  const { t } = useLanguage()
  
  return (
    <footer className="w-full border-t-4 border-black bg-white py-8 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <p className="font-mono text-xs md:text-sm font-bold tracking-widest">
          {t.footer.text}
        </p>
      </div>
    </footer>
  )
}
