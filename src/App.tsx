import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './App.css'
import { startMicroApps } from './micro-apps'

const apps = [
  { href: '/admin', label: 'Admin' },
  { href: '/portal', label: 'Portal' },
]

function Home() {
  return (
    <div className="empty-state">
      <h1>Choose an app</h1>
      <p>Select Admin or Portal to load the registered qiankun sub app.</p>
    </div>
  )
}

function Shell({ isHome }: { isHome: boolean }) {
  return (
    <main className="shell">
      <aside className="sidebar" aria-label="Application navigation">
        <Link className="brand" to="/">
          Victz
        </Link>
        <nav className="app-nav">
          {apps.map((app) => (
            <Link key={app.href} to={app.href}>
              {app.label}
            </Link>
          ))}
        </nav>
      </aside>

      <section className="workspace">
        {isHome ? <Home /> : null}
        <div id="micro-app-container" className="micro-app-container" />
      </section>
    </main>
  )
}

function App() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    startMicroApps()
  }, [])

  return (
    <Shell isHome={isHome} />
  )
}

export default App
