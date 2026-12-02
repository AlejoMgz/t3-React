import {
  Box,
  Button,
  Chip,
  Container,
  Divider,
  Grid,
  Stack,
  Typography,
} from '@mui/material'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded'
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded'
import TwoWheelerRoundedIcon from '@mui/icons-material/TwoWheelerRounded'
import { Link as RouterLink } from 'react-router-dom'
import { formatPrice } from '../../shared/utils/format.js'

const heroStats = [
  { value: '4', label: 'estilos de moto' },
  { value: '100+', label: 'productos en catálogo' },
  { value: '2', label: 'roles de usuario' },
]

export default function HeroSection() {
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: { xs: 'calc(100vh - 68px)', md: 'calc(100vh - 80px)' },
        display: 'flex',
        alignItems: 'center',
        backgroundImage:
          'linear-gradient(90deg, rgba(7,7,8,0.98) 0%, rgba(7,7,8,0.92) 38%, rgba(7,7,8,0.58) 68%, rgba(7,7,8,0.42) 100%), url(/img/hero-bike.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: { xs: '62% center', md: 'center 38%' },
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          top: '-15%',
          left: '-10%',
          width: { xs: 380, md: 680 },
          height: { xs: 380, md: 680 },
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,90,31,0.20) 0%, transparent 68%)',
          pointerEvents: 'none',
        }}
      />
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, transparent 72%, rgba(10,10,11,1) 100%)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="xl" sx={{ position: 'relative', py: { xs: 9, sm: 11, md: 14 } }}>
        <Grid container spacing={4} alignItems="center">
          <Grid size={{ xs: 12, lg: 8 }}>
            <Stack spacing={{ xs: 2.5, md: 3 }} alignItems="flex-start" sx={{ maxWidth: 800 }}>
              <Stack direction="row" spacing={1.2} alignItems="center">
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'primary.main', boxShadow: '0 0 14px #ff5a1f' }} />
                <Typography
                  variant="overline"
                  sx={{ color: 'rgba(255,255,255,0.78)', letterSpacing: '0.22em', fontWeight: 700 }}
                >
                  Plataforma motera · Motos · Repuestos · Accesorios
                </Typography>
              </Stack>

              <Typography
                variant="h1"
                sx={{
                  color: '#fff',
                  fontSize: { xs: 'clamp(3.1rem, 13vw, 4.2rem)', sm: '4.8rem', md: '6.2rem', xl: '7rem' },
                  lineHeight: 0.88,
                  letterSpacing: '-0.015em',
                  textShadow: '0 18px 60px rgba(0,0,0,0.45)',
                }}
              >
                Más que una moto,
                <Box component="span" sx={{ display: 'block', color: 'primary.main' }}>
                  un estilo de vida.
                </Box>
              </Typography>

              <Typography
                sx={{
                  color: 'rgba(255,255,255,0.74)',
                  fontSize: { xs: '1rem', sm: '1.1rem' },
                  lineHeight: 1.75,
                  maxWidth: 560,
                }}
              >
                Motos deportivas, urbanas, de alta y baja cilindrada, repuestos y accesorios en un
                solo lugar. Todo lo que necesitas para elegir, preparar y disfrutar tu próxima
                máquina.
              </Typography>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1, width: { xs: '100%', sm: 'auto' } }}>
                <Button
                  variant="contained"
                  size="large"
                  href="#catalogo"
                  endIcon={<ArrowForwardRoundedIcon />}
                  sx={{ width: { xs: '100%', sm: 'auto' }, px: 3.2 }}
                >
                  Explorar catálogo
                </Button>
                <Button
                  component={RouterLink}
                  to="/register"
                  variant="outlined"
                  size="large"
                  startIcon={<PersonAddAlt1RoundedIcon />}
                  sx={{
                    width: { xs: '100%', sm: 'auto' },
                    color: '#fff',
                    borderColor: 'rgba(255,255,255,0.35)',
                    '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.06)' },
                  }}
                >
                  Crear mi cuenta
                </Button>
              </Stack>

              <Divider sx={{ borderColor: 'rgba(255,255,255,0.14)', width: '100%', maxWidth: 560, mt: 1 }} />

              <Stack direction="row" spacing={{ xs: 3, sm: 5 }} flexWrap="wrap" useFlexGap>
                {heroStats.map((stat) => (
                  <Box key={stat.label}>
                    <Typography
                      sx={{
                        fontFamily: '"Barlow Condensed", sans-serif',
                        fontWeight: 800,
                        fontSize: '1.85rem',
                        lineHeight: 1,
                        color: '#fff',
                      }}
                    >
                      {stat.value}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.56)', letterSpacing: '0.04em' }}>
                      {stat.label}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, lg: 4 }} sx={{ display: { xs: 'none', lg: 'flex' }, justifyContent: 'flex-end' }}>
            <Box
              sx={{
                width: 320,
                p: 2.75,
                borderRadius: 4,
                bgcolor: 'rgba(10,10,11,0.62)',
                border: '1px solid rgba(255,255,255,0.14)',
                backdropFilter: 'blur(22px)',
                WebkitBackdropFilter: 'blur(22px)',
                boxShadow: '0 30px 80px rgba(0,0,0,0.45)',
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Chip
                  label="DESTACADA"
                  size="small"
                  sx={{ bgcolor: 'primary.main', color: '#0b0b0c', fontWeight: 800, letterSpacing: '0.08em', fontSize: '0.66rem' }}
                />
                <TwoWheelerRoundedIcon sx={{ color: 'rgba(255,255,255,0.55)' }} />
              </Stack>
              <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.55)', letterSpacing: '0.14em' }}>
                Ducati · Superbike
              </Typography>
              <Typography variant="h4" sx={{ color: '#fff', fontSize: '2rem', lineHeight: 1, mb: 2 }}>
                Panigale V4 S
              </Typography>
              <Grid container spacing={1.5} sx={{ mb: 2.5 }}>
                {[
                  { value: '1103', label: 'CC' },
                  { value: '215', label: 'HP' },
                  { value: '2025', label: 'Año' },
                ].map((spec) => (
                  <Grid size={{ xs: 4 }} key={spec.label}>
                    <Box sx={{ p: 1.1, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', textAlign: 'center' }}>
                      <Typography sx={{ fontWeight: 800, fontSize: '1rem', lineHeight: 1.1 }}>{spec.value}</Typography>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.65rem' }}>
                        {spec.label}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
              <Divider sx={{ borderColor: 'rgba(255,255,255,0.12)', mb: 1.5 }} />
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.55)' }}>
                  Desde
                </Typography>
                <Typography sx={{ color: 'primary.main', fontWeight: 800, fontSize: '1.05rem' }}>
                  {formatPrice(169900000)}
                </Typography>
              </Stack>
            </Box>
          </Grid>
        </Grid>

        <Stack
          direction="row"
          spacing={1}
          alignItems="center"
          sx={{ mt: { xs: 6, md: 9 }, color: 'rgba(255,255,255,0.42)' }}
        >
          <ArrowDownwardRoundedIcon sx={{ fontSize: 16 }} />
          <Typography variant="caption" sx={{ letterSpacing: '0.18em', textTransform: 'uppercase' }}>
            Desliza para explorar
          </Typography>
        </Stack>
      </Container>
    </Box>
  )
}
