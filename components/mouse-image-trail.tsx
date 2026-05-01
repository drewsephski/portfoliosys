"use client"

import { useAnimate } from "framer-motion"
import React, { MouseEventHandler, ReactNode, useRef } from "react"
import { FiMousePointer } from "react-icons/fi"

export const Example = () => {
  return (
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
      ]}
    >
      <section className="grid h-[50vh] w-full place-content-center bg-neutral-950">
        <p className="flex items-center gap-2 text-3xl font-bold uppercase text-white">
          <FiMousePointer />
          <span>Hover to explore projects</span>
        </p>
      </section>
    </MouseImageTrail>
  )
}

const MouseImageTrail = ({
  children,
  // List of image sources
  images,
  // Will render a new image every X pixels between mouse moves
  renderImageBuffer,
  // images will be rotated at a random number between zero and rotationRange,
  // alternating between a positive and negative rotation
  rotationRange,
}: {
  children: ReactNode
  images: string[]
  renderImageBuffer: number
  rotationRange: number
}) => {
  const [scope, animate] = useAnimate()

  const lastRenderPosition = useRef({ x: 0, y: 0 })
  const imageRenderCount = useRef(0)

  const handleMouseMove: MouseEventHandler<HTMLDivElement> = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const distance = calculateDistance(
      x,
      y,
      lastRenderPosition.current.x,
      lastRenderPosition.current.y
    )

    if (distance >= renderImageBuffer) {
      lastRenderPosition.current.x = x
      lastRenderPosition.current.y = y

      renderNextImage()
    }
  }

  const calculateDistance = (
    x1: number,
    y1: number,
    x2: number,
    y2: number
  ) => {
    const deltaX = x2 - x1
    const deltaY = y2 - y1

    // Using the Pythagorean theorem to calculate the distance
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)

    return distance
  }

  const renderNextImage = () => {
    const imageIndex = imageRenderCount.current % images.length
    const selector = `[data-mouse-move-index="${imageIndex}"]`

    const el = document.querySelector(selector) as HTMLElement

    el.style.top = `${lastRenderPosition.current.y}px`
    el.style.left = `${lastRenderPosition.current.x}px`
    el.style.zIndex = imageRenderCount.current.toString()

    const rotation = Math.random() * rotationRange

    animate(
      selector,
      {
        opacity: [0, 1],
        transform: [
          `translate(-50%, -25%) scale(0.5) ${
            imageIndex % 2
              ? `rotate(${rotation}deg)`
              : `rotate(-${rotation}deg)`
          }`,
          `translate(-50%, -50%) scale(1) ${
            imageIndex % 2
              ? `rotate(-${rotation}deg)`
              : `rotate(${rotation}deg)`
          }`,
        ],
      },
      { type: "spring", damping: 15, stiffness: 200 }
    )

    animate(
      selector,
      {
        opacity: [1, 0],
      },
      { ease: "linear", duration: 0.5, delay: 5 }
    )

    imageRenderCount.current = imageRenderCount.current + 1
  }

  return (
    <div
      ref={scope}
      className="relative overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {children}

      {images.map((img, index) => (
        <img
          className="pointer-events-none absolute left-0 top-0 h-48 w-auto rounded-xl border-2 border-neutral-700 bg-neutral-900 object-cover opacity-0"
          src={img}
          alt={`Mouse move image ${index}`}
          key={index}
          data-mouse-move-index={index}
        />
      ))}
    </div>
  )
}

export default MouseImageTrail
