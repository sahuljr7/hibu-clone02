'use client'

import { Play } from 'lucide-react'
import { useState } from 'react'

export interface HibuOneVideoCardProps {
  title: string
  description: string
  duration?: string
}

/**
 * Video card component for the Hibu One landing page.
 * Renders a play button icon, video title, and short description/metadata.
 *
 * Styling:
 * - Background: purple gradient (matching existing section media cards)
 * - Design system tokens: bg-card, text-foreground, text-muted-foreground, border-border
 * - Supports dark/light mode via CSS variables
 *
 * Props:
 * - title: video title text
 * - description: short description or metadata string
 * - duration: optional duration string (e.g. "2:34")
 */
export function HibuOneVideoCard({ title, description, duration }: HibuOneVideoCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="relative w-full aspect-video rounded-xl overflow-hidden shadow-2xl
        bg-gradient-to-br from-purple-500 to-purple-700 dark:from-purple-600 dark:to-purple-900
        border-2 border-purple-400/20 dark:border-purple-500/30
        transition-all duration-300 hover:-translate-y-1 hover:shadow-purple-500/30 dark:hover:shadow-purple-500/50
        cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="button"
      aria-label={`Play video: ${title}`}
      tabIndex={0}
    >
      {/* Subtle inner gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 via-transparent to-purple-900/40" />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-between p-6 sm:p-8">
        {/* Top: title */}
        <div>
          <p className="text-white/70 text-xs sm:text-sm font-medium uppercase tracking-wider mb-1">
            Watch Now
          </p>
          <h3 className="text-white text-lg sm:text-xl md:text-2xl font-display font-bold leading-snug line-clamp-2">
            {title}
          </h3>
        </div>

        {/* Center: play button */}
        <div className="flex justify-center items-center py-2">
          <div
            className={`relative flex items-center justify-center transition-transform duration-300 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
          >
            {/* Pulsing ring */}
            <div className="absolute w-16 sm:w-20 h-16 sm:h-20 bg-white/20 rounded-full animate-pulse" />
            {/* Play button circle */}
            <div className="relative w-12 sm:w-16 h-12 sm:h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:bg-white transition-colors duration-200">
              <Play
                size={22}
                className="fill-purple-700 text-purple-700 ml-0.5 sm:ml-1 flex-shrink-0"
              />
            </div>
          </div>
        </div>

        {/* Bottom: description + optional duration */}
        <div className="space-y-1">
          <p className="text-white/80 text-sm sm:text-base leading-relaxed line-clamp-2">
            {description}
          </p>
          {duration && (
            <p className="text-white/50 text-xs font-mono">{duration}</p>
          )}
        </div>
      </div>
    </div>
  )
}
