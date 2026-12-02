import {
  Box,
  Button,
  Grid,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import BuildRoundedIcon from '@mui/icons-material/BuildRounded'
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded'
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded'
import SectionHeading from '../../shared/components/SectionHeading.jsx'

const benefits = [
  'Repuestos originales y componentes homologados',
  'Cascos, guantes y protección certificada',
  'Accesorios touring, maleteros y personalización',
  'Fichas técnicas claras con precio y disponibilidad',
]

const serviceStrip = [
  { icon: BuildRoundedIcon, title: 'Selección técnica', text: 'Productos organizados por uso y cilindrada.' },
  { icon: ShieldRoundedIcon, title: 'Información confiable', text: 'Stock, referencia y precio siempre visibles.' },
  { icon: SupportAgentRoundedIcon, title: 'Acompañamiento', text: 'Un catálogo pensado para decidir mejor.' },
]

export default function PartsSection({ onCategorySelect }) {
  const goTo = (category) => {
    onCategorySelect?.(category)
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <Box component="section" id="repuestos" sx={{ py: { xs: 8, md: 12 }, scrollMarginTop: 90 }}>
      <Box sx={{ maxWidth: 1480, mx: 'auto', px: { xs: 2.5, sm: 4, md: 6 } }}>
        <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ position: 'relative', pb: { xs: 7, md: 9 }, pr: { xs: 6, md: 8 } }}>
              <Box
                component="img"
                src="/img/parts.jpg"
                alt="Repuestos y componentes de motocicleta"
                loading="lazy"
                sx={{
                  width: '100%',
                  height: { xs: 360, md: 520 },
                  objectFit: 'cover',
                  borderRadius: 4,
                  border: '1px solid rgba(255,255,255,0.09)',
                  display: 'block',
                }}
              />
              <Box
                component="img"
                src="/img/gear.jpg"
                alt="Cascos, guantes y equipamiento para motociclistas"
                loading="lazy"
                sx={{
                  position: 'absolute',
                  right: 0,
                  bottom: 0,
                  width: { xs: '52%', md: '46%' },
                  height: { xs: 180, md: 240 },
                  objectFit: 'cover',
                  borderRadius: 3,
                  border: '6px solid #0a0a0b',
                  boxShadow: '0 20px 50px rgba(0,0,0,0.45)',
                  display: 'block',
                }}
              />
              <Paper
                sx={{
                  position: 'absolute',
                  left: { xs: 12, md: 24 },
                  bottom: { xs: 12, md: 40 },
                  px: 2,
                  py: 1.25,
                  borderRadius: 2.5,
                  bgcolor: 'rgba(10,10,11,0.78)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  backdropFilter: 'blur(14px)',
                }}
              >
                <Stack direction="row" spacing={1} alignItems="center">
                  <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'success.main' }} />
                  <Typography variant="caption" sx={{ fontWeight: 700 }}>
                    Stock verificado en catálogo
                  </Typography>
                </Stack>
              </Paper>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <SectionHeading
              eyebrow="Mantenimiento y equipamiento"
              title="Repuestos y accesorios que hablan tu idioma"
              description="Una moto bien cuidada rueda mejor. Encuentra componentes de mantenimiento, protección y equipamiento para cada tipo de moto y cada tipo de viaje."
              sx={{ mb: 3.5 }}
            />
            <Stack spacing={1.5} sx={{ mb: 4 }}>
              {benefits.map((benefit) => (
                <Stack key={benefit} direction="row" spacing={1.25} alignItems="flex-start">
                  <CheckCircleRoundedIcon sx={{ color: 'primary.main', fontSize: 21, mt: 0.1 }} />
                  <Typography sx={{ color: 'text.secondary', lineHeight: 1.55 }}>{benefit}</Typography>
                </Stack>
              ))}
            </Stack>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
              <Button variant="contained" endIcon={<ArrowForwardRoundedIcon />} onClick={() => goTo('repuesto')}>
                Ver repuestos
              </Button>
              <Button variant="outlined" onClick={() => goTo('accesorio')}>
                Ver accesorios
              </Button>
            </Stack>
          </Grid>
        </Grid>

        <Grid container spacing={2} sx={{ mt: { xs: 5, md: 7 } }}>
          {serviceStrip.map((item) => {
            const Icon = item.icon
            return (
              <Grid key={item.title} size={{ xs: 12, md: 4 }}>
                <Paper
                  sx={{
                    p: 2.5,
                    height: '100%',
                    borderRadius: 3,
                    bgcolor: 'rgba(255,255,255,0.02)',
                    border: '1px solid',
                    borderColor: 'divider',
                    display: 'flex',
                    gap: 1.75,
                    alignItems: 'flex-start',
                  }}
                >
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: 2.5,
                      display: 'grid',
                      placeItems: 'center',
                      bgcolor: 'rgba(255,90,31,0.10)',
                      color: 'primary.main',
                      flexShrink: 0,
                    }}
                  >
                    <Icon fontSize="small" />
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 700, mb: 0.4 }}>{item.title}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.55 }}>
                      {item.text}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            )
          })}
        </Grid>
      </Box>
    </Box>
  )
}
