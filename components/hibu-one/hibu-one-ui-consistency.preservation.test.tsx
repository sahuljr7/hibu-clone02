/**
 * Preservation tests for Hibu One UI consistency bugfix.
 *
 * These tests verify that unchanged behaviors remain intact after the fix.
 * All tests should PASS on both the original and fixed code.
 *
 * Tasks covered:
 * - 7.1: Full HibuOnePage renders all 7 sections
 * - 7.2: Navbar renders all navigation links unchanged
 * - 7.3: ThemeToggle calls localStorage.setItem and updates document.documentElement.classList
 * - 7.4: MarketingBenefits, HibuOneFeaturePanel, OrganicMarketingSection, HibuOneFinalCTA are unmodified
 *
 * Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5
 */

import React from 'react'
import { render, screen, fireEvent, act } from '@testing-library/react'

// ---------------------------------------------------------------------------
// Shared mocks (applied before any component imports)
// ---------------------------------------------------------------------------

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
  useReducedMotion: () => true,
}))

jest.mock('@/hooks/use-in-view', () => ({
  useInView: () => ({ ref: { current: null }, isInView: true }),
}))

jest.mock('@/hooks/use-parallax', () => ({
  useParallax: () => ({ ref: { current: null }, parallaxValues: { y: 0 } }),
}))

jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt }: any) => <img src={src} alt={alt} />,
}))

jest.mock('next/navigation', () => ({
  usePathname: () => '/hibu-one',
}))

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ href, children, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}))

jest.mock('@/components/hibu-one/layered-media-card', () => ({
  LayeredMediaCard: () => <div data-testid="layered-media-card" />,
}))

jest.mock('./layered-media-card', () => ({
  LayeredMediaCard: () => <div data-testid="layered-media-card" />,
}))

jest.mock('@/components/rating-bar', () => ({
  RatingBar: () => <div data-testid="rating-bar" />,
}))

jest.mock('@/components/shared/page-transition', () => ({
  PageTransition: ({ children }: any) => <>{children}</>,
}))

jest.mock('@/components/client-support-login-dropdown', () => ({
  ClientSupportLoginDropdown: () => <div data-testid="client-support-dropdown" />,
}))

// ---------------------------------------------------------------------------
// 7.1 — Full HibuOnePage renders all 7 sections
// ---------------------------------------------------------------------------

