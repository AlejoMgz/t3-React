import {
  Box,
  Container,
  Divider,
  Grid,
  Link,
  Stack,
  Typography,
} from '@mui/material'
import EmailRoundedIcon from '@mui/icons-material/EmailRounded'
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded'
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded'
import TwoWheelerRoundedIcon from '@mui/icons-material/TwoWheelerRounded'
import { Link as RouterLink } from 'react-router-dom'
import Logo from '../../shared/components/Logo.jsx'
import { useAuth } from '../../shared/hooks/useAuth.js'

const columns = [
  {
    title: 'Explora',
    links: [
      { label: 'Motos deportivas', to: '/#catalogo' },
      { label: 'Motos urbanas', to: '/#catalogo' },
      { label: 'Alta cilindrada', to: '/#catalogo' },
      { label: 'Baja cilindrada', to: '/#catalogo' },
    ],
  },
  {
    title: 'Productos',
    links: [
      { label: 'Repuestos', to: '/#repuestos' },
      { label: 'Accesorios', to: '/#repuestos' },
      { label: 'Equipamiento', to: '/#repuestos' },
      { label: 'Mantenimiento', to: '/#repuestos' },
    ],
  },
]

export default function SiteFooter() {
  const { user } = useAuth()
  const dashboardPath = user?.role === 'admin' ? '/admin' : '/mi-cuenta'

  return (
    <Box component="footer" id="contacto" sx={{ bgcolor: '#08080a', borderTop: '1px solid rgba(255,255,255,0.07)', scrollMarginTop: 90 }}>
      <Container maxWidth="xl" sx={{ py: { xs: 6, md: 8 } }}>
        <Grid container spacing={{ xs: 4, md: 6 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Logo size={44} />
            <Typography sx={{ color: 'text.secondary', lineHeight: 1.7, mt: 2, maxWidth: 320, fontSize: '0.9rem' }}>
              La plataforma para quienes viven el mundo de las motos: deportivas, urbanas, repuestos,
              accesorios y una comunidad que siempre tiene una ruta más por recorrer.
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 2.5, color: 'text.secondary' }}>
              <TwoWheelerRoundedIcon sx={{ color: 'primary.main', fontSize: 20 }} />
              <Typography variant="caption" sx={{ letterSpacing: '0.12em', fontWeight: 600 }}>
                RIDE · REPAIR · REPEAT
              </Typography>
            </Stack>
          </Grid>

          {columns.map((column) => (
            <Grid key={column.title} size={{ xs: 6, sm: 3, md: 2 }}>
              <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: '0.12em' }}>
                {column.title}
              </Typography>
              <Stack spacing={1.2} sx={{ mt: 1.5 }}>
                {column.links.map((link) => (
                  <Link
                    key={link.label}
                    component={RouterLink}
                    to={link.to}
                    underline="none"
                    sx={{ color: 'text.secondary', fontSize: '0.88rem', '&:hover': { color: 'primary.main' } }}
                  >
                    {link.label}
                  </Link>
                ))}
              </Stack>
            </Grid>
          ))}

          <Grid size={{ xs: 6, sm: 3, md: 2 }}>
            <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: '0.12em' }}>
              Plataforma
            </Typography>
            <Stack spacing={1.2} sx={{ mt: 1.5 }}>
              {user ? (
                <Link component={RouterLink} to={dashboardPath} underline="none" sx={{ color: 'text.secondary', fontSize: '0.88rem', '&:hover': { color: 'primary.main' } }}>
                  Mi panel
                </Link>
              ) : (
                <>
                  <Link component={RouterLink} to="/login" underline="none" sx={{ color: 'text.secondary', fontSize: '0.88rem', '&:hover': { color: 'primary.main' } }}>
                    Iniciar sesión
                  </Link>
                  <Link component={RouterLink} to="/register" underline="none" sx={{ color: 'text.secondary', fontSize: '0.88rem', '&:hover': { color: 'primary.main' } }}>
                    Crear cuenta
                  </Link>
                </>
              )}
              <Link component={RouterLink} to="/#nosotros" underline="none" sx={{ color: 'text.secondary', fontSize: '0.88rem', '&:hover': { color: 'primary.main' } }}>
                Sobre nosotros
              </Link>
              <Link component={RouterLink} to="/#catalogo" underline="none" sx={{ color: 'text.secondary', fontSize: '0.88rem', '&:hover': { color: 'primary.main' } }}>
                Catálogo
              </Link>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Typography variant="overline" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: '0.12em' }}>
              Contacto
            </Typography>
            <Stack spacing={1.5} sx={{ mt: 1.5 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <EmailRoundedIcon sx={{ fontSize: 17, color: 'primary.main' }} />
                <Typography variant="body2" color="text.secondary">hola@nexomoto.com</Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <PhoneRoundedIcon sx={{ fontSize: 17, color: 'primary.main' }} />
                <Typography variant="body2" color="text.secondary">+57 300 123 4567</Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <PlaceRoundedIcon sx={{ fontSize: 17, color: 'primary.main' }} />
                <Typography variant="body2" color="text.secondary">Bogotá, Colombia</Typography>
              </Stack>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4 }} />
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            © 2026 Nexo Moto. Todos los derechos reservados.
          </Typography>
          <Stack direction="row" spacing={2} alignItems="center">
            <Typography variant="caption" color="text.secondary">
              React · Material UI · PostgreSQL / Neon · Autenticación segura con roles
            </Typography>
            <Link
              href="/img/CREDITS.md"
              target="_blank"
              rel="noopener noreferrer"
              underline="hover"
              sx={{ color: 'text.secondary', fontSize: '0.75rem', '&:hover': { color: 'primary.main' } }}
            >
              Créditos de imágenes
            </Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
