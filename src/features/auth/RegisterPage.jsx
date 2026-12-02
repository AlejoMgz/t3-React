import { useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded'
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded'
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import AuthLayout from './AuthLayout.jsx'
import { useAuth } from '../../shared/hooks/useAuth.js'
import { EMAIL_REGEX } from '../../shared/constants/validation.js'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    password: '',
    confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function updateField(field) {
    return (event) => {
      setForm((current) => ({ ...current, [field]: event.target.value }))
      setErrors((current) => ({ ...current, [field]: undefined }))
    }
  }

  function validate() {
    const nextErrors = {}
    if (form.name.trim().length < 2) nextErrors.name = 'Ingresa tu nombre completo.'
    if (!EMAIL_REGEX.test(form.email.trim())) nextErrors.email = 'Ingresa un correo electrónico válido.'
    if (form.phone && !/^[+\d\s()-]{7,30}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Ingresa un teléfono válido.'
    }
    if (form.city.trim().length > 80) nextErrors.city = 'La ciudad no puede superar 80 caracteres.'
    if (form.password.length < 8) nextErrors.password = 'Debe tener al menos 8 caracteres.'
    else if (!/[A-Za-z]/.test(form.password) || !/\d/.test(form.password)) {
      nextErrors.password = 'Debe incluir al menos una letra y un número.'
    }
    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = 'Las contraseñas no coinciden.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')
    if (!validate()) return
    setSubmitting(true)
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        city: form.city.trim(),
        password: form.password,
      })
      navigate('/mi-cuenta', { replace: true })
    } catch (error) {
      setErrors(error.errors || {})
      setFormError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      overline="Crea tu cuenta"
      title="Únete a la comunidad"
      subtitle="Registra tu cuenta de usuario para guardar favoritos y explorar todo el catálogo de motos, repuestos y accesorios."
      image="/img/workshop.jpg"
      quote="Cada gran ruta empieza con una buena preparación."
      quoteAuthor="Taller Nexo Moto"
    >
      {formError && (
        <Alert severity="error" sx={{ mb: 2.5 }}>
          {formError}
        </Alert>
      )}
      <Stack component="form" spacing={2.1} onSubmit={handleSubmit} noValidate>
        <TextField
          label="Nombre completo"
          autoComplete="name"
          value={form.name}
          onChange={updateField('name')}
          error={Boolean(errors.name)}
          helperText={errors.name}
          required
          fullWidth
        />
        <TextField
          label="Correo electrónico"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={updateField('email')}
          error={Boolean(errors.email)}
          helperText={errors.email}
          required
          fullWidth
        />
        <Grid container spacing={1.5}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Teléfono (opcional)"
              autoComplete="tel"
              value={form.phone}
              onChange={updateField('phone')}
              error={Boolean(errors.phone)}
              helperText={errors.phone}
              fullWidth
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Ciudad (opcional)"
              autoComplete="address-level2"
              value={form.city}
              onChange={updateField('city')}
              error={Boolean(errors.city)}
              helperText={errors.city}
              fullWidth
            />
          </Grid>
        </Grid>
        <TextField
          label="Contraseña"
          type={showPassword ? 'text' : 'password'}
          autoComplete="new-password"
          value={form.password}
          onChange={updateField('password')}
          error={Boolean(errors.password)}
          helperText={errors.password || 'Mínimo 8 caracteres, con letras y números.'}
          required
          fullWidth
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    onClick={() => setShowPassword((value) => !value)}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOffRoundedIcon /> : <VisibilityRoundedIcon />}
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField
          label="Confirmar contraseña"
          type={showPassword ? 'text' : 'password'}
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={updateField('confirmPassword')}
          error={Boolean(errors.confirmPassword)}
          helperText={errors.confirmPassword}
          required
          fullWidth
        />
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={submitting}
          startIcon={<PersonAddAlt1RoundedIcon />}
          fullWidth
        >
          {submitting ? 'Creando cuenta…' : 'Crear mi cuenta'}
        </Button>
      </Stack>

      <Box sx={{ mt: 2.5, p: 1.75, borderRadius: 2, bgcolor: 'rgba(63,182,255,0.07)', border: '1px solid rgba(63,182,255,0.18)' }}>
        <Typography variant="caption" sx={{ color: '#8fd4ff', lineHeight: 1.6, display: 'block' }}>
          Las cuentas nuevas se crean con rol <strong>Usuario</strong>. El acceso administrador se asigna desde el panel de administración o mediante la cuenta demo.
        </Typography>
      </Box>

      <Divider sx={{ my: 3 }} />
      <Typography variant="body2" color="text.secondary" textAlign="center">
        ¿Ya tienes una cuenta?{' '}
        <Link component={RouterLink} to="/login" sx={{ fontWeight: 700, color: 'primary.main' }}>
          Inicia sesión
        </Link>
      </Typography>
    </AuthLayout>
  )
}
