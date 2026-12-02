import { useState } from 'react'
import {
  Box,
  Button,
  Chip,
  Grid,
  Skeleton,
  Stack,
  Typography,
} from '@mui/material'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import { Link as RouterLink } from 'react-router-dom'
import SectionHeading from '../../shared/components/SectionHeading.jsx'
import ProductCard from '../../shared/components/ProductCard.jsx'
import ProductDetailsDialog from '../../shared/components/ProductDetailsDialog.jsx'
import { CATALOG_FILTERS } from '../../shared/constants/catalog.js'
import { useAuth } from '../../shared/hooks/useAuth.js'

export default function CatalogSection({ products = [], category = 'todas', onCategoryChange, loading = false }) {
  const { user } = useAuth()
  const [selectedProduct, setSelectedProduct] = useState(null)

  const filtered =
    category === 'todas'
      ? [...products].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
      : products.filter((product) => product.category === category)
  const visible = filtered.slice(0, 6)

  const catalogLink = user
    ? user.role === 'admin'
      ? '/admin/catalogo'
      : '/mi-cuenta/catalogo'
    : '/register'

  return (
    <Box
      component="section"
      id="catalogo"
      sx={{
        py: { xs: 8, md: 12 },
        scrollMarginTop: 90,
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        background:
          'linear-gradient(180deg, rgba(255,255,255,0.015) 0%, rgba(255,255,255,0) 30%, rgba(255,90,31,0.025) 100%)',
      }}
    >
      <Box sx={{ maxWidth: 1480, mx: 'auto', px: { xs: 2.5, sm: 4, md: 6 } }}>
        <SectionHeading
          eyebrow="El garaje"
          title="Motos y productos listos para rodar"
          description="Una selección de motos deportivas, urbanas, de alta y baja cilindrada, junto a repuestos y accesorios para completar tu equipo."
          action={
            <Button
              component={RouterLink}
              to={catalogLink}
              variant="outlined"
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{ flexShrink: 0, alignSelf: { xs: 'flex-start', md: 'flex-end' } }}
            >
              {user ? 'Ir al catálogo completo' : 'Ver catálogo completo'}
            </Button>
          }
        />

        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          flexWrap="wrap"
          sx={{ mb: { xs: 3.5, md: 4.5 } }}
        >
          {CATALOG_FILTERS.map((filter) => {
            const active = category === filter.value
            return (
              <Chip
                key={filter.value}
                label={filter.label}
                onClick={() => onCategoryChange?.(filter.value)}
                clickable
                variant={active ? 'filled' : 'outlined'}
                sx={{
                  px: 0.75,
                  py: 0.4,
                  fontWeight: 700,
                  bgcolor: active ? 'primary.main' : 'transparent',
                  color: active ? '#0b0b0c' : 'text.secondary',
                  borderColor: active ? 'primary.main' : 'divider',
                  '&:hover': { bgcolor: active ? 'primary.light' : 'rgba(255,255,255,0.06)' },
                }}
              />
            )
          })}
        </Stack>

        {loading ? (
          <Grid container spacing={2.5}>
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <Grid key={item} size={{ xs: 12, sm: 6, lg: 4 }}>
                <Skeleton variant="rounded" height={390} sx={{ bgcolor: 'rgba(255,255,255,0.045)', borderRadius: 3 }} />
              </Grid>
            ))}
          </Grid>
        ) : visible.length === 0 ? (
          <Box
            sx={{
              py: 8,
              px: 3,
              textAlign: 'center',
              borderRadius: 4,
              border: '1px dashed',
              borderColor: 'divider',
              bgcolor: 'rgba(255,255,255,0.015)',
            }}
          >
            <Typography variant="h5" fontWeight={700} gutterBottom>
              Aún no hay productos en esta categoría
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 2.5 }}>
              El administrador puede agregar nuevos modelos desde el panel de administración.
            </Typography>
            <Button variant="outlined" onClick={() => onCategoryChange?.('todas')}>
              Ver todo el catálogo
            </Button>
          </Box>
        ) : (
          <Grid container spacing={2.5}>
            {visible.map((product) => (
              <Grid key={product.id || product._id} size={{ xs: 12, sm: 6, lg: 4 }}>
                <ProductCard product={product} onOpen={setSelectedProduct} />
              </Grid>
            ))}
          </Grid>
        )}

        {!loading && filtered.length > 6 && (
          <Stack alignItems="center" sx={{ mt: 4 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
              Mostrando 6 de {filtered.length} productos disponibles en esta selección.
            </Typography>
            <Button component={RouterLink} to={catalogLink} variant="contained" endIcon={<ArrowForwardRoundedIcon />}>
              {user ? 'Abrir catálogo completo' : 'Crear cuenta para ver todo'}
            </Button>
          </Stack>
        )}
      </Box>

      <ProductDetailsDialog
        open={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        product={selectedProduct}
      />
    </Box>
  )
}