describe('7.1 HibuOnePage — renders all 7 sections', () => {
  /**
   * We render the full page by composing all section components directly,
   * mirroring the structure of app/hibu-one/page.tsx.
   * This avoids Next.js server component constraints while still verifying
   * that all 7 sections are present.
   */

  const { HibuOneHero } = require('./hibu-one-hero')
  const { MarketingBenefits } = require('./marketing-benefits')
  const { HibuOneFeaturePanel } = require('./hibu-one-feature-panel')
  const { AdCampaignsSection } = require('./ad-campaigns-section')
  const { OrganicMarketingSection } = require('./organic-marketing-section')
  const { DashboardShowcase } = require('./dashboard-showcase')
  const { HibuOneFinalCTA } = require('./hibu-one-final-cta')

  const heroProps = {
    heading: 'Hibu One',
    description: 'All-in-one marketing platform',
    primaryCTA: { text: 'Request a demo', href: '/contact' },
    secondaryCTA: { text: 'Tour the Platform', href: '/demo' },
    mediaUrl: '/images/hero.jpg',
    mediaAlt: 'Hero image',
  }

  const marketingBenefitsProps = {
    cards: [
      { title: 'One Platform', description: 'Manage all channels from one dashboard.' },
      { title: 'One Provider', description: 'Work with a single trusted partner.' },
    ] as [any, any],
  }

  const featurePanelProps = {
    heading: 'Everything You Need',
    description: 'Powerful features for your business.',
    features: ['Unified management', 'Real-time tracking'],
    dashboardImages: ['/images/dashboard.jpg'],
  }

  const adCampaignsProps = {
    heading: 'Powerful Ad Campaigns',
    description: 'Create and optimize campaigns.',
    features: ['Multi-platform ads', 'Budget optimization'],
    mediaUrl: '/images/ads.jpg',
  }

  const organicMarketingProps = {
    heading: 'Grow Your Organic Presence',
    description: 'Build your brand with organic tools.',
    features: ['SEO tools', 'Social media scheduling'],
  }

  const dashboardShowcaseProps = {
    heading: 'All Your Data in One Dashboard',
    description: 'Track performance and make decisions.',
    dashboardUrl: '/images/dashboard-main.jpg',
  }

  const finalCTAProps = {
    heading: 'Ready to Simplify Your Marketing?',
    description: 'Join thousands of businesses.',
    ctaText: 'Start Your Free Trial',
    ctaHref: '/get-started',
  }

  function FullPage() {
    return (
      <main>
        <HibuOneHero {...heroProps} />
        <MarketingBenefits {...marketingBenefitsProps} />
        <HibuOneFeaturePanel {...featurePanelProps} />
        <AdCampaignsSection {...adCampaignsProps} />
        <OrganicMarketingSection {...organicMarketingProps} />
        <DashboardShowcase {...dashboardShowcaseProps} />
        <HibuOneFinalCTA {...finalCTAProps} />
      </main>
    )
  }

  it('renders the hero section with aria-labelledby="hero-heading"', () => {
    const { container } = render(<FullPage />)
    const heroSection = container.querySelector('[aria-labelledby="hero-heading"]')
    expect(heroSection).not.toBeNull()
  })

  it('renders the marketing benefits section with aria-labelledby="marketing-benefits-heading"', () => {
    const { container } = render(<FullPage />)
    const section = container.querySelector('[aria-labelledby="marketing-benefits-heading"]')
    expect(section).not.toBeNull()
  })

  it('renders the feature panel section with aria-labelledby="feature-panel-heading"', () => {
    const { container } = render(<FullPage />)
    const section = container.querySelector('[aria-labelledby="feature-panel-heading"]')
    expect(section).not.toBeNull()
  })

  it('renders the ad campaigns section with aria-labelledby="ad-campaigns-heading"', () => {
    const { container } = render(<FullPage />)
    const section = container.querySelector('[aria-labelledby="ad-campaigns-heading"]')
    expect(section).not.toBeNull()
  })

  it('renders the organic marketing section with aria-labelledby="organic-marketing-heading"', () => {
    const { container } = render(<FullPage />)
    const section = container.querySelector('[aria-labelledby="organic-marketing-heading"]')
    expect(section).not.toBeNull()
  })

  it('renders the dashboard showcase section with aria-labelledby="dashboard-showcase-heading"', () => {
    const { container } = render(<FullPage />)
    const section = container.querySelector('[aria-labelledby="dashboard-showcase-heading"]')
    expect(section).not.toBeNull()
  })

  it('renders the final CTA section with aria-labelledby="final-cta-heading"', () => {
    const { container } = render(<FullPage />)
    const section = container.querySelector('[aria-labelledby="final-cta-heading"]')
    expect(section).not.toBeNull()
  })

  it('renders exactly 7 sections in total', () => {
    const { container } = render(<FullPage />)
    const sections = container.querySelectorAll('section')
    expect(sections.length).toBe(7)
  })
})

// ---------------------------------------------------------------------------
// 7.2 — Navbar renders all navigation links unchanged
// ---------------------------------------------------------------------------

