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
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  CircularProgress,
  Paper
} from '@mui/material'
import Header from '../components/Header'
import Footer from '../components/Footer'
import DistrictCascader from '../components/DistrictCascader'
import { useAuth } from '../context/AuthContext'
import { api } from '../utils/api'

export default function DashboardPage() {
  const navigate = useNavigate()
  const { user, loading: authLoading, refreshUser } = useAuth()

  const [profile, setProfile] = useState<any>(null)
  const [matchesCount, setMatchesCount] = useState(0)
  const [transferRequests, setTransferRequests] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Preference Edit Modal state
  const [openModal, setOpenModal] = useState(false)
  const [targetDistrict, setTargetDistrict] = useState('')
  const [preferredBlock, setPreferredBlock] = useState('')
  const [modalLoading, setModalLoading] = useState(false)
  const [modalSuccess, setModalSuccess] = useState('')

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const [profRes, matchRes, reqRes] = await Promise.all([
        api.get('/profile/me'),
        api.get('/matches/candidates'),
        api.get('/matches/my-requests')
      ])

      const pData = profRes.data?.data || profRes.data
      setProfile(pData)
      if (pData?.desiredPosting) {
        setTargetDistrict(pData.desiredPosting.targetDistrict || '')
        setPreferredBlock(pData.desiredPosting.preferredBlock || '')
      }

      const mData = matchRes.data?.data || []
      setMatchesCount(Array.isArray(mData) ? mData.length : 0)

      const rData = reqRes.data?.data || []
      setTransferRequests(Array.isArray(rData) ? rData : [])
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        navigate('/login')
      } else {
        fetchDashboardData()
      }
    }
  }, [user, authLoading, navigate])

  const handleUpdatePreferences = async (e: React.FormEvent) => {
    e.preventDefault()
    setModalLoading(true)
    setModalSuccess('')
    setError('')

    try {
      await api.put('/profile/update-preference', {
        targetDistrict,
        preferredBlock
      })
      setModalSuccess('Transfer preferences updated!')
      await fetchDashboardData()
      await refreshUser()
      setTimeout(() => {
        setOpenModal(false)
        setModalSuccess('')
      }, 1000)
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to update preferences')
    } finally {
      setModalLoading(false)
    }
  }

  if (authLoading || loading) {
    return (
      <Box display="flex" minHeight="100vh" flexDirection="column" bgcolor="#F8FAFC">
        <Header />
        <Container sx={{ py: 12, textAlign: 'center' }}>
          <CircularProgress sx={{ color: '#2185AA' }} />
          <Typography mt={2} color="text.secondary">Loading Teacher Dashboard...</Typography>
        </Container>
        <Footer />
      </Box>
    )
  }

  return (
    <Box display="flex" minHeight="100vh" flexDirection="column" bgcolor="#F8FAFC">
      <Header />

      <Container maxWidth="lg" sx={{ py: 5 }}>
        {/* Welcome Header */}
        <Stack spacing={1} mb={4}>
          <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
            <Box>
              <Typography variant="caption" sx={{ color: '#2185AA', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase' }}>
                SHIKSHAK SEVA PARIVARTAN PORTAL
              </Typography>
              <Typography variant="h4" fontWeight={800} color="#1A365D">
                Welcome, {profile?.fullName || user?.name}
              </Typography>
            </Box>
            <Chip
              label={profile?.kycStatus === 'VERIFIED' ? '✓ GOVT TEACHER VERIFIED' : '⏳ PENDING KYC VERIFICATION'}
              sx={{
                bgcolor: profile?.kycStatus === 'VERIFIED' ? '#2C8C58' : '#F59E0B',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '0.8rem',
                borderRadius: 2
              }}
            />
          </Box>
          <Typography variant="body2" color="text.secondary">
            EHMS: <b>{profile?.employeeId || 'UP-EHMS'}</b> • Cadre: <b>{profile?.cadre || 'Primary'}</b> • Designation: <b>{profile?.designation}</b>
          </Typography>
        </Stack>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {/* 3 Overview Action Cards */}
        <Grid container spacing={3} mb={4}>
          {/* Card 1: Matches Counter */}
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', borderRadius: 3, borderLeft: '5px solid #2185AA', boxShadow: '0 4px 20px rgba(15,23,42,0.06)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={700} textTransform="uppercase">
                  Mutual Transfer Matches
                </Typography>
                <Typography variant="h3" fontWeight={800} color="#2185AA" mt={1}>
                  {matchesCount}
                </Typography>
                <Typography variant="body2" color="text.secondary" mt={0.5}>
                  Compatible UP teacher pairings desiring mutual exchange.
                </Typography>
                <Button
                  component={Link}
                  to="/matches"
                  variant="contained"
                  size="small"
                  sx={{ mt: 2, bgcolor: '#2185AA', fontWeight: 700, '&:hover': { bgcolor: '#186885' } }}
                >
                  View Potential Matches →
                </Button>
              </CardContent>
            </Card>
          </Grid>

          {/* Card 2: Current Posting */}
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', borderRadius: 3, borderLeft: '5px solid #64748B', boxShadow: '0 4px 20px rgba(15,23,42,0.06)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={700} textTransform="uppercase">
                  Current Posting in UP
                </Typography>
                <Typography variant="h5" fontWeight={800} color="#1A365D" mt={1}>
                  {profile?.currentPosting?.district} ({profile?.currentPosting?.block})
                </Typography>
                <Typography variant="body2" color="text.secondary" mt={0.5}>
                  {profile?.currentPosting?.schoolName || 'Primary School'}<br />
                  {profile?.currentPosting?.schoolAddress || profile?.currentPosting?.district}
                </Typography>
                <Chip label="STATE: UTTAR PRADESH" size="small" sx={{ mt: 2, bgcolor: '#F1F5F9', color: '#475569', fontWeight: 700 }} />
              </CardContent>
            </Card>
          </Grid>

          {/* Card 3: Desired Target District */}
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', borderRadius: 3, borderLeft: '5px solid #2C8C58', boxShadow: '0 4px 20px rgba(15,23,42,0.06)' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={700} textTransform="uppercase">
                  Target Transfer Preference
                </Typography>
                <Typography variant="h5" fontWeight={800} color="#2C8C58" mt={1}>
                  {profile?.desiredPosting?.targetDistrict}
                </Typography>
                <Typography variant="body2" color="text.secondary" mt={0.5}>
                  Preferred Block: <b>{profile?.desiredPosting?.preferredBlock || 'Any Block in District'}</b>
                </Typography>
                <Button
                  onClick={() => setOpenModal(true)}
                  variant="outlined"
                  size="small"
                  sx={{ mt: 2, color: '#2C8C58', borderColor: '#2C8C58', fontWeight: 700 }}
                >
                  Edit Transfer Preferences
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Transfer Requests Status Section */}
        <Box mb={4}>
          <Typography variant="h5" fontWeight={800} color="#1A365D" mb={2}>
            Mutual Transfer Contact Requests
          </Typography>
          {transferRequests.length === 0 ? (
            <Paper variant="outlined" sx={{ p: 4, textAlign: 'center', borderRadius: 3, bgcolor: '#FFFFFF' }}>
              <Typography variant="body1" color="text.secondary">
                No active contact requests. Find candidates on the Matches page and send a contact exchange request.
              </Typography>
              <Button component={Link} to="/matches" variant="contained" sx={{ mt: 2, bgcolor: '#2185AA', fontWeight: 700 }}>
                Explore 100% Reciprocal Matches
              </Button>
            </Paper>
          ) : (
            <Grid container spacing={2}>
              {transferRequests.map((req) => (
                <Grid item xs={12} md={6} key={req.id}>
                  <Card sx={{ borderRadius: 2, p: 2, border: '1px solid #E2E8F0' }}>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Box>
                        <Typography variant="subtitle1" fontWeight={700} color="#1A365D">
                          {req.senderName} ↔ {req.receiverName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {req.senderDistrict} ({req.senderBlock}) ⇄ {req.receiverDistrict} ({req.receiverBlock})
                        </Typography>
                      </Box>
                      <Chip
                        label={req.status}
                        size="small"
                        sx={{
                          bgcolor: req.status === 'ACCEPTED' ? '#DCFCE7' : req.status === 'REJECTED' ? '#FEE2E2' : '#FEF3C7',
                          color: req.status === 'ACCEPTED' ? '#15803D' : req.status === 'REJECTED' ? '#B91C1C' : '#B45309',
                          fontWeight: 800
                        }}
                      />
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}
        </Box>

        {/* Preference Editor Modal */}
        <Dialog open={openModal} onClose={() => setOpenModal(false)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ fontWeight: 800, color: '#1A365D', borderBottom: '1px solid #E2E8F0' }}>
            Update Desired Posting Preference
          </DialogTitle>
          <Box component="form" onSubmit={handleUpdatePreferences}>
            <DialogContent sx={{ pt: 3 }}>
              {modalSuccess && <Alert severity="success" sx={{ mb: 2 }}>{modalSuccess}</Alert>}
              <Stack spacing={2}>
                <DistrictCascader
                  district={targetDistrict}
                  block={preferredBlock}
                  onDistrictChange={(d) => setTargetDistrict(d)}
                  onBlockChange={(b) => setPreferredBlock(b)}
                  districtLabel="Desired UP District (इच्छित ज़िला)"
                  blockLabel="Preferred Block (इच्छित ब्लॉक - Optional)"
                  required={true}
                />
              </Stack>
            </DialogContent>
            <DialogActions sx={{ p: 2.5, borderTop: '1px solid #E2E8F0' }}>
              <Button onClick={() => setOpenModal(false)} color="inherit">
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                disabled={modalLoading || !targetDistrict}
                sx={{ bgcolor: '#2185AA', fontWeight: 700, '&:hover': { bgcolor: '#186885' } }}
              >
                {modalLoading ? <CircularProgress size={20} sx={{ color: '#FFFFFF' }} /> : 'Save Changes'}
              </Button>
            </DialogActions>
          </Box>
        </Dialog>
      </Container>

      <Footer />
    </Box>
  )
}
