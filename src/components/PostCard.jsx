import { motion } from 'motion/react'
import { getPostImage } from '../data/postImages.js'
import { ArrowUpRight } from './Icons.jsx'

export default function PostCard({ post, index }) {
  const image = getPostImage(post.id)
  return (
    <motion.article className="post-card" initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .55, delay: (index % 3) * .07, ease: [.22, 1, .36, 1] }} whileHover={{ y: -8 }} layout>
      <div className="post-image-wrap"><img src={image} alt="" loading={index < 6 ? 'eager' : 'lazy'} onError={e => { e.currentTarget.style.opacity = '.15' }} /><span className="post-number">{String(post.id).padStart(2, '0')}</span></div>
      <div className="post-content"><span className="post-category">FIELD NOTES / {String((post.id % 5) + 1).padStart(2, '0')}</span><h3>{post.title}</h3><p>{post.body}</p><a href={`https://jsonplaceholder.typicode.com/posts/${post.id}`} target="_blank" rel="noreferrer" className="read-link">Read post <ArrowUpRight /></a></div>
    </motion.article>
  )
}