import { useState } from 'react'
import {
  AppBar,
  Avatar,
  Box,
  Chip,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material'
import MenuRoundedIcon from '@mui/icons-material/MenuRounded'
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded'
import OpenInNewRoundedIcon from '@mui/icons-material/OpenInNewRounded'
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded'
import AdminPanelSettingsRoundedIcon from '@mui/icons-material/AdminPanelSettingsRounded'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import { Link as RouterLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import Logo from './Logo.jsx'
import { useAuth } from '../hooks/useAuth.js'
import { getInitials, roleLabel } from '../utils/format.js'

const DRAWER_WIDTH = 280

export default function DashboardShell({ navItems, panelLabel = 'Panel', children = null }) {
  const { user, logout } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [menuAnchor, setMenuAnchor] = useState(null)

  if (!user) return null

  const isAdmin = user.role === 'admin'
  const homePath = isAdmin ? '/admin' : '/mi-cuenta'
  const activeItem =
    [...navItems]
      .sort((a, b) => b.to.length - a.to.length)
      .find((item) => location.pathname === item.to || location.pathname.startsWith(`${item.to}/`)) ||
    navItems[0]

  const handleLogout = () => {
    setMenuAnchor(null)
    logout()
    navigate('/')
  }

  const closeMobile = () => setMobileOpen(false)

  const sidebarContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', p: 2 }}>
      <Box sx={{ px: 1, pt: 1, pb: 2.5 }}>
        <Logo to={homePath} size={42} showTagline={false} onClick={closeMobile} />
      </Box>

      <Chip
        size="small"
        icon={isAdmin ? <AdminPanelSettingsRoundedIcon /> : <PersonRoundedIcon />}
        label={roleLabel(user.role)}
        sx={{
          alignSelf: 'flex-start',
          ml: 1,
          mb: 2.5,
          bgcolor: isAdmin ? 'rgba(255,90,31,0.12)' : 'rgba(63,182,255,0.12)',
          color: isAdmin ? 'primary.main' : '#3fb6ff',
          border: '1px solid',
          borderColor: isAdmin ? 'rgba(255,90,31,0.28)' : 'rgba(63,182,255,0.28)',
          fontWeight: 700,
          '& .MuiChip-icon': { color: 'inherit' },
        }}
      />

      <Typography variant="overline" color="text.secondary" sx={{ px: 1.5, mb: 1, fontSize: '0.65rem' }}>
        {panelLabel}
      </Typography>
      <List disablePadding sx={{ flexGrow: 1 }}>
        {navItems.map((item) => {
          const selected =
            location.pathname === item.to || location.pathname.startsWith(`${item.to}/`)
          const Icon = item.icon
          return (
            <ListItemButton
              key={item.to}
              component={RouterLink}
              to={item.to}
              onClick={closeMobile}
              selected={selected}
              sx={{
                borderRadius: 2,
                mb: 0.5,
                py: 1.1,
                color: 'text.secondary',
                '& .MuiListItemIcon-root': { color: 'inherit', minWidth: 38 },
                '&:hover': { bgcolor: 'rgba(255,255,255,0.05)', color: 'text.primary' },
                '&.Mui-selected': {
                  bgcolor: 'rgba(255,90,31,0.12)',
                  color: 'primary.main',
                  '&:hover': { bgcolor: 'rgba(255,90,31,0.18)' },
                },
              }}
            >
              <ListItemIcon>
                <Icon fontSize="small" />
              </ListItemIcon>
              <ListItemText primary={item.label} slotProps={{ primary: { fontWeight: 600, fontSize: '0.93rem' } }} />
            </ListItemButton>
          )
        })}
      </List>

      <Divider sx={{ my: 1.5 }} />
      <Stack direction="row" spacing={1.25} alignItems="center" sx={{ px: 1, py: 1 }}>
        <Avatar
          sx={{
            width: 40,
            height: 40,
            bgcolor: isAdmin ? 'primary.main' : '#3fb6ff',
            color: '#0b0b0c',
            fontWeight: 800,
            fontSize: '0.9rem',
          }}
        >
          {getInitials(user.name)}
        </Avatar>
        <Box sx={{ minWidth: 0, flexGrow: 1 }}>
          <Typography sx={{ fontWeight: 700, fontSize: '0.88rem', lineHeight: 1.2 }} noWrap>
            {user.name}
          </Typography>
          <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block' }}>
            {user.email}
          </Typography>
        </Box>
        <Tooltip title="Cerrar sesión">
          <IconButton aria-label="Cerrar sesión" onClick={handleLogout} size="small">
            <LogoutRoundedIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Stack>
      <Box sx={{ px: 1, pb: 0.5 }}>
        <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.68rem' }}>
          Nexo Moto · Plataforma motera
        </Typography>
      </Box>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Box component="nav" sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}>
        <Drawer
          variant="permanent"
          open
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              boxSizing: 'border-box',
              bgcolor: '#0d0d0f',
              borderRight: '1px solid rgba(255,255,255,0.07)',
              backgroundImage: 'none',
            },
          }}
        >
          {sidebarContent}
        </Drawer>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={closeMobile}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH,
              bgcolor: '#0d0d0f',
              borderRight: '1px solid rgba(255,255,255,0.07)',
              backgroundImage: 'none',
            },
          }}
        >
          {sidebarContent}
        </Drawer>
      </Box>

      <Box sx={{ flexGrow: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <AppBar
          position="sticky"
          elevation={0}
          color="transparent"
          sx={{
            bgcolor: 'rgba(10,10,11,0.84)',
            borderBottom: '1px solid rgba(255,255,255,0.07)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
          }}
        >
          <Toolbar sx={{ minHeight: { xs: 64, md: 72 }, gap: 1.5 }}>
            <IconButton
              edge="start"
              aria-label="Abrir menú"
              onClick={() => setMobileOpen(true)}
              sx={{ display: { md: 'none' } }}
            >
              <MenuRoundedIcon />
            </IconButton>
            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', letterSpacing: '0.14em', textTransform: 'uppercase', fontSize: '0.62rem' }}>
                {panelLabel}
              </Typography>
              <Typography sx={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 800, fontSize: { xs: '1.2rem', md: '1.35rem' }, letterSpacing: '0.03em', textTransform: 'uppercase', lineHeight: 1.1 }} noWrap>
                {activeItem?.label || 'Panel'}
              </Typography>
            </Box>
            <Tooltip title="Ver sitio público">
              <IconButton component={RouterLink} to="/" aria-label="Ver sitio público">
                <OpenInNewRoundedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Box
              onClick={(event) => setMenuAnchor(event.currentTarget)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                p: 0.5,
                pr: 1,
                borderRadius: 99,
                cursor: 'pointer',
                border: '1px solid',
                borderColor: 'divider',
                bgcolor: 'rgba(255,255,255,0.03)',
                '&:hover': { bgcolor: 'rgba(255,255,255,0.07)' },
              }}
            >
              <Avatar sx={{ width: 32, height: 32, bgcolor: isAdmin ? 'primary.main' : '#3fb6ff', color: '#0b0b0c', fontWeight: 800, fontSize: '0.78rem' }}>
                {getInitials(user.name)}
              </Avatar>
              <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, lineHeight: 1.15 }} noWrap>
                  {user.name}
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.66rem' }}>
                  {roleLabel(user.role)}
                </Typography>
              </Box>
              <KeyboardArrowDownRoundedIcon fontSize="small" sx={{ color: 'text.secondary' }} />
            </Box>
            <Menu
              anchorEl={menuAnchor}
              open={Boolean(menuAnchor)}
              onClose={() => setMenuAnchor(null)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              slotProps={{ paper: { sx: { mt: 1, minWidth: 210 } } }}
            >
              <Box sx={{ px: 2, py: 1 }}>
                <Typography sx={{ fontWeight: 700 }} noWrap>
                  {user.name}
                </Typography>
                <Typography variant="caption" color="text.secondary" noWrap>
                  {user.email}
                </Typography>
              </Box>
              <Divider />
              <MenuItem component={RouterLink} to="/" onClick={() => setMenuAnchor(null)}>
                <OpenInNewRoundedIcon fontSize="small" sx={{ mr: 1.25 }} />
                Ver sitio público
              </MenuItem>
              <MenuItem onClick={handleLogout} sx={{ color: 'error.light' }}>
                <LogoutRoundedIcon fontSize="small" sx={{ mr: 1.25 }} />
                Cerrar sesión
              </MenuItem>
            </Menu>
          </Toolbar>
        </AppBar>

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            width: '100%',
            maxWidth: 1480,
            mx: 'auto',
            p: { xs: 2, sm: 3, md: 4 },
          }}
        >
          {children || <Outlet />}
        </Box>
      </Box>
    </Box>
  )
}
