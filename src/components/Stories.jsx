function Stories({ stories }) {
  return (
    <section className="stories">
      <div className="stories-scroll">
        {stories.map((story) => (
          <div key={story.username} className="story-item">
            <div className={`story-ring ${story.isOwn ? 'own' : ''}`}>
              <div className="story-avatar-wrap">
                <img src={`/images/${story.profile}`} alt={story.username} />
              </div>
            </div>
            <span className="story-username">
              {story.isOwn ? '내 스토리' : story.username.slice(0, 10)}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stories
