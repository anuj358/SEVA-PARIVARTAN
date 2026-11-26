import React from 'react'
import { Link } from 'react-router-dom'
import { Box, Container, Grid, Typography, Stack, Divider } from '@mui/material'

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: '#1A365D', color: '#F8FAFC', pt: 8, pb: 4, mt: 'auto' }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Col 1: Brand & Overview */}
          <Grid item xs={12} md={4}>
            <Stack spacing={2}>
              <Box display="flex" alignItems="center" gap={1.5}>
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '8px',
                    overflow: 'hidden',
                    bgcolor: '#2185AA',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <img src="/logo.png" alt="Seva Parivartan" style={{ width: 36, height: 36, objectFit: 'contain' }} />
                </Box>
                <Typography variant="h6" fontWeight={800} color="#FFFFFF" letterSpacing="0.5px">
                  SEVA PARIVARTAN 2.0
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: '#94A3B8', lineHeight: 1.6 }}>
                The official mutual transfer matching portal for teachers and basic education staff across all 75 districts of Uttar Pradesh. Powered by intelligent geodesic matching and OTP-verified authentication.
              </Typography>
              <Typography variant="caption" sx={{ color: '#64748B' }}>
                Governed under UP Basic Education Transfer Guidelines & Intra-State Relocation Framework.
              </Typography>
            </Stack>
          </Grid>

          {/* Col 2: Quick Links */}
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="subtitle1" fontWeight={700} color="#FFFFFF" gutterBottom>
              Navigation
            </Typography>
            <Stack spacing={1}>
              <Link to="/" style={{ color: '#CBD5E1', fontSize: '0.9rem', textDecoration: 'none' }}>Home</Link>
              <Link to="/register" style={{ color: '#CBD5E1', fontSize: '0.9rem', textDecoration: 'none' }}>Teacher Registration</Link>
              <Link to="/login" style={{ color: '#CBD5E1', fontSize: '0.9rem', textDecoration: 'none' }}>Account Login</Link>
              <Link to="/matches" style={{ color: '#CBD5E1', fontSize: '0.9rem', textDecoration: 'none' }}>Reciprocal Matches</Link>
              <Link to="/kyc" style={{ color: '#CBD5E1', fontSize: '0.9rem', textDecoration: 'none' }}>Service Verification</Link>
            </Stack>
          </Grid>

          {/* Col 3: Key UP Districts */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="subtitle1" fontWeight={700} color="#FFFFFF" gutterBottom>
              Top Transfer Hubs
            </Typography>
            <Grid container spacing={1}>
              {['Lucknow', 'Agra', 'Kanpur Nagar', 'Varanasi', 'Prayagraj', 'Mathura', 'Meerut', 'Gorakhpur', 'Bareilly', 'Aligarh'].map((district) => (
                <Grid item xs={6} key={district}>
                  <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.85rem' }}>
                    • {district}
                  </Typography>
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* Col 4: Support & Helpdesk */}
          <Grid item xs={12} md={3}>
            <Typography variant="subtitle1" fontWeight={700} color="#FFFFFF" gutterBottom>
              Helpdesk & Support
            </Typography>
            <Stack spacing={1.5}>
              <Typography variant="body2" sx={{ color: '#CBD5E1' }}>
                <strong>Toll-Free Helpline:</strong><br />
                1800-180-5310 (Mon-Sat, 9AM-6PM)
              </Typography>
              <Typography variant="body2" sx={{ color: '#CBD5E1' }}>
                <strong>Support Email:</strong><br />
                support@sevaparivartan.org
              </Typography>
              <Typography variant="body2" sx={{ color: '#CBD5E1' }}>
                <strong>Technical Cell:</strong><br />
                Directorate of Basic Education, Lucknow, UP
              </Typography>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: '#334155', my: 4 }} />

        <Box display="flex" flexDirection={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems="center" gap={2}>
          <Typography variant="caption" sx={{ color: '#94A3B8' }}>
            © {new Date().getFullYear()} Seva Parivartan 2.0. All Rights Reserved. Designed for Uttar Pradesh Shikshak Parivar.
          </Typography>
          <Box display="flex" gap={3}>
            <Link to="/" style={{ color: '#94A3B8', fontSize: '0.8rem', textDecoration: 'none' }}>Privacy Policy</Link>
            <Link to="/" style={{ color: '#94A3B8', fontSize: '0.8rem', textDecoration: 'none' }}>Terms of Service</Link>
            <Link to="/" style={{ color: '#94A3B8', fontSize: '0.8rem', textDecoration: 'none' }}>Govt Circulars</Link>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}
