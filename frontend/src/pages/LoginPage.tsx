import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Box,
  Button,
  Container,
  Stack,
  TextField,
  Typography,
  Card,
  CardContent,
  Alert,
  Divider,
  Chip,
  CircularProgress,
  Paper
} from '@mui/material'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const authUser = await login(identifier, password)
      if (authUser.role === 'ADMIN') {
        navigate('/admin/dashboard')
      } else {
        navigate('/dashboard')
      }
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
        'Authentication failed. Check your email/mobile and password.'
      )
    } finally {
      setLoading(false)
    }
  }

  const fillDemoUser = (userType: 'ramesh' | 'pooja' | 'admin') => {
    if (userType === 'ramesh') {
      setIdentifier('ramesh.sharma@sevaparivartan.org')
      setPassword('Teacher@123')
    } else if (userType === 'pooja') {
      setIdentifier('pooja.gupta@sevaparivartan.org')
      setPassword('Teacher@123')
    } else {
      setIdentifier('admin@sevaparivartan.org')
      setPassword('admin123')
    }
  }

  return (
    <Box display="flex" minHeight="100vh" flexDirection="column" bgcolor="#F8FAFC">
      <Header />

      <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
        <Card sx={{ borderRadius: 3, boxShadow: '0 10px 30px rgba(15,23,42,0.08)' }}>
          <Box sx={{ p: 3, bgcolor: '#FFFFFF', borderBottom: '1px solid #E2E8F0', textAlign: 'center' }}>
            <Typography variant="h4" fontWeight={800} color="#1A365D">
              Sign In to Portal
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={0.5}>
              Access your UP Teacher Mutual Transfer Dashboard
            </Typography>
          </Box>

          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            {error && (
              <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
                {error}
              </Alert>
            )}

            {/* Quick Demo Credentials */}
            <Paper variant="outlined" sx={{ p: 2, mb: 3, bgcolor: '#F8FAFC', borderRadius: 2 }}>
              <Typography variant="caption" fontWeight={700} color="#64748B" display="block" mb={1}>
                ⚡ 1-CLICK DEMO TEST ACCOUNTS
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap gap={1}>
                <Chip
                  label="👨‍🏫 Ramesh (Agra → Mathura)"
                  clickable
                  onClick={() => fillDemoUser('ramesh')}
                  sx={{ bgcolor: '#E0F2FE', color: '#0369A1', fontWeight: 600 }}
                />
                <Chip
                  label="👩‍🏫 Pooja (Mathura → Agra)"
                  clickable
                  onClick={() => fillDemoUser('pooja')}
                  sx={{ bgcolor: '#DCFCE7', color: '#15803D', fontWeight: 600 }}
                />
                <Chip
                  label="🛡️ State Admin"
                  clickable
                  onClick={() => fillDemoUser('admin')}
                  sx={{ bgcolor: '#1A365D', color: '#FFFFFF', fontWeight: 600 }}
                />
              </Stack>
            </Paper>

            <Box component="form" onSubmit={handleLogin}>
              <Stack spacing={3}>
                <TextField
                  label="Email Address or 10-Digit Mobile"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                  placeholder="e.g. ramesh.sharma@sevaparivartan.org or 9876543210"
                />

                <TextField
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                  sx={{
                    bgcolor: '#2185AA',
                    color: '#FFFFFF',
                    py: 1.5,
                    fontWeight: 700,
                    fontSize: '1rem',
                    borderRadius: 2,
                    boxShadow: '0 4px 14px rgba(33, 133, 170, 0.3)',
                    '&:hover': { bgcolor: '#186885' }
                  }}
                >
                  {loading ? <CircularProgress size={24} sx={{ color: '#FFFFFF' }} /> : 'Sign In'}
                </Button>

                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Link to="/verify-otp" style={{ color: '#2185AA', fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none' }}>
                    Login via OTP?
                  </Link>
                  <Link to="/register" style={{ color: '#2C8C58', fontSize: '0.875rem', fontWeight: 700, textDecoration: 'none' }}>
                    Register New Account →
                  </Link>
                </Box>
              </Stack>
            </Box>
          </CardContent>
        </Card>
      </Container>

      <Footer />
    </Box>
  )
}
