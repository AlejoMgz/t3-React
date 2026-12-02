import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Stack,
  Typography,
} from '@mui/material'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded'
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded'
import { CATEGORY_META } from '../constants/catalog.js'
import { formatPrice, formatDate } from '../utils/format.js'

export default function ProductDetailsDialog({
  open,
  onClose,
  product,
  isFavorite = false,
  onToggleFavorite,
  favoriteLoading = false,
}) {
  if (!product) return null
  const meta = CATEGORY_META[product.category] || CATEGORY_META.urbana

  const specs = [
    { label: 'Marca', value: product.brand },
    { label: 'Categoría', value: meta.label },
    { label: 'Cilindrada', value: product.cc ? `${product.cc} cc` : 'No aplica' },
    { label: 'Modelo', value: product.year || 'No aplica' },
    { label: 'Disponibilidad', value: product.stock > 0 ? `${product.stock} unidades` : 'Agotado' },
    { label: 'Publicado', value: formatDate(product.createdAt) },
  ]

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <Box sx={{ position: 'relative' }}>
        <Box
          component="img"
          src={product.image || meta.image}
          alt={product.name}
          onError={(event) => {
            event.currentTarget.src = meta.image
          }}
          sx={{ width: '100%', height: { xs: 220, sm: 320 }, objectFit: 'cover', display: 'block' }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, transparent 40%, rgba(18,18,20,0.95) 100%)',
          }}
        />
        <IconButton
          aria-label="Cerrar ficha"
          onClick={onClose}
          sx={{ position: 'absolute', top: 12, right: 12, bgcolor: 'rgba(9,9,11,0.7)', color: '#fff', '&:hover': { bgcolor: 'rgba(9,9,11,0.9)' } }}
        >
          <CloseRoundedIcon />
        </IconButton>
        <Box sx={{ position: 'absolute', left: { xs: 20, sm: 28 }, right: 20, bottom: 18 }}>
          <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
            <Chip
              size="small"
              label={meta.label}
              sx={{ bgcolor: 'rgba(9,9,11,0.8)', color: meta.color, border: `1px solid ${meta.color}55`, fontWeight: 700 }}
            />
            <Chip
              size="small"
              label={product.stock > 0 ? 'Disponible' : 'Agotado'}
              sx={{
                bgcolor: product.stock > 0 ? 'rgba(54,211,153,0.15)' : 'rgba(244,67,54,0.2)',
                color: product.stock > 0 ? '#6ff0bd' : '#ff8b84',
                fontWeight: 700,
              }}
            />
          </Stack>
          <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.7)', letterSpacing: '0.14em' }}>
            {product.brand}
          </Typography>
          <Typography variant="h4" sx={{ color: '#fff', fontWeight: 800, lineHeight: 1.05 }}>
            {product.name}
          </Typography>
        </Box>
      </Box>

      <DialogContent sx={{ pt: 3 }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" spacing={2} sx={{ mb: 2.5 }}>
          <Box>
            <Typography variant="caption" color="text.secondary">
              Precio de referencia
            </Typography>
            <Typography variant="h5" color="primary.main" fontWeight={800}>
              {formatPrice(product.price)}
            </Typography>
          </Box>
          {onToggleFavorite && (
            <Button
              variant={isFavorite ? 'contained' : 'outlined'}
              startIcon={isFavorite ? <FavoriteRoundedIcon /> : <FavoriteBorderRoundedIcon />}
              onClick={() => onToggleFavorite(product)}
              disabled={favoriteLoading}
              sx={{ alignSelf: { xs: 'stretch', sm: 'center' } }}
            >
              {isFavorite ? 'En tus favoritos' : 'Guardar en favoritos'}
            </Button>
          )}
        </Stack>
        <Divider sx={{ mb: 2.5 }} />
        <Typography color="text.secondary" sx={{ lineHeight: 1.75, mb: 3 }}>
          {product.description || 'Producto disponible en el catálogo de Nexo Moto.'}
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(3, 1fr)' },
            gap: 1.25,
          }}
        >
          {specs.map((spec) => (
            <Box
              key={spec.label}
              sx={{
                p: 1.5,
                borderRadius: 2,
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'rgba(255,255,255,0.02)',
              }}
            >
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                {spec.label}
              </Typography>
              <Typography sx={{ fontWeight: 650, fontSize: '0.92rem' }}>{spec.value}</Typography>
            </Box>
          ))}
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        <Button onClick={onClose} variant="outlined">
          Cerrar
        </Button>
      </DialogActions>
    </Dialog>
  )
}
