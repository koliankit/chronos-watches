import { useState, useMemo } from 'react'
import Head from 'next/head'
import Navbar from '../components/Navbar'
import BrandCard from '../components/BrandCard'
import BrandModal from '../components/BrandModal'
import Toast from '../components/Toast'
import { brands, tierInfo, tierOrder } from '../lib/brands'

/**
 * index.js — Chronos Home Page
 *
 * This is the main marketplace page. It renders:
 *  - <Navbar>        sticky top bar with search, auth, cart
 *  - Hero section    brand heading + tagline
 *  - Tier filter     buttons to filter by watch tier
 *  - Brand grid      cards for every watch brand
 *  - <BrandModal>    detail overlay when a card is clicked
 *  - <Toast>         bottom notification for cart actions
 */
export default function Home() {
  const [search, setSearch]         = useState('')
  const [activeTier, setActiveTier] = useState('all')
  const [selected, setSelected]     = useState(null)

  // Filter brands by search text and active tier
  const filtered = useMemo(() => {
    const q = search.toLowerCase()
    return brands.filter(b => {
      const matchesTier   = activeTier === 'all' || b.tier === activeTier
      const matchesSearch = !q ||
        b.name.toLowerCase().includes(q) ||
        b.origin.toLowerCase().includes(q) ||
        b.tier.toLowerCase().includes(q)
      return matchesTier && matchesSearch
    })
  }, [search, activeTier])

  return (
    <>
      <Head>
        <title>Chronos — Luxury Watch Marketplace</title>
        <meta name="description" content="Discover the world's finest timepieces — from entry classics to ultra-luxury complications." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      {/* Sticky navigation */}
      <Navbar onSearch={setSearch} />

      <main style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px 60px' }}>

        {/* ── Hero ────────────────────────────────────── */}
        <section style={{ textAlign: 'center', padding: '56px 0 40px' }}>
          <div style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: 'clamp(32px, 5vw, 52px)',
            fontWeight: 300,
            color: '#F0F0F5',
            letterSpacing: '0.08em',
            lineHeight: 1.15,
          }}>
            The World's Finest
            <br />
            <span style={{ color: '#C9A96E', fontStyle: 'italic' }}>Timepieces</span>
          </div>
          <p style={{
            marginTop: 16,
            fontSize: 12,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#5A5A62',
          }}>
            {brands.length} Curated Brands · Five Tiers of Excellence
          </p>
        </section>

        {/* ── Tier Filter ─────────────────────────────── */}
        <section
          aria-label="Filter by tier"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 8,
            justifyContent: 'center',
            marginBottom: 36,
          }}
        >
          {/* "All" pill */}
          <button
            onClick={() => setActiveTier('all')}
            style={pillStyle(activeTier === 'all', '#C9A96E')}
          >
            All
          </button>

          {/* One pill per tier */}
          {tierOrder.map(tier => {
            const ti    = tierInfo[tier]
            const count = brands.filter(b => b.tier === tier).length
            return (
              <button
                key={tier}
                onClick={() => setActiveTier(tier)}
                style={pillStyle(activeTier === tier, ti.color)}
              >
                <span style={{ color: ti.color }}>{ti.label}</span>
                <span style={{
                  background: activeTier === tier ? ti.color : 'rgba(255,255,255,0.06)',
                  color:      activeTier === tier ? '#0A0A0B' : ti.color,
                  borderRadius: '50%',
                  width: 18, height: 18,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 9, fontWeight: 600, marginLeft: 4,
                }}>
                  {count}
                </span>
              </button>
            )
          })}
        </section>

        {/* ── Results count ───────────────────────────── */}
        <p style={{
          fontSize: 10,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: '#5A5A62',
          marginBottom: 20,
          textAlign: 'center',
        }}>
          {filtered.length} {filtered.length === 1 ? 'Brand' : 'Brands'} Found
        </p>

        {/* ── Brand Grid ──────────────────────────────── */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: '#5A5A62', fontSize: 13 }}>
            No brands match your search. Try a different term or clear the filter.
          </div>
        ) : (
          <section
            aria-label="Watch brand catalogue"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
              gap: 18,
            }}
          >
            {filtered.map(brand => (
              <BrandCard
                key={brand.id}
                brand={brand}
                onClick={setSelected}
              />
            ))}
          </section>
        )}
      </main>

      {/* ── Detail Modal (rendered at root to avoid stacking-context issues) ── */}
      {selected && (
        <BrandModal
          brand={selected}
          onClose={() => setSelected(null)}
        />
      )}

      {/* ── Toast Notification ──────────────────────── */}
      <Toast />
    </>
  )
}

// ─── Helpers ────────────────────────────────────────────────────────────────

/** Returns the inline style object for a tier/all filter pill */
function pillStyle(active, color) {
  return {
    background:   active ? `${color}18` : 'none',
    border:       `1px solid ${active ? color : 'rgba(255,255,255,0.1)'}`,
    color:        active ? color : '#9A9AA5',
    padding:      '7px 14px',
    borderRadius: 20,
    fontSize:     10,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    display:      'inline-flex',
    alignItems:   'center',
    gap:          4,
    transition:   'all 0.2s',
    whiteSpace:   'nowrap',
  }
}
