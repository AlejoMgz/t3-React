import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded'
import TwoWheelerRoundedIcon from '@mui/icons-material/TwoWheelerRounded'
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded'
import PersonRoundedIcon from '@mui/icons-material/PersonRounded'
import DashboardShell from '../../shared/components/DashboardShell.jsx'

const navItems = [
  { label: 'Mi resumen', to: '/mi-cuenta', icon: DashboardRoundedIcon },
  { label: 'Catálogo', to: '/mi-cuenta/catalogo', icon: TwoWheelerRoundedIcon },
  { label: 'Mis favoritos', to: '/mi-cuenta/favoritos', icon: FavoriteRoundedIcon },
  { label: 'Mi perfil', to: '/mi-cuenta/perfil', icon: PersonRoundedIcon },
]

export default function UserLayout() {
  return <DashboardShell navItems={navItems} panelLabel="Área de usuario" />
}
