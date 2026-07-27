import Header from './components/Header'
import Stories from './components/Stories'
import Feed from './components/Feed'
import Sidebar from './components/Sidebar'
import { posts, stories } from './data/posts'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <div className="main-content">
          <Stories stories={stories} />
          <Feed posts={posts} />
        </div>
        <Sidebar />
      </main>
    </div>
  )
}

export default App
