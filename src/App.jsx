import { useState } from 'react'
import { COLORS } from './constants'
import useToken from './hooks/useToken'
import { Scanline } from './components/ui'
import Navbar from './components/Navbar'
import AuthPage from './pages/AuthPage'
import CluesPage from './pages/CluesPage'
import LeaderboardPage from './pages/LeaderboardPage'

export default function App() {
  const { token, user, setToken, logout } = useToken()
  const [page, setPage] = useState('clues')

  if (!token) {
    return <AuthPage setToken={setToken} />
  }

  return (
    <div
      style={{
        minHeight:  '100vh',
        height:     '100vh',
        overflow:   'hidden',
        background: COLORS.bg,
        color:      COLORS.text,
        position:   'relative',
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap"
        rel="stylesheet"
      />

      {/* Background layers: silhouette (z0) + canvas (z1) + scanlines (z2) */}
      <Scanline />

      {/* UI content above all background layers */}
      <div style={{ position: 'relative', zIndex: 10, height: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar page={page} setPage={setPage} user={user} logout={logout} />
        <div style={{ flex: 1, overflow: 'hidden' }}>
          {page === 'clues'       && <CluesPage token={token} />}
          {page === 'leaderboard' && <LeaderboardPage />}
        </div>
      </div>
    </div>
  )
}
