"use client"

import { cn } from "@/lib/utils"
import { useTheme } from "next-themes"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"

interface LogoProps {
  size?: "sm" | "md" | "lg"
  clickable?: boolean
  className?: string
}

const sizeMap = {
  sm: { width: 120, height: 28 },
  md: { width: 160, height: 38 },
  lg: { width: 200, height: 48 }
}

export function Logo({ size = "md", clickable = false, className }: LogoProps) {
  const { theme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  if (!mounted) {
    // Return a placeholder during SSR to avoid hydration mismatch
    return (
      <div 
        className={cn("bg-primary/10 rounded animate-pulse", className)}
        style={{ 
          width: sizeMap[size].width, 
          height: sizeMap[size].height 
        }}
      />
    )
  }
  
  const isDark = resolvedTheme === "dark"
  const logoSrc = isDark ? "/fixidesk-logo-dark.svg" : "/fixidesk-logo-light.svg"
  const { width, height } = sizeMap[size]
  
  const logoElement = (
    <Image
      src={logoSrc}
      alt="FixiDesk - AI-Powered Helpdesk Platform"
      width={width}
      height={height}
      className={cn("transition-all duration-200", className)}
      priority
    />
  )
  
  if (clickable) {
    return (
      <Link 
        href="/" 
        className="inline-block hover:opacity-80 transition-opacity"
        aria-label="FixiDesk Home"
      >
        {logoElement}
      </Link>
    )
  }
  
  return logoElement
}
