import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

interface HeaderProps {
  onLogoClick?: () => void
}

const Header: React.FC<HeaderProps> = ({ onLogoClick }) => {
  const { isAuthenticated, user, logout } = useAuth()
  const [showUserMenu, setShowUserMenu] = useState(false)
  const navigate = useNavigate()

  const handleSignInClick = () => {
    navigate('/login')
  }

  const handleLogoClick = () => {
    navigate('/')
    if (onLogoClick) onLogoClick()
  }

  const handleLogout = () => {
    logout()
    setShowUserMenu(false)
    navigate('/')
  }

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backgroundColor: 'rgba(255, 248, 245, 0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid #E8DDD9',
        padding: '16px 24px'
      }}
    >
      <div
        style={{
          maxWidth: '1536px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <motion.button
          onClick={handleLogoClick}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            background: 'none',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #E8C4BC 0%, #F5E6E3 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h1
            style={{
              fontSize: '28px',
              fontWeight: 600,
              color: '#2D2424',
              fontFamily: "'Playfair Display', serif",
              margin: 0
            }}
          >
            Inspaura
          </h1>
        </motion.button>

        <nav style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <NavButton onClick={() => navigate('/')}>Explore</NavButton>
          {isAuthenticated && <NavButton onClick={() => navigate('/collections')}>Collections</NavButton>}

          {isAuthenticated ? (
            <div style={{ position: 'relative' }}>
              <motion.button
                onClick={() => setShowUserMenu(!showUserMenu)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#E8C4BC',
                  color: '#FFFFFF',
                  fontSize: '16px',
                  fontWeight: 600,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(232, 196, 188, 0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </motion.button>

              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    style={{
                      position: 'absolute',
                      top: '50px',
                      right: 0,
                      backgroundColor: '#FFFFFF',
                      borderRadius: '12px',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                      padding: '8px',
                      minWidth: '200px',
                      border: '1px solid #E8DDD9'
                    }}
                  >
                    <div style={{ padding: '12px 16px', borderBottom: '1px solid #F5E6E3' }}>
                      <p style={{ margin: 0, fontWeight: 600, color: '#2D2424', fontSize: '14px' }}>
                        {user?.name}
                      </p>
                      <p style={{ margin: '4px 0 0', color: '#A89088', fontSize: '12px' }}>
                        {user?.email}
                      </p>
                    </div>

                    <MenuButton onClick={handleLogout}>
                      Sign Out
                    </MenuButton>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <motion.button
              onClick={handleSignInClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '10px 24px',
                borderRadius: '20px',
                backgroundColor: '#E8C4BC',
                color: '#FFFFFF',
                fontSize: '14px',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(232, 196, 188, 0.3)'
              }}
            >
              Sign In
            </motion.button>
          )}
        </nav>
      </div>
    </motion.header>
  )
}

const NavButton: React.FC<{ children: React.ReactNode; onClick?: () => void }> = ({ children, onClick }) => (
  <motion.button
    onClick={onClick}
    whileHover={{ color: '#E8C4BC' }}
    style={{
      background: 'none',
      border: 'none',
      fontSize: '15px',
      fontWeight: 500,
      color: '#5A4842',
      cursor: 'pointer',
      transition: 'color 250ms ease-in-out'
    }}
  >
    {children}
  </motion.button>
)

const MenuButton: React.FC<{ children: React.ReactNode; onClick?: () => void }> = ({ children, onClick }) => (
  <motion.button
    onClick={onClick}
    whileHover={{ backgroundColor: '#F5E6E3' }}
    style={{
      width: '100%',
      padding: '12px 16px',
      background: 'none',
      border: 'none',
      fontSize: '14px',
      fontWeight: 500,
      color: '#5A4842',
      cursor: 'pointer',
      textAlign: 'left',
      borderRadius: '8px',
      transition: 'background-color 200ms ease'
    }}
  >
    {children}
  </motion.button>
)

export default Header
