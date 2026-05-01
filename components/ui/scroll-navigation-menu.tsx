"use client"

import * as React from "react"
import { useState } from "react"
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion"
import { Menu, X } from "lucide-react"
import Link from "next/link"

interface MenuItem {
  id: number
  title: string
  url: string
  icon: React.ReactNode
}

interface ScrollNavbarProps {
  menuItems?: MenuItem[]
  className?: string
}

const defaultMenuItems: MenuItem[] = [
  {
    id: 1,
    title: "WORK",
    url: "#bento-work",
    icon: null
  },
  {
    id: 2,
    title: "ABOUT",
    url: "#about",
    icon: null
  },
  {
    id: 3,
    title: "CONTACT",
    url: "#contact",
    icon: null
  }
]

export const ScrollNavigationMenu: React.FC<ScrollNavbarProps> = ({ 
  menuItems = defaultMenuItems,
  className = ""
}) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>("")
  const [hoveredItem, setHoveredItem] = useState<number | null>(null)
  const [isVisible, setIsVisible] = useState(false)
  
  const { scrollY } = useScroll()

  // Use requestAnimationFrame to avoid synchronous setState in render
  React.useLayoutEffect(() => {
    const rafId = requestAnimationFrame(() => setIsVisible(true))
    return () => cancelAnimationFrame(rafId)
  }, [])

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 100)
  })

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const handleItemClick = (url: string) => {
    if (url.startsWith('#')) {
      setActiveSection(url)
    }
  }

  return (
    <>
      {/* Static Navbar - appears below ticker, not fixed until scrolled */}
      <motion.nav
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : -10 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className={`relative z-40 border-b-[2.5px] border-black bg-background ${className}`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-16 mt-6">
            {/* Logo */}
            <motion.div
              className="flex-shrink-0"
              whileHover={{ x: 2 }}
              transition={{ duration: 0.15 }}
            >
              <Link 
                href="/" 
                className="text-[20px] font-bold tracking-tight text-foreground leading-none uppercase"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                DREW
              </Link>
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="flex items-center gap-1">
                {menuItems.map((item) => (
                  <motion.div
                    key={item.id}
                    className="relative"
                    onMouseEnter={() => setHoveredItem(item.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                  >
                    <Link
                      href={item.url}
                      onClick={() => handleItemClick(item.url)}
                      className={`relative px-4 py-2 text-[10px] font-bold tracking-[0.22em] uppercase transition-all duration-150 ${
                        activeSection === item.url || hoveredItem === item.id
                          ? 'text-accent bg-accent/5 border-[2px] border-accent' 
                          : 'text-foreground border-[2px] border-transparent hover:border-black'
                      }`}
                    >
                      {item.title}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <motion.button
                onClick={toggleMenu}
                className="relative p-2.5 border-[2.5px] border-black bg-black text-white shadow-[3px_3px_0px_0px_#ffffff] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#ffffff] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all duration-100"
                whileTap={{ scale: 0.98 }}
              >
                <Menu className="w-5 h-5" strokeWidth={2} />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Floating Hamburger - appears after scrolling past hero */}
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.9 }}
        animate={{
          opacity: isScrolled ? 1 : 0,
          y: isScrolled ? 0 : -20,
          scale: isScrolled ? 1 : 0.9,
          pointerEvents: isScrolled ? 'auto' : 'none'
        }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-10 right-5 z-50"
      >
        <motion.button
          onClick={toggleMenu}
          className="w-11 h-11 bg-black border-[2.5px] border-black text-white flex items-center justify-center shadow-[3px_3px_0px_0px_#e8321a] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#e8321a] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all duration-100"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          <Menu className="w-4 h-4" strokeWidth={2.5} />
        </motion.button>
      </motion.div>

      {/* Floating Menu */}
      <AnimatePresence mode="wait">
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/80 z-40"
              onClick={toggleMenu}
            />

            {/* Menu Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md px-6"
            >
              <div className="relative bg-black border-[2.5px] border-white p-8 shadow-[8px_8px_0px_0px_#ffffff]">
                {/* Decorative corner accent */}
                <div className="absolute -top-3 -left-3 w-6 h-6 bg-accent border-[2.5px] border-white" aria-hidden />
                
                {/* Close Button */}
                <motion.button
                  onClick={toggleMenu}
                  className="absolute top-4 right-4 p-2 border-[2px] border-white bg-black text-white shadow-[2px_2px_0px_0px_#ffffff] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[1px_1px_0px_0px_#ffffff] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all duration-100"
                  whileHover={{ rotate: 90 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="w-4 h-4" strokeWidth={2.5} />
                </motion.button>

                {/* Menu Items */}
                <div className="space-y-2 mt-6">
                  {menuItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ 
                        duration: 0.2, 
                        ease: [0.16, 1, 0.3, 1],
                        delay: index * 0.04 
                      }}
                    >
                      <Link
                        href={item.url}
                        onClick={() => {
                          handleItemClick(item.url)
                          toggleMenu()
                        }}
                        className={`block py-3 px-4 text-[11px] font-bold tracking-[0.2em] uppercase border-[2px] transition-all duration-150 ${
                          activeSection === item.url 
                            ? 'bg-accent text-white border-accent shadow-[3px_3px_0px_0px_#ffffff]' 
                            : 'bg-black text-white border-white hover:border-accent hover:text-accent hover:translate-x-[2px] hover:shadow-[2px_2px_0px_0px_#ffffff]'
                        }`}
                      >
                        {item.title}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Bottom accent line */}
                <div className="mt-8 flex gap-2">
                  <div className="h-[3px] bg-accent flex-1" />
                  <div className="h-[3px] bg-white w-8" />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
