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
  Paper,
  RadioGroup,
  FormControlLabel,
  Radio,
  Chip
} from '@mui/material'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { api, ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from '../utils/api'
import { useAuth } from '../context/AuthContext'

export default function VerifyOtpPage() {
  const navigate = useNavigate()
  const { refreshUser } = useAuth()

  const [step, setStep] = useState<'send' | 'verify'>('send')
  const [destination, setDestination] = useState('')
  const [type, setType] = useState<'email' | 'mobile'>('email')
  const [otp, setOtp] = useState('')
  const [devOtp, setDevOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const payload: any = { type }
      if (type === 'email') payload.email = destination
      else payload.mobile = destination

      const { data } = await api.post('/auth/send-otp', payload)
      const resData = data?.data || data
      if (resData?.devOtp) setDevOtp(resData.devOtp)
      setSuccessMsg(`OTP sent to ${destination}`)
      setStep('verify')
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to dispatch OTP')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { data } = await api.post('/auth/verify-otp', {
        destination,
        otp
      })
      const resData = data?.data || data
      if (resData?.token) {
        localStorage.setItem(ACCESS_TOKEN_KEY, resData.token)
        if (resData.refreshToken) {
          localStorage.setItem(REFRESH_TOKEN_KEY, resData.refreshToken)
        }
        await refreshUser()
        navigate('/dashboard')
      } else {
        setSuccessMsg('OTP verified successfully!')
      }
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Invalid or expired OTP')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box display="flex" minHeight="100vh" flexDirection="column" bgcolor="#F8FAFC">
      <Header />

      <Container maxWidth="sm" sx={{ py: { xs: 6, md: 10 } }}>
        <Card sx={{ borderRadius: 3, boxShadow: '0 10px 30px rgba(15,23,42,0.08)' }}>
          <Box sx={{ p: 3, bgcolor: '#FFFFFF', borderBottom: '1px solid #E2E8F0', textAlign: 'center' }}>
            <Typography variant="h4" fontWeight={800} color="#1A365D">
              OTP Verification
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={0.5}>
              Quick and secure dual-channel authentication
            </Typography>
          </Box>

          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            {error && (
              <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
                {error}
              </Alert>
            )}

            {successMsg && (
              <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccessMsg('')}>
                {successMsg}
              </Alert>
            )}

            {step === 'send' ? (
              <Box component="form" onSubmit={handleSendOtp}>
                <Stack spacing={3}>
                  <RadioGroup row value={type} onChange={(e) => setType(e.target.value as any)}>
                    <FormControlLabel value="email" control={<Radio sx={{ color: '#2185AA' }} />} label="Email Address (✉️)" />
                    <FormControlLabel value="mobile" control={<Radio sx={{ color: '#2185AA' }} />} label="10-Digit Mobile (📱)" />
                  </RadioGroup>

                  <TextField
                    label={type === 'email' ? 'Official Email Address' : '10-Digit Mobile Number'}
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    required
                    placeholder={type === 'email' ? 'teacher@sevaparivartan.org' : '9876543210'}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={loading || !destination}
                    sx={{ bgcolor: '#2185AA', py: 1.5, fontWeight: 700, '&:hover': { bgcolor: '#186885' } }}
                  >
                    {loading ? <CircularProgress size={24} sx={{ color: '#FFFFFF' }} /> : 'Send OTP'}
                  </Button>
                </Stack>
              </Box>
            ) : (
              <Box component="form" onSubmit={handleVerifyOtp}>
                <Stack spacing={3}>
                  {devOtp && (
                    <Paper sx={{ p: 2, bgcolor: '#EFF6FF', border: '1px dashed #3B82F6', borderRadius: 2, textAlign: 'center' }}>
                      <Typography variant="caption" color="#1D4D84" fontWeight={700} display="block" mb={0.5}>
                        ⚡ QUICK DEV TESTING CODE
                      </Typography>
                      <Chip
                        label={`Auto-fill OTP: ${devOtp}`}
                        clickable
                        onClick={() => setOtp(devOtp)}
                        sx={{ bgcolor: '#2185AA', color: '#FFFFFF', fontWeight: 800 }}
                      />
                    </Paper>
                  )}

                  <TextField
                    label="6-Digit OTP Code"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    required
                    placeholder="123456"
                    inputProps={{
                      maxLength: 6,
                      style: { textAlign: 'center', fontSize: '1.5rem', letterSpacing: '6px', fontWeight: 800 }
                    }}
                  />

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={loading || otp.length < 6}
                    sx={{ bgcolor: '#2C8C58', py: 1.5, fontWeight: 700, '&:hover': { bgcolor: '#226E45' } }}
                  >
                    {loading ? <CircularProgress size={24} sx={{ color: '#FFFFFF' }} /> : 'Verify Code'}
                  </Button>

                  <Button variant="text" onClick={() => setStep('send')} sx={{ color: '#64748B' }}>
                    Change Destination Number/Email
                  </Button>
                </Stack>
              </Box>
            )}
          </CardContent>
        </Card>
      </Container>

      <Footer />
    </Box>
  )
}
