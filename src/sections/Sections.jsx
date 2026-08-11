import { ArrowUpRight } from 'lucide-react'
import { stack, phases, principles, patterns, publikasi, profile } from '@/data'
import { Card, CardTitle } from '@/components/ui/card'
import { Eyebrow, Divider } from '@/components/SectionHead'
import Highlight from '@/components/Highlight'
import { useParallax } from '@/hooks/useParallax'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/lib/utils'

/* Dulu ini komponen Motion. Karena dipakai puluhan kali di satu halaman,
   biayanya bukan satu animasi melainkan puluhan observer dan puluhan sistem
   motion value yang hidup bersamaan. Sekarang transisinya murni CSS dan
   observernya dibagi bersama seluruh halaman. */
function Reveal({ children, delay = 0, className }) {
  const ref = useReveal(delay)
  return (
    <div ref={ref} className={cn('reveal', className)}>
      {children}
    </div>
  )
}

export function Positioning() {
  return (
    <section id="posisi" className="relative border-t border-rule py-16 md:py-28">
      <Divider />

      <Reveal className="mb-9 max-w-[74ch] md:mb-14">
        <Eyebrow no="01">Positioning</Eyebrow>
        <h2 className="mb-3.5 text-[clamp(29px,4.2vw,46px)]">
          I do not stop when the model returns text.
        </h2>
        <p className="text-lg leading-relaxed text-muted">
          Most system problems hide at the boundaries between parts: between model and service,
          between worker and queue, between what the AI answers and what the person in front of the
          screen actually needed. <Highlight className="text-ink">That is where I work.</Highlight>
        </p>
      </Reveal>

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 md:gap-5">
        {stack.map((g, i) => (
          <Reveal key={g.grup} delay={i * 0.06}>
            <Card className="h-full p-5">
              <CardTitle className="mb-3.5">{g.grup}</CardTitle>
              <ul className="m-0 list-none p-0 font-mono text-sm leading-loose text-muted">
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Phases() {
  const parallaxRef = useParallax({ strength: 22 })

  return (
    <section id="evolusi" className="relative border-t border-rule py-16 md:py-28">
      <Divider />

      <Reveal className="mb-9 max-w-[74ch] md:mb-14">
        <Eyebrow no="03">Technical evolution</Eyebrow>
        <h2 className="mb-3.5 text-[clamp(29px,4.2vw,46px)]">
          Five phases. Each one ended at a limit of its own.
        </h2>
        <p className="text-lg leading-relaxed text-muted">
          Read in reverse, from what I am working on now back to the earliest point. What decided
          each move was never the release of a new library, it was the moment the current approach
          stopped being enough.
        </p>
      </Reveal>

      <div ref={parallaxRef}>
        {phases.map((p, i) => (
          <Reveal key={p.no}>
            <article
              className={cn(
                'grid gap-4 py-8 md:grid-cols-[104px_1fr] md:gap-10 md:py-11',
                i > 0 && 'border-t border-rule',
              )}
            >
              <div>
                <div className="font-mono text-[clamp(30px,4vw,44px)] leading-none tracking-tight text-ultra">
                  {p.no}
                </div>
                <div className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                  {p.span}
                </div>
              </div>
              <div>
                <h3 className="mb-3.5 text-[clamp(21px,2.5vw,28px)]">{p.title}</h3>
                {p.body.map((t) => (
                  <p key={t.slice(0, 24)} className="mb-4 max-w-[62ch] text-base leading-relaxed text-muted">
                    {t}
                  </p>
                ))}
                {/* Keyword dipakai sebagai titik pindai cepat, bukan tag.
                    Tanpa border, supaya tidak bersaing dengan blok batas di bawahnya. */}
                <ul className="mt-5 flex list-none flex-wrap gap-x-2 gap-y-1.5 p-0">
                  {p.keywords.map((k) => (
                    <li
                      key={k}
                      className="bg-ultra-soft px-2 py-1 font-mono text-xs tracking-[0.04em] text-ultra"
                    >
                      {k}
                    </li>
                  ))}
                </ul>

                <div
                  className={cn(
                    'mt-5 border-l-2 border-ultra py-0.5 pl-4',
                    p.limit.open && 'border-dashed',
                  )}
                >
                  <b className="mb-1 block font-mono text-xs font-medium uppercase tracking-[0.18em] text-ultra">
                    {p.limit.label}
                  </b>
                  <span className="text-base text-ink">{p.limit.text}</span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function HowIWork() {
  return (
    <section id="cara-kerja" className="relative border-t border-rule py-16 md:py-28">
      <Divider />

      <Reveal className="mb-9 max-w-[74ch] md:mb-14">
        <Eyebrow no="04">How I work</Eyebrow>
        <h2 className="text-[clamp(29px,4.2vw,46px)]">
          Understand deeply, map broadly, decide, then execute fast.
        </h2>
      </Reveal>

      <div className="grid gap-3.5 md:grid-cols-2 md:gap-5">
        {principles.map((p, i) => (
          <Reveal key={p.judul} delay={i * 0.06}>
            <Card className="h-full p-6">
              <h3 className="mb-2.5 text-lg">{p.judul}</h3>
              <p className="m-0 text-base leading-relaxed text-muted">{p.isi}</p>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="mt-10 border-l-2 border-ultra pl-5 font-display text-[clamp(21px,3vw,31px)] leading-tight tracking-tight">
          I do not patch symptoms.{' '}
          <Highlight className="text-ink">I dissect the root cause.</Highlight>
        </p>
      </Reveal>
    </section>
  )
}

export function AiPatterns() {
  return (
    <section id="ai" className="relative border-t border-rule py-16 md:py-28">
      <Divider />

      <Reveal className="mb-9 max-w-[74ch] md:mb-14">
        <Eyebrow no="05">Working with AI</Eyebrow>
        <h2 className="mb-3.5 text-[clamp(29px,4.2vw,46px)]">
          What decides the outcome is not prompt length, it is the pattern you pick.
        </h2>
        <p className="text-lg leading-relaxed text-muted">
          Before the first prompt is typed, the question is always the same: which pattern does this
          task belong to? That decision tree runs first, and only then does the instruction follow.
        </p>
      </Reveal>

      <div className="grid items-start gap-7 lg:grid-cols-[1fr_344px] lg:gap-12">
        <Reveal>
          <div className="border border-rule bg-card">
            {patterns.map((p, i) => (
              <div
                key={p.key}
                className={cn(
                  'grid items-baseline gap-4 px-4 py-4 md:grid-cols-[92px_1fr]',
                  i < patterns.length - 1 && 'border-b border-rule-soft',
                )}
              >
                <div className="font-mono text-sm tracking-wider text-ultra">{p.key}</div>
                <p className="m-0 text-base leading-relaxed text-muted">
                  <b className="font-display font-medium text-ink">{p.lead}</b> {p.body}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <aside className="marks border border-rule bg-card p-5">
            <svg
              viewBox="0 0 320 240"
              role="img"
              className="block h-auto w-full"
              aria-label="Decision tree leading to Pattern A, C, D, or B"
            >
              <rect className="node-hot" x="14" y="8" width="180" height="30" rx="1" />
              <text className="lb" x="26" y="27">pattern already standard?</text>
              <path className="edge" d="M194,23 L246,23" />
              <text className="lb" x="200" y="18">yes</text>
              <rect className="node" x="246" y="10" width="60" height="26" rx="1" />
              <text className="lb-hot" x="271" y="27">A</text>
              <path className="edge" d="M104,38 L104,70" />
              <text className="lb" x="110" y="58">no</text>
              <rect className="node-hot" x="14" y="70" width="180" height="30" rx="1" />
              <text className="lb" x="26" y="89">similar project exists?</text>
              <path className="edge" d="M194,85 L246,85" />
              <text className="lb" x="200" y="80">yes</text>
              <rect className="node" x="246" y="72" width="60" height="26" rx="1" />
              <text className="lb-hot" x="271" y="89">C</text>
              <path className="edge" d="M104,100 L104,132" />
              <text className="lb" x="110" y="120">no</text>
              <rect className="node-hot" x="14" y="132" width="180" height="30" rx="1" />
              <text className="lb" x="26" y="151">source documents exist?</text>
              <path className="edge" d="M194,147 L246,147" />
              <text className="lb" x="200" y="142">yes</text>
              <rect className="node" x="246" y="134" width="60" height="26" rx="1" />
              <text className="lb-hot" x="271" y="151">D</text>
              <path className="edge" d="M104,162 L104,194" />
              <text className="lb" x="110" y="182">no</text>
              <rect className="node-hot" x="44" y="194" width="120" height="30" rx="1" />
              <text className="lb-hot" x="77" y="213">Pattern B</text>
            </svg>
            <p className="mt-3.5 text-base text-muted">
              Torn between two patterns? That is a sign the task itself is not yet clear, so start
              at B.
            </p>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}

export function Publications() {
  return (
    <section id="publikasi" className="relative border-t border-rule py-16 md:py-28">
      <Divider />

      <Reveal className="mb-9 max-w-[74ch] md:mb-12">
        <Eyebrow no="06">Publications</Eyebrow>
        <h2 className="mb-3.5 text-[clamp(29px,4.2vw,46px)]">Four papers, one in a Q2 journal.</h2>
        <p className="text-lg leading-relaxed text-muted">
          All of them grew out of the same question: what actually happens to an audio signal before
          a model ever touches it.
        </p>
      </Reveal>
      <div className="border-t border-ink">
        {publikasi.map((p, i) => (
          <Reveal key={p.judul} delay={i * 0.05}>
            <div className="grid items-baseline gap-x-5 gap-y-1 border-b border-rule-soft py-4 md:grid-cols-[46px_1fr_220px]">
              <div className="font-mono text-xs text-faint">
                {String(i + 1).padStart(2, '0')}
              </div>
              {/* Judul jadi target klik, bukan kata "lihat" terpisah.
                  Judul adalah yang dibaca dan dicari orang, jadi itu yang
                  paling masuk akal untuk ditekan. Ikon panah menandai bahwa
                  tautannya keluar dari halaman ini. */}
              <div className="font-display text-lg font-medium leading-snug">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-baseline gap-1.5 no-underline transition-colors hover:text-ultra"
                >
                  <span className="underline decoration-rule decoration-1 underline-offset-4 transition-colors group-hover:decoration-ultra">
                    {p.judul}
                  </span>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="shrink-0 translate-y-0.5 text-faint transition-colors group-hover:text-ultra"
                  />
                </a>
              </div>
              <div className="font-mono text-sm">
                <Highlight className="text-ink">{p.catatan}</Highlight>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Footer() {
  const links = [
    { label: 'Email', href: `mailto:${profile.email}` },
    { label: 'GitHub', href: profile.github },
    { label: 'LinkedIn', href: profile.linkedin },
  ]

  return (
    <footer id="kontak" className="border-t border-ink pb-10 pt-14 md:pt-20">
      <Reveal>
        <Eyebrow no="07">What is next</Eyebrow>
        <h2 className="mb-4 text-[clamp(27px,4vw,42px)]">Looking for the next limit.</h2>
        <p className="max-w-[62ch] text-lg leading-relaxed text-muted">
          My long term direction: designing and scaling AI systems that are not merely clever, but
          used, dependable, integrated, and worth something to the organisation running them.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="border border-rule bg-card px-4 py-2.5 font-mono text-xs tracking-wider no-underline transition-colors hover:border-ultra hover:text-ultra"
            >
              {l.label}
            </a>
          ))}
        </div>
      </Reveal>

      <div className="mt-10 flex flex-wrap justify-between gap-2.5 border-t border-rule pt-4 font-mono text-xs tracking-wider text-muted">
        <span>
          {profile.nama} · {profile.lokasi}
        </span>
        <span>React, Tailwind, Motion, anime.js</span>
      </div>
    </footer>
  )
}
