import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Grid,
  Skeleton,
  Snackbar,
  Stack,
  Typography,
} from '@mui/material'
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded'
import TwoWheelerRoundedIcon from '@mui/icons-material/TwoWheelerRounded'
import BuildRoundedIcon from '@mui/icons-material/BuildRounded'
import BackpackRoundedIcon from '@mui/icons-material/BackpackRounded'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { api } from '../../services/api.js'
import { useAuth } from '../../shared/hooks/useAuth.js'
import { BIKE_CATEGORIES, CATEGORY_META, PART_CATEGORIES } from '../../shared/constants/catalog.js'
import ProductCard from '../../shared/components/ProductCard.jsx'
import ProductDetailsDialog from '../../shared/components/ProductDetailsDialog.jsx'

function MiniStat({ label, value, icon: Icon, color }) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 2.25, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            width: 42,
            height: 42,
            borderRadius: 2.5,
            display: 'grid',
            placeItems: 'center',
            bgcolor: `${color}15`,
            color,
            border: `1px solid ${color}30`,
            flexShrink: 0,
          }}
        >
          <Icon fontSize="small" />
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Typography sx={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 800, fontSize: '1.7rem', lineHeight: 1 }}>
            {value}
          </Typography>
          <Typography variant="caption" color="text.secondary" noWrap>
            {label}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  )
}

export default function UserOverview() {
  const { user, updateUser } = useAuth()
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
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
  const bikes = products.filter((product) => BIKE_CATEGORIES.includes(product.category))
  const parts = products.filter((product) => product.category === 'repuesto')
  const accessories = products.filter((product) => product.category === 'accesorio')
  const featured = [...bikes]
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
    .slice(0, 3)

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

  const profileComplete = Boolean(user?.phone && user?.city)

  return (
    <Stack spacing={3}>
      <Card
        sx={{
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid rgba(63,182,255,0.2)',
          backgroundImage:
            'linear-gradient(100deg, rgba(10,10,11,0.93) 0%, rgba(10,10,11,0.8) 45%, rgba(10,10,11,0.35) 100%), url(/img/bike-detail.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 55%',
          color: '#fff',
        }}
      >
        <CardContent sx={{ p: { xs: 3, md: 4 } }}>
          <Chip
            label="CUENTA DE USUARIO"
            size="small"
            icon={<PersonRoundedIcon />}
            sx={{
              bgcolor: 'rgba(63,182,255,0.14)',
              color: '#8fd4ff',
              border: '1px solid rgba(63,182,255,0.3)',
              fontWeight: 800,
              letterSpacing: '0.1em',
              mb: 1.5,
              '& .MuiChip-icon': { color: 'inherit' },
            }}
          />
          <Typography variant="h3" sx={{ fontSize: { xs: '2rem', md: '2.7rem' }, lineHeight: 1 }}>
            Hola, {user?.name?.split(' ')[0] || 'motero'}
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.72)', mt: 1, maxWidth: 540, lineHeight: 1.65 }}>
            Tu garaje personal está listo. Explora el catálogo, guarda tus favoritos y encuentra todo lo que tu moto necesita.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25} sx={{ mt: 2.5 }}>
            <Button component={RouterLink} to="/mi-cuenta/catalogo" variant="contained" endIcon={<ArrowForwardRoundedIcon />}>
              Explorar catálogo
            </Button>
            <Button
              component={RouterLink}
              to="/mi-cuenta/favoritos"
              variant="outlined"
              startIcon={<FavoriteRoundedIcon />}
              sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.35)', '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.07)' } }}
            >
              Ver mis favoritos
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {error && (
        <Alert severity="error" action={<Button color="inherit" size="small" onClick={load}>Reintentar</Button>}>
          {error}
        </Alert>
      )}

      <Grid container spacing={2}>
        <Grid size={{ xs: 6, lg: 3 }}>
          <MiniStat label="Favoritos guardados" value={favorites.length} icon={FavoriteRoundedIcon} color="#ff5a1f" />
        </Grid>
        <Grid size={{ xs: 6, lg: 3 }}>
          <MiniStat label="Motos disponibles" value={bikes.length} icon={TwoWheelerRoundedIcon} color="#3fb6ff" />
        </Grid>
        <Grid size={{ xs: 6, lg: 3 }}>
          <MiniStat label="Repuestos" value={parts.length} icon={BuildRoundedIcon} color="#b48cff" />
        </Grid>
        <Grid size={{ xs: 6, lg: 3 }}>
          <MiniStat label="Accesorios" value={accessories.length} icon={BackpackRoundedIcon} color="#ff7aa2" />
        </Grid>
      </Grid>

      <Box>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 800 }}>
              Explora por categoría
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Filtra el catálogo según tu estilo de moto.
            </Typography>
          </Box>
        </Stack>
        <Grid container spacing={1.5}>
          {[...BIKE_CATEGORIES, ...PART_CATEGORIES].map((key) => {
            const meta = CATEGORY_META[key]
            const Icon = meta.icon
            const count = products.filter((product) => product.category === key).length
            return (
              <Grid key={key} size={{ xs: 6, sm: 4, lg: 2 }}>
                <Card>
                  <CardActionArea onClick={() => navigate(`/mi-cuenta/catalogo?categoria=${key}`)} sx={{ p: 2, height: '100%' }}>
                    <Box sx={{ color: meta.color, mb: 1 }}>
                      <Icon fontSize="small" />
                    </Box>
                    <Typography sx={{ fontWeight: 700, fontSize: '0.86rem', lineHeight: 1.2 }}>{meta.label}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {count} productos
                    </Typography>
                  </CardActionArea>
                </Card>
              </Grid>
            )
          })}
        </Grid>
      </Box>

      <Card>
        <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2.5 }}>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 800 }}>
                Recomendadas para ti
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Motos destacadas del catálogo Nexo Moto.
              </Typography>
            </Box>
            <Button component={RouterLink} to="/mi-cuenta/catalogo" size="small" endIcon={<ArrowForwardRoundedIcon />}>
              Ver todas
            </Button>
          </Stack>
          {loading ? (
            <Grid container spacing={2}>
              {[1, 2, 3].map((item) => (
                <Grid key={item} size={{ xs: 12, sm: 6, lg: 4 }}>
                  <Skeleton variant="rounded" height={360} sx={{ bgcolor: 'rgba(255,255,255,0.04)' }} />
                </Grid>
              ))}
            </Grid>
          ) : featured.length === 0 ? (
            <Typography color="text.secondary">Aún no hay motos publicadas.</Typography>
          ) : (
            <Grid container spacing={2}>
              {featured.map((product) => (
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
        </CardContent>
      </Card>

      {!profileComplete && (
        <Card sx={{ borderColor: 'rgba(255,176,32,0.25)', bgcolor: 'rgba(255,176,32,0.04)' }}>
          <CardContent sx={{ p: 2.5, display: 'flex', gap: 2, alignItems: { xs: 'flex-start', sm: 'center' }, flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between' }}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <PersonRoundedIcon sx={{ color: 'secondary.main' }} />
              <Box>
                <Typography sx={{ fontWeight: 700 }}>Completa tu perfil</Typography>
                <Typography variant="body2" color="text.secondary">
                  Agrega tu teléfono y ciudad para tener una cuenta más completa.
                </Typography>
              </Box>
            </Stack>
            <Button component={RouterLink} to="/mi-cuenta/perfil" variant="outlined" size="small" sx={{ flexShrink: 0 }}>
              Completar perfil
            </Button>
          </CardContent>
        </Card>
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
