import { useCallback, useEffect, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Grid,
  Skeleton,
  Snackbar,
  Stack,
  Typography,
} from '@mui/material'
import FavoriteBorderRoundedIcon from '@mui/icons-material/FavoriteBorderRounded'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import { Link as RouterLink } from 'react-router-dom'
import { api } from '../../services/api.js'
import { useAuth } from '../../shared/hooks/useAuth.js'
import ProductCard from '../../shared/components/ProductCard.jsx'
import ProductDetailsDialog from '../../shared/components/ProductDetailsDialog.jsx'

export default function UserFavorites() {
  const { user, updateUser } = useAuth()
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [favoriteBusy, setFavoriteBusy] = useState(null)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  const load = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await api.getFavorites()
      setFavorites(data.favorites || [])
    } catch (loadError) {
      setError(loadError.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  async function removeFavorite(product) {
    setFavoriteBusy(product.id)
    try {
      const data = await api.toggleFavorite(product.id)
      setFavorites(data.favorites)
      updateUser({ ...user, favorites: data.favorites.map((item) => item.id) })
      setSnackbar({ open: true, message: data.message, severity: 'success' })
      if (selectedProduct?.id === product.id) setSelectedProduct(null)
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
          Mis favoritos
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
          Las motos, repuestos y accesorios que guardaste para revisar más tarde.
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" action={<Button color="inherit" size="small" onClick={load}>Reintentar</Button>}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Grid container spacing={2}>
          {[1, 2, 3].map((item) => (
            <Grid key={item} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Skeleton variant="rounded" height={390} sx={{ bgcolor: 'rgba(255,255,255,0.04)' }} />
            </Grid>
          ))}
        </Grid>
      ) : favorites.length === 0 ? (
        <Box
          sx={{
            py: { xs: 7, md: 10 },
            px: 3,
            textAlign: 'center',
            borderRadius: 4,
            border: '1px dashed',
            borderColor: 'divider',
            bgcolor: 'rgba(255,255,255,0.015)',
          }}
        >
          <FavoriteBorderRoundedIcon sx={{ fontSize: 56, color: 'text.disabled', mb: 1.5 }} />
          <Typography variant="h5" fontWeight={700} gutterBottom>
            Tu lista de favoritos está vacía
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3, maxWidth: 440, mx: 'auto' }}>
            Explora el catálogo y toca el corazón de los productos que quieras guardar.
          </Typography>
          <Button component={RouterLink} to="/mi-cuenta/catalogo" variant="contained" endIcon={<ArrowForwardRoundedIcon />}>
            Explorar catálogo
          </Button>
        </Box>
      ) : (
        <Grid container spacing={2}>
          {favorites.map((product) => (
            <Grid key={product.id} size={{ xs: 12, sm: 6, lg: 4 }}>
              <ProductCard
                product={product}
                onOpen={setSelectedProduct}
                onToggleFavorite={removeFavorite}
                isFavorite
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
        isFavorite
        onToggleFavorite={removeFavorite}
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