describe('7.2 Navbar — renders all navigation links unchanged', () => {
  const { Navbar } = require('@/components/navbar')

  it('renders the Digital Marketing Services link', () => {
    render(<Navbar />)
    expect(screen.getByRole('link', { name: /digital marketing services/i })).toBeInTheDocument()
  })

  it('renders the Industries link', () => {
    render(<Navbar />)
    expect(screen.getByRole('link', { name: /industries/i })).toBeInTheDocument()
  })

  it('renders the Resources link', () => {
    render(<Navbar />)
    expect(screen.getByRole('link', { name: /resources/i })).toBeInTheDocument()
  })

  it('renders the Company link', () => {
    render(<Navbar />)
    expect(screen.getByRole('link', { name: /company/i })).toBeInTheDocument()
  })

  it('renders the hibu logo link to home', () => {
    render(<Navbar />)
    const logoLink = screen.getByRole('link', { name: /hibu/i })
    expect(logoLink).toHaveAttribute('href', '/')
  })

  it('renders the Client Support & Login button', () => {
    render(<Navbar />)
    expect(screen.getByRole('button', { name: /client support & login/i })).toBeInTheDocument()
  })

  it('renders the mobile menu toggle button', () => {
    render(<Navbar />)
    expect(screen.getByRole('button', { name: /open menu/i })).toBeInTheDocument()
  })

  it('renders all 4 main navigation links with correct hrefs', () => {
    render(<Navbar />)
    const expectedLinks = [
      { label: /digital marketing services/i, href: '/digital-marketing-services' },
      { label: /industries/i, href: '/industries' },
      { label: /resources/i, href: '/resources' },
      { label: /company/i, href: '/company' },
    ]
    for (const { label, href } of expectedLinks) {
      const link = screen.getByRole('link', { name: label })
      expect(link).toHaveAttribute('href', href)
    }
  })
})

// ---------------------------------------------------------------------------
// 7.3 — ThemeToggle calls localStorage.setItem and updates classList
// ---------------------------------------------------------------------------

describe('7.3 ThemeToggle — persists theme and updates documentElement.classList', () => {
  const { ThemeToggle } = require('@/components/theme-toggle')

  beforeEach(() => {
    // Start in light mode
    document.documentElement.classList.remove('dark')
    localStorage.clear()
  })

  afterEach(() => {
    document.documentElement.classList.remove('dark')
    localStorage.clear()
  })

  it('renders the toggle button after mount', async () => {
    render(<ThemeToggle />)
    // After mount the button should appear (replaces the placeholder div)
    const btn = await screen.findByRole('button')
    expect(btn).toBeInTheDocument()
  })

  it('calls localStorage.setItem with "dark" when toggling to dark mode', async () => {
    const setItemSpy = jest.spyOn(Storage.prototype, 'setItem')
    render(<ThemeToggle />)

    const btn = await screen.findByRole('button')
    await act(async () => {
      fireEvent.click(btn)
    })

    expect(setItemSpy).toHaveBeenCalledWith('theme', 'dark')
    setItemSpy.mockRestore()
  })

  it('adds "dark" class to document.documentElement when toggling to dark mode', async () => {
    render(<ThemeToggle />)

    const btn = await screen.findByRole('button')
    await act(async () => {
      fireEvent.click(btn)
    })

    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })

  it('calls localStorage.setItem with "light" when toggling back to light mode', async () => {
    // Start in dark mode
    document.documentElement.classList.add('dark')
    const setItemSpy = jest.spyOn(Storage.prototype, 'setItem')

    render(<ThemeToggle />)

    const btn = await screen.findByRole('button')
    await act(async () => {
      fireEvent.click(btn)
    })

    expect(setItemSpy).toHaveBeenCalledWith('theme', 'light')
    setItemSpy.mockRestore()
  })

  it('removes "dark" class from document.documentElement when toggling to light mode', async () => {
    document.documentElement.classList.add('dark')
    render(<ThemeToggle />)

    const btn = await screen.findByRole('button')
    await act(async () => {
      fireEvent.click(btn)
    })

    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })
})

// ---------------------------------------------------------------------------
// 7.4 — Unmodified components use correct design system tokens
// ---------------------------------------------------------------------------

