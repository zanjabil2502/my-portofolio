// Knowledge base for the portfolio assistant.
//
// Rules for writing answers:
// 1. Give the number when there is one. "OCR at 400 ms", not "very fast".
// 2. Three sentences maximum per answer. Beyond that, point to a page section.
// 3. Confident in tone without overselling. No em dash.

export const greeting =
  'Hi, glad you stopped by. I am here to walk you through Zanjabila work, from real time speech pipelines to AI systems that run with no internet at all. Pick one of the prompts below, or ask whatever you are curious about.'

/**
 * Responses for questions outside what is recognised.
 *
 * Several variants exist so the conversation does not hit the same wall twice.
 * The tone is regretful without over apologising, and it always offers a way
 * forward rather than stopping at the refusal.
 */
const generalFallbacks = [
  'Hmm, that one I cannot answer with any confidence. There are a few things below I can go much deeper on though.',
  'I do not have an answer for that one. Try one of the options below, or reach Zanjabila directly by email.',
  'That seems to fall outside what I know. Perhaps one of these is closer to what you are after?',
]

const shortFallback =
  'Could you give me a little more? One or two words is still too broad for me. Or just pick one of the options below, that is faster.'

const longFallback =
  'Interesting question, but nothing on my side quite matches it. For something that specific, Zanjabila is the right person to ask. In the meantime, here are a few topics I can help with.'

export function pickFallback(text = '') {
  const words = text.trim().split(/\s+/).filter(Boolean).length
  if (words > 0 && words <= 2) return shortFallback
  if (words >= 18) return longFallback
  return generalFallbacks[Math.floor(Math.random() * generalFallbacks.length)]
}

