/**
 * Fix-checking tests for Hibu One UI consistency bugfix.
 *
 * These tests verify the FIXED behavior on the corrected code.
 * All tests should PASS on the fixed code.
 *
 * Tasks covered:
 * - 6.1: HibuOneVideoCard renders Play icon, title, and description for any valid props
 * - 6.2: HibuOneVideoCard renders correctly with dark mode class applied
 * - 6.3: AdCampaignsSection media slot renders HibuOneVideoCard (Play icon present, no img element)
 * - 6.4: DashboardShowcase media slot renders HibuOneVideoCard (Play icon present, no img element)
 * - 6.5: Hero background div contains dark:from-green-950/30 class after fix
 */

import { render, screen } from '@testing-library/react'
import { HibuOneVideoCard } from './hibu-one-video-card'
import { HibuOneHero } from './hibu-one-hero'
import { AdCampaignsSection } from './ad-campaigns-section'
import { DashboardShowcase } from './dashboard-showcase'

// ---------------------------------------------------------------------------
// Mocks
// ---------------------------------------------------------------------------

const stripMotionProps = ({ initial, animate, transition, whileHover, whileTap, style, ...rest }: any) => rest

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
  default: ({ src, alt, ...props }: any) => <img src={src} alt={alt} {...props} />,
}))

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
// 6.1 — HibuOneVideoCard renders Play icon, title, and description
// ---------------------------------------------------------------------------

describe('6.1 HibuOneVideoCard — renders Play icon, title, and description', () => {
  it('renders the title text', () => {
    render(
      <HibuOneVideoCard
        title="Smart Ad Campaigns"
        description="See how Hibu One drives results"
      />
    )
    expect(screen.getByText('Smart Ad Campaigns')).toBeInTheDocument()
  })

  it('renders the description text', () => {
    render(
      <HibuOneVideoCard
        title="Smart Ad Campaigns"
        description="See how Hibu One drives results"
      />
    )
    expect(screen.getByText('See how Hibu One drives results')).toBeInTheDocument()
  })

  it('renders a Play icon SVG', () => {
    const { container } = render(
      <HibuOneVideoCard
        title="Smart Ad Campaigns"
        description="See how Hibu One drives results"
      />
    )
    const svgs = container.querySelectorAll('svg')
    expect(svgs.length).toBeGreaterThan(0)
  })

  it('renders an accessible play button', () => {
    render(
      <HibuOneVideoCard
        title="My Video"
        description="A short description"
      />
    )
    const btn = screen.getByRole('button', { name: /play video: my video/i })
    expect(btn).toBeInTheDocument()
  })

  it('renders optional duration when provided', () => {
    render(
      <HibuOneVideoCard
        title="My Video"
        description="A short description"
        duration="2:45"
      />
    )
    expect(screen.getByText('2:45')).toBeInTheDocument()
  })

  it('does not render duration element when omitted', () => {
    render(
      <HibuOneVideoCard
        title="My Video"
        description="A short description"
      />
    )
    // No duration text should appear
    expect(screen.queryByText(/^\d+:\d+$/)).not.toBeInTheDocument()
  })
})

// ---------------------------------------------------------------------------
// 6.2 — HibuOneVideoCard renders correctly with dark mode class applied
// ---------------------------------------------------------------------------

describe('6.2 HibuOneVideoCard — renders correctly in dark mode', () => {
  beforeEach(() => {
    document.documentElement.classList.add('dark')
  })

  afterEach(() => {
    document.documentElement.classList.remove('dark')
  })

  it('renders without error when dark class is on documentElement', () => {
    expect(() =>
      render(
        <HibuOneVideoCard
          title="Dark Mode Video"
          description="Should render fine in dark mode"
        />
      )
    ).not.toThrow()
  })

  it('renders title and description in dark mode', () => {
    render(
      <HibuOneVideoCard
        title="Dark Mode Video"
        description="Should render fine in dark mode"
      />
    )
    expect(screen.getByText('Dark Mode Video')).toBeInTheDocument()
    expect(screen.getByText('Should render fine in dark mode')).toBeInTheDocument()
  })

  it('renders Play icon SVG in dark mode', () => {
    const { container } = render(
      <HibuOneVideoCard
        title="Dark Mode Video"
        description="Should render fine in dark mode"
      />
    )
    const svgs = container.querySelectorAll('svg')
    expect(svgs.length).toBeGreaterThan(0)
  })

  it('card element has dark mode Tailwind classes', () => {
    const { container } = render(
      <HibuOneVideoCard
        title="Dark Mode Video"
        description="Should render fine in dark mode"
      />
    )
    // The root div of the card should include dark: gradient classes
    const card = container.firstChild as HTMLElement
    expect(card.className).toContain('dark:from-purple-600')
    expect(card.className).toContain('dark:to-purple-900')
  })
})

