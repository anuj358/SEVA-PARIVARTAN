import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Box,
  Button,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  Chip,
  Stack,
  Alert,
  CircularProgress,
  Paper,
  TextField,
  MenuItem
} from '@mui/material'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useAuth } from '../context/AuthContext'
import { api } from '../utils/api'

const documentTypes = [
  { value: 'TEACHER_ID', label: 'Manav Sampada ID Card (मानव संपदा पहचान पत्र)' },
  { value: 'SERVICE_BOOK', label: 'Service Book Front Page (सेवा पुस्तिका प्रथम पृष्ठ)' },
  { value: 'APPOINTMENT_ORDER', label: 'Appointment / Samayojan Order (नियुक्ति/समायोजन आदेश)' },
  { value: 'SALARY_SLIP', label: 'Recent Salary Slip (वेतन पर्ची)' }
]

export default function KycPage() {
  const navigate = useNavigate()
  const { user, loading: authLoading, refreshUser } = useAuth()

  const [profile, setProfile] = useState<any>(null)
  const [docType, setDocType] = useState('TEACHER_ID')
  const [docNumber, setDocNumber] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [pageLoading, setPageLoading] = useState(true)
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        navigate('/login')
      } else {
        api.get('/profile/me')
          .then((res) => {
            const data = res.data?.data || res.data
            setProfile(data)
            if (data?.employeeId) {
              setDocNumber(data.employeeId)
            }
          })
          .catch(() => {})
          .finally(() => setPageLoading(false))
      }
    }
  }, [user, authLoading, navigate])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0]
    if (selected) {
      if (selected.size > 5 * 1024 * 1024) {
        setError('File size must be under 5MB')
        return
      }
      setFile(selected)
      setError('')
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string)
      }
      reader.readAsDataURL(selected)
    }
  }

  const handleSubmitKyc = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file && !previewUrl) {
      setError('Please select a document or image to upload')
      return
    }

    setSubmitting(true)
    setError('')
    setSuccessMsg('')

    try {
      const payload = {
        documentType: docType,
        documentNumber: docNumber || profile?.employeeId || 'UP-DOC',
        fileName: file ? file.name : 'service_doc.png',
        fileDataUrl: previewUrl || 'data:image/png;base64,mock',
        teacherName: profile?.fullName || user?.name,
        district: profile?.currentPosting?.district || 'Agra',
        block: profile?.currentPosting?.block || 'Achhnera'
      }

      await api.post('/profile/kyc-upload', payload)
      setSuccessMsg('KYC document submitted successfully for administrator verification!')
      await refreshUser()
      const updatedProf = await api.get('/profile/me')
      setProfile(updatedProf.data?.data || updatedProf.data)
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to submit KYC document. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (pageLoading || authLoading) {
    return (
      <Box display="flex" minHeight="100vh" flexDirection="column" bgcolor="#F8FAFC">
        <Header />
        <Container sx={{ py: 12, textAlign: 'center' }}>
          <CircularProgress sx={{ color: '#2185AA' }} />
          <Typography mt={2} color="text.secondary">Loading KYC Verification details...</Typography>
        </Container>
        <Footer />
      </Box>
    )
  }

  const kycStatus = profile?.kycStatus || user?.kycStatus || 'PENDING'

  return (
    <Box display="flex" minHeight="100vh" flexDirection="column" bgcolor="#F8FAFC">
      <Header />

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Page Title & Status Banner */}
        <Stack spacing={2} mb={4}>
          <Box display="flex" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={2}>
            <Box>
              <Typography variant="caption" sx={{ color: '#2185AA', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase' }}>
                UP TEACHER CREDENTIAL VERIFICATION
              </Typography>
              <Typography variant="h4" fontWeight={800} color="#1A365D">
                Service Book & ID Verification (KYC)
              </Typography>
            </Box>

            {kycStatus === 'VERIFIED' ? (
              <Chip
                label="✓ GOVT. TEACHER VERIFIED"
                sx={{
                  bgcolor: '#2C8C58',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  px: 1.5,
                  py: 2.2,
                  borderRadius: 2
                }}
              />
            ) : kycStatus === 'REJECTED' ? (
              <Chip
                label="✕ VERIFICATION REJECTED"
                sx={{
                  bgcolor: '#EF4444',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  px: 1.5,
                  py: 2.2,
                  borderRadius: 2
                }}
              />
            ) : (
              <Chip
                label="⏳ PENDING VERIFICATION"
                sx={{
                  bgcolor: '#F59E0B',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  px: 1.5,
                  py: 2.2,
                  borderRadius: 2
                }}
              />
            )}
          </Box>
          <Typography variant="body1" color="text.secondary">
            Upload your Manav Sampada ID or Service Book to unlock direct mutual transfer communication with paired teachers.
          </Typography>
        </Stack>

        <Grid container spacing={4}>
          {/* Left Column: Upload Form */}
          <Grid item xs={12} md={7}>
            <Card sx={{ borderRadius: 3, boxShadow: '0 8px 30px rgba(15,23,42,0.06)' }}>
              <Box sx={{ p: 3, bgcolor: '#FFFFFF', borderBottom: '1px solid #E2E8F0' }}>
                <Typography variant="h6" fontWeight={700} color="#1A365D">
                  Upload Verification Document
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Supported formats: PDF, JPG, PNG (Max 5MB)
                </Typography>
              </Box>

              <CardContent sx={{ p: 3.5 }}>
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

                <Box component="form" onSubmit={handleSubmitKyc}>
                  <Stack spacing={3}>
                    <TextField
                      label="Document Type (दस्तावेज़ का प्रकार)"
                      select
                      value={docType}
                      onChange={(e) => setDocType(e.target.value)}
                      required
                      size="small"
                      fullWidth
                    >
                      {documentTypes.map((dt) => (
                        <MenuItem key={dt.value} value={dt.value}>
                          {dt.label}
                        </MenuItem>
                      ))}
                    </TextField>

                    <TextField
                      label="EHMS / Document Identification Number (मानव संपदा / पहचान कोड)"
                      value={docNumber}
                      onChange={(e) => setDocNumber(e.target.value)}
                      required
                      size="small"
                      fullWidth
                      placeholder="e.g. UP-84210"
                      helperText="Matches your Manav Sampada EHMS code"
                    />

                    {/* File Upload Box */}
                    <Box>
                      <Paper
                        variant="outlined"
                        sx={{
                          p: 3,
                          textAlign: 'center',
                          border: '2px dashed #2185AA',
                          bgcolor: 'rgba(33, 133, 170, 0.02)',
                          borderRadius: 2,
                          cursor: 'pointer',
                          '&:hover': { bgcolor: 'rgba(33, 133, 170, 0.05)' }
                        }}
                        component="label"
                      >
                        <input
                          type="file"
                          accept="image/*,application/pdf"
                          hidden
                          onChange={handleFileChange}
                        />
                        <Typography variant="body1" fontWeight={700} color="#2185AA">
                          {file ? `Selected: ${file.name}` : 'Click or Drag File Here to Upload'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block" mt={0.5}>
                          {file ? `${(file.size / 1024).toFixed(1)} KB` : 'Official Service Book front page, EHMS ID, or Appointment Letter'}
                        </Typography>
                      </Paper>
                    </Box>

                    {/* Image Preview */}
                    {previewUrl && (
                      <Box sx={{ textAlign: 'center', p: 1, bgcolor: '#F1F5F9', borderRadius: 2 }}>
                        <Typography variant="caption" fontWeight={700} color="#475569" display="block" mb={1}>
                          DOCUMENT PREVIEW
                        </Typography>
                        <Box
                          component="img"
                          src={previewUrl}
                          alt="KYC Preview"
                          sx={{ maxHeight: 200, maxWidth: '100%', objectFit: 'contain', borderRadius: 1 }}
                        />
                      </Box>
                    )}

                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      disabled={submitting}
                      sx={{
                        bgcolor: '#2185AA',
                        py: 1.5,
                        fontWeight: 700,
                        fontSize: '1rem',
                        '&:hover': { bgcolor: '#186885' }
                      }}
                    >
                      {submitting ? <CircularProgress size={24} sx={{ color: '#FFFFFF' }} /> : 'Submit for Admin Verification'}
                    </Button>
                  </Stack>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Right Column: Verification Guidelines & Live Timeline */}
          <Grid item xs={12} md={5}>
            <Stack spacing={3}>
              <Card sx={{ borderRadius: 3, boxShadow: '0 8px 30px rgba(15,23,42,0.06)' }}>
                <Box sx={{ p: 2.5, bgcolor: '#FFFFFF', borderBottom: '1px solid #E2E8F0' }}>
                  <Typography variant="subtitle1" fontWeight={700} color="#1A365D">
                    Verification Timeline & Benefits
                  </Typography>
                </Box>
                <CardContent sx={{ p: 2.5 }}>
                  <Stack spacing={2.5}>
                    <Box display="flex" gap={2}>
                      <Box sx={{ width: 32, height: 32, borderRadius: '50%', bgcolor: '#2185AA', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.85rem', flexShrink: 0 }}>
                        1
                      </Box>
                      <Box>
                        <Typography variant="body2" fontWeight={700} color="#1A365D">Document Submission</Typography>
                        <Typography variant="caption" color="text.secondary">
                          Upload your authentic ID or Service Book copy issued by UP Basic Education Department.
                        </Typography>
                      </Box>
                    </Box>

                    <Box display="flex" gap={2}>
                      <Box sx={{ width: 32, height: 32, borderRadius: '50%', bgcolor: '#2185AA', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.85rem', flexShrink: 0 }}>
                        2
                      </Box>
                      <Box>
                        <Typography variant="body2" fontWeight={700} color="#1A365D">Officer Cross-Check</Typography>
                        <Typography variant="caption" color="text.secondary">
                          Our administration verifies the EHMS code against posting district and block records.
                        </Typography>
                      </Box>
                    </Box>

                    <Box display="flex" gap={2}>
                      <Box sx={{ width: 32, height: 32, borderRadius: '50%', bgcolor: '#2C8C58', color: '#FFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.85rem', flexShrink: 0 }}>
                        3
                      </Box>
                      <Box>
                        <Typography variant="body2" fontWeight={700} color="#2C8C58">Verified Badge & Contact Access</Typography>
                        <Typography variant="caption" color="text.secondary">
                          Gain full contact exchange access with reciprocal teacher matches across all 75 districts.
                        </Typography>
                      </Box>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>

              {/* Verified Teacher Guidelines */}
              <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 2, bgcolor: '#FFFFFF' }}>
                <Typography variant="subtitle2" fontWeight={700} color="#1A365D" gutterBottom>
                  📋 Accepted Documents for UP Teachers
                </Typography>
                <Typography variant="caption" color="text.secondary" paragraph>
                  • <b>Manav Sampada eHRMS ID</b> displaying your name, employee code, and school name.<br />
                  • <b>Service Book Page 1</b> bearing the official signature of the Block Education Officer (BEO) / BSA.<br />
                  • <b>Official Samayojan / Posting Order</b> from the District Education Authority.
                </Typography>
                <Button
                  component={Link}
                  to="/dashboard"
                  variant="outlined"
                  size="small"
                  fullWidth
                  sx={{ borderColor: '#2185AA', color: '#2185AA', fontWeight: 700 }}
                >
                  Return to Teacher Dashboard
                </Button>
              </Paper>
            </Stack>
          </Grid>
        </Grid>
      </Container>

      <Footer />
    </Box>
  )
}
