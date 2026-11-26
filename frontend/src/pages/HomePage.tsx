import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
  Card,
  CardContent,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  Paper,
  InputBase,
  IconButton
} from '@mui/material'
import Header from '../components/Header'
import Footer from '../components/Footer'
import upDistrictsData from '../data/up-districts-blocks'

export default function HomePage() {
  const [districtSearch, setDistrictSearch] = useState('')

  const filteredDistricts = upDistrictsData.filter((d) =>
    d.name.toLowerCase().includes(districtSearch.toLowerCase())
  )

  return (
    <Box display="flex" minHeight="100vh" flexDirection="column" bgcolor="#F8FAFC">
      <Header />

      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: '#FFFFFF',
          pt: { xs: 8, md: 12 },
          pb: { xs: 8, md: 10 },
          borderBottom: '1px solid #E2E8F0',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            {/* Left Hero Copy */}
            <Grid item xs={12} md={7}>
              <Stack spacing={3}>
                {/* State Tag */}
                <Box display="flex" alignItems="center" gap={1}>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 1,
                      px: 2,
                      py: 0.75,
                      borderRadius: '30px',
                      bgcolor: 'rgba(33, 133, 170, 0.08)',
                      border: '1px solid rgba(33, 133, 170, 0.2)'
                    }}
                  >
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#2185AA' }} />
                    <Typography variant="caption" sx={{ color: '#186885', fontWeight: 700, letterSpacing: '0.5px' }}>
                      UTTAR PRADESH BASIC EDUCATION MUTUAL TRANSFER PORTAL
                    </Typography>
                  </Box>
                </Box>

                {/* Main Headline */}
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '2.4rem', sm: '3.2rem', md: '3.8rem' },
                    fontWeight: 800,
                    lineHeight: 1.15,
                    color: '#1A365D',
                    letterSpacing: '-0.5px'
                  }}
                >
                  Secure Employee Transfers Made Simple
                </Typography>

                {/* Subtitle */}
                <Typography
                  variant="h6"
                  sx={{
                    color: '#475569',
                    fontWeight: 400,
                    lineHeight: 1.6,
                    fontSize: { xs: '1rem', md: '1.2rem' },
                    maxWidth: 620
                  }}
                >
                  Simplifying teacher and government employee relocation across all 75 districts of Uttar Pradesh through automated reciprocal matching and verified OTP workflows.
                </Typography>

                {/* CTAs */}
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} pt={1}>
                  <Button
                    component={Link}
                    to="/register"
                    variant="contained"
                    size="large"
                    sx={{
                      bgcolor: '#2185AA',
                      color: '#FFFFFF',
                      fontWeight: 700,
                      fontSize: '1rem',
                      px: 4,
                      py: 1.5,
                      borderRadius: 2,
                      boxShadow: '0 6px 20px rgba(33, 133, 170, 0.3)',
                      '&:hover': {
                        bgcolor: '#186885'
                      }
                    }}
                  >
                    Get Started
                  </Button>
                  <Button
                    component="a"
                    href="#how-it-works"
                    variant="outlined"
                    size="large"
                    sx={{
                      borderColor: '#2C8C58',
                      color: '#2C8C58',
                      fontWeight: 700,
                      fontSize: '1rem',
                      px: 3.5,
                      py: 1.5,
                      borderRadius: 2,
                      '&:hover': {
                        borderColor: '#226E45',
                        bgcolor: 'rgba(44, 140, 88, 0.05)'
                      }
                    }}
                  >
                    Learn More
                  </Button>
                </Stack>

                {/* Trust Badges */}
                <Stack direction="row" spacing={3} pt={2} alignItems="center" flexWrap="wrap" useFlexGap gap={2}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Typography variant="body2" sx={{ color: '#2C8C58', fontWeight: 800 }}>✓</Typography>
                    <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 600 }}>All 75 UP Districts</Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Typography variant="body2" sx={{ color: '#2C8C58', fontWeight: 800 }}>✓</Typography>
                    <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 600 }}>100% Reciprocal Matching</Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Typography variant="body2" sx={{ color: '#2C8C58', fontWeight: 800 }}>✓</Typography>
                    <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 600 }}>OTP Verified Credentials</Typography>
                  </Box>
                </Stack>
              </Stack>
            </Grid>

            {/* Right Hero Visual (Official 3D Brand Badge & Highlights) */}
            <Grid item xs={12} md={5}>
              <Box
                sx={{
                  position: 'relative',
                  p: { xs: 3, md: 4 },
                  borderRadius: 4,
                  bgcolor: '#FFFFFF',
                  boxShadow: '0 20px 40px -15px rgba(33, 133, 170, 0.15)',
                  border: '1px solid #E2E8F0'
                }}
              >
                {/* Official 3D Logo Showcase */}
                <Box textAlign="center" mb={3}>
                  <Box
                    sx={{
                      width: 120,
                      height: 120,
                      mx: 'auto',
                      borderRadius: 3,
                      overflow: 'hidden',
                      boxShadow: '0 12px 30px rgba(33, 133, 170, 0.3)',
                      bgcolor: '#2185AA',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 2
                    }}
                  >
                    <img
                      src="/logo.png"
                      alt="Official Seva Parivartan Logo"
                      style={{ width: 120, height: 120, objectFit: 'contain' }}
                    />
                  </Box>
                  <Typography variant="h5" fontWeight={800} color="#1A365D">
                    SEVA PARIVARTAN 
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#2185AA', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
                    उत्तर प्रदेश शिक्षक पारस्परिक स्थानांतरण
                  </Typography>
                </Box>

                <Divider sx={{ my: 2 }} />

                {/* Quick Simulation Card */}
                <Box sx={{ bgcolor: '#F8FAFC', p: 2.5, borderRadius: 2, border: '1px solid #E2E8F0' }}>
                  <Typography variant="caption" fontWeight={700} color="#64748B" display="block" mb={1}>
                    LIVE RECIPROCAL MATCH EXAMPLE
                  </Typography>
                  
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={1.5}>
                    <Box>
                      <Typography variant="body2" fontWeight={700} color="#1A365D">
                        Teacher A (Agra)
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Achhnera Block → Desires Mathura
                      </Typography>
                    </Box>
                    <Chip label="100% MATCH" size="small" sx={{ bgcolor: '#2C8C58', color: '#FFF', fontWeight: 800 }} />
                  </Box>

                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography variant="body2" fontWeight={700} color="#1A365D">
                        Teacher B (Mathura)
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        Farah Block → Desires Agra
                      </Typography>
                    </Box>
                    <Typography variant="caption" color="#2185AA" fontWeight={700}>
                      ~ 24.5 km distance
                    </Typography>
                  </Box>
                </Box>

                <Button
                  component={Link}
                  to="/register"
                  variant="contained"
                  fullWidth
                  sx={{
                    mt: 3,
                    bgcolor: '#2C8C58',
                    fontWeight: 700,
                    py: 1.25,
                    '&:hover': { bgcolor: '#226E45' }
                  }}
                >
                  Register in 2 Simple Steps →
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Key Metrics Counter Section */}
      <Box sx={{ bgcolor: '#F1F5F9', py: 6, borderBottom: '1px solid #E2E8F0' }}>
        <Container maxWidth="lg">
          <Grid container spacing={3} textAlign="center">
            <Grid item xs={6} md={3}>
              <Typography variant="h3" fontWeight={800} color="#1A365D">
                75 / 75
              </Typography>
              <Typography variant="body2" fontWeight={600} color="#64748B" mt={0.5}>
                UP Districts Covered
              </Typography>
            </Grid>
            <Grid item xs={6} md={3}>
              <Typography variant="h3" fontWeight={800} color="#2185AA">
                800+
              </Typography>
              <Typography variant="body2" fontWeight={600} color="#64748B" mt={0.5}>
                Administrative Blocks
              </Typography>
            </Grid>
            <Grid item xs={6} md={3}>
              <Typography variant="h3" fontWeight={800} color="#2C8C58">
                100%
              </Typography>
              <Typography variant="body2" fontWeight={600} color="#64748B" mt={0.5}>
                Intra-State Compliant
              </Typography>
            </Grid>
            <Grid item xs={6} md={3}>
              <Typography variant="h3" fontWeight={800} color="#1A365D">
                0 ₹
              </Typography>
              <Typography variant="body2" fontWeight={600} color="#64748B" mt={0.5}>
                Free Mutual Discovery
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 3-Step Transfer Process Section */}
      <Box id="how-it-works" sx={{ py: 10, bgcolor: '#FFFFFF', borderBottom: '1px solid #E2E8F0' }}>
        <Container maxWidth="lg">
          <Stack spacing={2} textAlign="center" mb={6}>
            <Typography variant="caption" sx={{ color: '#2185AA', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase' }}>
              HOW MUTUAL TRANSFER WORKS
            </Typography>
            <Typography variant="h3" fontWeight={800} color="#1A365D">
              Find Your Verified Transfer Partner in 3 Steps
            </Typography>
            <Typography variant="body1" color="text.secondary" maxWidth={650} mx="auto">
              Our automated reciprocal engine matches teachers desiring complementary transfers with strict cadre and distance compatibility.
            </Typography>
          </Stack>

          <Grid container spacing={4}>
            {/* Step 1 */}
            <Grid item xs={12} md={4}>
              <Card sx={{ height: '100%', borderRadius: 3, p: 1, border: '1px solid #E2E8F0', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ width: 48, height: 48, borderRadius: 2, bgcolor: 'rgba(33, 133, 170, 0.1)', color: '#2185AA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.25rem', mb: 2 }}>
                    01
                  </Box>
                  <Typography variant="h6" fontWeight={700} color="#1A365D" gutterBottom>
                    Select District & School
                  </Typography>
                  <Typography variant="body2" color="text.secondary" lineHeight={1.6}>
                    Enter your current UP district, block, and school details along with your desired destination district across any of the 75 UP districts.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* Step 2 */}
            <Grid item xs={12} md={4}>
              <Card sx={{ height: '100%', borderRadius: 3, p: 1, border: '1px solid #E2E8F0', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ width: 48, height: 48, borderRadius: 2, bgcolor: 'rgba(44, 140, 88, 0.1)', color: '#2C8C58', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.25rem', mb: 2 }}>
                    02
                  </Box>
                  <Typography variant="h6" fontWeight={700} color="#1A365D" gutterBottom>
                    Instant OTP Verification
                  </Typography>
                  <Typography variant="body2" color="text.secondary" lineHeight={1.6}>
                    Verify your identity securely with your choice of Email (✉️) or 10-digit Mobile SMS (📱) with our fast dual-channel OTP verification.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            {/* Step 3 */}
            <Grid item xs={12} md={4}>
              <Card sx={{ height: '100%', borderRadius: 3, p: 1, border: '1px solid #E2E8F0', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ width: 48, height: 48, borderRadius: 2, bgcolor: 'rgba(33, 133, 170, 0.1)', color: '#2185AA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '1.25rem', mb: 2 }}>
                    03
                  </Box>
                  <Typography variant="h6" fontWeight={700} color="#1A365D" gutterBottom>
                    Connect & Exchange
                  </Typography>
                  <Typography variant="body2" color="text.secondary" lineHeight={1.6}>
                    Review matched candidates, compare block geodesic distance in km, send mutual contact requests, and proceed with official department paperwork.
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 75 UP Districts Interactive Grid Explorer */}
      <Box id="districts" sx={{ py: 10, bgcolor: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
        <Container maxWidth="lg">
          <Stack spacing={2} textAlign="center" mb={4}>
            <Typography variant="caption" sx={{ color: '#2185AA', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase' }}>
              DISTRICT COVERAGE
            </Typography>
            <Typography variant="h3" fontWeight={800} color="#1A365D">
              All 75 Uttar Pradesh Districts
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Search and explore your district to view available mutual transfer candidates.
            </Typography>

            {/* District Search Bar */}
            <Paper
              sx={{
                p: '4px 12px',
                display: 'flex',
                alignItems: 'center',
                maxWidth: 400,
                mx: 'auto',
                width: '100%',
                borderRadius: 3,
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                border: '1px solid #E2E8F0'
              }}
            >
              <InputBase
                sx={{ ml: 1, flex: 1, fontSize: '0.95rem' }}
                placeholder="Search District (e.g. Agra, Lucknow, Varanasi)..."
                value={districtSearch}
                onChange={(e) => setDistrictSearch(e.target.value)}
              />
            </Paper>
          </Stack>

          <Grid container spacing={2}>
            {filteredDistricts.slice(0, 24).map((d) => (
              <Grid item xs={6} sm={4} md={3} key={d.name}>
                <Card
                  component={Link}
                  to={`/register?district=${encodeURIComponent(d.name)}`}
                  sx={{
                    p: 2,
                    display: 'block',
                    borderRadius: 2,
                    border: '1px solid #E2E8F0',
                    textAlign: 'center',
                    textDecoration: 'none',
                    bgcolor: '#FFFFFF',
                    transition: 'all 0.2s',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      borderColor: '#2185AA',
                      boxShadow: '0 6px 16px rgba(33, 133, 170, 0.12)'
                    }
                  }}
                >
                  <Typography variant="subtitle2" fontWeight={700} color="#1A365D">
                    {d.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {d.blocks.length} Blocks
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Frequently Asked Questions */}
      <Box sx={{ py: 10, bgcolor: '#FFFFFF' }}>
        <Container maxWidth="md">
          <Stack spacing={2} textAlign="center" mb={5}>
            <Typography variant="caption" sx={{ color: '#2185AA', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase' }}>
              FREQUENTLY ASKED QUESTIONS
            </Typography>
            <Typography variant="h3" fontWeight={800} color="#1A365D">
              Mutual Transfer Policy FAQs
            </Typography>
          </Stack>

          <Stack spacing={2}>
            <Accordion defaultExpanded sx={{ borderRadius: 2, border: '1px solid #E2E8F0', '&:before': { display: 'none' } }}>
              <AccordionSummary>
                <Typography fontWeight={700} color="#1A365D">
                  Who is eligible for mutual transfer on Seva Parivartan?
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary" lineHeight={1.6}>
                  Teachers and staff appointed under the Uttar Pradesh Basic Education Department (Primary Teachers, Assistant Teachers, Headmasters) across all 75 districts are eligible to discover reciprocal matching partners.
                </Typography>
              </AccordionDetails>
            </Accordion>

            <Accordion sx={{ borderRadius: 2, border: '1px solid #E2E8F0', '&:before': { display: 'none' } }}>
              <AccordionSummary>
                <Typography fontWeight={700} color="#1A365D">
                  Are inter-state transfers allowed between different states?
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary" lineHeight={1.6}>
                  No. Under Uttar Pradesh government transfer rules, mutual transfer discovery is strictly restricted to intra-state postings within the 75 districts of Uttar Pradesh.
                </Typography>
              </AccordionDetails>
            </Accordion>

            <Accordion sx={{ borderRadius: 2, border: '1px solid #E2E8F0', '&:before': { display: 'none' } }}>
              <AccordionSummary>
                <Typography fontWeight={700} color="#1A365D">
                  How does reciprocal scoring work?
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary" lineHeight={1.6}>
                  The platform checks reciprocal district matching (Teacher A current district = Teacher B desired district, and vice versa). It then calculates geodesic distance using the Haversine formula between administrative blocks to produce compatibility percentages.
                </Typography>
              </AccordionDetails>
            </Accordion>
          </Stack>
        </Container>
      </Box>

      <Footer />
    </Box>
  )
}
