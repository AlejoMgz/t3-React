import { Box, Button, Container, Stack, Typography } from '@mui/material'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded'
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded'
import { Link as RouterLink } from 'react-router-dom'
import { useAuth } from '../../shared/hooks/useAuth.js'

export default function CtaSection() {
  const { user } = useAuth()
  const dashboardPath = user?.role === 'admin' ? '/admin' : '/mi-cuenta'

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        py: { xs: 9, md: 13 },
        backgroundImage:
          'linear-gradient(90deg, rgba(7,7,8,0.96) 0%, rgba(7,7,8,0.82) 50%, rgba(7,7,8,0.55) 100%), url(/img/bike-detail.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center 45%',
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 18% 50%, rgba(255,90,31,0.18), transparent 55%)',
        }}
      />
      <Container maxWidth="xl" sx={{ position: 'relative' }}>
        <Stack spacing={2.5} alignItems={{ xs: 'flex-start', md: 'center' }} textAlign={{ xs: 'left', md: 'center' }} maxWidth={760} sx={{ mx: { md: 'auto' } }}>
          <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: '0.2em' }}>
            Tu próxima ruta empieza aquí
          </Typography>
          <Typography variant="h2" sx={{ color: '#fff', fontSize: { xs: '2.4rem', sm: '3.2rem', md: '4.2rem' }, lineHeight: 0.95 }}>
            ¿Listo para encontrar tu próxima moto?
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: { xs: '1rem', md: '1.08rem' }, lineHeight: 1.7, maxWidth: 620 }}>
            Crea tu cuenta gratis, guarda tus favoritos y explora motos, repuestos y accesorios
            desde un panel hecho a tu medida.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1, width: { xs: '100%', sm: 'auto' } }}>
            {user ? (
              <Button
                component={RouterLink}
                to={dashboardPath}
                variant="contained"
                size="large"
                startIcon={<DashboardRoundedIcon />}
                endIcon={<ArrowForwardRoundedIcon />}
                sx={{ width: { xs: '100%', sm: 'auto' } }}
              >
                Ir a mi panel
              </Button>
            ) : (
              <>
                <Button
                  component={RouterLink}
                  to="/register"
                  variant="contained"
                  size="large"
                  startIcon={<PersonAddAlt1RoundedIcon />}
                  sx={{ width: { xs: '100%', sm: 'auto' } }}
                >
                  Crear cuenta gratis
                </Button>
                <Button
                  component={RouterLink}
                  to="/login"
                  variant="outlined"
                  size="large"
                  sx={{
                    width: { xs: '100%', sm: 'auto' },
                    color: '#fff',
                    borderColor: 'rgba(255,255,255,0.35)',
                    '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.06)' },
                  }}
                >
                  Ya tengo cuenta
                </Button>
              </>
            )}
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
