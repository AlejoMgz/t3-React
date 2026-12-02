import { Box, Container, IconButton, Stack, Typography } from '@mui/material'
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded'
import { Link as RouterLink } from 'react-router-dom'
import Logo from '../../shared/components/Logo.jsx'

export default function AuthLayout({ image, quote, quoteAuthor, overline, title, subtitle, children }) {
  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
      <Box sx={{ borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'rgba(10,10,11,0.7)' }}>
        <Container maxWidth="lg">
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ py: 2 }}>
            <Logo size={40} showTagline={false} />
            <IconButton component={RouterLink} to="/" aria-label="Volver al inicio" sx={{ border: '1px solid', borderColor: 'divider' }}>
              <ArrowBackRoundedIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Container>
      </Box>

      <Box
        sx={{
          flexGrow: 1,
          display: 'grid',
          placeItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          py: { xs: 4, md: 7 },
          px: 2,
          backgroundImage:
            'radial-gradient(ellipse at 12% 10%, rgba(255,90,31,0.13), transparent 42%), radial-gradient(ellipse at 88% 92%, rgba(255,176,32,0.08), transparent 40%)',
        }}
      >
        <Box
          sx={{
            width: '100%',
            maxWidth: 1060,
            borderRadius: { xs: 4, md: 5 },
            overflow: 'hidden',
            border: '1px solid',
            borderColor: 'divider',
            bgcolor: 'background.paper',
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            boxShadow: '0 40px 120px rgba(0,0,0,0.55)',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <Box sx={{ p: { xs: 3, sm: 4.5, md: 5.5 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Stack direction="row" spacing={1.1} alignItems="center" sx={{ mb: 2 }}>
              <Box sx={{ width: 26, height: 3, bgcolor: 'primary.main', borderRadius: 2 }} />
              <Typography variant="overline" color="primary.main" sx={{ fontWeight: 800, letterSpacing: '0.16em', lineHeight: 1 }}>
                {overline}
              </Typography>
            </Stack>
            <Typography variant="h3" sx={{ textTransform: 'uppercase', lineHeight: 1, mb: 1.5, fontSize: { xs: '2rem', sm: '2.5rem' } }}>
              {title}
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3.5, lineHeight: 1.65, fontSize: '0.95rem' }}>
              {subtitle}
            </Typography>
            {children}
          </Box>

          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              position: 'relative',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              p: 5,
              minHeight: 620,
              backgroundImage: `linear-gradient(180deg, rgba(10,10,11,0.08) 0%, rgba(10,10,11,0.55) 55%, rgba(10,10,11,0.96) 100%), url(${image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                top: 24,
                right: 24,
                px: 1.5,
                py: 0.6,
                borderRadius: 99,
                border: '1px solid rgba(255,255,255,0.18)',
                bgcolor: 'rgba(10,10,11,0.5)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <Typography variant="caption" sx={{ letterSpacing: '0.16em', fontWeight: 700, color: 'rgba(255,255,255,0.85)' }}>
                NEXO MOTO
              </Typography>
            </Box>
            <Typography
              sx={{
                fontFamily: '"Barlow Condensed", sans-serif',
                fontWeight: 800,
                fontSize: '2.1rem',
                lineHeight: 1,
                textTransform: 'uppercase',
                color: '#fff',
                mb: 1.5,
                maxWidth: 360,
              }}
            >
              “{quote}”
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.62)' }}>
              {quoteAuthor}
            </Typography>
            <Box sx={{ display: 'flex', gap: 4, mt: 4, pt: 3, borderTop: '1px solid rgba(255,255,255,0.14)' }}>
              <Box>
                <Typography sx={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 800, fontSize: '1.6rem', color: 'primary.main', lineHeight: 1 }}>
                  100+
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  Modelos y productos
                </Typography>
              </Box>
              <Box>
                <Typography sx={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 800, fontSize: '1.6rem', color: 'primary.main', lineHeight: 1 }}>
                  4
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  Estilos de moto
                </Typography>
              </Box>
              <Box>
                <Typography sx={{ fontFamily: '"Barlow Condensed", sans-serif', fontWeight: 800, fontSize: '1.6rem', color: 'primary.main', lineHeight: 1 }}>
                  24/7
                </Typography>
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                  Pasión por las motos
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box sx={{ py: 2.5, textAlign: 'center' }}>
        <Typography variant="caption" color="text.secondary">
          © 2026 Nexo Moto · La comunidad de quienes viven sobre dos ruedas.
        </Typography>
      </Box>
    </Box>
  )
}
