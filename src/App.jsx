import { useEffect, useRef, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Assistant from '@/components/Assistant'
import Hero from '@/sections/Hero'
import Catalog from '@/sections/Catalog'
import {
  Positioning,
  SideProject,
  Phases,
  HowIWork,
  AiPatterns,
  Publications,
  Footer,
} from '@/sections/Sections'
import { profile } from '@/data'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '#karya', label: 'Work' },
  { href: '#evolusi', label: 'Evolution' },
  { href: '#cara-kerja', label: 'How I work' },
  { href: '#ai', label: 'With AI' },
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
 * Halaman ini panjang. Tanpa penanda, pembaca tidak punya cara tahu
 * masih sejauh apa sisanya.
 */
function Progress() {
  const ref = useRef(null)

  useEffect(() => {
    const el = document.documentElement

    // scrollHeight memaksa layout sinkron saat dibaca, jadi disimpan dan hanya
    // dihitung ulang saat ukuran halaman berubah (resize, atau katalog dibuka),
    // bukan pada tiap event scroll.
    let max = el.scrollHeight - el.clientHeight

    const draw = () => {
      const p = max > 0 ? Math.min(1, el.scrollTop / max) : 0
      if (ref.current) ref.current.style.transform = `scaleX(${p})`
    }
    const measure = () => {
      max = el.scrollHeight - el.clientHeight
      draw()
    }

    draw()
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    window.addEventListener('scroll', draw, { passive: true })
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', draw)
    }
  }, [])

  return (
    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5">
      <div ref={ref} className="h-full w-full origin-left scale-x-0 bg-linear-to-r from-cyan-500 via-blue-600 to-indigo-600" />
    </div>
  )
}

function Nav() {
  const [theme, toggle] = useTheme()
  const active = useActiveSection()

  // Di puncak halaman navbar melayang di atas hero gelap, jadi tampil sebagai
  // kaca bening dengan teks terang. Begitu digulir ia kembali pekat.
  const [top, setTop] = useState(true)
  useEffect(() => {
    const on = () => setTop(window.scrollY < 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    /* Pil mengambang. data-theme="dark" lokal membuat token warna di dalamnya
       beralih ke versi terang-di-atas-gelap tanpa kelas khusus per elemen.
       backdrop-blur hanya dipakai di puncak; saat digulir latarnya pekat,
       karena blur pada elemen sticky dihitung ulang sepanjang scroll. */
    <nav
      aria-label="Primary"
      data-theme={top ? 'dark' : undefined}
      className="sticky top-3 z-30 mx-auto w-[min(100%-1.5rem,72rem)]"
    >
      <div
        className={cn(
          'relative flex items-center justify-between gap-3 overflow-hidden rounded-full border py-2 pl-3 pr-2 transition-colors duration-300',
          top ? 'border-white/20 bg-white/10 backdrop-blur-md' : 'border-rule bg-[var(--nav-bg)] shadow-soft',
        )}
      >
        <a href="#main" className="flex items-center gap-2.5 no-underline">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ultra-soft">
            <svg viewBox="0 0 26 22" aria-hidden="true" className="block h-4 w-5">
              <path
                d="M2 11 L5 11 L7 3 L9 19 L11 6 L13 16 L15 9 L17 13 L19 11 L24 11"
                fill="none"
                stroke="var(--ultra)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="text-sm font-semibold text-ink">{profile.nama}</span>
          <span className="hidden text-sm text-muted sm:inline">AI Systems Engineer</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((n) => (
            <a
              key={n.href}
              href={n.href}
              aria-current={active === n.href ? 'location' : undefined}
              className={cn(
                'rounded-full px-3.5 py-2 text-sm font-medium no-underline transition-colors duration-200',
                active === n.href
                  ? 'bg-ultra-soft text-ultra'
                  : 'text-muted hover:bg-ultra-soft hover:text-ink',
              )}
            >
              {n.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-muted transition-colors duration-200 hover:bg-ultra-soft hover:text-ultra md:h-10 md:w-10"
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <Button asChild variant="solid" size="sm">
            <a href="#kontak">Get in touch</a>
          </Button>
        </div>

        <Progress />
      </div>
    </nav>
  )
}

export default function App() {
  return (
    <div className="bg-app min-h-screen overflow-x-clip">

      <a
        href="#main"
        className="absolute left-[-9999px] top-0 z-[60] rounded-full bg-ultra px-4 py-2.5 text-sm font-medium text-paper no-underline focus:left-4 focus:top-2.5"
      >
        Skip to content
      </a>

      <Nav />

      <main id="main">
        <Hero />
        <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Positioning />
        <SideProject />
        <Catalog />
        <Phases />
        <HowIWork />
        <AiPatterns />
        <Publications />
        <Footer />
        </div>
      </main>

      <Assistant />
    </div>
  )
}
