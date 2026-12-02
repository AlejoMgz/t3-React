import { useState } from 'react'
import {
  AppBar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
} from '@mui/material'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded'
import LoginRoundedIcon from '@mui/icons-material/LoginRounded'
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded'
import { Link as RouterLink } from 'react-router-dom'
import Logo from './Logo.jsx'
import { useAuth } from '../hooks/useAuth.js'

const NAV_ITEMS = [
  { label: 'Motos', to: '/#catalogo' },
  { label: 'Repuestos', to: '/#repuestos' },
  { label: 'Nosotros', to: '/#nosotros' },
  { label: 'Contacto', to: '/#contacto' },
]

export default function SiteHeader() {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const dashboardPath = user?.role === 'admin' ? '/admin' : '/mi-cuenta'

  const close = () => setOpen(false)

  const drawerContent = (
    <Box sx={{ width: 300, p: 2.5, bgcolor: 'background.paper', minHeight: '100%' }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Logo size={40} showTagline={false} onClick={close} />
        <IconButton aria-label="Cerrar menú" onClick={close}>
          <CloseRoundedIcon />
        </IconButton>
      </Stack>
      <List disablePadding>
        {NAV_ITEMS.map((item) => (
          <ListItemButton
            key={item.to}
            component={RouterLink}
            to={item.to}
            onClick={close}
            sx={{ borderRadius: 2, mb: 0.5, py: 1.2 }}
          >
            <ListItemText
              primary={item.label}
              slotProps={{ primary: { fontWeight: 600, fontSize: '1.05rem' } }}
            />
          </ListItemButton>
        ))}
      </List>
      <Divider sx={{ my: 3 }} />
      <Stack spacing={1.5}>
        {user ? (
          <Button
            variant="contained"
            size="large"
            startIcon={<DashboardRoundedIcon />}
            component={RouterLink}
            to={dashboardPath}
            onClick={close}
          >
            Ir a mi panel
          </Button>
        ) : (
          <>
            <Button
              variant="contained"
              size="large"
              startIcon={<LoginRoundedIcon />}
              component={RouterLink}
              to="/login"
              onClick={close}
            >
              Iniciar sesión
            </Button>
            <Button
              variant="outlined"
              size="large"
              startIcon={<PersonAddAlt1RoundedIcon />}
              component={RouterLink}
              to="/register"
              onClick={close}
            >
              Crear cuenta
            </Button>
          </>
        )}
      </Stack>
      <Box
        sx={{
          mt: 4,
          p: 2,
          borderRadius: 3,
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'rgba(255,255,255,0.02)',
        }}
      >
        <Box
          component="img"
          src="/img/bike-detail.jpg"
          alt="Detalle de una motocicleta"
          sx={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 2, mb: 1.5 }}
        />
        <Box sx={{ fontWeight: 700, color: 'text.primary' }}>Nexo Moto</Box>
        <Box sx={{ color: 'text.secondary', fontSize: '0.82rem', lineHeight: 1.5, mt: 0.5 }}>
          Motos, repuestos y accesorios para quienes viven sobre dos ruedas.
        </Box>
      </Box>
    </Box>
  )

  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      sx={{
        top: 0,
        zIndex: (theme) => theme.zIndex.appBar,
        bgcolor: 'rgba(9, 9, 11, 0.78)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.07)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
      }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: { xs: 68, md: 80 }, gap: 2 }}>
          <Logo size={42} />
          <Box sx={{ flexGrow: 1 }} />
          <Stack direction="row" spacing={0.5} sx={{ display: { xs: 'none', md: 'flex' } }}>
            {NAV_ITEMS.map((item) => (
              <Button
                key={item.to}
                component={RouterLink}
                to={item.to}
                color="inherit"
                sx={{
                  color: 'text.secondary',
                  fontWeight: 600,
                  px: 1.6,
                  '&:hover': { color: 'text.primary', bgcolor: 'rgba(255,255,255,0.05)' },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Stack>
          <Stack direction="row" spacing={1.25} alignItems="center" sx={{ display: { xs: 'none', md: 'flex' } }}>
            {user ? (
              <Button
                variant="contained"
                startIcon={<DashboardRoundedIcon />}
                component={RouterLink}
                to={dashboardPath}
              >
                Mi panel
              </Button>
            ) : (
              <>
                <Button component={RouterLink} to="/login" color="inherit" sx={{ fontWeight: 700 }}>
                  Iniciar sesión
                </Button>
                <Button variant="contained" component={RouterLink} to="/register">
                  Crear cuenta
                </Button>
              </>
            )}
          </Stack>
          <IconButton
            aria-label="Abrir menú de navegación"
            onClick={() => setOpen(true)}
            sx={{ display: { xs: 'inline-flex', md: 'none' }, color: 'text.primary' }}
          >
            <MenuRoundedIcon />
          </IconButton>
        </Toolbar>
      </Container>
      <Drawer
        anchor="right"
        open={open}
        onClose={close}
        slotProps={{ paper: { sx: { bgcolor: 'background.paper', backgroundImage: 'none' } } }}
      >
        {drawerContent}
      </Drawer>
    </AppBar>
  )
}
