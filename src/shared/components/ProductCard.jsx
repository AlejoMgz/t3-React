import { useState } from 'react'
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material'
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded'
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded'
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded'
import { CATEGORY_META } from '../constants/catalog.js'
import { formatPrice } from '../utils/format.js'

export default function ProductCard({ product, onOpen, onToggleFavorite, isFavorite = false, favoriteLoading = false }) {
  const meta = CATEGORY_META[product.category] || CATEGORY_META.urbana
  const [imageSrc, setImageSrc] = useState(product.image || meta.image)

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        transition: 'transform 200ms ease, border-color 200ms ease, box-shadow 200ms ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          borderColor: 'rgba(255, 90, 31, 0.55)',
          boxShadow: '0 18px 40px rgba(0,0,0,0.35)',
          '& .product-image': { transform: 'scale(1.06)' },
        },
      }}
    >
      <Box sx={{ position: 'relative', aspectRatio: '4 / 3', overflow: 'hidden', bgcolor: '#17171a' }}>
        <Box
          className="product-image"
          component="img"
          src={imageSrc}
          alt={product.name}
          loading="lazy"
          onError={() => setImageSrc(meta.image)}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 500ms ease',
            display: 'block',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(0,0,0,0.42) 0%, transparent 40%, rgba(0,0,0,0.55) 100%)',
            pointerEvents: 'none',
          }}
        />
        <Chip
          size="small"
          label={meta.label}
          sx={{
            position: 'absolute',
            top: 12,
            left: 12,
            bgcolor: 'rgba(9,9,11,0.78)',
            color: meta.color,
            border: `1px solid ${meta.color}44`,
            fontWeight: 700,
            backdropFilter: 'blur(8px)',
          }}
        />
        {onToggleFavorite && (
          <Tooltip title={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}>
            <IconButton
              aria-label={isFavorite ? 'Quitar de favoritos' : 'Guardar en favoritos'}
              onClick={() => onToggleFavorite(product)}
              disabled={favoriteLoading}
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                bgcolor: 'rgba(9,9,11,0.72)',
                color: isFavorite ? 'primary.main' : 'common.white',
                backdropFilter: 'blur(8px)',
                '&:hover': { bgcolor: 'rgba(9,9,11,0.9)' },
              }}
            >
              {isFavorite ? <FavoriteRoundedIcon /> : <FavoriteBorderRoundedIcon />}
            </IconButton>
          </Tooltip>
        )}
        {product.stock <= 3 && (
          <Chip
            size="small"
            label={product.stock === 0 ? 'Agotado' : `Últimas ${product.stock}`}
            sx={{
              position: 'absolute',
              bottom: 12,
              left: 12,
              bgcolor: product.stock === 0 ? 'rgba(244,67,54,0.9)' : 'rgba(9,9,11,0.8)',
              color: product.stock === 0 ? '#fff' : '#ffb020',
              fontWeight: 700,
            }}
          />
        )}
      </Box>
      <CardContent sx={{ p: 2.5, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: '0.12em', lineHeight: 1.2 }}>
          {product.brand}
        </Typography>
        <Typography variant="h6" sx={{ fontWeight: 750, lineHeight: 1.2, mt: 0.5, fontSize: '1.08rem' }}>
          {product.name}
        </Typography>
        <Stack direction="row" spacing={0.75} flexWrap="wrap" sx={{ mt: 1.25, gap: 0.75 }}>
          {product.cc ? (
            <Chip size="small" variant="outlined" label={`${product.cc} cc`} sx={{ height: 24 }} />
          ) : null}
          {product.year ? (
            <Chip size="small" variant="outlined" label={product.year} sx={{ height: 24 }} />
          ) : null}
          {!product.cc && product.category === 'repuesto' ? (
            <Chip size="small" variant="outlined" label="Repuesto" sx={{ height: 24 }} />
          ) : null}
          {!product.cc && product.category === 'accesorio' ? (
            <Chip size="small" variant="outlined" label="Accesorio" sx={{ height: 24 }} />
          ) : null}
        </Stack>
        <Box sx={{ mt: 'auto', pt: 2 }}>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 0.25 }}>
            Precio de referencia
          </Typography>
          <Stack direction="row" alignItems="flex-end" justifyContent="space-between" spacing={1.5}>
            <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 800, lineHeight: 1.1 }}>
              {formatPrice(product.price)}
            </Typography>
            {onOpen && (
              <Button
                size="small"
                onClick={() => onOpen(product)}
                endIcon={<ArrowOutwardRoundedIcon sx={{ fontSize: 16 }} />}
                sx={{ flexShrink: 0, px: 1.25, minHeight: 34, fontSize: '0.78rem' }}
              >
                Ver ficha
              </Button>
            )}
          </Stack>
        </Box>
      </CardContent>
    </Card>
  )
}
