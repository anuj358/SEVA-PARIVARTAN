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
  CircularProgress,
  Chip
} from '@mui/material'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useAuth } from '../context/AuthContext'

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [email, setEmail] = useState('admin@sevaparivartan.org')
  const [password, setPassword] = useState('admin123')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const authUser = await login(email, password)
      if (authUser.role === 'ADMIN') {
        navigate('/admin/dashboard')
      } else {
        setError('Access denied: Administrator privileges required.')
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Admin authentication failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box display="flex" minHeight="100vh" flexDirection="column" bgcolor="#F8FAFC">
      <Header />

      <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
        <Card sx={{ borderRadius: 3, boxShadow: '0 10px 30px rgba(15,23,42,0.08)' }}>
          <Box sx={{ p: 3, bgcolor: '#1A365D', color: '#FFFFFF', textAlign: 'center' }}>
            <Typography variant="h5" fontWeight={800}>
              State Administrator Portal
            </Typography>
            <Typography variant="body2" sx={{ color: '#94A3B8' }} mt={0.5}>
              UP Basic Education Department Administration Sign-In
            </Typography>
          </Box>

          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            {error && (
              <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
                {error}
              </Alert>
            )}

            <Box component="form" onSubmit={handleAdminLogin}>
              <Stack spacing={3}>
                <TextField
                  label="Official Admin Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <TextField
                  label="Admin Password"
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
                    bgcolor: '#1A365D',
                    color: '#FFFFFF',
                    py: 1.5,
                    fontWeight: 700,
                    fontSize: '1rem',
                    borderRadius: 2,
                    '&:hover': { bgcolor: '#0F172A' }
                  }}
                >
                  {loading ? <CircularProgress size={24} sx={{ color: '#FFFFFF' }} /> : 'Admin Sign In'}
                </Button>

                <Box textAlign="center">
                  <Link to="/login" style={{ color: '#2185AA', fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none' }}>
                    ← Back to Teacher Login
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
