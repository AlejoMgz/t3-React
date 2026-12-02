import { Box, Button, Container, Stack, Typography } from '@mui/material'
import HomeRoundedIcon from '@mui/icons-material/HomeRounded'
import TwoWheelerRoundedIcon from '@mui/icons-material/TwoWheelerRounded'
import { Link as RouterLink } from 'react-router-dom'
import SiteHeader from '../../shared/components/SiteHeader.jsx'

export default function NotFoundPage() {
  return (
    <>
      <SiteHeader />
      <Box sx={{ minHeight: 'calc(100vh - 80px)', display: 'grid', placeItems: 'center', py: 8 }}>
        <Container maxWidth="sm">
          <Stack spacing={2.5} alignItems="center" textAlign="center">
            <TwoWheelerRoundedIcon sx={{ fontSize: 72, color: 'primary.main' }} />
            <Typography variant="h1" sx={{ fontSize: { xs: '4rem', md: '6rem' }, lineHeight: 0.9 }}>
              404
            </Typography>
            <Typography variant="h4" fontWeight={800}>
              Te saliste de la ruta
            </Typography>
            <Typography color="text.secondary">
              La página que buscas no existe o cambió de lugar. Vuelve al inicio y retoma el camino.
            </Typography>
            <Button component={RouterLink} to="/" variant="contained" startIcon={<HomeRoundedIcon />} size="large">
              Volver al inicio
            </Button>
          </Stack>
        </Container>
      </Box>
    </>
  )
}
