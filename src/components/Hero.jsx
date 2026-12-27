import { motion } from 'motion/react'
import { ArrowUpRight } from './Icons.jsx'

const words = ['Ideas', 'worth', 'sharing.']
export default function Hero({ total }) {
  return (
    <section className="hero" id="home">
      <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
      <div className="hero-copy">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .2 }}>A CURATED SPACE FOR CURIOSITY</motion.p>
        <h1>{words.map((word, i) => <motion.span key={word} className="hero-word" initial={{ opacity: 0, y: 75, rotateX: -35 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} transition={{ delay: .28 + i * .13, duration: .8, ease: [.22, 1, .36, 1] }}>{word}{i === 2 ? '' : ' '}</motion.span>)}</h1>
        <motion.p className="hero-description" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .75, duration: .7 }}>A living collection of perspectives, discoveries and everyday inspiration. Explore stories from every corner of the feed.</motion.p>
        <motion.a className="hero-link" href="#posts" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>Explore the collection <ArrowUpRight /></motion.a>
        <motion.div className="hero-stat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}><strong>{total || '100'}</strong><span>stories to discover</span></motion.div>
      </div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: .88, rotate: 4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: .35, duration: 1, ease: [.22, 1, .36, 1] }}>
        <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=88" alt="Sunlit creative workspace" />
        <motion.div className="visual-note" animate={{ y: [0, -9, 0], rotate: [0, 1.2, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}><span>THE DAILY EDIT</span><b>Read. Reflect. Repeat.</b></motion.div>
      </motion.div>
    </section>
  )
}