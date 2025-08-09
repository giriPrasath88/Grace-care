"use client"

import { forwardRef } from "react"
import { motion, type HTMLMotionProps, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"
import type { JSX } from "react/jsx-runtime"

type RevealProps = HTMLMotionProps<"div"> & {
  as?: keyof JSX.IntrinsicElements
  delay?: number
}

export const Reveal = forwardRef<HTMLDivElement, RevealProps>(function Reveal(
  { className, children, delay = 0, ...rest },
  ref,
) {
  const reduce = useReducedMotion()

  const variants = reduce
    ? {
        hidden: { opacity: 0 },
        show: (d = 0) => ({ opacity: 1, transition: { delay: d, duration: 0.3 } }),
      }
    : {
        hidden: { opacity: 0, y: 24, filter: "blur(8px)" },
        show: (d = 0) => ({
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { delay: d, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
        }),
      }

  return (
    <motion.div
      ref={ref}
      className={cn(className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={variants}
      custom={delay}
      {...rest}
    >
      {children}
    </motion.div>
  )
})
