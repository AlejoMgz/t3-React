import {
  Box,
  Card,
  CardActionArea,
  Chip,
  Grid,
  Stack,
  Typography,
} from '@mui/material'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import { CATEGORY_META, BIKE_CATEGORIES } from '../../shared/constants/catalog.js'
import SectionHeading from '../../shared/components/SectionHeading.jsx'

export default function CategorySection({ products = [], onCategorySelect }) {
  const countFor = (category) => products.filter((product) => product.category === category).length

  const selectCategory = (category) => {
    onCategorySelect?.(category)
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <Box component="section" id="categorias" sx={{ py: { xs: 8, md: 12 }, scrollMarginTop: 90 }}>
      <Box sx={{ maxWidth: 1480, mx: 'auto', px: { xs: 2.5, sm: 4, md: 6 } }}>
        <SectionHeading
          eyebrow="Explora por estilo"
          title="Cada ruta tiene su moto"
          description="Desde la agilidad de una 125 hasta la contundencia de una superbike. Encuentra el estilo que mejor habla de ti y descubre las máquinas que tenemos para ti."
        />

        <Grid container spacing={2.5}>
          {BIKE_CATEGORIES.map((key) => {
            const meta = CATEGORY_META[key]
            const Icon = meta.icon
            const count = countFor(key)
            return (
              <Grid key={key} size={{ xs: 12, sm: 6, lg: 3 }}>
                <Card sx={{ position: 'relative', overflow: 'hidden', height: { xs: 330, sm: 390, lg: 430 } }}>
                  <CardActionArea
                    onClick={() => selectCategory(key)}
                    sx={{ height: '100%', position: 'relative', display: 'block' }}
                  >
                    <Box
                      component="img"
                      src={meta.image}
                      alt={meta.label}
                      loading="lazy"
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 700ms cubic-bezier(0.2, 0.8, 0.2, 1)',
                      }}
                    />
                    <Box
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        background:
                          'linear-gradient(180deg, rgba(8,8,9,0.12) 0%, rgba(8,8,9,0.30) 42%, rgba(8,8,9,0.94) 100%)',
                      }}
                    />
                    <Box sx={{ position: 'absolute', top: 14, left: 14 }}>
                      <Chip
                        label={`${count} ${count === 1 ? 'producto' : 'productos'}`}
                        size="small"
                        sx={{
                          bgcolor: 'rgba(9,9,11,0.66)',
                          color: '#fff',
                          backdropFilter: 'blur(8px)',
                          border: '1px solid rgba(255,255,255,0.14)',
                          fontWeight: 600,
                        }}
                      />
                    </Box>
                    <Box
                      sx={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        p: 2.5,
                        textAlign: 'left',
                        color: '#fff',
                      }}
                    >
                      <Box
                        sx={{
                          width: 42,
                          height: 42,
                          display: 'grid',
                          placeItems: 'center',
                          borderRadius: 2.5,
                          bgcolor: `${meta.color}1f`,
                          border: `1px solid ${meta.color}55`,
                          color: meta.color,
                          mb: 1.5,
                        }}
                      >
                        <Icon fontSize="small" />
                      </Box>
                      <Typography
                        variant="h4"
                        sx={{
                          fontSize: { xs: '1.7rem', lg: '1.9rem' },
                          lineHeight: 1,
                          textTransform: 'uppercase',
                          mb: 0.75,
                        }}
                      >
                        {meta.label}
                      </Typography>
                      <Typography sx={{ color: 'rgba(255,255,255,0.62)', fontSize: '0.85rem', lineHeight: 1.5 }}>
                        {meta.description}
                      </Typography>
                      <Stack direction="row" spacing={0.5} alignItems="center" sx={{ mt: 1.75, color: '#fff' }}>
                        <Typography variant="button" sx={{ fontSize: '0.78rem', fontWeight: 700 }}>
                          Ver catálogo
                        </Typography>
                        <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
                      </Stack>
                    </Box>
                  </CardActionArea>
                </Card>
              </Grid>
            )
          })}
        </Grid>

        <Grid container spacing={2.5} sx={{ mt: 0.25 }}>
          {[
            {
              key: 'repuesto',
              title: 'Repuestos y mantenimiento',
              description: 'Kits de arrastre, frenos, lubricantes y componentes para mantener tu moto al día.',
              image: '/img/parts.jpg',
            },
            {
              key: 'accesorio',
              title: 'Accesorios y equipamiento',
              description: 'Cascos, guantes, maleteros y todo el equipo para rodar cómodo y protegido.',
              image: '/img/gear.jpg',
            },
          ].map((item) => {
            const meta = CATEGORY_META[item.key]
            const Icon = meta.icon
            return (
              <Grid key={item.key} size={{ xs: 12, md: 6 }}>
                <Card sx={{ position: 'relative', overflow: 'hidden', height: { xs: 220, md: 240 } }}>
                  <CardActionArea onClick={() => selectCategory(item.key)} sx={{ height: '100%', position: 'relative' }}>
                    <Box
                      component="img"
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <Box
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        background:
                          'linear-gradient(90deg, rgba(8,8,9,0.96) 0%, rgba(8,8,9,0.82) 48%, rgba(8,8,9,0.25) 100%)',
                      }}
                    />
                    <Stack
                      spacing={1.25}
                      sx={{ position: 'relative', height: '100%', justifyContent: 'center', p: { xs: 2.5, md: 3.5 }, maxWidth: 400, color: '#fff' }}
                    >
                      <Stack direction="row" spacing={1.2} alignItems="center">
                        <Box sx={{ color: meta.color, display: 'flex' }}>
                          <Icon fontSize="small" />
                        </Box>
                        <Typography variant="overline" sx={{ color: meta.color, fontWeight: 800, letterSpacing: '0.14em' }}>
                          {meta.label}
                        </Typography>
                      </Stack>
                      <Typography variant="h5" sx={{ fontSize: '1.5rem', lineHeight: 1.05, textTransform: 'uppercase' }}>
                        {item.title}
                      </Typography>
                      <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.84rem', lineHeight: 1.55, display: { xs: 'none', sm: 'block' } }}>
                        {item.description}
                      </Typography>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Typography variant="button" sx={{ fontSize: '0.78rem', fontWeight: 700 }}>
                          Explorar
                        </Typography>
                        <ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />
                      </Stack>
                    </Stack>
                  </CardActionArea>
                </Card>
              </Grid>
            )
          })}
        </Grid>
      </Box>
    </Box>
  )
}
