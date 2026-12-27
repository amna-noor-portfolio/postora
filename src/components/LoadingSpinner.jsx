import { motion } from 'motion/react'
export default function LoadingSpinner() {
  return <div className="loading-state"><motion.div className="loader-ring" animate={{ rotate: 360 }} transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }} /><p>Gathering stories for you...</p></div>
}