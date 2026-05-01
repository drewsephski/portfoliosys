import Link from "next/link"
import React from "react"

// ─── 3D Brutalist Button ──────────────────────────────────────────────────────
// The shadow physically collapses on hover → press, giving tactile depth
function BrutalButton({
  children,
  onClick,
  variant = "primary",
  href,
  external = true,
  className = "",
}: {
  children:  React.ReactNode
  onClick?:  () => void
  variant?:  "primary" | "outline"
  href?:     string
  external?: boolean
  className?: string
}) {
  const shared = [
    "relative inline-flex items-center gap-2.5 rounded-none border-[2.5px] border-black",
    "font-mono text-[11px] uppercase tracking-[0.18em] font-bold leading-none",
    "transition-all duration-100 ease-linear cursor-pointer select-none overflow-hidden",
    // hover → shift 2px into shadow
    "hover:translate-x-[2px] hover:translate-y-[2px]",
    // active → fully collapse
    "active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
    variant === "primary"
      ? "bg-accent text-white shadow-[4px_4px_0px_0px_#0a0a0a] hover:shadow-[2px_2px_0px_0px_#0a0a0a]"
      : "bg-white  text-black shadow-[4px_4px_0px_0px_#0a0a0a] hover:shadow-[2px_2px_0px_0px_#0a0a0a]",
    className,
  ].join(" ")

  const content = (
    <>
      {/* Hover shine effect */}
      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500 ease-out pointer-events-none" />
      <span className="relative z-10 flex items-center gap-2.5">{children}</span>
    </>
  )

  if (href) {
    return (
      <Link href={href} target={external ? "_blank" : undefined} className={`${shared} group`}>
        {content}
      </Link>
    )
  }
  return (
    <button onClick={onClick} className={`${shared} group`}>
      {content}
    </button>
  )
}

export { BrutalButton }
