import {
  ArrowUpRight,
  AudioLines,
  Blocks,
  Box,
  ChartColumn,
  Check,
  ClipboardCheck,
  Crosshair,
  FileSearch,
  FileStack,
  Gamepad2,
  Gauge,
  Globe,
  GraduationCap,
  Layers,
  LayoutDashboard,
  ListChecks,
  Mail,
  Map,
  MapPin,
  MessageCircle,
  MessagesSquare,
  Mic,
  PanelRight,
  PanelsTopLeft,
  Repeat,
  Route,
  ScanFace,
  Search,
  Server,
  Share2,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
  Volume2,
  Waypoints,
} from 'lucide-react'
import { capabilities, sideProjects, stack, phases, principles, patterns, publikasi, profile } from '@/data'
import { Card, IconChip } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Eyebrow, SectionHead } from '@/components/SectionHead'
import Carousel from '@/components/Carousel'
import Highlight from '@/components/Highlight'
import Photo from '@/components/Photo'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/lib/utils'

/* Transisi murni CSS, observernya dibagi bersama seluruh halaman
   (lihat hooks/useReveal.js). */
function Reveal({ children, delay = 0, className }) {
  const ref = useReveal(delay)
  return (
    <div ref={ref} className={cn('reveal', className)}>
      {children}
    </div>
  )
}

/* Urutan mengikuti urutan stack di data.js. */
const stackIcons = [Server, Waypoints, Box, Gauge, PanelsTopLeft]

/* Ikon per kemampuan, dicari lewat nama supaya tidak bergantung pada urutan. */
const capabilityIcons = {
  'Agent Harness': Repeat,
  'Human In The Loop': UserCheck,
  'Personalised AI Assistant': MessagesSquare,
  'Voice Assistant': AudioLines,
  'AI Collaborators': Users,
  'RAG And Document Q&A': FileSearch,
  'Talk To Data': ChartColumn,
  'Web And Deep Research': Globe,
  'Artefact Generation': FileStack,
  'Learning Content Generation': GraduationCap,
  'Question Generation And Grading': ListChecks,
  'Adaptive Learning And Insights': TrendingUp,
  'AI Chat Workspace': MessageCircle,
  'Artefact Panel And Editors': PanelRight,
  'Role Based Dashboards': LayoutDashboard,
  'Maps And Command Centre Screens': Map,
  'Learning Games And Activities': Gamepad2,
  'Admin Console And Sharing': Share2,
  'Speech To Text': Mic,
  'Text To Speech': Volume2,
  Vision: ScanFace,
  Guardrails: ShieldCheck,
  'Evaluation And Testing': ClipboardCheck,
}

/* Kemampuan dikelompokkan menurut grup, mengikuti urutan kemunculannya di data. */
const capabilityGroups = [...new Set(capabilities.map((c) => c.grup))].map((grup) => [
  grup,
  capabilities.filter((c) => c.grup === grup),
])

