import { useCallback, useEffect, useState } from 'react'
import {
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  IconButton,
  LinearProgress,
  Skeleton,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material'
import GroupRoundedIcon from '@mui/icons-material/GroupRounded'
import TwoWheelerRoundedIcon from '@mui/icons-material/TwoWheelerRounded'
import BuildRoundedIcon from '@mui/icons-material/BuildRounded'
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded'
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded'
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded'
import { Link as RouterLink } from 'react-router-dom'
import { api } from '../../services/api.js'
import { useAuth } from '../../shared/hooks/useAuth.js'
import { CATEGORY_KEYS, CATEGORY_META } from '../../shared/constants/catalog.js'
import { formatDate, formatPrice, getInitials, roleLabel } from '../../shared/utils/format.js'

function StatCard({ label, value, helper, icon: Icon, color = 'primary.main' }) {
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 2.5 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600, letterSpacing: '0.04em' }}>
              {label}
            </Typography>
            <Typography sx={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 800, fontSize: '2.2rem', lineHeight: 1.1, mt: 0.5 }}>
              {value}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {helper}
            </Typography>
          </Box>
          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: 2.5,
              display: 'grid',
              placeItems: 'center',
              bgcolor: `${color}18`,
              color,
              border: `1px solid ${color}30`,
            }}
          >
            <Icon fontSize="small" />
          </Box>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default function AdminOverview() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadStats = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await api.getAdminStats()
      setStats(data.stats)
    } catch (loadError) {
      setError(loadError.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadStats()
  }, [loadStats])

  const maxCategory = stats
    ? Math.max(1, ...CATEGORY_KEYS.map((key) => stats.byCategory?.[key]?.count || 0))
    : 1

  return (
    <Stack spacing={3}>
      <Card
        sx={{
          position: 'relative',
          overflow: 'hidden',
          color: '#fff',
          border: '1px solid rgba(255,90,31,0.25)',
          backgroundImage:
            'linear-gradient(100deg, rgba(255,90,31,0.22) 0%, rgba(20,20,22,0.4) 42%, rgba(18,18,20,0.96) 100%), url(/img/sport.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 45%',
        }}
      >
        <CardContent sx={{ p: { xs: 3, md: 4 }, position: 'relative' }}>
          <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={2}>
            <Box>
              <Chip
                label="MODO ADMINISTRADOR"
                size="small"
                sx={{ bgcolor: 'rgba(255,90,31,0.2)', color: '#ffb28f', border: '1px solid rgba(255,90,31,0.35)', fontWeight: 800, letterSpacing: '0.1em', mb: 1.5 }}
              />
              <Typography variant="h3" sx={{ fontSize: { xs: '1.9rem', md: '2.5rem' }, lineHeight: 1 }}>
                Hola, {user?.name?.split(' ')[0] || 'admin'}
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.7)', mt: 1, maxWidth: 560 }}>
                Este es el centro de control de Nexo Moto. Revisa usuarios, catálogo y stock desde un solo lugar.
              </Typography>
            </Box>
            <Button
              variant="outlined"
              startIcon={<RefreshRoundedIcon />}
              onClick={loadStats}
              disabled={loading}
              sx={{ color: '#fff', borderColor: 'rgba(255,255,255,0.35)', '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.08)' }, flexShrink: 0 }}
            >
              Actualizar datos
            </Button>
          </Stack>
        </CardContent>
      </Card>

      {error && (
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={loadStats}>
              Reintentar
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      <Grid container spacing={2}>
        {loading && !stats
          ? [1, 2, 3, 4].map((item) => (
              <Grid key={item} size={{ xs: 12, sm: 6, lg: 3 }}>
                <Skeleton variant="rounded" height={132} sx={{ bgcolor: 'rgba(255,255,255,0.04)' }} />
              </Grid>
            ))
          : stats && (
              <>
                <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                  <StatCard
                    label="Usuarios registrados"
                    value={stats.users}
                    helper={`${stats.admins} administrador${stats.admins === 1 ? '' : 'es'}`}
                    icon={GroupRoundedIcon}
                    color="#3fb6ff"
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                  <StatCard
                    label="Motos publicadas"
                    value={stats.bikes}
                    helper="Deportivas, urbanas y más"
                    icon={TwoWheelerRoundedIcon}
                    color="#ff5a1f"
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                  <StatCard
                    label="Repuestos y accesorios"
                    value={stats.parts}
                    helper="Productos de mantenimiento y equipo"
                    icon={BuildRoundedIcon}
                    color="#b48cff"
                  />
                </Grid>
                <Grid size={{ xs: 12, sm: 6, lg: 3 }}>
                  <StatCard
                    label="Alertas de stock"
                    value={stats.lowStock}
                    helper="Productos con 3 unidades o menos"
                    icon={WarningAmberRoundedIcon}
                    color="#ffb020"
                  />
                </Grid>
              </>
            )}
      </Grid>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, lg: 8 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2.5 }}>
                <Box>
                  <Typography variant="h6" fontWeight={750}>
                    Catálogo por categoría
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Distribución de los {stats?.products || 0} productos publicados
                  </Typography>
                </Box>
                <IconButton component={RouterLink} to="/admin/catalogo" aria-label="Ir al catálogo" size="small">
                  <ArrowForwardRoundedIcon fontSize="small" />
                </IconButton>
              </Stack>
              {loading && !stats ? (
                <Skeleton variant="rounded" height={280} sx={{ bgcolor: 'rgba(255,255,255,0.04)' }} />
              ) : (
                <Stack spacing={2}>
                  {CATEGORY_KEYS.map((key) => {
                    const meta = CATEGORY_META[key]
                    const count = stats?.byCategory?.[key]?.count || 0
                    return (
                      <Box key={key}>
                        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 0.75 }}>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: meta.color }} />
                            <Typography sx={{ fontSize: '0.88rem', fontWeight: 600 }}>{meta.label}</Typography>
                          </Stack>
                          <Typography variant="caption" color="text.secondary">
                            {count} producto{count === 1 ? '' : 's'}
                          </Typography>
                        </Stack>
                        <LinearProgress
                          variant="determinate"
                          value={(count / maxCategory) * 100}
                          sx={{
                            height: 7,
                            bgcolor: 'rgba(255,255,255,0.05)',
                            '& .MuiLinearProgress-bar': { bgcolor: meta.color },
                          }}
                        />
                      </Box>
                    )
                  })}
                </Stack>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
              <Typography variant="h6" fontWeight={750} gutterBottom>
                Accesos rápidos
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
                Gestiona las áreas principales del panel.
              </Typography>
              <Stack spacing={1.25}>
                <Button
                  component={RouterLink}
                  to="/admin/usuarios"
                  variant="outlined"
                  startIcon={<PeopleAltRoundedIcon />}
                  endIcon={<ArrowForwardRoundedIcon />}
                  sx={{ justifyContent: 'space-between', textAlign: 'left', py: 1.2 }}
                >
                  Gestionar usuarios
                </Button>
                <Button
                  component={RouterLink}
                  to="/admin/catalogo"
                  variant="outlined"
                  startIcon={<Inventory2RoundedIcon />}
                  endIcon={<ArrowForwardRoundedIcon />}
                  sx={{ justifyContent: 'space-between', textAlign: 'left', py: 1.2 }}
                >
                  Administrar catálogo
                </Button>
              </Stack>
              <Divider sx={{ my: 2.5 }} />
              <Box sx={{ p: 2, borderRadius: 2.5, bgcolor: 'rgba(255,90,31,0.06)', border: '1px solid rgba(255,90,31,0.15)' }}>
                <Typography sx={{ fontWeight: 700, mb: 0.5, fontSize: '0.88rem' }}>
                  Permisos de administrador
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.6, display: 'block' }}>
                  Puedes cambiar roles, eliminar usuarios y publicar, editar o retirar productos del catálogo.
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 8 }}>
          <Card>
            <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Box>
                  <Typography variant="h6" fontWeight={750}>
                    Usuarios recientes
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Últimas cuentas creadas en la plataforma
                  </Typography>
                </Box>
                <Button component={RouterLink} to="/admin/usuarios" size="small" endIcon={<ArrowForwardRoundedIcon />}>
                  Ver todos
                </Button>
              </Stack>
              <Stack divider={<Divider />} spacing={0}>
                {(stats?.recentUsers || []).map((recentUser) => (
                  <Stack key={recentUser.id} direction="row" spacing={1.5} alignItems="center" sx={{ py: 1.4 }}>
                    <Avatar sx={{ width: 38, height: 38, bgcolor: recentUser.role === 'admin' ? 'primary.main' : '#2a2a30', color: recentUser.role === 'admin' ? '#0b0b0c' : 'text.primary', fontWeight: 800, fontSize: '0.78rem' }}>
                      {getInitials(recentUser.name)}
                    </Avatar>
                    <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                      <Typography sx={{ fontWeight: 650, fontSize: '0.9rem', lineHeight: 1.25 }} noWrap>
                        {recentUser.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" noWrap>
                        {recentUser.email}
                      </Typography>
                    </Box>
                    <Chip
                      size="small"
                      label={roleLabel(recentUser.role)}
                      color={recentUser.role === 'admin' ? 'primary' : 'default'}
                      variant={recentUser.role === 'admin' ? 'filled' : 'outlined'}
                      sx={{ height: 24 }}
                    />
                    <Typography variant="caption" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' }, minWidth: 80, textAlign: 'right' }}>
                      {formatDate(recentUser.createdAt)}
                    </Typography>
                  </Stack>
                ))}
                {!loading && stats?.recentUsers?.length === 0 && (
                  <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
                    Aún no hay usuarios registrados.
                  </Typography>
                )}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Box>
                  <Typography variant="h6" fontWeight={750}>
                    Stock bajo
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Productos por reponer
                  </Typography>
                </Box>
                <Tooltip title="Ir al catálogo">
                  <IconButton component={RouterLink} to="/admin/catalogo" size="small" aria-label="Ir al catálogo">
                    <ArrowForwardRoundedIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Stack>
              <Stack spacing={1.5}>
                {(stats?.lowStockProducts || []).map((product) => (
                  <Stack key={product.id} direction="row" spacing={1.25} alignItems="center">
                    <Box
                      component="img"
                      src={product.image || CATEGORY_META[product.category]?.image}
                      alt={product.name}
                      sx={{ width: 42, height: 42, borderRadius: 1.5, objectFit: 'cover', flexShrink: 0 }}
                    />
                    <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                      <Typography sx={{ fontWeight: 600, fontSize: '0.85rem', lineHeight: 1.2 }} noWrap>
                        {product.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" noWrap>
                        {formatPrice(product.price)}
                      </Typography>
                    </Box>
                    <Chip
                      size="small"
                      label={product.stock === 0 ? 'Agotado' : `${product.stock} uds.`}
                      color={product.stock === 0 ? 'error' : 'warning'}
                      variant="outlined"
                      sx={{ height: 24 }}
                    />
                  </Stack>
                ))}
                {!loading && (stats?.lowStockProducts?.length || 0) === 0 && (
                  <Typography variant="body2" color="text.secondary">
                    Todo el catálogo tiene stock suficiente.
                  </Typography>
                )}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Stack>
  )
}
