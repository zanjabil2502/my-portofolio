import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { MessageSquare, X, CornerDownLeft, ArrowDownRight } from 'lucide-react'
import { greeting, pickFallback, starters, matchIntent, byId } from '@/chat'
import { cn } from '@/lib/utils'

let seq = 0

/** Jeda sebelum jawaban mulai mengalir, dalam milidetik. */
const THINK_MIN = 480
const THINK_MAX = 1080
/** Jeda antar token saat mengalir. Diberi jitter supaya ritmenya tidak mekanis. */
const TOKEN_MIN = 14
const TOKEN_MAX = 44

const rand = (a, b) => a + Math.random() * (b - a)

/**
 * Memecah teks menjadi potongan sekelas token, bukan kata utuh.
 *
 * Spasi ikut menempel di depan potongan pertama tiap kata, sama seperti keluaran
 * tokenizer sungguhan. Kata pendek keluar sekali jalan, kata panjang dipotong
 * tiga sampai lima karakter, sehingga alirannya terasa seperti model yang
 * mengeluarkan token, bukan seperti mesin tik yang mengetik kata per kata.
 */
function tokenize(text) {
  const out = []
  for (const chunk of text.match(/\s*\S+/g) || []) {
    const lead = chunk.match(/^\s*/)[0]
    const body = chunk.slice(lead.length)

    if (body.length <= 5) {
      out.push(chunk)
      continue
    }
    let i = 0
    let first = true
    while (i < body.length) {
      const size = 3 + Math.floor(Math.random() * 3)
      out.push((first ? lead : '') + body.slice(i, i + size))
      i += size
      first = false
    }
  }
  return out
}

function Dots() {
  return (
    <span className="flex items-center gap-1" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <i
          key={i}
          className="block h-1.5 w-1.5 animate-pulse rounded-full bg-ultra"
          style={{ animationDelay: `${i * 180}ms`, animationDuration: '1.1s' }}
        />
      ))}
    </span>
  )
}

