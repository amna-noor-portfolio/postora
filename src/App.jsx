import { useCallback, useEffect, useState } from 'react'
import { motion } from 'motion/react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import PostsList from './components/PostsList.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchPosts = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts')
      if (!response.ok) throw new Error(`Request failed (${response.status})`)
      const data = await response.json()
      const uniquePosts = Array.from(new Map(data.map(post => [post.id, post])).values())
      setPosts(uniquePosts)
    } catch (err) {
      setError(err.message || 'Please check your internet connection.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchPosts() }, [fetchPosts])

  return <div className="app-shell"><Navbar onRefresh={fetchPosts} loading={loading} /><main><Hero total={posts.length || 100} /><motion.div className="ticker" aria-hidden="true" animate={{ x: ['0%', '-30%'] }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}><span>GOOD IDEAS TRAVEL</span><i>✳</i><span>STAY CURIOUS</span><i>✳</i><span>GOOD IDEAS TRAVEL</span><i>✳</i><span>STAY CURIOUS</span><i>✳</i></motion.div><PostsList posts={posts} loading={loading} error={error} onRefresh={fetchPosts} /></main><Footer /></div>
}