import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { MenuIcon, RefreshIcon } from './Icons.jsx'

export default function Navbar({ onRefresh, loading }) {
  const [open, setOpen] = useState(false)
  const links = [{ label: 'Discover', href: '#home' }, { label: 'All posts', href: '#posts' }, { label: 'About', href: '#about' }]
  return (
    <motion.header className="navbar" initial={{ y: -70, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .65, ease: [.22, 1, .36, 1] }}>
      <a className="brand" href="#home" aria-label="POSTORA home"><span className="brand-mark">P</span>POSTORA<span className="brand-period">.</span></a>
      <nav className="desktop-nav">{links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
      <div className="nav-actions">
        <button className="nav-refresh" onClick={onRefresh} disabled={loading}><RefreshIcon /> <span>{loading ? 'Loading' : 'Refresh'}</span></button>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setOpen(v => !v)}><MenuIcon open={open} /></button>
      </div>
      <AnimatePresence>
        {open && <motion.nav className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>{links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}</motion.nav>}
      </AnimatePresence>
    </motion.header>
  )
}