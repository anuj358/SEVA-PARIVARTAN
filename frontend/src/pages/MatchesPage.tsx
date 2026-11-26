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
  CardActions,
  Chip,
  Stack,
  Divider,
  Alert,
  CircularProgress,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField
} from '@mui/material'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useAuth } from '../context/AuthContext'
import { api } from '../utils/api'

export default function MatchesPage() {
  const navigate = useNavigate()
  const { user, loading: authLoading } = useAuth()

  const [matches, setMatches] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')

  // Contact request modal
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null)
  const [contactMessage, setContactMessage] = useState('Greetings. I would like to explore a mutual transfer exchange with you.')
  const [actionLoading, setActionLoading] = useState(false)

  const fetchMatches = async () => {
    try {
      setLoading(true)
      const { data } = await api.get('/matches/candidates')
      const list = data?.data || []
      setMatches(Array.isArray(list) ? list : [])
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to load match candidates')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        navigate('/login')
      } else {
        fetchMatches()
      }
    }
  }, [user, authLoading, navigate])

  const handleSendContactRequest = async () => {
    if (!selectedCandidate) return
    setActionLoading(true)
    setError('')
    setSuccessMsg('')

    try {
      await api.post('/matches/request-contact', {
        targetProfileId: selectedCandidate.profileId,
        message: contactMessage
      })
      setSuccessMsg(`Contact request sent to ${selectedCandidate.maskedName}!`)
      setSelectedCandidate(null)
      fetchMatches()
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to send contact request')
    } finally {
      setActionLoading(false)
    }
  }

  const handleRespondContact = async (candidate: any, action: 'ACCEPT' | 'REJECT') => {
    setActionLoading(true)
    setError('')
    setSuccessMsg('')

    try {
      await api.post('/matches/respond-contact', {
        targetProfileId: candidate.profileId,
        action
      })
      setSuccessMsg(`Contact request ${action === 'ACCEPT' ? 'accepted! Contact details unlocked.' : 'declined.'}`)
      fetchMatches()
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to respond to request')
    } finally {
      setActionLoading(false)
    }
  }

  if (authLoading || loading) {
    return (
      <Box display="flex" minHeight="100vh" flexDirection="column" bgcolor="#F8FAFC">
        <Header />
        <Container sx={{ py: 12, textAlign: 'center' }}>
          <CircularProgress sx={{ color: '#2185AA' }} />
          <Typography mt={2} color="text.secondary">Evaluating mutual transfer pairings...</Typography>
        </Container>
        <Footer />
      </Box>
    )
  }

  return (
    <Box display="flex" minHeight="100vh" flexDirection="column" bgcolor="#F8FAFC">
      <Header />

      <Container maxWidth="lg" sx={{ py: 5 }}>
        {/* Page Header */}
        <Stack spacing={1} mb={4}>
          <Typography variant="caption" sx={{ color: '#2185AA', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase' }}>
            RECIPROCAL MATCHING ENGINE
          </Typography>
          <Typography variant="h4" fontWeight={800} color="#1A365D">
            Potential Mutual Transfer Partners ({matches.length})
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Matches ranked by exact reciprocal district requirements, block geodesic proximity (Haversine formula), and cadre compatibility.
          </Typography>
        </Stack>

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

        {matches.length === 0 ? (
          <Paper sx={{ p: 6, textAlign: 'center', borderRadius: 3, bgcolor: '#FFFFFF', border: '1px solid #E2E8F0' }}>
            <Typography variant="h6" fontWeight={700} color="#1A365D" gutterBottom>
              No exact reciprocal matches found currently
            </Typography>
            <Typography variant="body2" color="text.secondary" maxWidth={500} mx="auto" mb={3}>
              Try broadening your target preference block or check back soon as more teachers register from your desired district.
            </Typography>
            <Button component={Link} to="/dashboard" variant="outlined" sx={{ color: '#2185AA', borderColor: '#2185AA', fontWeight: 700 }}>
              Edit Posting Preferences
            </Button>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {matches.map((m) => {
              const is100 = m.matchScore >= 95
              const isAccepted = m.contactRequestStatus === 'ACCEPTED'

              return (
                <Grid item xs={12} md={6} key={m.profileId}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      border: is100 ? '2px solid #2C8C58' : '1px solid #E2E8F0',
                      boxShadow: '0 6px 24px rgba(15,23,42,0.06)',
                      position: 'relative'
                    }}
                  >
                    <Box sx={{ p: 3, pb: 2 }}>
                      <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                        <Box>
                          <Typography variant="h6" fontWeight={800} color="#1A365D">
                            {isAccepted ? m.fullName : m.maskedName}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" fontWeight={600}>
                            EHMS: {isAccepted ? m.employeeIdMasked : m.employeeIdMasked} • {m.designation}
                          </Typography>
                        </Box>
                        <Box textAlign="right">
                          <Chip
                            label={`${Math.round(m.matchScore)}% MATCH`}
                            sx={{
                              bgcolor: is100 ? '#2C8C58' : '#2185AA',
                              color: '#FFFFFF',
                              fontWeight: 800,
                              fontSize: '0.85rem'
                            }}
                          />
                          <Typography variant="caption" display="block" color="text.secondary" mt={0.5}>
                            ~ {m.distanceKm} km apart
                          </Typography>
                        </Box>
                      </Box>

                      {/* Location Comparison Box */}
                      <Box sx={{ bgcolor: '#F8FAFC', p: 2, borderRadius: 2, border: '1px solid #E2E8F0', mb: 2 }}>
                        <Grid container spacing={2}>
                          <Grid item xs={6}>
                            <Typography variant="caption" color="#64748B" fontWeight={700} display="block">
                              CURRENT POSTING
                            </Typography>
                            <Typography variant="body2" fontWeight={700} color="#1A365D">
                              {m.currentPosting?.district} ({m.currentPosting?.block})
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {m.currentPosting?.schoolName || 'Primary School'}
                            </Typography>
                          </Grid>
                          <Grid item xs={6}>
                            <Typography variant="caption" color="#2C8C58" fontWeight={700} display="block">
                              DESIRED TRANSFER
                            </Typography>
                            <Typography variant="body2" fontWeight={700} color="#2C8C58">
                              {m.desiredPosting?.targetDistrict} ({m.desiredPosting?.preferredBlock || 'Any'})
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              Target District in UP
                            </Typography>
                          </Grid>
                        </Grid>
                      </Box>

                      {/* Unlocked Contact Details (if accepted) */}
                      {isAccepted && (
                        <Box sx={{ p: 2, bgcolor: '#DCFCE7', borderRadius: 2, mb: 2, border: '1px solid #86EFAC' }}>
                          <Typography variant="caption" fontWeight={800} color="#15803D" display="block">
                            ✓ CONTACT UNLOCKED
                          </Typography>
                          <Typography variant="body2" fontWeight={700} color="#1A365D">
                            Phone: {m.phone || 'Provided via Portal'}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Email: {m.email}
                          </Typography>
                        </Box>
                      )}

                      {/* Why this match reason */}
                      <Typography variant="caption" color="text.secondary">
                        <b>Why this match:</b> Same state (UP) • Reciprocal districts ({m.currentPosting?.district} ⇄ {m.desiredPosting?.targetDistrict}) • Compatible cadre ({m.cadre || 'Primary'})
                      </Typography>
                    </Box>

                    <Divider />

                    <CardActions sx={{ p: 2, px: 3, justifyContent: 'space-between', bgcolor: '#FFFFFF' }}>
                      <Box>
                        {m.contactRequestStatus === 'SENT_PENDING' && (
                          <Chip label="Contact Request Sent (Pending)" size="small" sx={{ bgcolor: '#FEF3C7', color: '#D97706', fontWeight: 700 }} />
                        )}
                        {m.contactRequestStatus === 'RECEIVED_PENDING' && (
                          <Chip label="Incoming Contact Request!" size="small" sx={{ bgcolor: '#E0F2FE', color: '#0369A1', fontWeight: 700 }} />
                        )}
                      </Box>

                      <Box display="flex" gap={1}>
                        {m.contactRequestStatus === 'NONE' && (
                          <Button
                            variant="contained"
                            size="small"
                            onClick={() => setSelectedCandidate(m)}
                            sx={{ bgcolor: '#2185AA', fontWeight: 700, '&:hover': { bgcolor: '#186885' } }}
                          >
                            Request Mutual Contact
                          </Button>
                        )}

                        {m.contactRequestStatus === 'RECEIVED_PENDING' && (
                          <>
                            <Button
                              variant="outlined"
                              size="small"
                              color="error"
                              onClick={() => handleRespondContact(m, 'REJECT')}
                            >
                              Decline
                            </Button>
                            <Button
                              variant="contained"
                              size="small"
                              sx={{ bgcolor: '#2C8C58', fontWeight: 700, '&:hover': { bgcolor: '#226E45' } }}
                              onClick={() => handleRespondContact(m, 'ACCEPT')}
                            >
                              Accept & Unlock Contact
                            </Button>
                          </>
                        )}
                      </Box>
                    </CardActions>
                  </Card>
                </Grid>
              )
            })}
          </Grid>
        )}

        {/* Contact Request Dialog */}
        <Dialog open={Boolean(selectedCandidate)} onClose={() => setSelectedCandidate(null)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ fontWeight: 800, color: '#1A365D', borderBottom: '1px solid #E2E8F0' }}>
            Request Contact: {selectedCandidate?.maskedName}
          </DialogTitle>
          <DialogContent sx={{ pt: 3 }}>
            <Stack spacing={2} mt={1}>
              <Typography variant="body2" color="text.secondary">
                Sending a contact request will notify this teacher in <b>{selectedCandidate?.currentPosting?.district}</b>. When they accept, your phone number and email will be securely exchanged.
              </Typography>
              <TextField
                label="Introduction Message"
                multiline
                rows={3}
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                fullWidth
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2.5, borderTop: '1px solid #E2E8F0' }}>
            <Button onClick={() => setSelectedCandidate(null)} color="inherit">
              Cancel
            </Button>
            <Button
              onClick={handleSendContactRequest}
              variant="contained"
              disabled={actionLoading}
              sx={{ bgcolor: '#2185AA', fontWeight: 700, '&:hover': { bgcolor: '#186885' } }}
            >
              {actionLoading ? <CircularProgress size={20} sx={{ color: '#FFFFFF' }} /> : 'Send Request'}
            </Button>
          </DialogActions>
        </Dialog>
      </Container>

      <Footer />
    </Box>
  )
}