export default function Assistant() {
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [log, setLog] = useState([
    { id: ++seq, from: 'bot', text: greeting, shown: greeting, chips: starters, phase: 'done' },
  ])

  const fabRef = useRef(null)
  const inputRef = useRef(null)
  const endRef = useRef(null)
  const timers = useRef([])

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms))
  const patch = (id, next) => setLog((l) => l.map((m) => (m.id === id ? { ...m, ...next } : m)))

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  useEffect(() => {
    if (open) inputRef.current?.focus()
    else fabRef.current?.focus({ preventScroll: true })
  }, [open])

  // behavior auto, bukan smooth. Saat teks mengalir, scroll halus akan saling
  // bertabrakan dengan pembaruan yang datang tiap puluhan milidetik.
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'auto', block: 'end' })
  }, [log, open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  /**
   * Menggulirkan halaman ke seksi yang dimaksud jawaban.
   *
   * Di layar sempit panel menutupi hampir seluruh viewport, jadi menggulir
   * di belakangnya percuma. Di sana panel ditutup dulu supaya pengunjung
   * benar benar melihat tujuannya.
   */
  const goTo = (anchor, { closeFirst = false } = {}) => {
    const el = document.querySelector(anchor)
    if (!el) return
    if (closeFirst) setOpen(false)
    later(
      () => el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }),
      closeFirst ? 220 : 0,
    )
  }

  const reply = (text, chips, section) => {
    const id = ++seq
    const narrow = window.matchMedia('(max-width: 767px)').matches

    if (reduced) {
      setLog((l) => [...l, { id, from: 'bot', text, shown: text, chips, section, phase: 'done' }])
      if (section && !narrow) goTo(section.id)
      return
    }

    setLog((l) => [...l, { id, from: 'bot', text, shown: '', chips, section, phase: 'thinking' }])

    later(() => {
      patch(id, { phase: 'streaming' })
      const tokens = tokenize(text)
      let i = 0
      let acc = ''
      const step = () => {
        acc += tokens[i]
        i += 1
        patch(id, { shown: acc })
        if (i < tokens.length) {
          later(step, rand(TOKEN_MIN, TOKEN_MAX))
          return
        }
        patch(id, { phase: 'done' })
        // Guliran menyusul setelah kalimat utuh. Kalau bersamaan, teks yang
        // sedang mengalir dan halaman yang bergerak saling merebut perhatian.
        if (section && !narrow) later(() => goTo(section.id), 240)
      }
      step()
    }, rand(THINK_MIN, THINK_MAX))
  }

  const respond = (intent, asked) => {
    setLog((l) => [
      ...l,
      { id: ++seq, from: 'me', text: asked, shown: asked, chips: [], phase: 'done' },
    ])
    if (intent) reply(intent.answer, intent.followups, intent.section)
    else reply(pickFallback(asked), starters)
  }

  const ask = (id) => {
    const intent = byId(id)
    if (intent) respond(intent, intent.chip)
  }

  const submit = (e) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    setDraft('')
    respond(matchIntent(text), text)
  }

  return (
    <>
      <button
        ref={fabRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="assistant-panel"
        aria-label={open ? 'Close assistant' : 'Open portfolio assistant'}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-ultra text-paper shadow-lift transition duration-200 hover:brightness-110 active:scale-95 md:bottom-7 md:right-7"
      >
        {/* Cincin denyut di belakang tombol. Berhenti saat panel terbuka,
            karena undangan tidak perlu diulang setelah diterima. */}
        {!reduced && !open && (
          <span
            aria-hidden="true"
            className="blob-aura pointer-events-none absolute inset-0 rounded-full border border-ultra"
          />
        )}
        {open ? <X size={20} /> : <MessageSquare size={20} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="assistant-panel"
            role="dialog"
            aria-label="Portfolio assistant"
            initial={reduced ? false : { opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.2, 0.7, 0.2, 1] }}
            className="fixed bottom-24 right-5 z-50 flex max-h-[min(70vh,560px)] w-[min(calc(100vw-2.5rem),380px)] flex-col overflow-hidden rounded-3xl border border-rule bg-card shadow-lift md:bottom-28 md:right-7"
          >
            <header className="flex items-start justify-between gap-3 border-b border-rule px-5 py-4">
              <div>
                <p className="m-0 text-sm font-semibold text-ink">Portfolio assistant</p>
                <p className="mb-0 mt-0.5 text-xs text-faint">
                  The work, the method, and how to get in touch
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close assistant"
                className="-mr-1.5 -mt-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-muted transition-colors duration-200 hover:bg-ultra-soft hover:text-ultra"
              >
                <X size={16} />
              </button>
            </header>

            <div
              aria-live="polite"
              className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4"
            >
              {log.map((m) => (
                <div key={m.id}>
                  {m.phase === 'thinking' ? (
                    <div className="flex w-fit items-center gap-2.5 rounded-2xl rounded-bl-md bg-paper px-3.5 py-3">
                      <Dots />
                      <span className="text-xs text-faint">composing a reply</span>
                    </div>
                  ) : (
                    <div
                      className={cn(
                        'w-fit max-w-[92%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed',
                        m.from === 'bot'
                          ? 'rounded-bl-md bg-paper text-ink'
                          : 'ml-auto rounded-br-md bg-ultra text-paper',
                      )}
                    >
                      {m.shown}
                      {m.phase === 'streaming' && (
                        <span
                          aria-hidden="true"
                          className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-ultra"
                        />
                      )}
                    </div>
                  )}

                  {/* Tautan ke seksi tujuan. Halaman memang sudah bergulir sendiri
                      di layar lebar, tapi tombol ini membuatnya bisa diulang,
                      dan jadi satu satunya jalan di layar sempit. */}
                  {m.phase === 'done' && m.section && (
                    <button
                      type="button"
                      onClick={() => goTo(m.section.id, { closeFirst: window.innerWidth < 768 })}
                      className="mt-2.5 flex cursor-pointer items-center gap-1.5 rounded-full bg-ultra-soft px-3 py-1.5 text-xs font-semibold text-ultra transition duration-200 hover:brightness-95"
                    >
                      <ArrowDownRight size={13} />
                      Go to {m.section.label}
                    </button>
                  )}

                  {/* Chip baru muncul setelah jawaban selesai mengalir,
                      supaya pembaca tidak tergoda menekan sebelum kalimatnya utuh. */}
                  {m.phase === 'done' && m.chips.length > 0 && (
                    <motion.ul
                      initial={reduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-3 flex list-none flex-wrap gap-2 p-0"
                    >
                      {m.chips.map((id) => {
                        const it = byId(id)
                        if (!it) return null
                        return (
                          <li key={id}>
                            <button
                              type="button"
                              onClick={() => ask(id)}
                              className="cursor-pointer rounded-full border border-rule px-3 py-1.5 text-left text-xs font-medium text-muted transition-colors duration-200 hover:border-ultra hover:text-ultra"
                            >
                              {it.chip}
                            </button>
                          </li>
                        )
                      })}
                    </motion.ul>
                  )}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <form onSubmit={submit} className="flex items-center gap-2 border-t border-rule p-3">
              <label htmlFor="assistant-input" className="sr-only">
                Type a question
              </label>
              <input
                id="assistant-input"
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask anything, the stack for instance"
                autoComplete="off"
                className="min-h-11 w-full rounded-full border border-rule bg-paper px-4 text-sm text-ink outline-none transition-colors duration-200 placeholder:text-faint focus:border-ultra"
              />
              <button
                type="submit"
                aria-label="Send question"
                disabled={!draft.trim()}
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ultra text-paper transition-opacity duration-200 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <CornerDownLeft size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
