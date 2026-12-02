import { Box, Stack, Typography } from '@mui/material'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action = null,
  sx = {},
}) {
  const isCenter = align === 'center'
  return (
    <Stack
      direction={{ xs: 'column', md: action ? 'row' : 'column' }}
      spacing={2}
      alignItems={{ xs: isCenter ? 'center' : 'flex-start', md: action ? 'flex-end' : isCenter ? 'center' : 'flex-start' }}
      justifyContent={action ? 'space-between' : 'flex-start'}
      textAlign={{ xs: isCenter ? 'center' : 'left', md: isCenter ? 'center' : 'left' }}
      sx={{ mb: { xs: 4, md: 5.5 }, ...sx }}
    >
      <Box sx={{ maxWidth: 720, mx: isCenter ? 'auto' : 0 }}>
        {eyebrow && (
          <Stack
            direction="row"
            spacing={1.2}
            alignItems="center"
            justifyContent={isCenter ? 'center' : 'flex-start'}
            sx={{ mb: 1.5 }}
          >
            <Box sx={{ width: 28, height: 3, bgcolor: 'primary.main', borderRadius: 2 }} />
            <Typography
              variant="overline"
              sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: '0.18em', lineHeight: 1 }}
            >
              {eyebrow}
            </Typography>
          </Stack>
        )}
        <Typography
          variant="h2"
          sx={{
            textTransform: 'uppercase',
            fontSize: { xs: '2rem', sm: '2.6rem', md: '3.15rem' },
            lineHeight: 0.98,
            mb: description ? 2 : 0,
          }}
        >
          {title}
        </Typography>
        {description && (
          <Typography
            color="text.secondary"
            sx={{ fontSize: { xs: '0.98rem', md: '1.05rem' }, lineHeight: 1.7, maxWidth: 640, mx: isCenter ? 'auto' : 0 }}
          >
            {description}
          </Typography>
        )}
      </Box>
      {action}
    </Stack>
  )
}
