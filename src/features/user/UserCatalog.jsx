import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Chip,
  Grid,
  InputAdornment,
  Skeleton,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import ClearRoundedIcon from '@mui/icons-material/ClearRounded'
import { useSearchParams } from 'react-router-dom'
import { api } from '../../services/api.js'
import { useAuth } from '../../shared/hooks/useAuth.js'
import { CATALOG_FILTERS, CATEGORY_META } from '../../shared/constants/catalog.js'
import ProductCard from '../../shared/components/ProductCard.jsx'
import ProductDetailsDialog from '../../shared/components/ProductDetailsDialog.jsx'

export default function UserCatalog() {
  const { user, updateUser } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('categoria') || 'todas'
  const [products, setProducts] = useState([])
  const [favorites, setFavorites] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [favoriteBusy, setFavoriteBusy] = useState(null)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const [productsData, favoritesData] = await Promise.all([
        api.getProducts({ limit: 100 }),
        api.getFavorites(),
      ])
      setProducts(productsData.products || [])
      setFavorites(favoritesData.favorites || [])
    } catch (loadError) {
      setError(loadError.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const favoriteIds = useMemo(() => new Set(favorites.map((product) => product.id)), [favorites])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = category === 'todas' || product.category === category
      const matchesSearch =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.brand.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term)
      return matchesCategory && matchesSearch
    })
  }, [products, category, search])

  function handleCategoryChange(value) {
    if (value === 'todas') {
      setSearchParams({})
    } else {
      setSearchParams({ categoria: value })
    }
  }

  async function toggleFavorite(product) {
    setFavoriteBusy(product.id)
    try {
      const data = await api.toggleFavorite(product.id)
      setFavorites(data.favorites)
      updateUser({ ...user, favorites: data.favorites.map((item) => item.id) })
      setSnackbar({ open: true, message: data.message, severity: 'success' })
    } catch (toggleError) {
      setSnackbar({ open: true, message: toggleError.message, severity: 'error' })
    } finally {
      setFavoriteBusy(null)
    }
  }

  return (
    <Stack spacing={2.5}>
      <Box>
        <Typography variant="h4" sx={{ fontSize: { xs: '1.8rem', md: '2.2rem' } }}>
          Catálogo completo
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
          Motos, repuestos y accesorios. Guarda lo que te guste con el corazón.
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" action={<Button color="inherit" size="small" onClick={load}>Reintentar</Button>}>
          {error}
        </Alert>
      )}

      <Stack spacing={1.75}>
        <TextField
          placeholder="Buscar por nombre, marca o descripción…"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          fullWidth
          sx={{ maxWidth: { md: 480 } }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchRoundedIcon fontSize="small" />
                </InputAdornment>
              ),
              endAdornment: search ? (
                <InputAdornment position="end">
                  <ClearRoundedIcon
                    fontSize="small"
                    sx={{ cursor: 'pointer', color: 'text.secondary' }}
                    onClick={() => setSearch('')}
                  />
                </InputAdornment>
              ) : null,
            },
          }}
        />
        <Stack direction="row" spacing={0.85} useFlexGap flexWrap="wrap">
          {CATALOG_FILTERS.map((filter) => {
            const active = category === filter.value
            return (
              <Chip
                key={filter.value}
                label={filter.label}
                clickable
                onClick={() => handleCategoryChange(filter.value)}
                variant={active ? 'filled' : 'outlined'}
                sx={{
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
      </Stack>

      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="body2" color="text.secondary">
          {loading ? 'Cargando catálogo…' : `${filtered.length} producto${filtered.length === 1 ? '' : 's'} encontrado${filtered.length === 1 ? '' : 's'}`}
        </Typography>
        {category !== 'todas' && (
          <Chip
            size="small"
            label={CATEGORY_META[category]?.label || category}
            onDelete={() => handleCategoryChange('todas')}
            color="primary"
            variant="outlined"
          />
        )}
      </Stack>

      {loading ? (
        <Grid container spacing={2}>
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <Grid key={item} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Skeleton variant="rounded" height={390} sx={{ bgcolor: 'rgba(255,255,255,0.04)' }} />
            </Grid>
          ))}
        </Grid>
      ) : filtered.length === 0 ? (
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
            Sin resultados
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 2.5 }}>
            Prueba con otra búsqueda o cambia de categoría.
          </Typography>
          <Button
            variant="outlined"
            onClick={() => {
              setSearch('')
              handleCategoryChange('todas')
            }}
          >
            Limpiar filtros
          </Button>
        </Box>
      ) : (
        <Grid container spacing={2}>
          {filtered.map((product) => (
            <Grid key={product.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <ProductCard
                product={product}
                onOpen={setSelectedProduct}
                onToggleFavorite={toggleFavorite}
                isFavorite={favoriteIds.has(product.id)}
                favoriteLoading={favoriteBusy === product.id}
              />
            </Grid>
          ))}
        </Grid>
      )}

      <ProductDetailsDialog
        open={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        product={selectedProduct}
        isFavorite={selectedProduct ? favoriteIds.has(selectedProduct.id) : false}
        onToggleFavorite={toggleFavorite}
        favoriteLoading={selectedProduct ? favoriteBusy === selectedProduct.id : false}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3500}
        onClose={() => setSnackbar((current) => ({ ...current, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setSnackbar((current) => ({ ...current, open: false }))}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Stack>
  )
}
