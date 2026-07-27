import { useRef, useState } from 'react'
import HeartIcon from './HeartIcon'

const CURRENT_USER = 'my_instagram'
const PREVIEW_COUNT = 2

function Post({ post }) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [comments, setComments] = useState(post.initialComments)
  const [showAllComments, setShowAllComments] = useState(false)
  const [newComment, setNewComment] = useState('')
  const commentInputRef = useRef(null)

  const likeCount = liked ? post.likes + 1 : post.likes
  const hasHiddenComments = comments.length > PREVIEW_COUNT && !showAllComments
  const visibleComments = showAllComments
    ? comments
    : comments.slice(0, PREVIEW_COUNT)

  const focusCommentInput = () => {
    commentInputRef.current?.focus()
  }

  const handleSubmitComment = (e) => {
    e.preventDefault()
    const text = newComment.trim()
    if (!text) return

    setComments((prev) => [
      ...prev,
      {
        id: `new-${Date.now()}`,
        username: CURRENT_USER,
        text,
      },
    ])
    setNewComment('')
    setShowAllComments(true)
  }

  return (
    <article className="post">
      <header className="post-header">
        <div className="post-user">
          <img src={post.profileImage} alt={post.username} className="post-avatar" />
          <div className="post-user-info">
            <strong>{post.username}</strong>
            <span>{post.timeAgo}</span>
          </div>
        </div>
        <button type="button" className="post-more" aria-label="더보기">
          ···
        </button>
      </header>

      <div className="post-image-wrap">
        <img src={post.image} alt={`${post.username}의 게시물`} className="post-image" />
      </div>

      <div className="post-actions">
        <div className="post-actions-left">
          <button
            type="button"
            className={`action-btn like-btn ${liked ? 'liked' : ''}`}
            aria-label="좋아요"
            onClick={() => setLiked(!liked)}
          >
            <HeartIcon liked={liked} className="heart-icon" />
          </button>
          <button
            type="button"
            className="action-btn"
            aria-label="댓글"
            onClick={focusCommentInput}
          >
            <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
              <path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </button>
          <button type="button" className="action-btn" aria-label="공유">
            <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
              <line fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" x1="22" x2="9.218" y1="3" y2="10.083" />
              <polygon fill="none" points="11.698 20.334 22 3 2 3 9.218 10.084 11.698 20.334" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </button>
        </div>
        <button
          type="button"
          className={`action-btn ${saved ? 'saved' : ''}`}
          aria-label="저장"
          onClick={() => setSaved(!saved)}
        >
          {saved ? (
            <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
              <path d="M20 22a.999.999 0 0 1-.687-.273l-7.313-6.87-7.313 6.871A1 1 0 0 1 3 22V5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v17Z" />
            </svg>
          ) : (
            <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
              <polygon fill="none" points="20 21 12 13.44 4 21 4 3 20 3 20 21" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          )}
        </button>
      </div>

      <div className="post-likes">좋아요 {likeCount.toLocaleString()}개</div>

      <div className="post-caption">
        <strong>{post.username}</strong> {post.caption}
      </div>

      {comments.length > 0 && (
        <div className="post-comments">
          {hasHiddenComments && (
            <button
              type="button"
              className="post-comments-link"
              onClick={() => setShowAllComments(true)}
            >
              댓글 {comments.length}개 모두 보기
            </button>
          )}

          {visibleComments.map((comment) => (
            <p key={comment.id} className="post-comment">
              <strong>{comment.username}</strong> {comment.text}
            </p>
          ))}

          {showAllComments && comments.length > PREVIEW_COUNT && (
            <button
              type="button"
              className="post-comments-link collapse"
              onClick={() => setShowAllComments(false)}
            >
              댓글 접기
            </button>
          )}
        </div>
      )}

      <form className="post-comment-form" onSubmit={handleSubmitComment}>
        <input
          ref={commentInputRef}
          type="text"
          placeholder="댓글 달기..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        />
        <button type="submit" disabled={!newComment.trim()} className={newComment.trim() ? 'active' : ''}>
          게시
        </button>
      </form>
    </article>
  )
}

export default Post
