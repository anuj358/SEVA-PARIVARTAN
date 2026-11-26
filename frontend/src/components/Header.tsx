import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Container,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Avatar
} from '@mui/material'
import LanguageSwitcher from './LanguageSwitcher'
import { useAuth } from '../context/AuthContext'

export default function Header() {
  const { t } = useTranslation()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null)

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const handleLogout = async () => {
    handleClose()
    await logout()
    navigate('/')
  }

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #E2E8F0',
        color: '#1A365D',
        zIndex: 1100
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: '70px', display: 'flex', justifyContent: 'space-between' }}>
          {/* Brand Logo & Title */}
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
            <Box
              sx={{
                position: 'relative',
                width: 44,
                height: 44,
                borderRadius: '10px',
                overflow: 'hidden',
                boxShadow: '0 4px 10px rgba(33, 133, 170, 0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#2185AA'
              }}
            >
              <img
                src="/logo.png"
                alt="Seva Parivartan Logo"
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </Box>
            <Box>
              <Typography
                variant="h6"
                component="div"
                sx={{
                  fontWeight: 800,
                  letterSpacing: '0.5px',
                  color: '#1A365D',
                  lineHeight: 1.1,
                  fontSize: { xs: '1.1rem', sm: '1.25rem' }
                }}
              >
                SEVA PARIVARTAN
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: '#2185AA',
                  fontWeight: 600,
                  letterSpacing: '0.8px',
                  textTransform: 'uppercase',
                  fontSize: '0.68rem',
                  display: 'block'
                }}
              >
                UP Teacher Mutual Transfer
              </Typography>
            </Box>
          </Link>

          {/* Center Navigation Links (Desktop) */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 3 }}>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <Typography
                variant="body2"
                sx={{
                  color: '#1A365D',
                  fontWeight: 600,
                  '&:hover': { color: '#2185AA' },
                  transition: 'color 0.2s'
                }}
              >
                Home
              </Typography>
            </Link>

            {user ? (
              <>
                <Link to="/dashboard" style={{ textDecoration: 'none' }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#1A365D',
                      fontWeight: 600,
                      '&:hover': { color: '#2185AA' },
                      transition: 'color 0.2s'
                    }}
                  >
                    Dashboard
                  </Typography>
                </Link>
                <Link to="/matches" style={{ textDecoration: 'none' }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#1A365D',
                      fontWeight: 600,
                      '&:hover': { color: '#2185AA' },
                      transition: 'color 0.2s'
                    }}
                  >
                    Find Matches
                  </Typography>
                </Link>
                <Link to="/kyc" style={{ textDecoration: 'none' }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#1A365D',
                      fontWeight: 600,
                      '&:hover': { color: '#2185AA' },
                      transition: 'color 0.2s'
                    }}
                  >
                    KYC Verification
                  </Typography>
                </Link>
                {user.role === 'ADMIN' && (
                  <Link to="/admin/dashboard" style={{ textDecoration: 'none' }}>
                    <Chip
                      label="Admin Panel"
                      size="small"
                      sx={{ bgcolor: '#1A365D', color: '#FFF', fontWeight: 700, cursor: 'pointer' }}
                    />
                  </Link>
                )}
              </>
            ) : (
              <>
                <a href="#about" style={{ textDecoration: 'none' }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#64748B',
                      fontWeight: 500,
                      '&:hover': { color: '#2185AA' },
                      transition: 'color 0.2s'
                    }}
                  >
                    About Rules
                  </Typography>
                </a>
                <a href="#how-it-works" style={{ textDecoration: 'none' }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#64748B',
                      fontWeight: 500,
                      '&:hover': { color: '#2185AA' },
                      transition: 'color 0.2s'
                    }}
                  >
                    Matching Process
                  </Typography>
                </a>
                <a href="#districts" style={{ textDecoration: 'none' }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#64748B',
                      fontWeight: 500,
                      '&:hover': { color: '#2185AA' },
                      transition: 'color 0.2s'
                    }}
                  >
                    75 UP Districts
                  </Typography>
                </a>
              </>
            )}
          </Box>

          {/* Right Actions: Language & Auth */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <LanguageSwitcher />

            {user ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton onClick={handleMenu} sx={{ p: 0.5 }}>
                  <Avatar
                    sx={{
                      bgcolor: user.role === 'ADMIN' ? '#1A365D' : '#2185AA',
                      width: 36,
                      height: 36,
                      fontSize: '0.9rem',
                      fontWeight: 700
                    }}
                  >
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </Avatar>
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleClose}
                  PaperProps={{
                    sx: { minWidth: 200, mt: 1, borderRadius: 2, boxShadow: '0 8px 24px rgba(15,23,42,0.1)' }
                  }}
                >
                  <Box sx={{ px: 2, py: 1.5 }}>
                    <Typography variant="subtitle2" fontWeight={700} color="#1A365D">
                      {user.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {user.email}
                    </Typography>
                    <Box mt={0.5}>
                      <Chip
                        label={user.role === 'ADMIN' ? 'State Admin' : 'Govt Teacher'}
                        size="small"
                        sx={{
                          bgcolor: user.role === 'ADMIN' ? '#1A365D' : '#E0F2FE',
                          color: user.role === 'ADMIN' ? '#FFF' : '#0369A1',
                          fontWeight: 700,
                          fontSize: '0.65rem'
                        }}
                      />
                    </Box>
                  </Box>
                  <MenuItem onClick={() => { handleClose(); navigate('/dashboard'); }}>Dashboard</MenuItem>
                  <MenuItem onClick={() => { handleClose(); navigate('/matches'); }}>Find Matches</MenuItem>
                  <MenuItem onClick={() => { handleClose(); navigate('/kyc'); }}>KYC Verification</MenuItem>
                  {user.role === 'ADMIN' && (
                    <MenuItem onClick={() => { handleClose(); navigate('/admin/dashboard'); }}>Admin Panel</MenuItem>
                  )}
                  <MenuItem onClick={handleLogout} sx={{ color: 'error.main', fontWeight: 600 }}>
                    Logout
                  </MenuItem>
                </Menu>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Button
                  component={Link}
                  to="/login"
                  variant="outlined"
                  size="small"
                  sx={{
                    color: '#2185AA',
                    borderColor: '#2185AA',
                    fontWeight: 700,
                    borderRadius: 2,
                    px: 2,
                    '&:hover': {
                      borderColor: '#186885',
                      bgcolor: 'rgba(33, 133, 170, 0.04)'
                    }
                  }}
                >
                  Login
                </Button>
                <Button
                  component={Link}
                  to="/register"
                  variant="contained"
                  size="small"
                  sx={{
                    bgcolor: '#2185AA',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    borderRadius: 2,
                    px: 2.5,
                    boxShadow: '0 4px 12px rgba(33, 133, 170, 0.25)',
                    '&:hover': {
                      bgcolor: '#186885'
                    }
                  }}
                >
                  Get Started
                </Button>
              </Box>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  )
}
