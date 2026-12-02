'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'

export function ScrollRevealText({ text }: { text: string }) {
  const containerRef = useRef<HTMLParagraphElement>(null)
  
  // The animation starts when the top of the element hits 85% of the viewport height
  // and ends when the top of the element hits 25% of the viewport height.
  // This gives a long, smooth window for the scrub to happen.
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'start 0.25']
  })

  const words = text.split(' ')
  
  // To perfectly match Ricardo Chance, we need to animate letter by letter, 
  // not word by word. So we calculate the total amount of letters to map the scroll perfectly.
  let totalChars = 0
  for (const w of words) totalChars += w.length

  let charCount = 0

  return (
    <p 
      ref={containerRef} 
      style={{ 
        margin: '0 auto',
        textAlign: 'center',
        fontSize: 'clamp(2.8rem, 6vw, 6.5rem)',
        lineHeight: '1.1em',
        fontFamily: 'Georgia, "Times New Roman", serif',
        fontWeight: 400,
        maxWidth: '900px',
        color: 'var(--ink)'
      }}
    >
      {words.map((word, wordIndex) => {
        const letters = word.split('')
        return (
          <span key={wordIndex} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
            {letters.map((char, charIndex) => {
              const start = charCount / totalChars
              const end = (charCount + 1) / totalChars
              charCount++
              
              return (
                <Char 
                  key={charIndex} 
                  range={[start, end]} 
                  progress={scrollYProgress} 
                  char={char} 
                />
              )
            })}
            {wordIndex !== words.length - 1 && <span style={{ display: 'inline-block', width: '0.25em' }}> </span>}
          </span>
        )
      })}
    </p>
  )
}

function Char({ char, progress, range }: { char: string, progress: MotionValue<number>, range: [number, number] }) {
  // Interpolate opacity from 0.15 (almost invisible) to 1 (solid)
  const opacity = useTransform(progress, range, [0.15, 1])

  return (
    <motion.span style={{ opacity }}>
      {char}
    </motion.span>
  )
}
