import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Alert,
  Avatar,
  Box,
  Card,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  IconButton,
  InputAdornment,
  MenuItem,
  Select,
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
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import DeleteOutlineRoundedIcon from '@mui/icons-material/DeleteOutlineRounded'
import AdminPanelSettingsRoundedIcon from '@mui/icons-material/AdminPanelSettingsRounded'
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded'
import { api } from '../../services/api.js'
import { useAuth } from '../../shared/hooks/useAuth.js'
import { formatDate, getInitials, roleLabel } from '../../shared/utils/format.js'

const roleFilters = [
  { value: 'todos', label: 'Todos' },
  { value: 'admin', label: 'Administradores' },
  { value: 'user', label: 'Usuarios' },
]

export default function AdminUsers() {
  const { user: currentUser } = useAuth()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('todos')
  const [updatingId, setUpdatingId] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  const notify = (message, severity = 'success') => setSnackbar({ open: true, message, severity })

  const loadUsers = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await api.getUsers()
      setUsers(data.users || [])
    } catch (loadError) {
      setError(loadError.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadUsers()
  }, [loadUsers])

  const filteredUsers = useMemo(() => {
    const term = search.trim().toLowerCase()
    return users.filter((user) => {
      const matchesRole = roleFilter === 'todos' || user.role === roleFilter
      const matchesSearch =
        !term ||
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term) ||
        (user.city || '').toLowerCase().includes(term)
      return matchesRole && matchesSearch
    })
  }, [users, search, roleFilter])

  const adminCount = users.filter((user) => user.role === 'admin').length

  async function handleRoleChange(targetUser, role) {
    if (role === targetUser.role) return
    setUpdatingId(targetUser.id)
    try {
      const data = await api.updateUserRole(targetUser.id, role)
      setUsers((current) => current.map((item) => (item.id === targetUser.id ? data.user : item)))
      notify(data.message)
    } catch (updateError) {
      notify(updateError.message, 'error')
    } finally {
      setUpdatingId(null)
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return
    setDeleting(true)
    try {
      const data = await api.deleteUser(deleteTarget.id)
      setUsers((current) => current.filter((item) => item.id !== deleteTarget.id))
      setDeleteTarget(null)
      notify(data.message)
    } catch (deleteError) {
      notify(deleteError.message, 'error')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <Stack spacing={2.5}>
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', md: 'center' }} spacing={2}>
        <Box>
          <Typography variant="h4" sx={{ fontSize: { xs: '1.8rem', md: '2.2rem' } }}>
            Gestión de usuarios
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            Consulta las cuentas registradas, asigna roles y elimina usuarios.
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 1.5 }}>
            <Chip size="small" label={`${users.length} cuentas`} variant="outlined" />
            <Chip size="small" icon={<AdminPanelSettingsRoundedIcon />} label={`${adminCount} admin`} color="primary" variant="outlined" />
          </Stack>
        </Box>
        <Button variant="outlined" startIcon={<RefreshRoundedIcon />} onClick={loadUsers} disabled={loading}>
          Actualizar
        </Button>
      </Stack>

      {error && (
        <Alert severity="error" action={<Button color="inherit" size="small" onClick={loadUsers}>Reintentar</Button>}>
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
            placeholder="Buscar por nombre, correo o ciudad…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            sx={{ minWidth: { md: 320 } }}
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
            {roleFilters.map((filter) => (
              <Chip
                key={filter.value}
                label={filter.label}
                size="small"
                clickable
                onClick={() => setRoleFilter(filter.value)}
                variant={roleFilter === filter.value ? 'filled' : 'outlined'}
                color={roleFilter === filter.value ? 'primary' : 'default'}
              />
            ))}
          </Stack>
        </Stack>

        <TableContainer>
          <Table sx={{ minWidth: 780 }}>
            <TableHead>
              <TableRow>
                <TableCell>Usuario</TableCell>
                <TableCell>Rol</TableCell>
                <TableCell>Contacto</TableCell>
                <TableCell>Registro</TableCell>
                <TableCell align="right">Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading
                ? [1, 2, 3, 4].map((row) => (
                    <TableRow key={row}>
                      <TableCell colSpan={5}>
                        <Skeleton variant="rounded" height={48} sx={{ bgcolor: 'rgba(255,255,255,0.04)' }} />
                      </TableCell>
                    </TableRow>
                  ))
                : filteredUsers.map((user) => {
                    const isSelf = user.id === currentUser?.id
                    return (
                      <TableRow key={user.id} hover>
                        <TableCell>
                          <Stack direction="row" spacing={1.5} alignItems="center">
                            <Avatar
                              sx={{
                                width: 38,
                                height: 38,
                                bgcolor: user.role === 'admin' ? 'primary.main' : '#2a2a30',
                                color: user.role === 'admin' ? '#0b0b0c' : 'text.primary',
                                fontWeight: 800,
                                fontSize: '0.78rem',
                              }}
                            >
                              {getInitials(user.name)}
                            </Avatar>
                            <Box sx={{ minWidth: 0 }}>
                              <Stack direction="row" spacing={0.75} alignItems="center">
                                <Typography sx={{ fontWeight: 650, fontSize: '0.9rem' }} noWrap>
                                  {user.name}
                                </Typography>
                                {isSelf && <Chip size="small" label="Tú" sx={{ height: 20, fontSize: '0.65rem' }} />}
                              </Stack>
                              <Typography variant="caption" color="text.secondary" noWrap>
                                {user.email}
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          {isSelf ? (
                            <Chip size="small" color="primary" label="Administrador" variant="outlined" />
                          ) : (
                            <Select
                              size="small"
                              value={user.role}
                              onChange={(event) => handleRoleChange(user, event.target.value)}
                              disabled={updatingId === user.id}
                              sx={{ minWidth: 142, fontSize: '0.82rem' }}
                            >
                              <MenuItem value="user">Usuario</MenuItem>
                              <MenuItem value="admin">Administrador</MenuItem>
                            </Select>
                          )}
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontSize: '0.83rem' }}>
                            {user.city || 'Sin ciudad'}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {user.phone || 'Sin teléfono'}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" sx={{ fontSize: '0.83rem' }}>
                            {formatDate(user.createdAt)}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Tooltip title={isSelf ? 'No puedes eliminar tu propia cuenta' : 'Eliminar usuario'}>
                            <span>
                              <IconButton
                                aria-label={`Eliminar a ${user.name}`}
                                size="small"
                                color="error"
                                disabled={isSelf}
                                onClick={() => setDeleteTarget(user)}
                              >
                                <DeleteOutlineRoundedIcon fontSize="small" />
                              </IconButton>
                            </span>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    )
                  })}
              {!loading && filteredUsers.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} sx={{ py: 6, textAlign: 'center' }}>
                    <Typography color="text.secondary">No encontramos usuarios con esos filtros.</Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <Dialog open={Boolean(deleteTarget)} onClose={() => (deleting ? null : setDeleteTarget(null))} fullWidth maxWidth="xs">
        <DialogTitle>Eliminar usuario</DialogTitle>
        <DialogContent>
          <Typography color="text.secondary" sx={{ lineHeight: 1.7 }}>
            ¿Seguro que deseas eliminar la cuenta de <strong>{deleteTarget?.name}</strong>? Esta acción no se
            puede deshacer y el usuario perderá el acceso a la plataforma.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setDeleteTarget(null)} disabled={deleting} color="inherit">
            Cancelar
          </Button>
          <Button onClick={handleDelete} disabled={deleting} variant="contained" color="error">
            {deleting ? 'Eliminando…' : 'Eliminar cuenta'}
          </Button>
        </DialogActions>
      </Dialog>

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
