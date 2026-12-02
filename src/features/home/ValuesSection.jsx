import {
  Box,
  Button,
  Grid,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import TwoWheelerRoundedIcon from '@mui/icons-material/TwoWheelerRounded'
import FactCheckRoundedIcon from '@mui/icons-material/FactCheckRounded'
import GroupsRoundedIcon from '@mui/icons-material/GroupsRounded'
import RouteRoundedIcon from '@mui/icons-material/RouteRounded'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import { Link as RouterLink } from 'react-router-dom'
import SectionHeading from '../../shared/components/SectionHeading.jsx'

const values = [
  {
    icon: TwoWheelerRoundedIcon,
    title: 'Todas las cilindradas',
    description:
      'Motos deportivas, urbanas, de alto y bajo cilindraje para que encuentres la que se ajuste a tu experiencia y tu forma de rodar.',
  },
  {
    icon: FactCheckRoundedIcon,
    title: 'Información clara para decidir',
    description:
      'Cada producto muestra marca, cilindrada, año, precio y disponibilidad. Sin sorpresas: lo que ves es lo que hay en el catálogo.',
  },
  {
    icon: GroupsRoundedIcon,
    title: 'Una cuenta con tu rol',
    description:
      'Los usuarios guardan favoritos y gestionan su perfil. Los administradores controlan usuarios y catálogo desde un panel propio.',
  },
  {
    icon: RouteRoundedIcon,
    title: 'Pensada para la comunidad',
    description:
      'Un punto de encuentro para quienes disfrutan las motos, el mantenimiento y todo lo que rodea la cultura motera.',
  },
]

export default function ValuesSection({ productCount = 0 }) {
  return (
    <Box
      component="section"
      id="nosotros"
      sx={{
        py: { xs: 8, md: 12 },
        scrollMarginTop: 90,
        bgcolor: '#0d0d0f',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <Box sx={{ maxWidth: 1480, mx: 'auto', px: { xs: 2.5, sm: 4, md: 6 } }}>
        <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
          <Grid size={{ xs: 12, md: 7 }}>
            <SectionHeading
              eyebrow="Por qué Nexo Moto"
              title="Una plataforma hecha para los que viven sobre dos ruedas"
              description="No es solo un catálogo: es un espacio para conocer tu próxima moto, preparar el mantenimiento y guardar lo que te gusta."
              sx={{ mb: 4 }}
            />
            <Grid container spacing={2}>
              {values.map((value) => {
                const Icon = value.icon
                return (
                  <Grid key={value.title} size={{ xs: 12, sm: 6 }}>
                    <Stack direction="row" spacing={1.6} alignItems="flex-start">
                      <Box
                        sx={{
                          width: 44,
                          height: 44,
                          flexShrink: 0,
                          borderRadius: 2.5,
                          display: 'grid',
                          placeItems: 'center',
                          color: 'primary.main',
                          bgcolor: 'rgba(255,90,31,0.10)',
                          border: '1px solid rgba(255,90,31,0.18)',
                        }}
                      >
                        <Icon fontSize="small" />
                      </Box>
                      <Box>
                        <Typography sx={{ fontWeight: 700, mb: 0.5, fontSize: '0.98rem' }}>
                          {value.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                          {value.description}
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>
                )
              })}
            </Grid>
            <Button
              component={RouterLink}
              to="/register"
              variant="outlined"
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{ mt: 4 }}
            >
              Quiero formar parte
            </Button>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Box sx={{ position: 'relative' }}>
              <Box
                component="img"
                src="/img/rider.jpg"
                alt="Motociclista en ruta"
                loading="lazy"
                sx={{
                  width: '100%',
                  height: { xs: 380, md: 560 },
                  objectFit: 'cover',
                  borderRadius: 4,
                  border: '1px solid rgba(255,255,255,0.09)',
                  display: 'block',
                }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 4,
                  background: 'linear-gradient(180deg, transparent 45%, rgba(8,8,9,0.9) 100%)',
                }}
              />
              <Paper
                sx={{
                  position: 'absolute',
                  left: { xs: 16, md: 24 },
                  right: { xs: 16, md: 24 },
                  bottom: { xs: 16, md: 24 },
                  p: 2.5,
                  borderRadius: 3,
                  bgcolor: 'rgba(10,10,11,0.72)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  backdropFilter: 'blur(16px)',
                }}
              >
                <Typography variant="overline" sx={{ color: 'primary.main', letterSpacing: '0.18em' }}>
                  Ride · Repair · Repeat
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 750, mt: 0.5, mb: 1.5 }}>
                  Tu próxima moto ya está en el garaje.
                </Typography>
                <Stack direction="row" spacing={3}>
                  <Box>
                    <Typography sx={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 800, fontSize: '1.6rem', lineHeight: 1 }}>
                      {productCount}+
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Productos
                    </Typography>
                  </Box>
                  <Box>
                    <Typography sx={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 800, fontSize: '1.6rem', lineHeight: 1 }}>
                      6
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Categorías
                    </Typography>
                  </Box>
                  <Box>
                    <Typography sx={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 800, fontSize: '1.6rem', lineHeight: 1 }}>
                      2
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Roles de acceso
                    </Typography>
                  </Box>
                </Stack>
              </Paper>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  )
}
