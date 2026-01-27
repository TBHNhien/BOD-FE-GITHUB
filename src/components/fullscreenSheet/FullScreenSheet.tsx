'use client'

import { ReactNode, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface FullScreenSheetProps {
  open: boolean
  onClose: () => void
  children: ReactNode
}

export default function FullScreenSheet({ open, onClose, children }: FullScreenSheetProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflowX = 'hidden'
    } else {
      document.body.style.overflowX = ''
    }
    return () => {
      document.body.style.overflowX = ''
    }
  }, [open])
  return (
    <AnimatePresence>
      {open && (
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: 0 }}
        exit={{ x: '-100%' }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 bg-[#ECE4DB] z-[9999] overflow-y-auto overflow-x-hidden"
      >
        <div className="w-full max-w-screen overflow-hidden">
          {children}
        </div>
      </motion.div>
      )}
    </AnimatePresence>
  )
}
