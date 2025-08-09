"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"

export function RouteProgress() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)
  const [progress, setProgress] = useState(0)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    // start
    setVisible(true)
    setProgress(0.1)
    timerRef.current = window.setTimeout(() => setProgress(0.55), 120)
    const t2 = window.setTimeout(() => setProgress(0.9), 260)

    // complete a beat later
    const done = window.setTimeout(() => {
      setProgress(1)
      const hide = window.setTimeout(() => {
        setVisible(false)
        setProgress(0)
      }, 200)
      return () => window.clearTimeout(hide)
    }, 520)

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
      window.clearTimeout(t2)
      window.clearTimeout(done)
    }
  }, [pathname])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="route-progress"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-none fixed inset-x-0 top-0 z-[60]"
        >
          <motion.div
            style={{ scaleX: progress }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progress }}
            transition={{ ease: "easeOut", duration: 0.25 }}
            className="origin-left h-1 bg-gradient-to-r from-purple-500 via-fuchsia-500 to-emerald-500"
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
