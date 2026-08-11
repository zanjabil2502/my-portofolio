import { useEffect, useRef, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import SmokeField from '@/components/SmokeField'
import ParallaxField from '@/components/ParallaxField'
import WaterTrail from '@/components/WaterTrail'
import CursorReticle from '@/components/CursorReticle'
import ClickRipple from '@/components/ClickRipple'
import Assistant from '@/components/Assistant'
import Hero from '@/sections/Hero'
import Catalog from '@/sections/Catalog'
import {
  Positioning,
  Phases,
  HowIWork,
  AiPatterns,
  Publications,
  Footer,
} from '@/sections/Sections'
import { profile } from '@/data'

const navItems = [
  { href: '#karya', label: 'Work' },
  { href: '#evolusi', label: 'Evolution' },
  { href: '#cara-kerja', label: 'How I work' },
  { href: '#ai', label: 'With AI' },
  { href: '#kontak', label: 'Contact' },
]

function useTheme() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('zb-theme')
    if (saved === 'light' || saved === 'dark') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('zb-theme', theme)
  }, [theme])

  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}

function useActiveSection() {
  const [active, setActive] = useState('')

  useEffect(() => {
    const targets = navItems.map((n) => document.querySelector(n.href)).filter(Boolean)
    if (!targets.length) return

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    targets.forEach((t) => spy.observe(t))
    return () => spy.disconnect()
  }, [])

  return active
}

/**
 * Garis kemajuan baca di dasar navbar.
 *
 * Halaman ini panjang, dengan 69 karya di satu seksi saja. Tanpa penanda,
 * pembaca tidak punya cara tahu masih sejauh apa sisanya.
 */
function Progress() {
  const ref = useRef(null)

  useEffect(() => {
    const el = document.documentElement

    // scrollHeight memaksa layout sinkron saat dibaca. Nilainya hanya berubah
    // ketika jendela berubah ukuran, jadi disimpan sekali dan hanya dihitung
    // ulang di resize, bukan pada tiap event scroll.
    let max = el.scrollHeight - el.clientHeight

    const draw = () => {
      const p = max > 0 ? el.scrollTop / max : 0
      if (ref.current) ref.current.style.transform = `scaleX(${p})`
    }
    const onResize = () => {
      max = el.scrollHeight - el.clientHeight
      draw()
    }

    draw()
    window.addEventListener('scroll', draw, { passive: true })
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('scroll', draw)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px overflow-hidden">
      <div ref={ref} className="h-full w-full origin-left scale-x-0 bg-ultra" />
    </div>
  )
}

function Nav() {
  const [theme, toggle] = useTheme()
  const active = useActiveSection()

  return (
    /* backdrop-blur dilepas. Navbar ini sticky di atas seluruh halaman, jadi
       blurnya dihitung ulang sepanjang scroll, dan --nav-bg sudah 90 persen
       pekat sehingga yang tersaring di baliknya nyaris tidak terlihat. */
    <nav className="sticky top-0 z-30 border-b border-rule bg-[var(--nav-bg)]">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-[clamp(20px,5vw,64px)] py-3">
        <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em]">
          <svg viewBox="0 0 34 22" aria-hidden="true" className="block h-5 w-8 shrink-0">
            <path
              d="M2 11 L5 11 L7 3 L9 19 L11 6 L13 16 L15 9 L17 13 L19 11 L23 11"
              fill="none"
              stroke="var(--ultra)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="28" cy="11" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          <span className="text-muted">
            <b className="font-medium text-ink">{profile.nama}</b> · AI Systems Engineer
          </span>
        </div>

        <div className="flex items-center gap-5">
          <div className="hidden gap-5 font-mono text-xs tracking-wider lg:flex">
            {navItems.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={
                  'border-b pb-0.5 no-underline transition-colors ' +
                  (active === n.href
                    ? 'border-ultra text-ultra'
                    : 'border-transparent text-muted hover:text-ultra')
                }
              >
                {n.label}
              </a>
            ))}
          </div>
          <Button
            variant="quiet"
            size="sm"
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={12} /> : <Moon size={12} />}
            {theme === 'dark' ? 'Light' : 'Dark'}
          </Button>
        </div>
      </div>

      <Progress />
    </nav>
  )
}

export default function App() {
  return (
    <div className="relative min-h-screen">
      <SmokeField />
      <ParallaxField />
      <WaterTrail />
      <CursorReticle />
      <ClickRipple />

      <a
        href="#main"
        className="absolute left-[-9999px] top-0 z-[60] bg-ultra px-4 py-2.5 font-mono text-xs tracking-wider text-paper no-underline focus:left-4 focus:top-2.5"
      >
        Skip to content
      </a>

      <Nav />

      <main id="main" className="mx-auto max-w-[1200px] px-[clamp(20px,5vw,64px)]">
        <Hero />
        <Positioning />
        <Catalog />
        <Phases />
        <HowIWork />
        <AiPatterns />
        <Publications />
        <Footer />
      </main>

      <Assistant />
    </div>
  )
}
