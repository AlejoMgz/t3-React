import { Box, Stack, Typography } from '@mui/material'
import CircularProgress from '@mui/material/CircularProgress'
import Logo from '../components/Logo.jsx'

export default function LoadingScreen({ message = 'Encendiendo motor…' }) {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        bgcolor: 'background.default',
        px: 3,
      }}
    >
      <Stack spacing={3} alignItems="center">
        <Logo />
        <CircularProgress size={28} thickness={4} />
        <Typography variant="overline" color="text.secondary" textAlign="center">
          {message}
        </Typography>
      </Stack>
    </Box>
  )
}
