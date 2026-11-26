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
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { useAuth } from '../context/AuthContext'
import { api } from '../utils/api'

export default function AdminDashboardPage() {
  const navigate = useNavigate()
  const { user, loading: authLoading } = useAuth()

  const [metrics, setMetrics] = useState<any>(null)
  const [teachers, setTeachers] = useState<any[]>([])
  const [pendingKyc, setPendingKyc] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  // KYC Review modal
  const [selectedKyc, setSelectedKyc] = useState<any>(null)
  const [remarks, setRemarks] = useState('')
  const [actionLoading, setActionLoading] = useState(false)

  const fetchAdminData = async () => {
    try {
      setLoading(true)
      const [mRes, tRes, kRes] = await Promise.all([
        api.get('/admin/metrics'),
        api.get('/admin/teachers'),
        api.get('/admin/kyc-pending')
      ])

      setMetrics(mRes.data?.data || null)
      setTeachers(tRes.data?.data || [])
      setPendingKyc(kRes.data?.data || [])
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to load administration data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        navigate('/login')
      } else if (user.role !== 'ADMIN') {
        navigate('/dashboard')
      } else {
        fetchAdminData()
      }
    }
  }, [user, authLoading, navigate])

  const handleVerifyKyc = async (approved: boolean) => {
    if (!selectedKyc) return
    setActionLoading(true)
    setError('')
    setSuccessMsg('')

    try {
      await api.post('/admin/verify-kyc', {
        documentId: selectedKyc.id,
        approved,
        remarks: remarks || (approved ? 'Verified by Administration' : 'Document rejected')
      })
      setSuccessMsg(`KYC document for ${selectedKyc.teacherName} marked as ${approved ? 'VERIFIED' : 'REJECTED'}`)
      setSelectedKyc(null)
      setRemarks('')
      fetchAdminData()
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Failed to update KYC status')
    } finally {
      setActionLoading(false)
    }
  }

  const filteredTeachers = teachers.filter((t) => {
    const q = searchQuery.toLowerCase()
    return (
      (t.fullName && t.fullName.toLowerCase().includes(q)) ||
      (t.employeeId && t.employeeId.toLowerCase().includes(q)) ||
      (t.currentPosting?.district && t.currentPosting.district.toLowerCase().includes(q)) ||
      (t.desiredPosting?.targetDistrict && t.desiredPosting.targetDistrict.toLowerCase().includes(q)) ||
      (t.designation && t.designation.toLowerCase().includes(q))
    )
  })

  if (loading || authLoading) {
    return (
      <Box display="flex" minHeight="100vh" flexDirection="column" bgcolor="#F8FAFC">
        <Header />
        <Container sx={{ py: 12, textAlign: 'center' }}>
          <CircularProgress sx={{ color: '#2185AA' }} />
          <Typography mt={2} color="text.secondary">Loading Administration Dashboard...</Typography>
        </Container>
        <Footer />
      </Box>
    )
  }

  return (
    <Box display="flex" minHeight="100vh" flexDirection="column" bgcolor="#F8FAFC">
      <Header />

      <Container maxWidth="xl" sx={{ py: 5 }}>
        {/* Admin Header */}
        <Stack spacing={1} mb={4}>
          <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
            <Box>
              <Typography variant="caption" sx={{ color: '#2185AA', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase' }}>
                SEVA PARIVARTAN 2.0 • PORTAL ADMINISTRATION
              </Typography>
              <Typography variant="h4" fontWeight={800} color="#1A365D">
                Uttar Pradesh State Oversight Dashboard
              </Typography>
            </Box>
            <Chip
              label="ADMINISTRATOR PRIVILEGES"
              sx={{ bgcolor: '#1A365D', color: '#FFFFFF', fontWeight: 800, borderRadius: 2 }}
            />
          </Box>
          <Typography variant="body2" color="text.secondary">
            Monitor teacher registrations, reciprocal matching performance, and verify service book documents across all 75 districts.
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

        {/* 4 Metric Cards */}
        <Grid container spacing={3} mb={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(15,23,42,0.06)', borderLeft: '4px solid #2185AA' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={700} textTransform="uppercase">
                  Total Teachers
                </Typography>
                <Typography variant="h3" fontWeight={800} color="#1A365D" mt={0.5}>
                  {metrics?.totalTeachers || teachers.length || 0}
                </Typography>
                <Typography variant="caption" color="#2185AA" fontWeight={600}>
                  Active in UP Basic Education
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(15,23,42,0.06)', borderLeft: '4px solid #2C8C58' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={700} textTransform="uppercase">
                  Districts Covered
                </Typography>
                <Typography variant="h3" fontWeight={800} color="#2C8C58" mt={0.5}>
                  {metrics?.totalDistricts || 75}
                </Typography>
                <Typography variant="caption" color="#2C8C58" fontWeight={600}>
                  100% of Uttar Pradesh
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(15,23,42,0.06)', borderLeft: '4px solid #F59E0B' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={700} textTransform="uppercase">
                  Pending KYC Reviews
                </Typography>
                <Typography variant="h3" fontWeight={800} color="#F59E0B" mt={0.5}>
                  {metrics?.pendingKycVerifications || pendingKyc.length || 0}
                </Typography>
                <Typography variant="caption" color="#F59E0B" fontWeight={600}>
                  Service Books awaiting action
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(15,23,42,0.06)', borderLeft: '4px solid #6366F1' }}>
              <CardContent sx={{ p: 3 }}>
                <Typography variant="caption" color="text.secondary" fontWeight={700} textTransform="uppercase">
                  Mutual Matches Created
                </Typography>
                <Typography variant="h3" fontWeight={800} color="#6366F1" mt={0.5}>
                  {metrics?.activeTransfers || 4}
                </Typography>
                <Typography variant="caption" color="#6366F1" fontWeight={600}>
                  Reciprocal transfer pairings
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Section: Pending KYC Verifications */}
        {pendingKyc.length > 0 && (
          <Box mb={5}>
            <Typography variant="h5" fontWeight={800} color="#1A365D" mb={2}>
              Pending KYC Verification Queue ({pendingKyc.length})
            </Typography>
            <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(15,23,42,0.06)' }}>
              <TableContainer>
                <Table>
                  <TableHead sx={{ bgcolor: '#F8FAFC' }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 700, color: '#1A365D' }}>Teacher Name</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: '#1A365D' }}>District / Block</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: '#1A365D' }}>Document Type</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: '#1A365D' }}>Identification No.</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: '#1A365D' }}>Status</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: '#1A365D', textAlign: 'right' }}>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {pendingKyc.map((doc) => (
                      <TableRow key={doc.id} hover>
                        <TableCell sx={{ fontWeight: 600 }}>{doc.teacherName || 'Teacher'}</TableCell>
                        <TableCell>{doc.district} / {doc.block}</TableCell>
                        <TableCell>{doc.documentType}</TableCell>
                        <TableCell>{doc.documentNumber}</TableCell>
                        <TableCell>
                          <Chip label="PENDING" size="small" sx={{ bgcolor: '#FEF3C7', color: '#D97706', fontWeight: 700 }} />
                        </TableCell>
                        <TableCell sx={{ textAlign: 'right' }}>
                          <Button
                            variant="contained"
                            size="small"
                            onClick={() => {
                              setSelectedKyc(doc)
                              setRemarks('')
                            }}
                            sx={{ bgcolor: '#2185AA', fontWeight: 700, '&:hover': { bgcolor: '#186885' } }}
                          >
                            Review & Verify
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Card>
          </Box>
        )}

        {/* Section: Live Teachers Directory */}
        <Box>
          <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2} mb={2}>
            <Typography variant="h5" fontWeight={800} color="#1A365D">
              Registered UP Teachers Directory ({filteredTeachers.length})
            </Typography>
            <TextField
              size="small"
              placeholder="Search by name, district, designation, EHMS..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              sx={{ width: 320, bgcolor: '#FFFFFF', borderRadius: 2 }}
            />
          </Box>

          <Card sx={{ borderRadius: 3, boxShadow: '0 4px 20px rgba(15,23,42,0.06)' }}>
            <TableContainer>
              <Table>
                <TableHead sx={{ bgcolor: '#F8FAFC' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700, color: '#1A365D' }}>Teacher Name & EHMS</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1A365D' }}>Designation</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1A365D' }}>Current Posting</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1A365D' }}>Desired Transfer</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1A365D' }}>KYC Status</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: '#1A365D' }}>Contact Email</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredTeachers.map((t) => (
                    <TableRow key={t.id} hover>
                      <TableCell>
                        <Typography variant="body2" fontWeight={700} color="#1A365D">
                          {t.fullName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {t.employeeId || 'UP-EHMS'}
                        </Typography>
                      </TableCell>
                      <TableCell>{t.designation || 'Teacher'}</TableCell>
                      <TableCell>
                        <Chip
                          label={`${t.currentPosting?.district || 'Agra'} (${t.currentPosting?.block || 'Achhnera'})`}
                          size="small"
                          sx={{ bgcolor: '#E0F2FE', color: '#0369A1', fontWeight: 600 }}
                        />
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={`${t.desiredPosting?.targetDistrict || 'Mathura'} (${t.desiredPosting?.preferredBlock || 'Any'})`}
                          size="small"
                          sx={{ bgcolor: '#DCFCE7', color: '#15803D', fontWeight: 600 }}
                        />
                      </TableCell>
                      <TableCell>
                        {t.kycStatus === 'VERIFIED' ? (
                          <Chip label="VERIFIED" size="small" sx={{ bgcolor: '#DCFCE7', color: '#15803D', fontWeight: 700 }} />
                        ) : (
                          <Chip label="PENDING" size="small" sx={{ bgcolor: '#FEF3C7', color: '#D97706', fontWeight: 700 }} />
                        )}
                      </TableCell>
                      <TableCell sx={{ color: 'text.secondary', fontSize: '0.85rem' }}>
                        {t.email}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Box>

        {/* KYC Review Dialog */}
        <Dialog open={Boolean(selectedKyc)} onClose={() => setSelectedKyc(null)} maxWidth="sm" fullWidth>
          <DialogTitle sx={{ fontWeight: 800, color: '#1A365D', borderBottom: '1px solid #E2E8F0' }}>
            Review KYC Document: {selectedKyc?.teacherName}
          </DialogTitle>
          <DialogContent sx={{ pt: 3 }}>
            <Stack spacing={2} mt={1}>
              <Typography variant="body2">
                <b>Teacher:</b> {selectedKyc?.teacherName}
              </Typography>
              <Typography variant="body2">
                <b>District / Block:</b> {selectedKyc?.district} / {selectedKyc?.block}
              </Typography>
              <Typography variant="body2">
                <b>Document Identification:</b> {selectedKyc?.documentNumber} ({selectedKyc?.documentType})
              </Typography>

              <TextField
                label="Admin Verification Remarks"
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                multiline
                rows={2}
                fullWidth
                size="small"
                placeholder="e.g. Manav Sampada service record confirmed."
              />
            </Stack>
          </DialogContent>
          <DialogActions sx={{ p: 2.5, borderTop: '1px solid #E2E8F0' }}>
            <Button onClick={() => setSelectedKyc(null)} color="inherit">
              Cancel
            </Button>
            <Button
              onClick={() => handleVerifyKyc(false)}
              color="error"
              variant="outlined"
              disabled={actionLoading}
            >
              Reject KYC
            </Button>
            <Button
              onClick={() => handleVerifyKyc(true)}
              variant="contained"
              sx={{ bgcolor: '#2C8C58', '&:hover': { bgcolor: '#226E45' } }}
              disabled={actionLoading}
            >
              Approve & Verify
            </Button>
          </DialogActions>
        </Dialog>
      </Container>

      <Footer />
    </Box>
  )
}
