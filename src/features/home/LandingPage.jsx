import { useEffect, useState } from 'react'
import { Box, Container, Stack, Typography } from '@mui/material'
import SiteHeader from '../../shared/components/SiteHeader.jsx'
import HeroSection from './HeroSection.jsx'
import CategorySection from './CategorySection.jsx'
import CatalogSection from './CatalogSection.jsx'
import PartsSection from './PartsSection.jsx'
import ValuesSection from './ValuesSection.jsx'
import CtaSection from './CtaSection.jsx'
import SiteFooter from './SiteFooter.jsx'
import { FALLBACK_PRODUCTS } from '../../shared/constants/catalog.js'
import { api } from '../../services/api.js'

const brands = ['Ducati', 'Yamaha', 'Honda', 'Kawasaki', 'BMW Motorrad', 'KTM']

export default function LandingPage() {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS)
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('todas')

  useEffect(() => {
    let active = true
    api
      .getProducts({ limit: 100 })
      .then((data) => {
        if (active && Array.isArray(data?.products) && data.products.length > 0) {
          setProducts(data.products)
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <>
      <SiteHeader />
      <Box component="main">
        <HeroSection />

        <Box sx={{ bgcolor: '#0c0c0e', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <Container maxWidth="xl">
            <Stack
              direction="row"
              spacing={{ xs: 3, md: 6 }}
              useFlexGap
              flexWrap="wrap"
              alignItems="center"
              justifyContent={{ xs: 'flex-start', md: 'space-between' }}
              sx={{ py: { xs: 2.5, md: 3 } }}
            >
              <Typography variant="caption" sx={{ color: 'text.secondary', letterSpacing: '0.16em', fontWeight: 700, fontSize: '0.66rem' }}>
                MARCAS QUE VIVEN EN NUESTRO GARAJE
              </Typography>
              {brands.map((brand) => (
                <Typography
                  key={brand}
                  sx={{
                    fontFamily: '"Barlow Condensed", sans-serif',
                    fontWeight: 700,
                    fontSize: { xs: '1rem', md: '1.2rem' },
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.32)',
                    '&:hover': { color: 'rgba(255,255,255,0.7)' },
                    transition: 'color 200ms ease',
                  }}
                >
                  {brand}
                </Typography>
              ))}
            </Stack>
          </Container>
        </Box>

        <CategorySection products={products} onCategorySelect={setCategory} />
        <CatalogSection
          products={products}
          category={category}
          onCategoryChange={setCategory}
          loading={loading}
        />
        <PartsSection onCategorySelect={setCategory} />
        <ValuesSection productCount={products.length} />
        <CtaSection />
      </Box>
      <SiteFooter />
    </>
  )
}
