/**
 * Exploratory tests for Hibu One UI consistency bugfix.
 *
 * These tests were written to confirm the root cause of the bugs.
 * They assert the FIXED behavior — all tests should PASS on the fixed code.
 *
 * Bug conditions tested:
 * - Sub-condition A: Hero background div missing dark: variant classes
 * - Sub-condition B: AdCampaignsSection / DashboardShowcase using hardcoded bg-white / bg-slate-900
 * - Sub-condition C: Media slot rendering <img> thumbnail instead of Play icon
 */

import { render, screen } from '@testing-library/react'
import { HibuOneHero } from './hibu-one-hero'
import { AdCampaignsSection } from './ad-campaigns-section'
import { DashboardShowcase } from './dashboard-showcase'

// ---------------------------------------------------------------------------
// Mocks
// ---------------------------------------------------------------------------

const strip = ({ initial, animate, transition, whileHover, whileTap, style, ...rest }: any) => rest

jest.mock('framer-motion', () => {
  const s = ({ initial, animate, transition, whileHover, whileTap, style, ...rest }: any) => rest
  return {
    motion: {
      h1: ({ children, ...props }: any) => <h1 {...s(props)}>{children}</h1>,
      h2: ({ children, ...props }: any) => <h2 {...s(props)}>{children}</h2>,
      p: ({ children, ...props }: any) => <p {...s(props)}>{children}</p>,
      div: ({ children, ...props }: any) => <div {...s(props)}>{children}</div>,
      li: ({ children, ...props }: any) => <li {...s(props)}>{children}</li>,
    },
  }
})

jest.mock('@/hooks/use-reduced-motion', () => ({
  useReducedMotion: () => true, // disable animations in tests
}))

jest.mock('@/hooks/use-in-view', () => ({
  useInView: () => ({ ref: { current: null }, isInView: true }),
}))

jest.mock('@/hooks/use-parallax', () => ({
  useParallax: () => ({ ref: { current: null }, parallaxValues: { y: 0 } }),
}))

// Mock next/image — renders a plain <img> so we can detect it if present
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, ...props }: any) => <img src={src} alt={alt} {...props} />,
}))

// Mock LayeredMediaCard (used by HibuOneHero)
jest.mock('./layered-media-card', () => ({
  LayeredMediaCard: () => <div data-testid="layered-media-card" />,
}))

// ---------------------------------------------------------------------------
// Shared props
// ---------------------------------------------------------------------------

const heroProps = {
  heading: 'Test Heading',
  description: 'Test description',
  primaryCTA: { text: 'Get Started', href: '/get-started' },
  secondaryCTA: { text: 'Learn More', href: '/learn-more' },
  mediaUrl: '/test-media.jpg',
  mediaAlt: 'Test media',
}

const adCampaignsProps = {
  heading: 'Ad Campaigns',
  description: 'Drive results with targeted ads',
  features: ['Feature A', 'Feature B'],
  mediaUrl: '/test-ad.jpg',
}

const dashboardShowcaseProps = {
  heading: 'Dashboard',
  description: 'Track your performance',
  dashboardUrl: '/test-dashboard.jpg',
}

// ---------------------------------------------------------------------------
// 5.1 — Hero background div contains dark: variant classes
// ---------------------------------------------------------------------------

describe('5.1 HibuOneHero — hero background has dark: variant classes', () => {
  it('renders a background div with dark:from-green-950/30 class', () => {
    const { container } = render(<HibuOneHero {...heroProps} />)

    // The background gradient div is an absolutely-positioned child of the <section>
    const section = container.querySelector('section')
    expect(section).not.toBeNull()

    // Find the div that carries the gradient classes
    const allDivs = Array.from(container.querySelectorAll('div'))
    const bgDiv = allDivs.find((div) =>
      div.className.includes('dark:from-green-950/30')
    )

    expect(bgDiv).toBeDefined()
    expect(bgDiv!.className).toContain('dark:from-green-950/30')
    expect(bgDiv!.className).toContain('dark:via-green-900/20')
    expect(bgDiv!.className).toContain('dark:to-background')
  })
})

// ---------------------------------------------------------------------------
// 5.2 — AdCampaignsSection <section> has bg-background class
// ---------------------------------------------------------------------------

describe('5.2 AdCampaignsSection — <section> uses bg-background token', () => {
  it('renders <section> with bg-background class (not bg-white or bg-slate-900)', () => {
    const { container } = render(<AdCampaignsSection {...adCampaignsProps} />)

    const section = container.querySelector('section')
    expect(section).not.toBeNull()

    expect(section!.className).toContain('bg-background')
    expect(section!.className).not.toContain('bg-white')
    expect(section!.className).not.toContain('bg-slate-900')
  })
})

// ---------------------------------------------------------------------------
// 5.3 — DashboardShowcase <section> has bg-background class
// ---------------------------------------------------------------------------

describe('5.3 DashboardShowcase — <section> uses bg-background token', () => {
  it('renders <section> with bg-background class (not bg-white or bg-slate-900)', () => {
    const { container } = render(<DashboardShowcase {...dashboardShowcaseProps} />)

    const section = container.querySelector('section')
    expect(section).not.toBeNull()

    expect(section!.className).toContain('bg-background')
    expect(section!.className).not.toContain('bg-white')
    expect(section!.className).not.toContain('bg-slate-900')
  })
})

// ---------------------------------------------------------------------------
// 5.4 — AdCampaignsSection media slot renders Play icon and no <img>
// ---------------------------------------------------------------------------

describe('5.4 AdCampaignsSection — media slot renders Play icon, no <img>', () => {
  it('does not render any <img> element in the media slot', () => {
    const { container } = render(<AdCampaignsSection {...adCampaignsProps} />)

    const images = container.querySelectorAll('img')
    expect(images.length).toBe(0)
  })

  it('renders an SVG play button icon', () => {
    const { container } = render(<AdCampaignsSection {...adCampaignsProps} />)

    // lucide-react Play icon renders as an <svg>
    const svgs = container.querySelectorAll('svg')
    expect(svgs.length).toBeGreaterThan(0)
  })

  it('renders the video card with play button aria-label', () => {
    render(<AdCampaignsSection {...adCampaignsProps} />)

    // HibuOneVideoCard has role="button" with aria-label "Play video: <title>"
    const playButton = screen.getByRole('button', { name: /play video/i })
    expect(playButton).toBeInTheDocument()
  })
})