describe('7.4 Unmodified components — use correct design system tokens', () => {
  // These components should NOT have been modified by the bugfix.
  // We verify they use bg-background or their intended design tokens.

  describe('MarketingBenefits', () => {
    const { MarketingBenefits } = require('./marketing-benefits')

    const cards: [any, any] = [
      { title: 'One Platform', description: 'Manage all channels.' },
      { title: 'One Provider', description: 'Single trusted partner.' },
    ]

    it('renders both benefit cards', () => {
      render(<MarketingBenefits cards={cards} />)
      expect(screen.getByText('One Platform')).toBeInTheDocument()
      expect(screen.getByText('One Provider')).toBeInTheDocument()
    })

    it('renders the section with aria-labelledby="marketing-benefits-heading"', () => {
      const { container } = render(<MarketingBenefits cards={cards} />)
      const section = container.querySelector('[aria-labelledby="marketing-benefits-heading"]')
      expect(section).not.toBeNull()
    })

    it('does not use hardcoded bg-white or bg-slate-900 on the section element', () => {
      const { container } = render(<MarketingBenefits cards={cards} />)
      const section = container.querySelector('section')
      expect(section).not.toBeNull()
      expect(section!.className).not.toContain('bg-white')
      expect(section!.className).not.toContain('bg-slate-900')
    })
  })

  describe('HibuOneFeaturePanel', () => {
    const { HibuOneFeaturePanel } = require('./hibu-one-feature-panel')

    const props = {
      heading: 'Everything You Need',
      description: 'Powerful features.',
      features: ['Feature A', 'Feature B'],
      dashboardImages: ['/images/dashboard.jpg'],
    }

    it('renders the heading text', () => {
      render(<HibuOneFeaturePanel {...props} />)
      expect(screen.getByText('Everything You Need')).toBeInTheDocument()
    })

    it('renders the section with aria-labelledby="feature-panel-heading"', () => {
      const { container } = render(<HibuOneFeaturePanel {...props} />)
      const section = container.querySelector('[aria-labelledby="feature-panel-heading"]')
      expect(section).not.toBeNull()
    })

    it('does not use hardcoded bg-white or bg-slate-900 on the section element', () => {
      const { container } = render(<HibuOneFeaturePanel {...props} />)
      const section = container.querySelector('section')
      expect(section).not.toBeNull()
      expect(section!.className).not.toContain('bg-white')
      expect(section!.className).not.toContain('bg-slate-900')
    })
  })

  describe('OrganicMarketingSection', () => {
    const { OrganicMarketingSection } = require('./organic-marketing-section')

    const props = {
      heading: 'Grow Your Organic Presence',
      description: 'Build your brand.',
      features: ['SEO tools', 'Social media'],
    }

    it('renders the heading text', () => {
      render(<OrganicMarketingSection {...props} />)
      expect(screen.getByText('Grow Your Organic Presence')).toBeInTheDocument()
    })

    it('renders the section with aria-labelledby="organic-marketing-heading"', () => {
      const { container } = render(<OrganicMarketingSection {...props} />)
      const section = container.querySelector('[aria-labelledby="organic-marketing-heading"]')
      expect(section).not.toBeNull()
    })

    it('does not use hardcoded bg-white or bg-slate-900 on the section element', () => {
      const { container } = render(<OrganicMarketingSection {...props} />)
      const section = container.querySelector('section')
      expect(section).not.toBeNull()
      expect(section!.className).not.toContain('bg-white')
      expect(section!.className).not.toContain('bg-slate-900')
    })
  })

  describe('HibuOneFinalCTA', () => {
    const { HibuOneFinalCTA } = require('./hibu-one-final-cta')

    const props = {
      heading: 'Ready to Simplify Your Marketing?',
      description: 'Join thousands of businesses.',
      ctaText: 'Start Your Free Trial',
      ctaHref: '/get-started',
    }

    it('renders the heading text', () => {
      render(<HibuOneFinalCTA {...props} />)
      expect(screen.getByText('Ready to Simplify Your Marketing?')).toBeInTheDocument()
    })

    it('renders the CTA link with correct href', () => {
      render(<HibuOneFinalCTA {...props} />)
      const link = screen.getByRole('link', { name: /start your free trial/i })
      expect(link).toHaveAttribute('href', '/get-started')
    })

    it('renders the section with aria-labelledby="final-cta-heading"', () => {
      const { container } = render(<HibuOneFinalCTA {...props} />)
      const section = container.querySelector('[aria-labelledby="final-cta-heading"]')
      expect(section).not.toBeNull()
    })

    it('uses bg-slate-900 (intentional dark navy background for CTA section)', () => {
      const { container } = render(<HibuOneFinalCTA {...props} />)
      const section = container.querySelector('section')
      expect(section).not.toBeNull()
      // HibuOneFinalCTA intentionally uses bg-slate-900 for its dark navy CTA style
      expect(section!.className).toContain('bg-slate-900')
    })
  })
})
