import React, { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import {
  Box,
  Button,
  Container,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
  Stepper,
  Step,
  StepLabel,
  Card,
  CardContent,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormControl,
  Alert,
  Divider,
  Paper,
  CircularProgress,
  Chip,
  InputAdornment
} from '@mui/material'
import Header from '../components/Header'
import Footer from '../components/Footer'
import DistrictCascader from '../components/DistrictCascader'
import { api, ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY } from '../utils/api'
import { useAuth } from '../context/AuthContext'

const designations = [
  'Primary Teacher (सहायक अध्यापक - प्राथमिक)',
  'Assistant Teacher (सहायक अध्यापक - उच्च प्राथमिक)',
  'Headmaster Primary (प्रधानाध्यापक - प्राथमिक)',
  'Headmaster Upper Primary (प्रधानाध्यापक - उच्च प्राथमिक)',
  'Lecturer / PGT (प्रवक्ता)',
  'LT Grade Teacher (सहायक अध्यापक - एलटी ग्रेड)'
]

export default function RegisterPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { refreshUser } = useAuth()

  const [step, setStep] = useState(0)
  const [otpType, setOtpType] = useState<'email' | 'mobile'>('email')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [devOtp, setDevOtp] = useState('')
  const [otpSentMsg, setOtpSentMsg] = useState('')

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    designation: 'Primary Teacher (सहायक अध्यापक - प्राथमिक)',
    employeeId: '',
    currentDistrict: searchParams.get('district') || 'Agra',
    currentBlock: '',
    currentSchoolName: '',
    currentSchoolAddress: '',
    desiredDistrict: 'Mathura',
    desiredBlock: '',
    otp: ''
  })

  // Clean mobile input helper
  const cleanMobile = (val: string) => {
    let clean = val.replace(/[^0-9]/g, '')
    if (clean.startsWith('91') && clean.length === 12) clean = clean.substring(2)
    while (clean.startsWith('0') && clean.length > 10) clean = clean.substring(1)
    if (clean.length > 10) clean = clean.substring(clean.length - 10)
    return clean
  }

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = cleanMobile(e.target.value)
    setForm({ ...form, mobile: cleaned })
  }

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!form.fullName.trim()) {
      setError('Please enter your full name (शिक्षक का पूरा नाम)')
      return
    }

    if (!form.password || form.password.length < 6) {
      setError('Please enter an account password with at least 6 characters')
      return
    }

    if (!form.currentDistrict || !form.currentBlock) {
      setError('Please select your current UP District and Administrative Block')
      return
    }

    if (!form.desiredDistrict) {
      setError('Please select your desired target UP District')
      return
    }

    // Dynamic channel validation in section 4
    if (otpType === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
        setError('Please enter a valid official email address (e.g. teacher@sevaparivartan.org)')
        return
      }
    } else {
      if (!form.mobile || form.mobile.length < 10) {
        setError('Please enter a valid 10-digit Indian mobile number')
        return
      }
    }

    setLoading(true)
    try {
      const cleanEmailVal = form.email.trim().toLowerCase()
      const cleanMobileVal = form.mobile.trim()
      const destination = otpType === 'email' ? cleanEmailVal : `+91 ${cleanMobileVal}`

      const { data } = await api.post('/auth/send-otp', {
        email: cleanEmailVal,
        mobile: cleanMobileVal,
        type: otpType
      })

      const resData = data?.data || data
      if (resData?.devOtp) {
        setDevOtp(resData.devOtp)
      }
      setOtpSentMsg(`6-digit OTP dispatched to ${destination} via ${otpType.toUpperCase()}`)
      setStep(1)
    } catch (err: any) {
      const serverMsg = err?.response?.data?.message || err?.message || 'Failed to dispatch OTP. Please check your details.'
      setError(serverMsg)
    } finally {
      setLoading(false)
    }
  }

  const handleResendOtp = async () => {
    setError('')
    setLoading(true)
    try {
      const cleanEmailVal = form.email.trim().toLowerCase()
      const cleanMobileVal = form.mobile.trim()
      const destination = otpType === 'email' ? cleanEmailVal : `+91 ${cleanMobileVal}`

      const { data } = await api.post('/auth/send-otp', {
        email: cleanEmailVal,
        mobile: cleanMobileVal,
        type: otpType
      })
      const resData = data?.data || data
      if (resData?.devOtp) {
        setDevOtp(resData.devOtp)
      }
      setOtpSentMsg(`New 6-digit OTP dispatched to ${destination} via ${otpType.toUpperCase()}`)
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to resend OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCompleteRegistration = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const cleanOtp = form.otp.trim()
    if (!cleanOtp || cleanOtp.length < 6) {
      setError('Please enter the 6-digit verification OTP code')
      return
    }

    setLoading(true)

    try {
      const cleanEmailVal = form.email.trim().toLowerCase()
      const cleanMobileVal = form.mobile.trim()
      const fallbackSuffix = cleanMobileVal.length >= 5 ? cleanMobileVal.substring(cleanMobileVal.length - 5) : Math.floor(10000 + Math.random() * 90000)

      const payload = {
        fullName: form.fullName.trim(),
        email: cleanEmailVal,
        mobile: cleanMobileVal,
        password: form.password,
        designation: form.designation,
        employeeId: form.employeeId ? form.employeeId.trim() : `UP-EHMS-${fallbackSuffix}`,
        currentState: 'Uttar Pradesh',
        currentDistrict: form.currentDistrict,
        currentBlock: form.currentBlock,
        currentSchoolName: form.currentSchoolName || 'Primary School',
        currentSchoolAddress: form.currentSchoolAddress || form.currentDistrict,
        desiredState: 'Uttar Pradesh',
        desiredDistrict: form.desiredDistrict,
        desiredBlock: form.desiredBlock,
        otp: cleanOtp,
        otpType
      }

      const { data } = await api.post('/auth/register', payload)
      const resPayload = data?.data || data

      if (resPayload?.token) {
        localStorage.setItem(ACCESS_TOKEN_KEY, resPayload.token)
        if (resPayload.refreshToken) {
          localStorage.setItem(REFRESH_TOKEN_KEY, resPayload.refreshToken)
        }
        try {
          await refreshUser()
        } catch (_) {
          // Proceed to dashboard on valid token
        }
        navigate('/dashboard')
      }
    } catch (err: any) {
      const serverMsg = err?.response?.data?.message || err?.message || 'Registration failed. Please verify your OTP code.'
      setError(serverMsg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box display="flex" minHeight="100vh" flexDirection="column" bgcolor="#F8FAFC">
      <Header />

      <Container maxWidth="md" sx={{ py: 6 }}>
        <Stack spacing={3} mb={4} textAlign="center">
          <Typography variant="caption" sx={{ color: '#2185AA', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase' }}>
            UTTAR PRADESH SHIKSHAK PARIVARTAN REGISTRATION
          </Typography>
          <Typography variant="h3" fontWeight={800} color="#1A365D">
            Teacher Mutual Transfer Registration
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Join thousands of verified UP government teachers to discover 100% reciprocal intra-state transfer opportunities.
          </Typography>
        </Stack>

        <Card sx={{ borderRadius: 3, boxShadow: '0 8px 30px rgba(15,23,42,0.06)' }}>
          <Box sx={{ p: 3, bgcolor: '#FFFFFF', borderBottom: '1px solid #E2E8F0' }}>
            <Stepper activeStep={step} alternativeLabel>
              <Step>
                <StepLabel>Teacher Posting & Preference</StepLabel>
              </Step>
              <Step>
                <StepLabel>OTP Verification & Activation</StepLabel>
              </Step>
            </Stepper>
          </Box>

          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            {error && (
              <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
                {error}
              </Alert>
            )}

            {step === 0 ? (
              /* STEP 1 FORM */
              <Box component="form" onSubmit={handleSendOtp}>
                <Stack spacing={4}>
                  {/* Section 1: Personal & Service Details */}
                  <Box>
                    <Typography variant="subtitle1" fontWeight={700} color="#1A365D" gutterBottom>
                      1. Personal & Service Details
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Full Name (शिक्षक का पूरा नाम) *"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          required
                          fullWidth
                          size="small"
                          placeholder="e.g. Ramesh Sharma"
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Designation (पदनाम) *"
                          select
                          value={form.designation}
                          onChange={(e) => setForm({ ...form, designation: e.target.value })}
                          required
                          fullWidth
                          size="small"
                        >
                          {designations.map((d) => (
                            <MenuItem key={d} value={d}>
                              {d}
                            </MenuItem>
                          ))}
                        </TextField>
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Account Password (पासवर्ड) *"
                          type="password"
                          value={form.password}
                          onChange={(e) => setForm({ ...form, password: e.target.value })}
                          required
                          fullWidth
                          size="small"
                          helperText="Minimum 6 characters"
                        />
                      </Grid>
                      <Grid item xs={12} sm={6}>
                        <TextField
                          label="Manav Sampada Code / EHMS (मानव संपदा कोड)"
                          value={form.employeeId}
                          onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
                          fullWidth
                          size="small"
                          placeholder="e.g. UP-84210 (Optional)"
                        />
                      </Grid>
                    </Grid>
                  </Box>

                  <Divider />

                  {/* Section 2: Current Posting in UP */}
                  <Box>
                    <Typography variant="subtitle1" fontWeight={700} color="#1A365D" gutterBottom>
                      2. Current Posting in Uttar Pradesh (वर्तमान तैनाती)
                    </Typography>
                    <Stack spacing={2}>
                      <DistrictCascader
                        district={form.currentDistrict}
                        block={form.currentBlock}
                        onDistrictChange={(d) => setForm((prev) => ({ ...prev, currentDistrict: d }))}
                        onBlockChange={(b) => setForm((prev) => ({ ...prev, currentBlock: b }))}
                        districtLabel="Current UP District (वर्तमान ज़िला)"
                        blockLabel="Current Administrative Block (वर्तमान ब्लॉक)"
                      />
                      <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            label="School Name (विद्यालय का नाम)"
                            value={form.currentSchoolName}
                            onChange={(e) => setForm({ ...form, currentSchoolName: e.target.value })}
                            fullWidth
                            size="small"
                            placeholder="e.g. Prathmik Vidyalaya Achhnera No. 1"
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <TextField
                            label="School Address / Village / P.O. (विद्यालय का पता)"
                            value={form.currentSchoolAddress}
                            onChange={(e) => setForm({ ...form, currentSchoolAddress: e.target.value })}
                            fullWidth
                            size="small"
                            placeholder="Village / Post Office / Tehsil"
                          />
                        </Grid>
                      </Grid>
                    </Stack>
                  </Box>

                  <Divider />

                  {/* Section 3: Desired Target Posting */}
                  <Box>
                    <Typography variant="subtitle1" fontWeight={700} color="#1A365D" gutterBottom>
                      3. Desired Target Posting in UP (इच्छित स्थानांतरण ज़िला)
                    </Typography>
                    <DistrictCascader
                      district={form.desiredDistrict}
                      block={form.desiredBlock}
                      onDistrictChange={(d) => setForm((prev) => ({ ...prev, desiredDistrict: d }))}
                      onBlockChange={(b) => setForm((prev) => ({ ...prev, desiredBlock: b }))}
                      districtLabel="Desired UP District (इच्छित ज़िला)"
                      blockLabel="Preferred Block (इच्छित ब्लॉक - Optional)"
                      required={false}
                    />
                  </Box>

                  <Divider />

                  {/* Section 4: Verification Channel Selection & Contact Input */}
                  <Box>
                    <Typography variant="subtitle1" fontWeight={700} color="#1A365D" gutterBottom>
                      4. Verification Channel Selection & Contact Details
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={2}>
                      Choose whether you want to create and verify your account via Email or Mobile Number:
                    </Typography>

                    <Stack spacing={2.5}>
                      <FormControl component="fieldset" fullWidth>
                        <RadioGroup
                          row
                          value={otpType}
                          onChange={(e) => setOtpType(e.target.value as 'email' | 'mobile')}
                          sx={{ gap: 2 }}
                        >
                          <Paper
                            onClick={() => setOtpType('email')}
                            variant="outlined"
                            sx={{
                              flex: 1,
                              p: 2,
                              borderRadius: 2.5,
                              cursor: 'pointer',
                              transition: 'all 0.2s ease',
                              borderColor: otpType === 'email' ? '#2185AA' : '#E2E8F0',
                              borderWidth: otpType === 'email' ? 2 : 1,
                              bgcolor: otpType === 'email' ? 'rgba(33,133,170,0.05)' : '#FFFFFF',
                              '&:hover': { borderColor: '#2185AA', bgcolor: 'rgba(33,133,170,0.02)' }
                            }}
                          >
                            <FormControlLabel
                              value="email"
                              control={<Radio sx={{ color: '#2185AA', '&.Mui-checked': { color: '#2185AA' } }} />}
                              label={
                                <Box>
                                  <Typography variant="subtitle2" fontWeight={700} color="#1A365D">
                                    Verify via Email Address (✉️)
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary" display="block">
                                    Receive 6-digit verification code on your email
                                  </Typography>
                                </Box>
                              }
                              sx={{ m: 0, width: '100%' }}
                            />
                          </Paper>

                          <Paper
                            onClick={() => setOtpType('mobile')}
                            variant="outlined"
                            sx={{
                              flex: 1,
                              p: 2,
                              borderRadius: 2.5,
                              cursor: 'pointer',
                              transition: 'all 0.2s ease',
                              borderColor: otpType === 'mobile' ? '#2185AA' : '#E2E8F0',
                              borderWidth: otpType === 'mobile' ? 2 : 1,
                              bgcolor: otpType === 'mobile' ? 'rgba(33,133,170,0.05)' : '#FFFFFF',
                              '&:hover': { borderColor: '#2185AA', bgcolor: 'rgba(33,133,170,0.02)' }
                            }}
                          >
                            <FormControlLabel
                              value="mobile"
                              control={<Radio sx={{ color: '#2185AA', '&.Mui-checked': { color: '#2185AA' } }} />}
                              label={
                                <Box>
                                  <Typography variant="subtitle2" fontWeight={700} color="#1A365D">
                                    Verify via Mobile SMS (📱)
                                  </Typography>
                                  <Typography variant="caption" color="text.secondary" display="block">
                                    Receive 6-digit verification code on 10-digit mobile
                                  </Typography>
                                </Box>
                              }
                              sx={{ m: 0, width: '100%' }}
                            />
                          </Paper>
                        </RadioGroup>
                      </FormControl>

                      {/* Dynamic Contact Input Box According to Respective Format */}
                      <Box sx={{ mt: 1 }}>
                        {otpType === 'email' ? (
                          <TextField
                            label="Official Email Address (ईमेल) *"
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            required
                            fullWidth
                            placeholder="teacher@sevaparivartan.org"
                            helperText="Enter your official email. 6-digit OTP will be dispatched here for instant verification."
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <Typography sx={{ fontSize: '1.1rem', mr: 0.5 }}>✉️</Typography>
                                </InputAdornment>
                              )
                            }}
                          />
                        ) : (
                          <TextField
                            label="10-Digit Mobile Number (मोबाइल नंबर) *"
                            type="tel"
                            value={form.mobile}
                            onChange={handleMobileChange}
                            required
                            fullWidth
                            placeholder="9876543210"
                            helperText="Enter 10-digit Indian mobile number. 6-digit OTP will be sent via SMS."
                            inputProps={{ maxLength: 10 }}
                            InputProps={{
                              startAdornment: (
                                <InputAdornment position="start">
                                  <Typography fontWeight={800} color="#2185AA" sx={{ mr: 0.5, fontSize: '0.95rem' }}>
                                    +91
                                  </Typography>
                                </InputAdornment>
                              )
                            }}
                          />
                        )}
                      </Box>
                    </Stack>
                  </Box>

                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={loading}
                    sx={{
                      bgcolor: '#2185AA',
                      color: '#FFFFFF',
                      py: 1.6,
                      fontWeight: 700,
                      fontSize: '1rem',
                      borderRadius: 2,
                      boxShadow: '0 4px 14px rgba(33, 133, 170, 0.3)',
                      '&:hover': { bgcolor: '#186885' }
                    }}
                  >
                    {loading ? (
                      <CircularProgress size={24} sx={{ color: '#FFFFFF' }} />
                    ) : (
                      `Send 6-Digit OTP via ${otpType === 'email' ? 'EMAIL' : 'MOBILE SMS'} →`
                    )}
                  </Button>

                  <Box textAlign="center">
                    <Typography variant="body2" color="text.secondary">
                      Already registered?{' '}
                      <Link to="/login" style={{ color: '#2185AA', fontWeight: 700, textDecoration: 'none' }}>
                        Sign in to Dashboard
                      </Link>
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            ) : (
              /* STEP 2: OTP VERIFICATION */
              <Box component="form" onSubmit={handleCompleteRegistration}>
                <Stack spacing={3} textAlign="center">
                  <Box>
                    <Typography variant="h5" fontWeight={800} color="#1A365D" gutterBottom>
                      Enter Verification Code
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {otpSentMsg}
                    </Typography>
                  </Box>

                  {/* Dev OTP Helper Chip */}
                  {devOtp && (
                    <Paper
                      sx={{
                        p: 2,
                        bgcolor: '#EFF6FF',
                        border: '1px dashed #3B82F6',
                        borderRadius: 2,
                        textAlign: 'center'
                      }}
                    >
                      <Typography variant="caption" color="#1D4D84" fontWeight={700} display="block" mb={0.5}>
                        ⚡ QUICK DEV TESTING CODE
                      </Typography>
                      <Chip
                        label={`Auto-fill OTP: ${devOtp}`}
                        clickable
                        onClick={() => setForm({ ...form, otp: devOtp })}
                        sx={{ bgcolor: '#2185AA', color: '#FFFFFF', fontWeight: 800, fontSize: '0.9rem' }}
                      />
                    </Paper>
                  )}

                  <Box maxWidth={300} mx="auto" width="100%">
                    <TextField
                      label="6-Digit Verification Code"
                      value={form.otp}
                      onChange={(e) => setForm({ ...form, otp: e.target.value.replace(/[^0-9]/g, '').slice(0, 6) })}
                      required
                      placeholder="123456"
                      inputProps={{
                        maxLength: 6,
                        style: { textAlign: 'center', fontSize: '1.5rem', letterSpacing: '8px', fontWeight: 800 }
                      }}
                    />
                  </Box>

                  <Box>
                    <Typography variant="body2" color="text.secondary">
                      Didn't receive code?{' '}
                      <Button
                        variant="text"
                        onClick={handleResendOtp}
                        disabled={loading}
                        sx={{ color: '#2185AA', fontWeight: 700, p: 0, minWidth: 'auto', textTransform: 'none' }}
                      >
                        Resend OTP
                      </Button>
                    </Typography>
                  </Box>

                  <Stack direction="row" spacing={2} justifyContent="center">
                    <Button
                      variant="outlined"
                      onClick={() => setStep(0)}
                      sx={{ color: '#64748B', borderColor: '#CBD5E1', fontWeight: 600 }}
                    >
                      ← Back & Edit Details
                    </Button>

                    <Button
                      type="submit"
                      variant="contained"
                      disabled={loading || form.otp.trim().length < 6}
                      sx={{
                        bgcolor: '#2C8C58',
                        color: '#FFFFFF',
                        px: 4,
                        py: 1.2,
                        fontWeight: 700,
                        '&:hover': { bgcolor: '#226E45' }
                      }}
                    >
                      {loading ? (
                        <CircularProgress size={24} sx={{ color: '#FFFFFF' }} />
                      ) : (
                        'Verify & Complete Registration'
                      )}
                    </Button>
                  </Stack>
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
