"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { FiMousePointer } from "react-icons/fi"
import { BouncyCardsFeatures } from "@/components/bouncy-card"
import { CustomKanban } from "@/components/custom-kanban"
import UILayoutsHero from "@/components/uilayouts"
import MouseImageTrail from "@/components/mouse-image-trail"
import Footer from "@/components/ui/footer"

export default function InteractivePortfolio() {
  return (
    <div className="min-h-screen bg-white dark:bg-black relative">
      {/* Consistent background pattern across all sections */}
      <div className="absolute inset-0 z-0 h-full w-full dark:bg-[radial-gradient(#1d1d1d_1px,transparent_1px)] bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-[size:16px_16px]"></div>
      <div className="absolute inset-0 z-0 h-full w-full bg-gradient-to-t from-white from-0% to-transparent to-60% dark:from-[#050505]"></div>

      {/* SVG blur texture effect from hero */}
      <div className="pointer-events-none absolute inset-0 flex w-full justify-end mask-[radial-gradient(transparent_5%,white)]">
        <svg
          width="1512"
          height="1714"
          viewBox="0 0 1512 1714"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute left-0 top-0 h-auto w-full lg:w-1/2"
        >
          <g clipPath="url(#clip0_143_13)">
            <g filter="url(#filter0_f_143_13)">
              <path
                d="M1045.18 982.551C1129.83 903.957 204.996 477.237 -235.529 294L-339.645 584.211C59.2367 752.376 960.521 1061.15 1045.18 982.551Z"
                fill="white"
                fillOpacity="0.15"
              ></path>
            </g>
          </g>
          <defs>
            <filter
              id="filter0_f_143_13"
              x="-595.645"
              y="38"
              width="1902.26"
              height="1213.13"
              filterUnits="userSpaceOnUse"
              colorInterpolationFilters="sRGB"
            >
              <feFlood floodOpacity="0" result="BackgroundImageFix"></feFlood>
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              ></feBlend>
              <feGaussianBlur
                stdDeviation="64"
                result="effect1_foregroundBlur_143_13"
              ></feGaussianBlur>
            </filter>
            <clipPath id="clip0_143_13">
              <rect width="1512" height="1714" fill="white"></rect>
            </clipPath>
          </defs>
        </svg>
      </div>

      {/* Back to home */}
      <div className="fixed top-4 left-4 z-50">
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white font-medium text-sm rounded-lg hover:bg-slate-700 transition-colors"
        >
          <ArrowUpRight className="w-4 h-4 rotate-[270deg]" />
          Back
        </Link>
      </div>

      {/* Hero */}
      <div className="relative z-10">
        <UILayoutsHero />
      </div>



      {/* Bouncy Cards Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <BouncyCardsFeatures />
      </motion.section>
      <div className="border-t border-slate-200" />

      {/* Mouse Image Trail Section */}
      <div className="relative z-10">
        <MouseImageTrail
          renderImageBuffer={50}
          rotationRange={25}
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
        >
          <section className="grid h-[50vh] w-full place-content-center bg-neutral-950">
            <p className="flex items-center gap-2 text-3xl font-bold uppercase text-white">
              <FiMousePointer />
              <span>Hover to explore projects</span>
            </p>
          </section>
        </MouseImageTrail>
      </div>

      {/* Divider */}
      <div className="border-t border-slate-200" />

      {/* Kanban Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <div className="h-[80vh]">
          <CustomKanban />
        </div>
      </motion.section>
      

      {/* Footer */}
      <Footer />
    </div>
  )
}
