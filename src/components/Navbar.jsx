import { COLORS } from '../constants'
import { ArcadeButton } from './ui'
import ncsLogo from '../assets/ncs-logo.png'

const NAV_ITEMS = [
  { id: 'clues',       label: 'CASE FILES', icon: '📁' },
  { id: 'leaderboard', label: 'BOARD',      icon: '🏆' },
]

export default function Navbar({ page, setPage, user, logout }) {
  return (
    <nav
      style={{
        background: 'rgba(8, 8, 15, 0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: `2px solid ${COLORS.accent}`,
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 64,
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: `0 2px 20px ${COLORS.accent}22`,
      }}
    >
      {/* Left: SHERLOCKED wordmark */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 18 }}>🔍</span>
        <span
          style={{
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 10,
            color: COLORS.accent,
            letterSpacing: 1,
          }}
        >
          SHERLOCKED
        </span>
      </div>

      {/* Center: Nav links */}
      <div style={{ display: 'flex', gap: 4 }}>
        {NAV_ITEMS.map((n) => (
          <button
            key={n.id}
            onClick={() => setPage(n.id)}
            style={{
              background: page === n.id ? `${COLORS.accent}22` : 'transparent',
              color: page === n.id ? COLORS.accent : COLORS.muted,
              border:
                page === n.id
                  ? `1px solid ${COLORS.accent}44`
                  : '1px solid transparent',
              fontFamily: "'Press Start 2P', monospace",
              fontSize: 7,
              padding: '8px 12px',
              cursor: 'pointer',
              letterSpacing: 1,
              transition: 'all 0.12s',
            }}
          >
            {n.icon} {n.label}
          </button>
        ))}
      </div>

      {/* Right: user + logout + NCS logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <span
          style={{
            fontFamily: 'monospace',
            fontSize: 11,
            color: COLORS.textDim,
          }}
        >
          {user?.email?.split('@')[0]}
        </span>
        <ArcadeButton onClick={logout} variant="secondary" small>
          EXIT
        </ArcadeButton>

        {/* NCS Logo divider + image */}
        <div
          style={{
            width: 1,
            height: 36,
            background: COLORS.border,
            marginLeft: 4,
          }}
        />
        <img
          src={ncsLogo}
          alt="NCS – Nibble Computer Society"
          style={{
            height: 38,
            width: 'auto',
            objectFit: 'contain',
            filter: 'brightness(0) invert(1)',
            opacity: 0.85,
          }}
        />
      </div>
    </nav>
  )
}
