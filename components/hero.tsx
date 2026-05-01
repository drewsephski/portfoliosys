

import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useState, useRef } from 'react'
import { BrutalButton } from './brutal-button'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Hero() {
  const roles = ['Developer', 'Designer', 'Builder']
  const [mounted, setMounted] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })
  
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150])
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % roles.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [mounted, roles.length])

  // Kinetic typography letter animation variants
  const letterVariants = {
    hidden: { 
      y: 100, 
      opacity: 0,
      rotateX: -90
    },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        delay: i * 0.08,
        duration: 0.6,
        ease: "easeOut" as const
      }
    })
  }

  const lastNameVariants = {
    hidden: { 
      y: 80, 
      opacity: 0,
      scale: 0.8
    },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        delay: 0.4 + i * 0.06,
        duration: 0.5,
        ease: "easeOut" as const
      }
    })
  }
  const stats = [
    { value: '20+', label: 'Products', sub: 'shipped' },
    { value: '5+', label: 'Years', sub: 'experience' },
    { value: '100%', label: 'Quality', sub: 'focused' }
  ]
  const skills = ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Node.js', 'Python']

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 h-8 bg-black text-white flex items-center overflow-hidden">
        <div className="ticker-track flex gap-16 items-center text-[10px] font-mono tracking-widest uppercase whitespace-nowrap">
          {Array(6).fill(null).map((_, i) => (
            <span key={i} className="flex items-center gap-16">
              <span className="flex items-center gap-2.5">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Available for work
              </span>
              <span className="text-accent">✦</span>
              <span>Drew Sepeczi — Developer &amp; Designer</span>
              <span className="text-accent">✦</span>
              <span>20+ products shipped</span>
              <span className="text-accent">✦</span>
              <span>Agentic systems &amp; premium UI</span>
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>

      <section className="min-h-screen flex flex-col pt-8 border-b-[2.5px] border-black" id="home">
        <div className="border-b-[2.5px] border-black" />

        <div className="flex-1 grid lg:grid-cols-[2fr_auto_1fr]">

          <div className="relative flex flex-col justify-between p-8 lg:p-14 xl:p-16 border-r-[2.5px] border-black overflow-hidden">

            <div
              aria-hidden
              className="absolute right-0 top-1/2 -translate-y-[55%] font-display font-black leading-none select-none pointer-events-none"
              style={{
                fontSize: "clamp(160px, 22vw, 300px)",
                color: "rgba(0,0,0,0.035)",
                letterSpacing: "-0.06em",
                right: "-2rem",
              }}
            >
              01
            </div>

            <div
              className="relative z-10 flex items-center justify-between"
              style={{
                transition: "all 0.6s cubic-bezier(0.16,1,0.3,1) 100ms",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(12px)",
              }}
            >
              <div className="flex items-center gap-3">
                <div className="w-5 h-[2px] bg-accent" />
                <span className="font-mono text-[9px] tracking-[0.28em] text-zinc-400 uppercase">/001 — Intro</span>
              </div>
              {/* Availability pill with 3D shadow */}
              <div className="flex items-center gap-2 border-[2px] border-black px-3 py-1.5 bg-white shadow-[2px_2px_0px_0px_#e8321a]">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span className="font-mono text-[9px] tracking-[0.15em] uppercase font-bold">Available</span>
              </div>
            </div>

            <motion.div
              ref={containerRef}
              className="relative z-10 my-6"
              style={{ y: heroY, scale: heroScale, opacity: heroOpacity }}
            >
              {/* DREW — kinetic typography with individual letter animation */}
              <div className="relative perspective-1000">
                {/* Ghost layer with offset */}
                <motion.div
                  className="font-display font-black leading-[0.83] uppercase tracking-[-0.045em] absolute top-0 left-0 pointer-events-none select-none"
                  style={{
                    fontSize: "clamp(3.75rem, 10vw, 8.5rem)",
                    WebkitTextStroke: "2.5px #0a0a0a",
                    color: "transparent",
                    transform: "translate(4px, 4px)",
                    opacity: 0.2,
                  }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={mounted ? { opacity: 0.2, x: 0 } : {}}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
                >
                  {"DREW".split("").map((letter, i) => (
                    <motion.span
                      key={i}
                      custom={i}
                      initial="hidden"
                      animate={mounted ? "visible" : "hidden"}
                      variants={letterVariants}
                      className="inline-block"
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </motion.div>
                
                {/* Main DREW with letter-by-letter reveal */}
                <div
                  className="font-display font-black leading-[0.83] uppercase tracking-[-0.045em] flex"
                  style={{
                    fontSize: "clamp(3.75rem, 10vw, 8.5rem)",
                    WebkitTextStroke: "2.5px #0a0a0a",
                    color: "transparent",
                  }}
                >
                  {"DREW".split("").map((letter, i) => (
                    <motion.span
                      key={i}
                      custom={i}
                      initial="hidden"
                      animate={mounted ? "visible" : "hidden"}
                      variants={letterVariants}
                      className="inline-block origin-bottom"
                      style={{ 
                        transformStyle: "preserve-3d",
                        textShadow: "0 0 40px rgba(232, 50, 26, 0.1)"
                      }}
                      whileHover={{ 
                        scale: 1.1, 
                        rotateY: 15,
                        color: "rgba(232, 50, 26, 0.3)",
                        transition: { duration: 0.2 }
                      }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </div>
              </div>
              
              {/* SEPECZI — solid accent with staggered letter animation */}
              <div className="relative">
                <div
                  className="font-display font-black leading-[0.83] uppercase tracking-[-0.045em] text-accent flex"
                  style={{ fontSize: "clamp(3.75rem, 10vw, 8.5rem)" }}
                >
                  {"SEPECZI".split("").map((letter, i) => (
                    <motion.span
                      key={i}
                      custom={i}
                      initial="hidden"
                      animate={mounted ? "visible" : "hidden"}
                      variants={lastNameVariants}
                      className="inline-block origin-center"
                      whileHover={{ 
                        y: -8,
                        scale: 1.05,
                        transition: { duration: 0.15, ease: "easeOut" }
                      }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </div>
                
                {/* Animated underline with secondary accent */}
                <motion.div
                  className="absolute -bottom-2 left-0 h-[4px]"
                  style={{
                    background: "linear-gradient(90deg, #e8321a 0%, #0066FF 100%)",
                  }}
                  initial={{ width: "0%" }}
                  animate={mounted ? { width: "100%" } : {}}
                  transition={{ 
                    duration: 1, 
                    delay: 0.8,
                    ease: [0.16, 1, 0.3, 1] as const
                  }}
                />
                
                {/* Secondary accent underline offset */}
                <motion.div
                  className="absolute -bottom-1 left-4 h-[2px] bg-accent-secondary"
                  initial={{ width: "0%", opacity: 0 }}
                  animate={mounted ? { width: "60%", opacity: 0.6 } : {}}
                  transition={{ 
                    duration: 0.8, 
                    delay: 1.2,
                    ease: [0.16, 1, 0.3, 1] as const
                  }}
                />
              </div>

              {/* Accent rule + secondary rule with animated expansion */}
              <div className="mt-6 flex items-center gap-3">
                <motion.div
                  className="h-[3px] bg-accent"
                  initial={{ width: 0 }}
                  animate={mounted ? { width: "3.5rem" } : {}}
                  transition={{ duration: 0.6, delay: 1, ease: [0.16, 1, 0.3, 1] as const }}
                />
                <motion.div
                  className="h-[3px] bg-accent-secondary"
                  initial={{ width: 0 }}
                  animate={mounted ? { width: "1.5rem" } : {}}
                  transition={{ duration: 0.6, delay: 1.1, ease: [0.16, 1, 0.3, 1] as const }}
                />
                <motion.div
                  className="h-[3px] bg-black/10"
                  initial={{ width: 0 }}
                  animate={mounted ? { width: "0.75rem" } : {}}
                  transition={{ duration: 0.6, delay: 1.2, ease: [0.16, 1, 0.3, 1] as const }}
                />
              </div>
            </motion.div>

            <div
              className="relative z-10 space-y-7"
              style={{
                transition: "all 0.7s cubic-bezier(0.16,1,0.3,1) 360ms",
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(14px)",
              }}
            >
              {/* Role chips with animated cycling and secondary accent */}
              <div className="flex flex-wrap gap-2">
                {roles.map((r, i) => (
                  <motion.span
                    key={r}
                    className={`font-mono text-[9px] tracking-[0.15em] uppercase border px-2.5 py-1 transition-all duration-300 cursor-default ${
                      i === currentIndex
                        ? i === 1 
                          ? "border-accent-secondary bg-accent-secondary/5 text-accent-secondary"
                          : "border-accent bg-accent/5 text-accent"
                        : "border-zinc-200 text-zinc-400 hover:border-zinc-300"
                    }`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={mounted ? { opacity: 1, y: 0 } : {}}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.4 + i * 0.08,
                      ease: [0.16, 1, 0.3, 1] as const
                    }}
                    whileHover={{ 
                      scale: 1.05,
                      transition: { duration: 0.15 }
                    }}
                  >
                    {r}
                  </motion.span>
                ))}
              </div>

              {/* Tagline with animated word highlights */}
              <p
                className="font-mono text-[13px] text-zinc-600 leading-[1.9] max-w-xs"
                style={{
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? "translateY(0)" : "translateY(10px)",
                  transition: "all 0.6s cubic-bezier(0.16,1,0.3,1) 550ms",
                }}
              >
                I build fast, precise agentic systems —
                the kind that{" "}
                <span className="relative inline-block">
                  <span className="text-black font-bold">think</span>
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent/40" />
                </span>
                ,{" "}
                <span className="relative inline-block">
                  <span className="text-black font-bold">adapt</span>
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent/40" />
                </span>
                , and actually{" "}
                <span className="relative inline-block">
                  <span className="text-black font-bold">ship</span>
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent/40" />
                </span>
                .
              </p>

              <div
                className="flex flex-wrap gap-4"
                style={{
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? "translateY(0)" : "translateY(12px)",
                  transition: "all 0.6s cubic-bezier(0.16,1,0.3,1) 650ms",
                }}
              >
                <BrutalButton
                  variant="primary"
                  onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
                  className="px-8 h-12"
                >
                  View Work <ArrowRight className="w-3.5 h-3.5" />
                </BrutalButton>
                <BrutalButton
                  variant="outline"
                  href="https://github.com/drewsephski"
                  className="px-8 h-12"
                >
                    GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                </BrutalButton>
              </div>

              <Link
                href="mailto:drew@example.com"
                className="inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-widest text-zinc-400 hover:text-accent transition-colors duration-200 group/em"
                style={{
                  opacity: mounted ? 1 : 0,
                  transform: mounted ? "translateY(0)" : "translateY(8px)",
                  transition: "all 0.6s cubic-bezier(0.16,1,0.3,1) 750ms",
                }}
              >
                <span className="w-5 h-px bg-current transition-all duration-300 group-hover/em:w-8" />
                drew@example.com
              </Link>
            </div>
          </div>

          <motion.div
            className="hidden lg:flex items-center justify-center border-r-[2.5px] border-black bg-zinc-50/50 px-10 py-14 xl:px-14 relative overflow-hidden"
            initial={{ opacity: 0 }}
            animate={mounted ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {/* Subtle grid pattern background */}
            <div 
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage: `
                  linear-gradient(to right, #0a0a0a 1px, transparent 1px),
                  linear-gradient(to bottom, #0a0a0a 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px'
              }}
            />
            <div className="relative w-[272px] xl:w-[336px] group">
              {/* Layer 3: accent offset (furthest back) with hover animation */}
              <div
                className="absolute inset-0 bg-accent transition-transform duration-500 ease-out"
                style={{
                  transform: mounted ? "translate(14px, 14px)" : "translate(14px, 14px) scale(0.9)",
                  opacity: mounted ? 1 : 0,
                }}
                aria-hidden
              />
              {/* Layer 2: white spacer */}
              <div
                className="absolute inset-0 bg-white border-[2.5px] border-black transition-transform duration-500 ease-out"
                style={{
                  transform: mounted ? "translate(7px, 7px)" : "translate(7px, 7px) scale(0.95)",
                  opacity: mounted ? 1 : 0,
                }}
                aria-hidden
              />
              {/* Layer 1: photo (front) with hover effect */}
              <div className="relative border-[2.5px] border-black overflow-hidden aspect-[3/4] transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                <Image
                  src="/me/me1.jpg"
                  alt="Drew Sepeczi"
                  fill
                  className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                  priority
                />
                {/* Info strip with hover reveal */}
                <div className="absolute bottom-0 left-0 right-0 bg-black/88 px-4 py-3 border-t-[2.5px] border-accent transition-transform duration-300 group-hover:translate-y-0">
                  <p className="font-mono text-[8px] text-white/40 uppercase tracking-widest mb-0.5">Based in</p>
                  <p className="font-mono text-[11px] text-white font-bold tracking-wide">United States</p>
                </div>
              </div>

              {/* Corner accent squares with staggered rotation */}
              <motion.div
                className="absolute -top-3 -right-3 w-7 h-7 bg-accent border-[2.5px] border-black z-10 flex items-center justify-center"
                aria-hidden
                initial={{ rotate: 0 }}
                whileHover={{ rotate: 90 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-2 h-2 bg-white" />
              </motion.div>
              
              {/* Secondary accent square offset */}
              <motion.div
                className="absolute -bottom-2 -left-2 w-5 h-5 bg-accent-secondary border-[2px] border-black z-0"
                aria-hidden
                initial={{ scale: 0 }}
                animate={mounted ? { scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 1.5, ease: [0.16, 1, 0.3, 1] as const }}
              />
            </div>
          </motion.div>

          <div className="flex flex-col p-8 lg:p-12 xl:p-14">
            <div className="flex-1 divide-y-[2.5px] divide-black">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className="flex flex-col py-7 xl:py-8 group"
                  style={{
                    transition: `all 0.55s cubic-bezier(0.16,1,0.3,1) ${500 + i * 90}ms`,
                    opacity: mounted ? 1 : 0,
                    transform: mounted ? "translateX(0)" : "translateX(20px)",
                  }}
                >
                  {/* Accent tick — widens on hover */}
                  <div className="w-8 h-[3px] bg-accent mb-3.5 transition-all duration-350 group-hover:w-16" />
                  <span className="font-display font-black text-[clamp(2.5rem,4.5vw,3.75rem)] leading-none tracking-tight text-black">
                    {s.value}
                  </span>
                  <span className="font-mono text-[10px] text-black uppercase tracking-[0.22em] mt-2 font-bold">
                    {s.label}
                  </span>
                  <span className="font-mono text-[9px] text-zinc-400 uppercase tracking-widest mt-1">
                    {s.sub}
                  </span>
                </div>
              ))}
            </div>

            {/* Scroll indicator with animated line */}
            <div
              className="pt-8 border-t-[2.5px] border-black"
              style={{
                transition: "opacity 0.7s ease 720ms",
                opacity: mounted ? 1 : 0,
              }}
            >
              <div className="flex items-start gap-4">
                <div className="relative w-px h-14 bg-zinc-200 overflow-hidden flex-shrink-0 mt-0.5">
                  <div
                    className="absolute top-0 left-0 w-full bg-accent"
                    style={{
                      height: "35%",
                      animation: "scrollBar 2s ease-in-out infinite",
                    }}
                  />
                </div>
                <div className="space-y-0.5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-zinc-400">Scroll</p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-300">to explore</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b-[2.5px] border-black py-4 overflow-hidden bg-black relative">
        {/* Gradient fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black to-transparent z-10" />
        
        <div className="marquee-track flex gap-12 items-center whitespace-nowrap">
          {Array(4).fill(skills).flat().map((skill, i) => (
            <span key={i} className="flex items-center gap-12">
              <span className="font-mono text-[11px] text-white/50 uppercase tracking-widest">{skill}</span>
              <span className={i % 3 === 0 ? "text-accent text-xs" : i % 3 === 1 ? "text-accent-secondary text-xs" : "text-white/30 text-xs"}>◆</span>
            </span>
          ))}
        </div>
      </div>
    </>
  )
}