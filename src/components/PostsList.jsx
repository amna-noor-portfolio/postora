import { motion } from 'motion/react'
import PostCard from './PostCard.jsx'
import LoadingSpinner from './LoadingSpinner.jsx'
import { RefreshIcon } from './Icons.jsx'

export default function PostsList({ posts, loading, error, onRefresh }) {
  return (
    <section className="posts-section" id="posts">
      <div className="section-heading"><div><p className="eyebrow">THE COLLECTION</p><h2>Latest <em>stories</em></h2><p className="section-subtitle">A hundred ideas, perspectives and little discoveries.</p></div><button className="refresh-button" onClick={onRefresh} disabled={loading}><RefreshIcon /> Refresh posts</button></div>
      {loading && posts.length === 0 ? <LoadingSpinner /> : error ? <div className="error-state"><h3>We couldn't load the stories.</h3><p>{error}</p><button className="refresh-button" onClick={onRefresh}>Try again</button></div> : <motion.div className="posts-grid" layout>{posts.map((post, index) => <PostCard key={post.id} post={post} index={index} />)}</motion.div>}
      {loading && posts.length > 0 && <p className="refreshing-note">Updating the collection…</p>}
    </section>
  )
}