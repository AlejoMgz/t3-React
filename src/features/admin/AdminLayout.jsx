import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded'
import GroupRoundedIcon from '@mui/icons-material/GroupRounded'
import Inventory2RoundedIcon from '@mui/icons-material/Inventory2Rounded'
import DashboardShell from '../../shared/components/DashboardShell.jsx'

const navItems = [
  { label: 'Resumen general', to: '/admin', icon: DashboardRoundedIcon },
  { label: 'Usuarios', to: '/admin/usuarios', icon: GroupRoundedIcon },
  { label: 'Catálogo', to: '/admin/catalogo', icon: Inventory2RoundedIcon },
]

export default function AdminLayout() {
  return <DashboardShell navItems={navItems} panelLabel="Panel de administración" />
}
