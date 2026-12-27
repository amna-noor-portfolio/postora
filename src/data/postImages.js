// Every post gets its own deterministic image seed, so image assignments do not repeat.
// The same post keeps the same image after refresh.
export function getPostImage(postId) {
  return `https://picsum.photos/seed/postora-${postId}/900/600`
}
