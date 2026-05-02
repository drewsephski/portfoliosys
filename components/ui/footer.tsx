"use client"

import Link from "next/link"
import { Mail, ArrowUp } from "lucide-react"

interface FooterProps {
  className?: string
}

export default function Footer({ className = "" }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className={`border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-black ${className}`}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left side - Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              © {new Date().getFullYear()} Drew Sepeczi
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              Building interactive experiences with modern web technologies
            </p>
          </div>

          {/* Center - Social links */}
          <div className="flex items-center gap-6">
            <Link
              href="https://github.com/drewsephski"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-500 hover:text-[#334cec] dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
            >
              <span className="text-sm font-medium">GitHub</span>
            </Link>
            <Link
              href="mailto:drewsepeczi@gmail.com"
              className="flex items-center gap-2 text-slate-500 hover:text-[#334cec] dark:text-slate-400 dark:hover:text-blue-400 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm font-medium">Email</span>
            </Link>
          </div>

          {/* Right side - Back to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-2 text-sm text-slate-500 hover:text-[#334cec] dark:text-slate-400 dark:hover:text-blue-400 transition-colors rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="font-medium">Top</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
