import { useEffect, useState } from 'react'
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
  Snackbar,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import SaveRoundedIcon from '@mui/icons-material/SaveRounded'
import LockRoundedIcon from '@mui/icons-material/LockRounded'
import ShieldRoundedIcon from '@mui/icons-material/ShieldRounded'
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded'
import EmailRoundedIcon from '@mui/icons-material/EmailRounded'
import PlaceRoundedIcon from '@mui/icons-material/PlaceRounded'
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded'
import { api } from '../../services/api.js'
import { useAuth } from '../../shared/hooks/useAuth.js'
import { formatDate, getInitials, roleLabel } from '../../shared/utils/format.js'

export default function UserProfile() {
  const { user, updateUser } = useAuth()
  const [form, setForm] = useState({ name: '', phone: '', city: '' })
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  useEffect(() => {
    if (user) {
      setForm({ name: user.name || '', phone: user.phone || '', city: user.city || '' })
    }
  }, [user])

  function updateField(field) {
    return (event) => {
      setForm((current) => ({ ...current, [field]: event.target.value }))
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
  }

  function validate() {
    const nextErrors = {}
    if (form.name.trim().length < 2) nextErrors.name = 'Ingresa tu nombre completo.'
    if (form.phone && !/^[+\d\s()-]{7,30}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Ingresa un teléfono válido.'
    }
    if (form.city.trim().length > 80) nextErrors.city = 'La ciudad no puede superar 80 caracteres.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')
    if (!validate()) return
    setSaving(true)
    try {
      const data = await api.updateProfile({
        name: form.name.trim(),
        phone: form.phone.trim(),
        city: form.city.trim(),
      })
      updateUser(data.user)
      setSnackbar({ open: true, message: data.message, severity: 'success' })
    } catch (error) {
      setErrors(error.errors || {})
      setFormError(error.message)
    } finally {
      setSaving(false)
    }
  }

  const hasChanges =
    form.name !== (user?.name || '') ||
    form.phone !== (user?.phone || '') ||
    form.city !== (user?.city || '')

  return (
    <Stack spacing={2.5}>
      <Box>
        <Typography variant="h4" sx={{ fontSize: { xs: '1.8rem', md: '2.2rem' } }}>
          Mi perfil
        </Typography>
        <Typography color="text.secondary" sx={{ mt: 0.5 }}>
          Actualiza tus datos de contacto y revisa la información de tu cuenta.
        </Typography>
      </Box>

      <Grid container spacing={2.5}>
        <Grid size={{ xs: 12, lg: 4 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: 3 }}>
              <Stack alignItems="center" textAlign="center" spacing={1.25}>
                <Avatar
                  sx={{
                    width: 82,
                    height: 82,
                    bgcolor: 'primary.main',
                    color: '#0b0b0c',
                    fontWeight: 800,
                    fontSize: '1.7rem',
                    mb: 1,
                  }}
                >
                  {getInitials(user?.name)}
                </Avatar>
                <Typography variant="h5" fontWeight={800}>
                  {user?.name}
                </Typography>
                <Chip size="small" icon={<PersonRoundedIcon />} label={roleLabel(user?.role)} color="primary" variant="outlined" />
                <Typography variant="caption" color="text.secondary">
                  Miembro desde {formatDate(user?.createdAt)}
                </Typography>
              </Stack>
              <Divider sx={{ my: 2.5 }} />
              <Stack spacing={1.5}>
                <Stack direction="row" spacing={1.25} alignItems="center">
                  <EmailRoundedIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                  <Typography variant="body2" sx={{ wordBreak: 'break-all' }}>{user?.email}</Typography>
                </Stack>
                <Stack direction="row" spacing={1.25} alignItems="center">
                  <PhoneRoundedIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                  <Typography variant="body2">{user?.phone || 'Sin teléfono registrado'}</Typography>
                </Stack>
                <Stack direction="row" spacing={1.25} alignItems="center">
                  <PlaceRoundedIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                  <Typography variant="body2">{user?.city || 'Sin ciudad registrada'}</Typography>
                </Stack>
                <Stack direction="row" spacing={1.25} alignItems="center">
                  <FavoriteRoundedIcon sx={{ fontSize: 18, color: 'primary.main' }} />
                  <Typography variant="body2">{user?.favorites?.length || 0} favoritos guardados</Typography>
                </Stack>
              </Stack>
              <Divider sx={{ my: 2.5 }} />
              <Stack spacing={1.25}>
                <Stack direction="row" spacing={1.25} alignItems="flex-start">
                  <LockRoundedIcon sx={{ fontSize: 17, color: 'success.main', mt: 0.15 }} />
                  <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                    Contraseña cifrada con bcrypt en la base de datos.
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1.25} alignItems="flex-start">
                  <ShieldRoundedIcon sx={{ fontSize: 17, color: 'success.main', mt: 0.15 }} />
                  <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                    Sesión protegida con token JWT y rol de usuario.
                  </Typography>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, lg: 8 }}>
          <Card>
            <CardContent sx={{ p: { xs: 2.5, md: 3.5 } }}>
              <Typography variant="h6" fontWeight={750} gutterBottom>
                Datos personales
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                El correo electrónico es el identificador de tu cuenta y no se puede modificar desde aquí.
              </Typography>

              {formError && (
                <Alert severity="error" sx={{ mb: 2.5 }}>
                  {formError}
                </Alert>
              )}

              <Stack component="form" spacing={2.25} onSubmit={handleSubmit} noValidate>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Nombre completo"
                      value={form.name}
                      onChange={updateField('name')}
                      error={Boolean(errors.name)}
                      helperText={errors.name}
                      required
                      fullWidth
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField label="Correo electrónico" value={user?.email || ''} disabled fullWidth />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Teléfono"
                      value={form.phone}
                      onChange={updateField('phone')}
                      error={Boolean(errors.phone)}
                      helperText={errors.phone}
                      fullWidth
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Ciudad"
                      value={form.city}
                      onChange={updateField('city')}
                      error={Boolean(errors.city)}
                      helperText={errors.city}
                      fullWidth
                    />
                  </Grid>
                </Grid>

                <Stack direction="row" spacing={1.25} justifyContent="flex-end">
                  <Button
                    type="button"
                    variant="outlined"
                    color="inherit"
                    disabled={!hasChanges || saving}
                    onClick={() => {
                      setForm({ name: user?.name || '', phone: user?.phone || '', city: user?.city || '' })
                      setErrors({})
                      setFormError('')
                    }}
                  >
                    Descartar cambios
                  </Button>
                  <Button type="submit" variant="contained" startIcon={<SaveRoundedIcon />} disabled={saving || !hasChanges}>
                    {saving ? 'Guardando…' : 'Guardar cambios'}
                  </Button>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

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
