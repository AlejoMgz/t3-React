import { Box, Stack, Typography } from '@mui/material'
import TwoWheelerRoundedIcon from '@mui/icons-material/TwoWheelerRounded'
import { Link as RouterLink } from 'react-router-dom'

export default function Logo({ to = '/', size = 44, showTagline = true, onClick }) {
  const content = (
    <Stack direction="row" spacing={1.25} alignItems="center" sx={{ textDecoration: 'none' }}>
      <Box
        sx={{
          width: size,
          height: size,
          flexShrink: 0,
          display: 'grid',
          placeItems: 'center',
          borderRadius: '5px 16px 5px 16px',
          background: 'linear-gradient(135deg, #ff7a2f 0%, #ff4d00 100%)',
          color: '#0b0b0c',
          boxShadow: '0 8px 24px rgba(255, 90, 31, 0.28)',
        }}
      >
        <TwoWheelerRoundedIcon sx={{ fontSize: size * 0.62 }} />
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography
          variant="h6"
          sx={{
            fontFamily: '"Barlow Condensed", "Arial Narrow", sans-serif',
            fontWeight: 800,
            fontSize: size * 0.58,
            lineHeight: 1,
            letterSpacing: '0.06em',
            color: 'text.primary',
            whiteSpace: 'nowrap',
          }}
        >
          NEXO <Box component="span" sx={{ color: 'primary.main' }}>MOTO</Box>
        </Typography>
        {showTagline && (
          <Typography
            variant="caption"
            sx={{
              display: 'block',
              color: 'text.secondary',
              letterSpacing: '0.18em',
              fontSize: '0.6rem',
              fontWeight: 600,
              mt: 0.35,
              whiteSpace: 'nowrap',
            }}
          >
            RIDE · REPAIR · REPEAT
          </Typography>
        )}
      </Box>
    </Stack>
  )

  if (to) {
    return (
      <Box
        component={RouterLink}
        to={to}
        onClick={onClick}
        sx={{ textDecoration: 'none', color: 'inherit', display: 'inline-flex' }}
      >
        {content}
      </Box>
    )
  }

  return content
}
