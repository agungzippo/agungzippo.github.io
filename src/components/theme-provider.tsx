"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"


import { LanguageProvider } from "@/lib/language-context"

export function ThemeProvider({ children, ...props }: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider {...props}>
      <LanguageProvider>
        {children}
      </LanguageProvider>
    </NextThemesProvider>
  )
}
