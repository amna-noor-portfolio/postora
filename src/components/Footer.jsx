import { motion } from 'motion/react'
export default function Footer() {
  return <motion.footer className="footer" id="about" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}><div><a className="brand footer-brand" href="#home"><span className="brand-mark">P</span>POSTORA<span className="brand-period">.</span></a><p>Curiosity looks good on you.</p></div><div className="footer-right"><span>MADE FOR THE CURIOUS</span><a href="#home">Back to top ↑</a><small>© {new Date().getFullYear()} POSTORA. All stories via JSONPlaceholder.</small></div></motion.footer>
}