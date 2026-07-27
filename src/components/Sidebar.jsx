function Sidebar() {
  const suggestions = [
    { username: 'design_studio', profile: 'man.png', reason: '회원님을 위한 추천' },
    { username: 'music_note', profile: 'woman.png', reason: '회원님을 위한 추천' },
    { username: 'art_gallery', profile: 'man.png', reason: 'travel_lover님 외 2명이 팔로우' },
    { username: 'book_club', profile: 'woman.png', reason: 'photo_daily님 외 1명이 팔로우' },
    { username: 'fit_life', profile: 'man.png', reason: '회원님을 위한 추천' },
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-profile">
        <img src="/images/woman.png" alt="내 프로필" />
        <div>
          <strong>my_instagram</strong>
          <span>김인스타</span>
        </div>
        <button type="button">전환</button>
      </div>

      <div className="sidebar-section">
        <div className="sidebar-section-header">
          <span>회원님을 위한 추천</span>
          <button type="button">모두 보기</button>
        </div>
        <ul className="suggestions">
          {suggestions.map((item) => (
            <li key={item.username}>
              <img src={`/images/${item.profile}`} alt={item.username} />
              <div>
                <strong>{item.username}</strong>
                <span>{item.reason}</span>
              </div>
              <button type="button">팔로우</button>
            </li>
          ))}
        </ul>
      </div>

      <footer className="sidebar-footer">
        <p>소개 · 도움말 · 홍보 센터 · API · 채용 정보 · 개인정보처리방침 · 약관 · 위치 · 언어</p>
        <p>© 2026 INSTAGRAM FROM META</p>
      </footer>
    </aside>
  )
}

export default Sidebar