export function Positioning() {
  return (
    <section id="posisi" className="py-16 md:py-24">
      <Reveal>
        <SectionHead no="01" eyebrow="Positioning" title={<>I do not stop when the model <span className="text-grad">returns text</span>.</>}>
          Most system problems hide at the boundaries between parts: between model and service,
          between worker and queue, between what the AI answers and what the person in front of the
          screen actually needed. <Highlight className="text-ink">That is where I work.</Highlight>
        </SectionHead>
      </Reveal>

      <h3 className="text-lg font-semibold">What I have built</h3>
      <p className="mb-8 mt-1 text-[15px] text-muted">
        Hands on, some of it solo and some of it together with my team.
      </p>
      <div className="mb-14 space-y-10">
        {capabilityGroups.map(([grup, items]) => (
          <div key={grup}>
            <h4 className="eyebrow mb-4 flex items-center gap-3 text-ultra">
              {grup}
              <span aria-hidden="true" className="h-px flex-1 bg-rule" />
            </h4>
            {/* Kelompok berisi 2 atau 4 kartu memakai dua kolom, supaya tidak ada
                kartu yang menggantung sendirian di baris terakhir. */}
            <div className={cn('grid gap-4 md:grid-cols-2', ![2, 4].includes(items.length) && 'lg:grid-cols-3')}>
              {items.map((c, i) => (
                <Reveal key={c.nama} delay={(i % 3) * 0.05}>
                  <Card className="flex h-full flex-col p-6">
                    <IconChip icon={capabilityIcons[c.nama] || Layers} />
                    <div className="mt-4 flex flex-1 flex-col">
                      <h5 className="m-0 mb-1.5 font-display text-base font-semibold tracking-[-0.02em]">
                        {c.nama}
                      </h5>
                      <p className="m-0 text-sm leading-relaxed text-muted">{c.isi}</p>
                      <ul className="mb-0 mt-auto list-none space-y-1.5 p-0 pt-4">
                        {c.poin.map((x) => (
                          <li key={x} className="flex items-start gap-2 text-sm font-medium leading-snug text-ink">
                            <Check size={15} aria-hidden="true" className="mt-0.5 shrink-0 text-ultra" />
                            {x}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Nama kemampuan dalam tipe raksasa bergaris luar, bergeser pelan.
          Dekoratif: daftar aslinya sudah terbaca di kartu di atas. */}
      <div aria-hidden="true" className="marquee-mask -mx-5 mb-14 overflow-hidden md:-mx-8">
        <p className="marquee m-0 flex w-max gap-10 whitespace-nowrap py-3 font-display text-[56px] font-semibold leading-[1.2] md:text-[96px]">
          {[...capabilities, ...capabilities].map((c, i) => (
            <span key={i} className={i % 2 ? 'text-outline' : 'text-ultra/15'}>
              {c.nama}
            </span>
          ))}
        </p>
      </div>

      <h3 className="mb-6 text-lg font-semibold">What it runs on</h3>
      <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {stack.map((g, i) => {
          const Icon = stackIcons[i % stackIcons.length]
          return (
          <Reveal key={g.grup} delay={i * 0.05}>
            <div className="rule-grad h-full border-t-2 pt-5">
              <Icon size={24} strokeWidth={1.75} aria-hidden="true" className="text-ultra" />
              <h3 className="mb-3 mt-3 text-[17px] font-semibold">{g.grup}</h3>
              <ul className="m-0 list-none space-y-2 p-0 text-sm leading-snug text-muted">
                {g.items.map((it) => (
                  <li key={it} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-[0.5em] h-1 w-1 shrink-0 rounded-full bg-ultra" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          )
        })}
      </div>
    </section>
  )
}

export function SideProject() {
  return (
    <section id="sampingan" className="py-16 md:py-24">
      <Reveal>
        <SectionHead
          eyebrow="Side projects"
          title={<>Things I build <span className="text-grad">on my own time</span>.</>}
        />
      </Reveal>

      <Reveal>
        <Carousel label="Side projects" slideClassName="w-[92%] lg:w-[88%]">
          {sideProjects.map((p) => (
            <article
              key={p.nama}
              className="glass grid h-full items-center gap-8 overflow-hidden rounded-[28px] p-6 md:p-10 lg:grid-cols-2 lg:gap-10"
            >
              <div>
                <h3 className="text-[clamp(22px,2.6vw,32px)] font-semibold leading-tight">
                  {p.nama}: <span className="text-grad">{p.judul}</span>.
                </h3>
                <p className="mb-0 mt-4 text-base leading-relaxed text-muted">{p.isi}</p>

                <ul className="mb-0 mt-5 list-none space-y-2 p-0">
                  {p.poin.map((x) => (
                    <li key={x} className="flex items-start gap-2.5 text-[15px] font-medium leading-snug text-ink">
                      <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-ultra" />
                      {x}
                    </li>
                  ))}
                </ul>

                <ul className="mb-0 mt-5 flex list-none flex-wrap gap-2 p-0">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full border border-rule px-3 py-1 text-xs font-medium text-muted">
                      {t}
                    </li>
                  ))}
                </ul>

                <div className={cn('flex flex-wrap gap-3', p.links.length > 0 && 'mt-7')}>
                  {p.links.map((l, j) => (
                    <Button key={l.href} asChild variant={j === 0 ? 'solid' : 'outline'} size="lg">
                      <a href={l.href} target="_blank" rel="noreferrer">
                        {l.label}
                        <ArrowUpRight size={j === 0 ? 18 : 16} aria-hidden="true" />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </Button>
                  ))}
                </div>
              </div>

              {/* Screenshot dalam bingkai jendela browser. */}
              <div className="overflow-hidden rounded-2xl border border-rule bg-card shadow-lift">
                <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-rule bg-paper px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rule" />
                  <span className="h-2.5 w-2.5 rounded-full bg-rule" />
                  <span className="h-2.5 w-2.5 rounded-full bg-rule" />
                  <span className="ml-3 truncate font-mono text-xs text-faint">{p.shot.bar}</span>
                </div>
                <Photo
                  id={p.shot.id}
                  alt={p.shot.alt}
                  sizes="(min-width: 1024px) 480px, 90vw"
                  className={cn('block w-full object-top', p.shot.aspect || 'aspect-[16/10]')}
                />
              </div>
            </article>
          ))}
        </Carousel>
      </Reveal>
    </section>
  )
}

function PhaseSlide({ p }) {
  return (
    <article className="glass grid h-full gap-6 rounded-[28px] p-6 md:p-10 lg:grid-cols-[15rem_1fr] lg:gap-10">
      <div>
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center bg-water rounded-2xl font-mono text-lg font-medium text-white">
            {p.no}
          </span>
          <span className="rounded-full bg-ultra-soft px-3 py-1 text-sm font-semibold text-ultra">
            {p.span}
          </span>
        </div>
        <h3 className="mt-5 text-[clamp(22px,2.4vw,28px)]">{p.title}</h3>
        <ul className="mb-0 mt-5 flex list-none flex-wrap gap-1.5 p-0">
          {p.keywords.map((k) => (
            <li key={k} className="rounded-full border border-rule px-2.5 py-1 text-xs font-medium text-muted">
              {k}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col">
        {p.body.map((t) => (
          <p key={t.slice(0, 24)} className="mb-4 mt-0 max-w-[62ch] text-base leading-relaxed text-muted">
            {t}
          </p>
        ))}
        <div
          className={cn(
            'mt-auto rounded-2xl bg-ultra-soft p-5',
            p.limit.open && 'border border-dashed border-ultra/50',
          )}
        >
          <b className="mb-1 block text-xs font-semibold uppercase tracking-[0.12em] text-ultra">
            {p.limit.label}
          </b>
          <span className="text-base text-ink">{p.limit.text}</span>
        </div>
      </div>
    </article>
  )
}

export function Phases() {
  return (
    <section id="evolusi" className="py-16 md:py-24">
      <Reveal>
        <SectionHead
          no="03"
          eyebrow="Technical evolution"
          title={<>Five phases. Each one ended at <span className="text-grad">a limit of its own</span>.</>}
        >
          Read in reverse, from what I am working on now back to the earliest point. What decided
          each move was never the release of a new library, it was the moment the current approach
          stopped being enough.
        </SectionHead>
      </Reveal>

      <Reveal>
        <Carousel label="Five phases of technical evolution" slideClassName="w-[88%] lg:w-[84%]">
          {phases.map((p) => (
            <PhaseSlide key={p.no} p={p} />
          ))}
        </Carousel>
      </Reveal>
    </section>
  )
}

/* Urutan mengikuti urutan principles di data.js. */
const principleIcons = [Layers, Crosshair, Search, Blocks, Route]

export function HowIWork() {
  return (
    <section id="cara-kerja" className="py-16 md:py-24">
      <Reveal>
        <SectionHead
          no="04"
          eyebrow="How I work"
          title={<>Understand deeply, map broadly, decide, then <span className="text-grad">execute fast</span>.</>}
        />
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2">
        {principles.map((p, i) => (
          <Reveal
            key={p.judul}
            delay={i * 0.05}
            // Kartu terakhir di jumlah ganjil membentang penuh, supaya tidak menggantung sendirian.
            className={cn(i === principles.length - 1 && principles.length % 2 === 1 && 'md:col-span-2')}
          >
            <Card className="flex h-full gap-5 p-6 md:p-7">
              <IconChip icon={principleIcons[i % principleIcons.length]} />
              <div>
                <h3 className="mb-2 text-lg font-semibold">{p.judul}</h3>
                <p className="m-0 text-base leading-relaxed text-muted">{p.isi}</p>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="relative isolate mt-4 overflow-hidden rounded-[32px] bg-dalam px-6 pb-44 pt-12 text-white md:px-12 md:py-24">
          <Photo
            id="root"
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="absolute inset-0 -z-20 h-full w-full object-[70%_center]"
          />
          <span aria-hidden="true" className="cta-veil absolute inset-0 -z-10" />
          <p className="m-0 max-w-xl font-display text-[clamp(26px,3.6vw,44px)] font-semibold leading-tight">
            I do not patch symptoms.{' '}
            <span className="text-grad-light block">I dissect the root cause.</span>
          </p>
        </div>
      </Reveal>
    </section>
  )
}

export function AiPatterns() {
  return (
    <section id="ai" className="py-8 md:py-12">
      <div className="ocean-mesh rounded-[32px] px-5 py-14 text-white md:rounded-[44px] md:px-14 md:py-20 xl:-mx-16">
      <Reveal>
        <SectionHead
          tone="dark"
          no="05"
          eyebrow="Working with AI"
          title={<>What decides the outcome is not prompt length, it is <span className="text-grad-light">the pattern you pick</span>.</>}
        >
          Before the first prompt is typed, the question is always the same: which pattern does this
          task belong to? That decision tree runs first, and only then does the instruction follow.
        </SectionHead>
      </Reveal>

      <div className="grid items-start gap-4 lg:grid-cols-[1fr_22rem]">
        <div className="grid gap-3">
          {patterns.map((p, i) => (
            <Reveal key={p.key} delay={i * 0.04}>
              <div className="glass flex flex-col gap-3 rounded-[22px] p-5 text-ink sm:flex-row sm:items-start sm:gap-5">
                <span className="w-fit shrink-0 rounded-full bg-ultra-soft px-3 py-1 font-mono text-xs font-medium text-ultra sm:w-24 sm:text-center">
                  {p.key}
                </span>
                <p className="m-0 text-base leading-relaxed text-muted">
                  <b className="font-semibold text-ink">{p.lead}</b> {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <Card className="p-6 text-ink">
            <svg
              viewBox="0 0 320 240"
              role="img"
              className="block h-auto w-full"
              aria-label="Decision tree leading to Pattern A, C, D, or B"
            >
              <rect className="node-hot" x="14" y="8" width="180" height="30" rx="10" />
              <text className="lb" x="26" y="27">pattern already standard?</text>
              <path className="edge" d="M194,23 L246,23" />
              <text className="lb" x="208" y="18">yes</text>
              <rect className="node" x="246" y="10" width="60" height="26" rx="13" />
              <text className="lb-hot" x="272" y="27">A</text>
              <path className="edge" d="M104,38 L104,70" />
              <text className="lb" x="110" y="58">no</text>
              <rect className="node-hot" x="14" y="70" width="180" height="30" rx="10" />
              <text className="lb" x="26" y="89">similar project exists?</text>
              <path className="edge" d="M194,85 L246,85" />
              <text className="lb" x="208" y="80">yes</text>
              <rect className="node" x="246" y="72" width="60" height="26" rx="13" />
              <text className="lb-hot" x="272" y="89">C</text>
              <path className="edge" d="M104,100 L104,132" />
              <text className="lb" x="110" y="120">no</text>
              <rect className="node-hot" x="14" y="132" width="180" height="30" rx="10" />
              <text className="lb" x="26" y="151">source documents exist?</text>
              <path className="edge" d="M194,147 L246,147" />
              <text className="lb" x="208" y="142">yes</text>
              <rect className="node" x="246" y="134" width="60" height="26" rx="13" />
              <text className="lb-hot" x="272" y="151">D</text>
              <path className="edge" d="M104,162 L104,194" />
              <text className="lb" x="110" y="182">no</text>
              <rect className="node-hot" x="44" y="194" width="120" height="30" rx="15" />
              <text className="lb-hot" x="77" y="213">Pattern B</text>
            </svg>
            <p className="mb-0 mt-4 text-sm leading-relaxed text-muted">
              Torn between two patterns? That is a sign the task itself is not yet clear, so start
              at B.
            </p>
          </Card>
        </Reveal>
      </div>
      </div>
    </section>
  )
}

export function Publications() {
  return (
    <section id="publikasi" className="py-16 md:py-24">
      <Reveal>
        <SectionHead no="06" eyebrow="Publications" title={<>Four papers, <span className="text-grad">one in a Q2 journal</span>.</>}>
          All of them grew out of the same question: what actually happens to an audio signal before
          a model ever touches it.
        </SectionHead>
      </Reveal>

      <Reveal>
        <Card className="p-2 md:p-3">
          <ul className="m-0 list-none p-0">
            {publikasi.map((p, i) => (
              <li key={p.judul}>
                {/* Seluruh baris jadi target klik. Judul adalah yang dibaca dan
                    dicari orang, dan ikon panah menandai tautannya keluar halaman. */}
                <a
                  href={p.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col gap-3 rounded-2xl p-4 no-underline transition-colors duration-200 hover:bg-ultra-soft sm:flex-row sm:items-center sm:gap-5 md:p-5"
                >
                  <span className="font-mono text-xs tabular-nums text-faint">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1 text-base font-semibold leading-snug text-ink transition-colors duration-200 group-hover:text-ultra md:text-lg">
                    {p.judul}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                  <span className="flex items-center gap-3">
                    <Badge tone={i === 0 ? 'accent' : 'neutral'}>{p.catatan}</Badge>
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-faint transition duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ultra"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Card>
      </Reveal>
    </section>
  )
}

export function Footer() {
  const links = [
    { label: 'GitHub', href: profile.github },
    { label: 'LinkedIn', href: profile.linkedin },
  ]

  return (
    <footer id="kontak" className="pb-10 pt-16 md:pt-24">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[36px] bg-dalam px-6 pb-52 pt-14 text-white md:px-12 md:py-28">
          <Photo
            id="cta"
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="absolute inset-0 -z-20 h-full w-full object-[72%_center]"
          />
          <span aria-hidden="true" className="cta-veil absolute inset-0 -z-10" />

          <div className="max-w-xl">
            <Eyebrow no="07" tone="dark">
              What is next
            </Eyebrow>
            <h2 className="text-[clamp(34px,5vw,60px)] font-semibold leading-tight">
              Looking for the <span className="text-grad-light">next limit</span>.
            </h2>
            <p className="mb-0 mt-4 text-base leading-relaxed text-white/90 md:text-[17px]">
              My long term direction: designing and scaling AI systems that are not merely clever,
              but used, dependable, integrated, and worth something to the organisation running
              them.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="border-transparent bg-white text-sky-700 shadow-[0_14px_30px_-12px_rgb(8_47_73/0.7)] hover:-translate-y-0.5 hover:border-transparent hover:text-sky-700"
              >
                <a href={`mailto:${profile.email}`}>
                  <Mail size={18} aria-hidden="true" />
                  Email me
                </a>
              </Button>
              {links.map((l) => (
                <Button
                  key={l.label}
                  asChild
                  size="lg"
                  className="border-white/35 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white"
                >
                  <a href={l.href} target="_blank" rel="noreferrer">
                    {l.label}
                    <ArrowUpRight size={16} aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <div className="rule-grad-soft mt-10 flex flex-wrap items-center justify-between gap-2.5 border-t pt-6 text-sm text-muted">
        <span className="inline-flex items-center gap-1.5">
          <MapPin size={14} aria-hidden="true" />
          {profile.nama} · {profile.lokasi}
        </span>
      </div>
    </footer>
  )
}
