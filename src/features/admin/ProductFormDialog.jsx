import { useEffect, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Grid,
  IconButton,
  MenuItem,
  Stack,
  Switch,
  TextField,
  Typography,
} from '@mui/material'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import SaveRoundedIcon from '@mui/icons-material/SaveRounded'
import { api } from '../../services/api.js'
import { BIKE_CATEGORIES, CATEGORY_META, CATEGORY_OPTIONS } from '../../shared/constants/catalog.js'

const emptyForm = {
  name: '',
  brand: '',
  category: 'deportiva',
  price: '',
  cc: '',
  year: '',
  stock: '',
  image: '',
  description: '',
  featured: false,
}

export default function ProductFormDialog({ open, product, onClose, onSaved }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [imageError, setImageError] = useState(false)
  const isEditing = Boolean(product)

  useEffect(() => {
    if (!open) return
    setErrors({})
    setFormError('')
    setImageError(false)
    if (product) {
      setForm({
        name: product.name || '',
        brand: product.brand || '',
        category: product.category || 'deportiva',
        price: product.price ?? '',
        cc: product.cc ?? '',
        year: product.year ?? '',
        stock: product.stock ?? '',
        image: product.image || '',
        description: product.description || '',
        featured: Boolean(product.featured),
      })
    } else {
      setForm(emptyForm)
    }
  }, [open, product])

  const meta = CATEGORY_META[form.category] || CATEGORY_META.deportiva
  const preview = form.image.trim() || meta.image

  function updateField(field) {
    return (event) => {
      const value = event.target.value
      setForm((current) => ({ ...current, [field]: value }))
      setErrors((current) => ({ ...current, [field]: undefined }))
      if (field === 'image') setImageError(false)
    }
  }

  function validate() {
    const nextErrors = {}
    const price = Number(form.price)
    const stock = Number(form.stock)
    const cc = Number(form.cc)
    const year = Number(form.year)

    if (form.name.trim().length < 2) nextErrors.name = 'Ingresa el nombre del producto.'
    if (!form.brand.trim()) nextErrors.brand = 'Ingresa la marca.'
    if (form.price === '' || !Number.isFinite(price) || price < 0) nextErrors.price = 'Ingresa un precio válido.'
    if (form.stock === '' || !Number.isInteger(stock) || stock < 0) nextErrors.stock = 'Ingresa un stock entero mayor o igual a 0.'
    if (BIKE_CATEGORIES.includes(form.category) && (form.cc === '' || !Number.isFinite(cc) || cc <= 0)) {
      nextErrors.cc = 'Las motos deben tener cilindrada.'
    }
    if (form.cc !== '' && (!Number.isFinite(cc) || cc < 0 || cc > 3000)) nextErrors.cc = 'Cilindrada inválida.'
    if (form.year !== '' && (!Number.isInteger(year) || year < 1950 || year > 2100)) nextErrors.year = 'Año inválido.'
    if (form.image && !/^(https?:\/\/|\/)/.test(form.image.trim())) {
      nextErrors.image = 'Usa una ruta (/img/...) o una URL http/https.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')
    if (!validate()) return

    const payload = {
      name: form.name.trim(),
      brand: form.brand.trim(),
      category: form.category,
      price: Number(form.price),
      stock: Number(form.stock),
      cc: form.cc === '' ? null : Number(form.cc),
      year: form.year === '' ? null : Number(form.year),
      image: form.image.trim(),
      description: form.description.trim(),
      featured: form.featured,
    }

    setSubmitting(true)
    try {
      const data = isEditing
        ? await api.updateProduct(product.id, payload)
        : await api.createProduct(payload)
      onSaved?.(data.product, data.message)
      onClose()
    } catch (error) {
      setErrors(error.errors || {})
      setFormError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onClose={submitting ? undefined : onClose} fullWidth maxWidth="md" scroll="paper">
      <DialogTitle sx={{ pr: 7 }}>
        <Typography variant="h5" fontWeight={800}>
          {isEditing ? 'Editar producto' : 'Nuevo producto'}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          Completa la ficha para publicarla en el catálogo de Nexo Moto.
        </Typography>
        <IconButton aria-label="Cerrar" onClick={onClose} disabled={submitting} sx={{ position: 'absolute', right: 12, top: 12 }}>
          <CloseRoundedIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Stack component="form" id="product-form" spacing={2.5} onSubmit={handleSubmit} noValidate sx={{ pt: 1 }}>
          {formError && <Alert severity="error">{formError}</Alert>}

          <Grid container spacing={2}>
            <Grid size={{ xs: 12, sm: 7 }}>
              <TextField
                label="Nombre del producto"
                value={form.name}
                onChange={updateField('name')}
                error={Boolean(errors.name)}
                helperText={errors.name}
                required
                fullWidth
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 5 }}>
              <TextField
                label="Marca"
                value={form.brand}
                onChange={updateField('brand')}
                error={Boolean(errors.brand)}
                helperText={errors.brand}
                required
                fullWidth
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                select
                label="Categoría"
                value={form.category}
                onChange={updateField('category')}
                required
                fullWidth
              >
                {CATEGORY_OPTIONS.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label="Precio (COP)"
                type="number"
                value={form.price}
                onChange={updateField('price')}
                error={Boolean(errors.price)}
                helperText={errors.price}
                required
                fullWidth
                slotProps={{ htmlInput: { min: 0, step: 1000 } }}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 3 }}>
              <TextField
                label="Cilindrada (cc)"
                type="number"
                value={form.cc}
                onChange={updateField('cc')}
                error={Boolean(errors.cc)}
                helperText={errors.cc}
                fullWidth
                slotProps={{ htmlInput: { min: 0, max: 3000 } }}
              />
            </Grid>
            <Grid size={{ xs: 6, sm: 3 }}>
              <TextField
                label="Año"
                type="number"
                value={form.year}
                onChange={updateField('year')}
                error={Boolean(errors.year)}
                helperText={errors.year}
                fullWidth
                slotProps={{ htmlInput: { min: 1950, max: 2100 } }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label="Stock disponible"
                type="number"
                value={form.stock}
                onChange={updateField('stock')}
                error={Boolean(errors.stock)}
                helperText={errors.stock}
                required
                fullWidth
                slotProps={{ htmlInput: { min: 0 } }}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                label="Imagen (ruta o URL)"
                value={form.image}
                onChange={updateField('image')}
                error={Boolean(errors.image)}
                helperText={errors.image || 'Ejemplo: /img/sport.jpg o https://...'}
                fullWidth
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <Box
                sx={{
                  borderRadius: 2.5,
                  overflow: 'hidden',
                  border: '1px solid',
                  borderColor: 'divider',
                  bgcolor: '#17171a',
                  height: 200,
                }}
              >
                <Box
                  component="img"
                  src={imageError ? meta.image : preview}
                  alt="Vista previa del producto"
                  onError={() => setImageError(true)}
                  sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.75 }}>
                Vista previa de la imagen. Si no indicas una, se usa la imagen de la categoría.
              </Typography>
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                label="Descripción"
                value={form.description}
                onChange={updateField('description')}
                multiline
                minRows={3}
                fullWidth
                helperText={`${form.description.length}/700 caracteres`}
                slotProps={{ htmlInput: { maxLength: 700 } }}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <FormControlLabel
                control={
                  <Switch
                    checked={form.featured}
                    onChange={(event) => setForm((current) => ({ ...current, featured: event.target.checked }))}
                  />
                }
                label="Destacar en el landing page"
              />
            </Grid>
          </Grid>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2.25 }}>
        <Button onClick={onClose} disabled={submitting} color="inherit">
          Cancelar
        </Button>
        <Button type="submit" form="product-form" variant="contained" startIcon={<SaveRoundedIcon />} disabled={submitting}>
          {submitting ? 'Guardando…' : isEditing ? 'Guardar cambios' : 'Publicar producto'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
