"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { FiMousePointer } from "react-icons/fi"
import MouseImageTrail from "@/components/mouse-image-trail";

// SVGL-style icons
const ArrowIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    style={style}
  >
    <path d="M7 17L17 7" />
    <path d="M7 7h10v10" />
  </svg>
)

const GitHubIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

const portfolios = [
  {
    id: "classic",
    title: "Classic",
    description: "Editorial layouts, sharp contrasts, and typographic hierarchy in monochrome.",
    href: "/portfolio/classic",
    accent: "#c45c26",
  },
  {
    id: "interactive",
    title: "Interactive",
    description: "Playful interfaces with bouncy cards, kanban boards, and cursor-driven reveals.",
    href: "/portfolio/interactive",
    accent: "#5a6b5c",
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#f5f2ed] text-[#1a1a1a] flex flex-col overflow-hidden overscroll-y-none touch-none" style={{ overscrollBehavior: 'none', touchAction: 'none' }}>
      <main className="flex-1 max-w-5xl w-full mx-auto px-8 py-16 flex flex-col justify-center">
        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display font-black text-6xl md:text-8xl uppercase tracking-tight mb-6"
        >
          Drew <span className="text-[#c45c26]">Sepeczi</span>
        </motion.h1>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg text-[#5a5248] max-w-xl mb-16"
        >
          Full-stack developer building digital products.
        </motion.p>

        {/* Portfolio Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-2 gap-4"
        >
          {portfolios.map((portfolio) => (
            <Link
              key={portfolio.id}
              href={portfolio.href}
              className="group p-6 bg-white border-2 border-[#d4cec4] hover:border-[#c45c26] transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <h2 className="font-display font-bold text-xl">{portfolio.title}</h2>
                <ArrowIcon
                  className="w-5 h-5 text-[#c45c26] transition-all duration-500 ease-out-quart group-hover:translate-x-3 group-hover:-translate-y-3 group-hover:scale-125"
                />
              </div>
              <p className="text-sm text-[#5a5248]">{portfolio.description}</p>
            </Link>
          ))}
        </motion.div>

        <div className="mt-12">
          <MouseImageTrail 
            images={[
              "/projects/andrewsautomations.png",
              "/projects/astra.png",
              "/projects/bento.png",
              "/projects/clean-fluid.png",
              "/projects/cypher.png",
              "/projects/ez.png",
              "/projects/getcracked.png",
              "/projects/homeowner.png",
              "/projects/linkify.png",
              "/projects/neon-genz.png",
              "/projects/phoenixdesign.png",
              "/projects/recruit-box.png",
              "/projects/red-noir.png",
              "/projects/roastmyui.png",
              "/projects/shipspree-dark.png",
              "/projects/shipspree-light.png",
              "/projects/slot-flow.png",
              "/projects/slotflow.png",
              "/projects/ufc.png",
              "/projects/voxflow.png",
              "/projects/promptsh.png",
              "/projects/betterauth.png",
              "/projects/aisdk.png",
            ]}
            renderImageBuffer={125}
            rotationRange={22}
          >
            <section className="grid h-[30vh] w-full place-content-center bg-transparent">
              <p className="flex items-center gap-2 text-2xl font-bold uppercase">
                <FiMousePointer />
                <span>Hover to explore projects</span>
              </p>
            </section>
          </MouseImageTrail>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full px-8 py-6 border-t border-[#d4cec4]">
        <div className="max-w-5xl mx-auto w-full flex items-center justify-between">
          <p className="text-xs text-[#8b7355]">© {new Date().getFullYear()}</p>
          <div className="flex items-center gap-6">
            <a 
              href="https://github.com/drewsephski" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1a1a1a] hover:text-[#c45c26] transition-colors"
              aria-label="GitHub"
            >
              <GitHubIcon className="w-5 h-5" />
            </a>
            <a 
              href="mailto:drewsepeczi@gmail.com" 
              className="text-xs text-[#c45c26] hover:underline"
            >
              drewsepeczi@gmail.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}