export const intents = [
  {
    id: 'siapa',
    section: { id: '#posisi', label: 'Positioning' },
    chip: 'Who is Zanjabila?',
    patterns: ['who is', 'profile', 'about him', 'background', 'introduce'],
    strong: ['who is', 'profile', 'background'],
    answer:
      'Lead AI Engineer at Ajari Technologies, with five years of experience building AI systems end to end. His background is Engineering Physics at ITS rather than computer science, so his approach always starts with understanding the data before choosing a model.',
    followups: ['fokus', 'pengalaman', 'kontak'],
  },
  {
    id: 'fokus',
    section: { id: '#evolusi', label: 'Technical evolution' },
    chip: 'What is he focused on now?',
    patterns: ['focus', 'currently', 'right now', 'working on', 'these days', 'latest'],
    strong: ['focus', 'working on', 'currently'],
    answer:
      'AI Product, with an emphasis on harness agents built on the DeepAgent Library. Two things are in progress: artefacts users can operate directly, and on the fly indexing from table of contents through to content.',
    followups: ['evolusi', 'stack', 'karya'],
  },
  {
    id: 'pengalaman',
    section: { id: '#evolusi', label: 'Technical evolution' },
    chip: 'How much experience does he have?',
    patterns: ['experience', 'how long', 'years', 'career', 'seniority', 'started'],
    strong: ['experience', 'career', 'seniority'],
    answer:
      'Five professional years, beginning September 2022 at PT Bahasa Kita, then Ajari Technologies from March 2024 and Lead AI Engineer since January 2025. Counting from university research, the trail starts in 2018.',
    followups: ['siapa', 'evolusi', 'publikasi'],
  },
  {
    id: 'stack',
    section: { id: '#posisi', label: 'Positioning and stack' },
    chip: 'What stack does he use?',
    patterns: [
      'stack',
      'technology',
      'tooling',
      'tools',
      'tech',
      'framework',
      'library',
      'redis',
      'kubernetes',
      'mongodb',
    ],
    strong: ['redis', 'kubernetes', 'mongodb', 'stack'],
    answer:
      'On the AI side: harness agents, workflow graphs, MCP, vLLM for local models, plus Whisper and its derivatives. On the systems side: Redis Streams, MongoDB, Kubernetes, deployment on premise through to air gapped. On the product side: React, Next.js, Tailwind, Socket.IO.',
    followups: ['performa', 'karya', 'fokus'],
  },
  {
    id: 'performa',
    section: { id: '#posisi', label: 'Positioning and stack' },
    chip: 'Any performance optimisation examples?',
    patterns: ['performance', 'optimis', 'optimiz', 'latency', 'ocr', 'throughput', 'scaling'],
    strong: ['ocr', 'latency', 'throughput', 'performance'],
    answer:
      'OCR was driven down to 400 ms per page by splitting indexing according to the nature of the load, CPU bound separated from IO bound. Autoscaling reads the Redis Streams queue backlog rather than guessing from CPU. On Whisper, moving to a C based engine cut Python overhead significantly.',
    followups: ['stack', 'karya', 'cara-kerja'],
  },
  {
    id: 'karya',
    section: { id: '#karya', label: 'the work catalog' },
    chip: 'What was the most demanding project?',
    patterns: ['project', 'challenging', 'hardest', 'portfolio', 'best work', 'has he built'],
    strong: ['project', 'challenging', 'hardest', 'portfolio'],
    answer:
      'Two stand out. The Ministry of Defense assistant that had to run air gapped with no internet connection at all, and the Azerbaijan Ministry platform that required parsing the entire national textbook corpus and then serving three distinct personas within three months.',
    followups: ['pemerintah', 'internasional', 'cepat'],
  },
  {
    id: 'pemerintah',
    section: { id: '#karya', label: 'the work catalog' },
    chip: 'Any public sector experience?',
    patterns: [
      'government',
      'ministry',
      'public sector',
      'bappenas',
      'kemenhan',
      'probolinggo',
      'bpbd',
      'defense',
    ],
    strong: ['bappenas', 'kemenhan', 'probolinggo', 'bpbd', 'government'],
    answer:
      'The Ministry of Defense for the air gapped assistant, Bappenas for meeting minutes with speaker recognition, Kabupaten Probolinggo for regional data analysis, and BPBD DKI Jakarta for flood risk mapping.',
    followups: ['karya', 'internasional', 'stack'],
  },
  {
    id: 'internasional',
    section: { id: '#karya', label: 'the work catalog' },
    chip: 'Has he worked across borders?',
    patterns: [
      'international',
      'abroad',
      'overseas',
      'azerbaijan',
      'kazakhstan',
      'uae',
      'gitex',
      'cross border',
    ],
    strong: ['azerbaijan', 'kazakhstan', 'uae', 'gitex', 'international'],
    answer:
      'The Azerbaijan Ministry of Science and Education across three months of delivery three time zones apart, a Kazakhstan client through a multimodal demo finished in four hours, a UAE client for wake word speech to speech, and a showcase at GITEX 2025.',
    followups: ['cepat', 'karya', 'kontak'],
  },
  {
    id: 'cepat',
    section: { id: '#karya', label: 'the work catalog' },
    chip: 'How fast does he deliver?',
    patterns: ['how fast', 'deliver', 'sprint', 'deadline', 'turnaround', 'how quickly', 'ship'],
    // 'how fast' deliberately carries no bonus. It is a generic phrase, and giving
    // it one lets "how fast is the ocr" outrank a genuinely specific term.
    strong: ['deliver', 'turnaround', 'how quickly'],
    answer:
      'The Kazakhstan multimodal demo took four hours. The mining compliance prototype, three days. LearnXpert Garuda and Military, four days each end to end. The NISA proof of concept, one week. That speed comes from mapping the angles up front, not from cutting stages.',
    followups: ['cara-kerja', 'karya', 'ai'],
  },
  {
    id: 'evolusi',
    section: { id: '#evolusi', label: 'Technical evolution' },
    chip: 'Why move from ReAct to a harness?',
    patterns: ['evolution', 'react', 'harness', 'graph', 'phase', 'why move', 'agent', 'deepagent'],
    strong: ['react', 'harness', 'graph', 'deepagent'],
    answer:
      'ReAct was hard to trace and could not run in parallel, so the move was to workflow graph agents with explicit flow, able to run guardrails, intent, and metadata together. Graphs then hit deterministic flow, since every use case demanded its own path, which is why the work now sits on a harness agent built on the DeepAgent Library.',
    followups: ['fokus', 'stack', 'cara-kerja'],
  },
  {
    id: 'cara-kerja',
    section: { id: '#cara-kerja', label: 'How I work' },
    chip: 'How does he approach a problem?',
    patterns: ['how does he work', 'method', 'process', 'problem solving', 'approach', 'philosophy'],
    strong: ['how does he work', 'problem solving', 'method', 'approach'],
    answer:
      'He maps five angles before touching code: technical feasibility, short term against long term, process flow, integration needs, and user experience. When a problem shows up, the root gets dissected rather than the symptom. Slow Whisper means opening the codebase, not adding servers.',
    followups: ['ai', 'cepat', 'evolusi'],
  },
  {
    id: 'ai',
    section: { id: '#ai', label: 'Working with AI' },
    chip: 'How does he use AI himself?',
    patterns: ['ai', 'claude', 'llm', 'prompt', 'pattern', 'copilot', 'assisted'],
    strong: ['ai', 'llm', 'claude', 'prompt', 'copilot'],
    answer:
      'Before typing the first prompt, he settles the pattern: iterate fast, brainstorm first, follow a reference project, study the documents, or write the specification up front. When two patterns feel equally plausible, that is a sign the task itself is unclear, so he starts with brainstorming.',
    followups: ['cara-kerja', 'cepat', 'karya'],
  },
  {
    id: 'publikasi',
    section: { id: '#publikasi', label: 'Publications' },
    chip: 'Are there scientific publications?',
    patterns: ['publication', 'paper', 'journal', 'research', 'academic', 'q2', 'pimnas', 'icml'],
    strong: ['q2', 'pimnas', 'icml', 'journal', 'publication'],
    answer:
      'Four papers, one in a Q2 journal on cross dataset transfer learning for COVID 19. Beyond that, sixth place at ICML ExVo 2022, and gold for presentation plus bronze for poster at PIMNAS 34.',
    followups: ['pengalaman', 'siapa', 'karya'],
  },
  {
    id: 'kontak',
    section: { id: '#kontak', label: 'Contact' },
    chip: 'How do I get in touch?',
    patterns: ['contact', 'reach him', 'email', 'linkedin', 'github', 'hire', 'recruit', 'in touch'],
    strong: ['email', 'linkedin', 'github', 'contact'],
    answer:
      'Email zanjabilaabil@gmail.com, or use the LinkedIn and GitHub links at the bottom of the page. He is based in Tebet, South Jakarta.',
    followups: ['siapa', 'fokus', 'karya'],
  },

  /* Below are conversational fillers rather than portfolio material.
     hidden marks an entry that never appears as a suggestion chip but is still
     matched, so greetings and small talk do not fall through to the fallback. */
  {
    id: 'sapa',
    hidden: true,
    chip: 'Hello',
    patterns: ['hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'greetings'],
    strong: ['hello', 'hey', 'greetings'],
    answer:
      'Hello to you too, good to hear from you. Is there a particular part you want to explore, or shall I show you what people ask about most?',
    followups: ['siapa', 'karya', 'fokus'],
  },
  {
    id: 'terima-kasih',
    hidden: true,
    chip: 'Thank you',
    patterns: ['thank you', 'thanks', 'appreciate', 'cheers'],
    strong: ['thank you', 'thanks', 'appreciate'],
    answer:
      'You are very welcome, glad it helped. If there is anything you want to dig into further, I am still here.',
    followups: ['karya', 'kontak', 'cara-kerja'],
  },
  {
    id: 'siapa-kamu',
    hidden: true,
    chip: 'Who are you?',
    patterns: ['who are you', 'what are you', 'are you a bot', 'what is this'],
    strong: ['who are you', 'what are you', 'are you a bot'],
    answer:
      'I am a small guide inside this portfolio. My job is a single one: helping you find the relevant part without scrolling through 69 works one at a time.',
    followups: ['siapa', 'karya', 'cara-kerja'],
  },
  {
    id: 'bantuan',
    hidden: true,
    chip: 'What can you help with?',
    patterns: ['what can you do', 'help', 'options', 'topics', 'menu'],
    strong: ['what can you do', 'help', 'topics'],
    answer:
      'I can talk about his work, how he approaches problems, the stack he uses, his track record, his scientific publications, and how to get in touch. Where would you like to start?',
    followups: ['karya', 'stack', 'kontak'],
  },
]

/** Chips shown on first load. The most frequently asked come first. */
export const starters = ['siapa', 'fokus', 'karya', 'cepat', 'kontak']

/**
 * Simple matching: count how many patterns appear inside the text.
 * Longer patterns carry more weight so that "how does he work" is not beaten
 * by "work" happening to appear in some other sentence.
 */
/**
 * Short patterns must match as whole words.
 * Without this the pattern 'ai' would also match inside said, plain, and again,
 * so any question at all risks being pulled into the wrong intent.
 */
function hit(q, p) {
  return p.length <= 3 ? q.includes(` ${p} `) : q.includes(p)
}

export function matchIntent(text) {
  const q = ` ${text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ')} `
  let best = null
  let bestScore = 0

  for (const intent of intents) {
    let score = 0
    const strong = intent.strong || []
    for (const p of intent.patterns) {
      // Flat bonus for technical terms. Without it a long generic phrase like
      // "how long" beats a short keyword like "ocr", even though length is no
      // measure of specificity.
      if (hit(q, p)) score += p.length + (strong.includes(p) ? 12 : 0)
    }
    if (score > bestScore) {
      bestScore = score
      best = intent
    }
  }
  return bestScore > 0 ? best : null
}

export const byId = (id) => intents.find((i) => i.id === id)