// ---------------------------------------------------------------------------
// 6.3 — AdCampaignsSection media slot renders HibuOneVideoCard
// ---------------------------------------------------------------------------

describe('6.3 AdCampaignsSection — media slot renders HibuOneVideoCard', () => {
  it('does not render any <img> element', () => {
    const { container } = render(<AdCampaignsSection {...adCampaignsProps} />)
    const images = container.querySelectorAll('img')
    expect(images.length).toBe(0)
  })

  it('renders a Play icon SVG', () => {
    const { container } = render(<AdCampaignsSection {...adCampaignsProps} />)
    const svgs = container.querySelectorAll('svg')
    expect(svgs.length).toBeGreaterThan(0)
  })

  it('renders an accessible play button', () => {
    render(<AdCampaignsSection {...adCampaignsProps} />)
    const playButton = screen.getByRole('button', { name: /play video/i })
    expect(playButton).toBeInTheDocument()
  })

  it('renders the video card title text', () => {
    render(<AdCampaignsSection {...adCampaignsProps} />)
    expect(screen.getByText('Smart Ad Campaigns')).toBeInTheDocument()
  })
})

// ---------------------------------------------------------------------------
// 6.4 — DashboardShowcase media slot renders HibuOneVideoCard
// ---------------------------------------------------------------------------

describe('6.4 DashboardShowcase — media slot renders HibuOneVideoCard', () => {
  it('does not render any <img> element', () => {
    const { container } = render(<DashboardShowcase {...dashboardShowcaseProps} />)
    const images = container.querySelectorAll('img')
    expect(images.length).toBe(0)
  })

  it('renders a Play icon SVG', () => {
    const { container } = render(<DashboardShowcase {...dashboardShowcaseProps} />)
    const svgs = container.querySelectorAll('svg')
    expect(svgs.length).toBeGreaterThan(0)
  })

  it('renders an accessible play button', () => {
    render(<DashboardShowcase {...dashboardShowcaseProps} />)
    const playButton = screen.getByRole('button', { name: /play video/i })
    expect(playButton).toBeInTheDocument()
  })

  it('renders the video card title text', () => {
    render(<DashboardShowcase {...dashboardShowcaseProps} />)
    expect(screen.getByText('Your Business Dashboard')).toBeInTheDocument()
  })
})

// ---------------------------------------------------------------------------
// 6.5 — Hero background div contains dark:from-green-950/30 class after fix
// ---------------------------------------------------------------------------

describe('6.5 HibuOneHero — hero background has dark: variant classes after fix', () => {
  it('renders a background div with dark:from-green-950/30 class', () => {
    const { container } = render(<HibuOneHero {...heroProps} />)

    const allDivs = Array.from(container.querySelectorAll('div'))
    const bgDiv = allDivs.find((div) =>
      div.className.includes('dark:from-green-950/30')
    )

    expect(bgDiv).toBeDefined()
    expect(bgDiv!.className).toContain('dark:from-green-950/30')
  })

  it('background div also contains dark:via-green-900/20 and dark:to-background', () => {
    const { container } = render(<HibuOneHero {...heroProps} />)

    const allDivs = Array.from(container.querySelectorAll('div'))
    const bgDiv = allDivs.find((div) =>
      div.className.includes('dark:from-green-950/30')
    )

    expect(bgDiv).toBeDefined()
    expect(bgDiv!.className).toContain('dark:via-green-900/20')
    expect(bgDiv!.className).toContain('dark:to-background')
  })

  it('background div retains light mode gradient classes', () => {
    const { container } = render(<HibuOneHero {...heroProps} />)

    const allDivs = Array.from(container.querySelectorAll('div'))
    const bgDiv = allDivs.find((div) =>
      div.className.includes('dark:from-green-950/30')
    )

    expect(bgDiv).toBeDefined()
    expect(bgDiv!.className).toContain('from-green-50')
    expect(bgDiv!.className).toContain('to-white')
  })
})
