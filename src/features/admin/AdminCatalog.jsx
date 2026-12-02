import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Card,
  Chip,
  IconButton,
  InputAdornment,
  Skeleton,
  Snackbar,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import EditRoundedIcon from '@mui/icons-material/EditRounded'
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import StarRoundedIcon from '@mui/icons-material/StarRounded'
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded'
import { api } from '../../services/api.js'
import { CATALOG_FILTERS, CATEGORY_META } from '../../shared/constants/catalog.js'
import { formatPrice } from '../../shared/utils/format.js'
import ConfirmDialog from '../../shared/components/ConfirmDialog.jsx'
import ProductFormDialog from './ProductFormDialog.jsx'

export default function AdminCatalog() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('todas')
  const [formOpen, setFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  const notify = (message, severity = 'success') => setSnackbar({ open: true, message, severity })

  const loadProducts = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await api.getProducts({ limit: 100 })
      setProducts(data.products || [])
    } catch (loadError) {
      setError(loadError.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = category === 'todas' || product.category === category
      const matchesSearch =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.brand.toLowerCase().includes(term)
      return matchesCategory && matchesSearch
    })
  }, [products, search, category])

  function openCreate() {
    setEditingProduct(null)
    setFormOpen(true)
  }

  function openEdit(product) {
    setEditingProduct(product)
    setFormOpen(true)
  }

  function handleSaved(savedProduct, message) {
    setProducts((current) => {
      const exists = current.some((product) => product.id === savedProduct.id)
      return exists
        ? current.map((product) => (product.id === savedProduct.id ? savedProduct : product))
        : [savedProduct, ...current]
    })
    notify(message)
  }

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      const data = await api.deleteProduct(deleteTarget.id)
      setProducts((current) => current.filter((product) => product.id !== deleteTarget.id))
      setDeleteTarget(null)
      notify(data.message)
    } catch (deleteError) {
      notify(deleteError.message, 'error')
    } finally {
      setDeleting(false)
    }
  }

  const motos = products.filter((product) => ['deportiva', 'urbana', 'alto-cc', 'bajo-cc'].includes(product.category)).length
  const parts = products.length - motos

  return (
    <Stack spacing={2.5}>
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={2}>
        <Box>
          <Typography variant="h4" sx={{ fontSize: { xs: '1.8rem', md: '2.2rem' } }}>
            Catálogo de productos
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            Publica motos, repuestos y accesorios. Los cambios se reflejan en el landing y en las cuentas de usuario.
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 1.5 }} useFlexGap flexWrap="wrap">
            <Chip size="small" label={`${products.length} productos`} variant="outlined" />
            <Chip size="small" label={`${motos} motos`} variant="outlined" />
            <Chip size="small" label={`${parts} repuestos/accesorios`} variant="outlined" />
          </Stack>
        </Box>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" startIcon={<RefreshRoundedIcon />} onClick={loadProducts} disabled={loading}>
            Actualizar
          </Button>
          <Button variant="contained" startIcon={<AddRoundedIcon />} onClick={openCreate}>
            Nuevo producto
          </Button>
        </Stack>
      </Stack>

      {error && (
        <Alert severity="error" action={<Button color="inherit" size="small" onClick={loadProducts}>Reintentar</Button>}>
          {error}
        </Alert>
      )}

      <Card>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={1.5}
          alignItems={{ xs: 'stretch', md: 'center' }}
          justifyContent="space-between"
          sx={{ p: 2 }}
        >
          <TextField
            size="small"
            placeholder="Buscar por nombre o marca…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            sx={{ minWidth: { md: 300 } }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon fontSize="small" />
                  </InputAdornment>
                ),
              },
            }}
          />
          <Stack direction="row" spacing={0.75} useFlexGap flexWrap="wrap">
            {CATALOG_FILTERS.map((filter) => (
              <Chip
                key={filter.value}
                label={filter.label}
                size="small"
                clickable
                onClick={() => setCategory(filter.value)}
                variant={category === filter.value ? 'filled' : 'outlined'}
                color={category === filter.value ? 'primary' : 'default'}
              />
            ))}
          </Stack>
        </Stack>

        <TableContainer>
          <Table sx={{ minWidth: 880 }}>
            <TableHead>
              <TableRow>
                <TableCell>Producto</TableCell>
                <TableCell>Categoría</TableCell>
                <TableCell>Detalles</TableCell>
                <TableCell align="right">Precio</TableCell>
                <TableCell align="center">Stock</TableCell>
                <TableCell align="center">Destacado</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading
                ? [1, 2, 3, 4, 5].map((row) => (
                    <TableRow key={row}>
                      <TableCell colSpan={7}>
                        <Skeleton variant="rounded" height={52} sx={{ bgcolor: 'rgba(255,255,255,0.04)' }} />
                      </TableCell>
                    </TableRow>
                  ))
                : filtered.map((product) => {
                    const meta = CATEGORY_META[product.category] || CATEGORY_META.urbana
                    return (
                      <TableRow key={product.id} hover>
                        <TableCell>
                          <Stack direction="row" spacing={1.5} alignItems="center">
                            <Box
                              component="img"
                              src={product.image || meta.image}
                              alt={product.name}
                              onError={(event) => {
                                event.currentTarget.src = meta.image
                              }}
                              sx={{ width: 52, height: 44, borderRadius: 1.5, objectFit: 'cover', flexShrink: 0 }}
                            />
                            <Box sx={{ minWidth: 0 }}>
                              <Typography sx={{ fontWeight: 650, fontSize: '0.88rem', lineHeight: 1.2 }} noWrap>
                                {product.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {product.brand}
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Chip
                            size="small"
                            label={meta.label}
                            sx={{
                              height: 24,
                              bgcolor: `${meta.color}15`,
                              color: meta.color,
                              border: `1px solid ${meta.color}40`,
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontSize: '0.82rem' }}>
                            {product.cc ? `${product.cc} cc` : 'Sin cilindrada'}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {product.year ? `Modelo ${product.year}` : 'Repuesto / accesorio'}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Typography sx={{ fontWeight: 700, fontSize: '0.85rem' }}>{formatPrice(product.price)}</Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Chip
                            size="small"
                            label={product.stock}
                            color={product.stock === 0 ? 'error' : product.stock <= 3 ? 'warning' : 'success'}
                            variant="outlined"
                            sx={{ minWidth: 44 }}
                          />
                        </TableCell>
                        <TableCell align="center">
                          {product.featured ? (
                            <StarRoundedIcon sx={{ color: 'secondary.main', fontSize: 20 }} />
                          ) : (
                            <Typography variant="caption" color="text.disabled">
                              —
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell align="right">
                          <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                            <Tooltip title="Editar producto">
                              <IconButton size="small" aria-label={`Editar ${product.name}`} onClick={() => openEdit(product)}>
                                <EditRoundedIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Eliminar producto">
                              <IconButton
                                size="small"
                                color="error"
                                aria-label={`Eliminar ${product.name}`}
                                onClick={() => setDeleteTarget(product)}
                              >
                                <DeleteOutlineRoundedIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    )
                  })}
              {!loading && filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} sx={{ py: 6, textAlign: 'center' }}>
                    <Typography color="text.secondary" gutterBottom>
                      No hay productos con esos filtros.
                    </Typography>
                    <Button variant="outlined" size="small" onClick={() => { setSearch(''); setCategory('todas') }}>
                      Limpiar filtros
                    </Button>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <ProductFormDialog
        open={formOpen}
        product={editingProduct}
        onClose={() => setFormOpen(false)}
        onSaved={handleSaved}
      />

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Eliminar producto"
        message={`¿Seguro que deseas eliminar "${deleteTarget?.name}" del catálogo? Esta acción no se puede deshacer.`}
        confirmLabel="Eliminar producto"
        destructive
        loading={deleting}
        onConfirm={handleDelete}
        onClose={() => setDeleteTarget(null)}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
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
