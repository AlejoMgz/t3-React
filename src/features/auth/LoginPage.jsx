import { useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  IconButton,
  InputAdornment,
  Link,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded'
import VisibilityOffRoundedIcon from '@mui/icons-material/VisibilityOffRounded'
import LoginRoundedIcon from '@mui/icons-material/LoginRounded'
import AdminPanelSettingsRoundedIcon from '@mui/icons-material/AdminPanelSettingsRounded'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import AuthLayout from './AuthLayout.jsx'
import { useAuth } from '../../shared/hooks/useAuth.js'
import { EMAIL_REGEX } from '../../shared/constants/validation.js'

const demoAccounts = [
  {
    label: 'Administrador',
    email: 'admin@nexomoto.com',
    password: 'Admin123!',
    role: 'admin',
    icon: AdminPanelSettingsRoundedIcon,
  },
  {
    label: 'Usuario',
    email: 'usuario@nexomoto.com',
    password: 'Usuario123!',
    role: 'user',
    icon: PersonRoundedIcon,
  },
]

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function goToDashboard(user) {
    navigate(user.role === 'admin' ? '/admin' : '/mi-cuenta', { replace: true })
  }

  function validate() {
    const nextErrors = {}
    if (!EMAIL_REGEX.test(email.trim())) nextErrors.email = 'Ingresa un correo electrónico válido.'
    if (!password) nextErrors.password = 'Ingresa tu contraseña.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setFormError('')
    if (!validate()) return
    setSubmitting(true)
    try {
      const user = await login({ email: email.trim(), password })
      goToDashboard(user)
    } catch (error) {
      setErrors(error.errors || {})
      setFormError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  async function handleDemoLogin(account) {
    setFormError('')
    setErrors({})
    setEmail(account.email)
    setPassword(account.password)
    setSubmitting(true)
    try {
      const user = await login({ email: account.email, password: account.password })
      goToDashboard(user)
    } catch (error) {
      setFormError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthLayout
      overline="Bienvenido de vuelta"
      title="Enciende tu cuenta"
      subtitle="Ingresa para revisar el catálogo, guardar tus motos favoritas y acceder al panel que corresponde a tu rol."
      image="/img/rider.jpg"
      quote="La moto se disfruta más cuando el camino se comparte."
      quoteAuthor="Comunidad Nexo Moto"
    >
      {formError && (
        <Alert severity="error" sx={{ mb: 2.5 }}>
          {formError}
        </Alert>
      )}
      <Stack component="form" spacing={2.2} onSubmit={handleSubmit} noValidate>
        <TextField
          label="Correo electrónico"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={Boolean(errors.email)}
          helperText={errors.email}
          required
          fullWidth
        />
        <TextField
          label="Contraseña"
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          error={Boolean(errors.password)}
          helperText={errors.password}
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
        <Button type="submit" variant="contained" size="large" disabled={submitting} startIcon={<LoginRoundedIcon />} fullWidth>
          {submitting ? 'Validando credenciales…' : 'Iniciar sesión'}
        </Button>
      </Stack>

      <Divider sx={{ my: 3 }}>
        <Typography variant="caption" color="text.secondary" sx={{ px: 1 }}>
          ACCESOS DE DEMOSTRACIÓN
        </Typography>
      </Divider>

      <Stack spacing={1.25}>
        {demoAccounts.map((account) => {
          const Icon = account.icon
          return (
            <Button
              key={account.email}
              variant="outlined"
              color="inherit"
              onClick={() => handleDemoLogin(account)}
              disabled={submitting}
              startIcon={<Icon />}
              endIcon={<ArrowForwardRoundedIcon />}
              sx={{
                justifyContent: 'flex-start',
                textAlign: 'left',
                py: 1.1,
                px: 1.75,
                borderColor: 'divider',
                '& .MuiButton-endIcon': { ml: 'auto' },
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontWeight: 700, fontSize: '0.88rem', lineHeight: 1.2 }}>
                  {account.label}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                  {account.email} · {account.password}
                </Typography>
              </Box>
            </Button>
          )
        })}
      </Stack>

      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          ¿Aún no tienes cuenta?{' '}
          <Link component={RouterLink} to="/register" sx={{ fontWeight: 700, color: 'primary.main' }}>
            Regístrate gratis
          </Link>
        </Typography>
      </Box>
    </AuthLayout>
  )
}
