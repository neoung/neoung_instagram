import HeartIcon from './HeartIcon'

function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-left">
          <h1 className="logo">Instagram</h1>
        </div>

        <div className="search-box">
          <svg
            aria-label="검색"
            className="search-icon"
            fill="currentColor"
            height="16"
            viewBox="0 0 24 24"
            width="16"
          >
            <path d="M19 10.5A8.5 8.5 0 1 1 10.5 2a8.5 8.5 0 0 1 8.5 8.5Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="16.511" x2="22" y1="16.511" y2="22" />
          </svg>
          <input type="text" placeholder="검색" readOnly />
        </div>

        <nav className="header-nav">
          <button type="button" aria-label="홈" className="nav-btn active">
            <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
              <path d="M9.005 16.545a2.997 2.997 0 0 1 2.997-2.997A2.997 2.997 0 0 1 15 16.545V21h7V11.543L12 4 2 11.543V21h7.005Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </button>
          <button type="button" aria-label="메시지" className="nav-btn">
            <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
              <path d="M12.003 2.001a9.705 9.705 0 1 1 0 19.4 10.876 10.876 0 0 1-2.895-.384.798.798 0 0 0-.533.04l-1.984.876a.801.801 0 0 1-1.123-.708l-.054-1.78a.806.806 0 0 0-.27-.569 9.49 9.49 0 0 1-3.14-7.175 9.65 9.65 0 0 1 10-9.7Z" fill="none" stroke="currentColor" strokeMiterlimit="10" strokeWidth="1.739" />
            </svg>
          </button>
          <button type="button" aria-label="새 게시물" className="nav-btn">
            <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
              <path d="M2 12v3.45c0 2.849.698 4.005 1.606 4.944.94.909 2.098 1.608 4.947 1.608h6.896c2.849 0 4.006-.699 4.947-1.608.909-.939 1.606-2.095 1.606-4.944V12c0-2.849-.698-4.006-1.606-4.944C19.454 5.148 18.296 4.45 15.447 4.45H8.551c-2.848 0-4.006.699-4.947 1.608C2.698 7.995 2 9.15 2 12Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="6.545" x2="17.455" y1="12.001" y2="12.001" />
              <line fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" x1="12.003" x2="12.003" y1="6.545" y2="17.455" />
            </svg>
          </button>
          <button type="button" aria-label="탐색" className="nav-btn">
            <svg fill="currentColor" height="24" viewBox="0 0 24 24" width="24">
              <polygon fill="none" points="13.941 13.953 7.581 16.424 10.052 10.056 16.412 7.585 13.941 13.953" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              <polygon fill="none" points="10.06 10.056 13.949 13.945 7.581 16.424 10.06 10.056" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
              <circle cx="12.017" cy="11.987" fill="none" r="9.687" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </button>
          <button type="button" aria-label="좋아요" className="nav-btn">
            <HeartIcon />
          </button>
          <button type="button" aria-label="프로필" className="nav-btn profile-btn">
            <img src="/images/woman.png" alt="프로필" />
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Header
