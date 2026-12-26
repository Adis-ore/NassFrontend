// A blog post's cover picture (uploaded in the admin as the post's "Cover image"). Posts without
// one, or whose picture fails to load, keep the soft placeholder.
import { useState } from 'react'
import { RiArticleLine } from 'react-icons/ri'

export default function PostCover({ post, className = 'h-44', iconClass = 'w-12 h-12', fit = 'object-cover' }) {
  const [failed, setFailed] = useState(false)

  return (
    <div className={`relative overflow-hidden shrink-0 bg-gradient-to-br from-surface to-card ${className}`}>
      {post.cover && !failed ? (
        <img
          src={post.cover}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className={`absolute inset-0 w-full h-full ${fit} transition-transform duration-500 group-hover:scale-[1.03]`}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <RiArticleLine className={`text-primary/20 ${iconClass}`} />
        </div>
      )}
    </div>
  )
}
