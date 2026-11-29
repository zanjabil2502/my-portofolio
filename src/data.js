// Source: .docs/content/*.md and ZANJABILA-resume.pdf
//
// Writing rules for this file:
// 1. Titles use Title Case and name the SYSTEM that was built, not the activity.
//    "Distributed Transcription Worker", not "built a transcription worker service".
// 2. Descriptions explain technical decisions and the reasoning behind them,
//    they do not list technologies.
// 3. Reverse order: newest first, then backwards.
// 4. No em dash.

export const profile = {
  nama: 'Zanjabila',
  peran: 'Lead AI Engineer',
  perusahaan: 'Ajari Technologies',
  email: 'zanjabilaabil@gmail.com',
  telepon: '0822 4509 5866',
  lokasi: 'Tebet, South Jakarta',
  github: 'https://github.com/zanjabil2502',
  linkedin: 'https://linkedin.com/in/zanjabila/',
  kampus: 'Institut Teknologi Sepuluh Nopember',
  jurusan: 'Engineering Physics',
  ipk: '3.62 of 4.00',
  kuliah: 'August 2018 to August 2022',
  pengalaman: '5 years',
}

// Strengths shown in the hero. bukti is a fact already recorded in eras below,
// so each claim can be traced to a work in the catalog.
export const strengths = [
  {
    judul: 'Fast Delivery',
    isi: 'Working prototypes reach the client in days, with frontend and AI service built in a single pass.',
    bukti: 'Multimodal demo delivered in 4 hours',
  },
  {
    judul: 'End To End Ownership',
    isi: 'Interface, AI service, workers, and infrastructure held by one person, so nothing is lost at the seams.',
    bukti: 'Seven product pages owned single handedly',
  },
  {
    judul: 'Product Minded',
    isi: 'Feature ideas, user journeys, process flows, and first mockups come before the system design, not after.',
    bukti: 'Three months embedded in the product team',
  },
  {
    judul: 'Team Leadership',
    isi: 'Leading the AI team since January 2025, across divisions, vendors, and three time zones.',
    bukti: 'Best Division Award, Town Hall 2026',
  },
]

// Side projects, built independently. Public, so they are named.
export const sideProjects = [
  {
    nama: 'Rumbel',
    judul: 'A management system for tutoring centres',
    isi: 'A side project I build and sell on my own: a landing page plus a management app for tutoring centres. An owner can open the demo, sign in as admin, tutor, or parent, and picture their own business inside it.',
    poin: [
      'Students, tutors, study groups, and schedules in one place',
      'Attendance and progress reports that parents can follow',
      'Tuition invoices, a cash book, and tutor payroll',
      'Report cards, invoices, and payslips as PDF',
    ],
    tags: ['White label from one config file', 'Four visual themes', 'Cloudflare Workers and D1', 'Demo resets every night'],
    links: [
      { label: 'Open the live demo', href: 'https://app.rumbel.web.id' },
      { label: 'See the landing page', href: 'https://rumbel.web.id' },
    ],
    shot: {
      id: 'rumbel',
      bar: 'app.rumbel.web.id',
      alt: 'Admin dashboard of the tutoring centre app: active students, tutors, study groups, tuition collected, weekly sessions, and attendance per group',
    },
  },
  {
    nama: 'Claude Code Course',
    judul: 'A reference course on working with an AI coding agent',
    isi: 'A public course I wrote on Claude Code, built as a reference to come back to instead of slides used once. Most of it is backed by evidence from real use, such as team usage data and plugin audits, with a way to verify each figure yourself.',
    poin: [
      'Thirteen chapters in four parts, about 95 minutes of reading',
      'From core concepts to cost, prompt patterns, and plugin audits',
      'Reading paths for beginners, regular users, and setup clean ups',
      'Quick summary, course map, and glossary',
    ],
    tags: ['English and Indonesian', 'Light and dark theme', 'Progress saved in the browser', 'Hosted on GitHub Pages'],
    links: [{ label: 'Open the course', href: 'https://zanjabil2502.github.io/claude-code-course/' }],
    shot: {
      id: 'course',
      bar: 'zanjabil2502.github.io/claude-code-course',
      alt: 'Home page of the Claude Code Course: title, reading statistics, progress bar, and the chapter list grouped into parts',
    },
  },
  {
    nama: 'AI-Workspace',
    judul: 'Documents and slides written and edited with an AI agent',
    isi: 'A side project: a document editor and a slide editor that run in the browser, with an AI agent that writes and edits from your own files. A personal drive indexes those files so the agent can read and cite them, and several people can work on the same file live.',
    poin: [
      'Word and PowerPoint style editors running in the browser',
      'An agent that plans, researches, writes, and reviews',
      'A drive that indexes files for search and citations',
      'Live collaboration, discussion, and version history',
    ],
    tags: ['Editor engines in WebAssembly', 'Accounts, organisations, and roles', 'Exports to Word, PDF, and more', 'Not public yet'],
    links: [],
    shot: {
      id: 'workspace',
      bar: 'AI-Workspace · document editor',
      aspect: 'aspect-[16/9]',
      alt: 'Document editor with a page thumbnail on the left, a report with a heading, bullet list, table, and figure in the centre, and a design panel on the right',
    },
  },
]

export const publikasi = [
  {
    judul: 'Cross Dataset COVID 19 Transfer Learning With Data Augmentation',
    catatan: 'Q2 journal',
    url: 'https://link.springer.com/article/10.1007/s41870-025-02433-z',
  },
  {
    judul: 'Jointly Predicting Emotion, Age, And Country Using Pre Trained Acoustic Embedding',
    catatan: 'Faculty research',
    url: 'https://ieeexplore.ieee.org/document/10085991',
  },
  {
    judul: 'Evaluation Of Automatic Single Cough Segmentation',
    catatan: 'Contributor',
    url: 'https://www.scilit.com/publications/94d44266536f210c4cf20873cf74a975',
  },
  {
    judul: 'Comparing Hysteresis Comparator And RMS Threshold Methods For Automatic Single Cough Segmentations',
    catatan: 'Contributor',
    url: 'https://www.scilit.com/publications/0f088dceb34c2d1e41104e3d4f2e3639',
  },
]

// Capabilities, AI and frontend, as found in the assistant codebases, the
// feature recap of the shared AI services, and the frontend apps. Some were built solo, some with the team.
// Worded for a general reader: accurate to what was built, without internal
// jargon and without product, project, or client names. grup orders the page.
export const capabilities = [
  {
    grup: 'Assistants And Agents',
    nama: 'Agent Harness',
    isi: 'The system around the AI agent that keeps its work structured and reliable. Big tasks are split across specialist sub agents, each with its own skills, while the main agent stays in charge of the conversation.',
    poin: ['Specialist sub agents for documents, sheets, and slides', 'Reusable skills for tables, charts, and diagrams', 'Live streamed answers that can be stopped midway'],
  },
  {
    grup: 'Assistants And Agents',
    nama: 'Human In The Loop',
    isi: 'The AI stops and asks before doing costly work instead of guessing. It asks only for what is missing, waits for the answer, then continues from the same point.',
    poin: ['Clarifying questions with ready made choices', 'Outline approval before writing starts', 'Paused work that survives a restart'],
  },
  {
    grup: 'Assistants And Agents',
    nama: 'Personalised AI Assistant',
    isi: 'An assistant that adapts to each person. It understands who you are from a single sentence, then adjusts its menu, tone, and depth to your role and language.',
    poin: ['Profile from one introduction sentence', 'Five roles, from student to government', 'Text, voice, and images in one session'],
  },
  {
    grup: 'Assistants And Agents',
    nama: 'Voice Assistant',
    isi: 'A real time voice assistant you talk to and that talks back. Behind one voice, it hands each request to the right specialist agent.',
    poin: ['Speech to speech in dozens of languages', 'Specialists for maps, translation, and meeting minutes', 'Places a phone call to make a reservation'],
  },
  {
    grup: 'Assistants And Agents',
    nama: 'AI Collaborators',
    isi: 'Expert AI personas, such as a finance lead or a marketing lead, that join a group discussion. They give opinions, score ideas, draft plans, and ask each other when a question is outside their field.',
    poin: ['Up to four experts in one room', 'Evaluation cards and action plans', 'Discussion recaps and catch up summaries'],
  },
  {
    grup: 'Knowledge And Data',
    nama: 'RAG And Document Q&A',
    isi: 'Upload files and ask questions about them. Every answer shows the page it came from, and the source can be opened right at that page.',
    poin: ['Personal drive with folders', 'Search within one file, a folder, or everything', 'Answers with page citations'],
  },
  {
    grup: 'Knowledge And Data',
    nama: 'Talk To Data',
    isi: 'Ask about data in everyday language and get the answer as a chart, table, or map. The AI chooses the visual that fits, and every number it states is checked against the data.',
    poin: ['Charts, tables, KPIs, heatmaps, and maps', 'Numbers verified against the source data', 'Analytics per role: class, school, and region'],
  },
  {
    grup: 'Knowledge And Data',
    nama: 'Web And Deep Research',
    isi: 'Answers backed by sources from the web, academic papers, and private documents. For harder questions the AI runs a longer research pass and shows where each claim came from.',
    poin: ['Web and academic paper search', 'Deep research with cited sources', 'Response modes from quick answers to guided learning'],
  },
  {
    grup: 'Content Generation',
    nama: 'Artefact Generation',
    isi: 'Requests become real files, not just text in a chat. The AI plans an outline, writes each part, reviews it, then delivers a file that can be downloaded and edited.',
    poin: ['Word, Excel, PowerPoint, and PDF files', 'Spreadsheets with working formulas', 'Editing documents and slides with AI in the browser'],
  },
  {
    grup: 'Content Generation',
    nama: 'Learning Content Generation',
    isi: "Teaching material created from a short request or from the teacher's own book. Missing details are asked back as a form, then the material is built and ready to download.",
    poin: ['Lesson slides with teacher notes', 'Practice worksheets and playable activities', 'Courses and microlearning modules'],
  },
  {
    grup: 'Content Generation',
    nama: 'Question Generation And Grading',
    isi: 'Questions written from the source material, not from general knowledge, each with an answer key and explanation. Answers are then graded automatically, including essays.',
    poin: ['Seven question types', 'Difficulty levels mapped to Bloom taxonomy', 'Essay grading with a rubric'],
  },
  {
    grup: 'Content Generation',
    nama: 'Adaptive Learning And Insights',
    isi: 'Learning that adjusts to the learner. A daily study path is built per learner type, and results are turned into insights for both the trainer and the learner.',
    poin: ['Study paths for fast and slow learners', 'Guides adapted for eight special needs profiles', 'Class and personal insights from quizzes and sessions'],
  },
  {
    grup: 'Speech And Vision',
    nama: 'Speech To Text',
    isi: 'Turns speech into text while the person is still talking. In meetings it also recognises who is speaking and writes the minutes afterwards.',
    poin: ['Live text that settles into a final transcript', 'Speaker recognition with voice prints', 'Automatic meeting minutes and keywords'],
  },
  {
    grup: 'Speech And Vision',
    nama: 'Text To Speech',
    isi: 'Turns text into natural speech in a chosen voice. A new voice can be cloned from a single sample recording.',
    poin: ['Voice cloning from one sample', 'Audio streamed while it is generated', 'Language choice per request'],
  },
  {
    grup: 'Speech And Vision',
    nama: 'Vision',
    isi: 'Understands faces and images from a camera or a photo. Used to recognise people, measure attention during a session, and answer questions about a picture.',
    poin: ['Face registration and recognition', 'Focus and emotion scoring from camera', 'Questions about an image in chat'],
  },
  {
    grup: 'Frontend And Product Experience',
    nama: 'AI Chat Workspace',
    isi: 'A full chat workspace for an AI assistant, where answers arrive word by word and can be stopped at any time. Charts, tables, diagrams, and formulas appear as real visuals inside the answer.',
    poin: ['Streaming answers with a stop button', 'Slash commands, mentions, and a command palette', 'Response modes and prompt templates'],
  },
  {
    grup: 'Frontend And Product Experience',
    nama: 'Artefact Panel And Editors',
    isi: 'Generated files open in a side panel instead of disappearing into the chat. People can preview, edit, keep versions, and export without leaving the conversation.',
    poin: ['Preview with version history', 'Built in quiz and slide editors', 'Export, print, and save to a personal drive'],
  },
  {
    grup: 'Frontend And Product Experience',
    nama: 'Role Based Dashboards',
    isi: 'One dashboard that changes with the person looking at it. Each role sees its own cards, priorities, and alerts, and can drill from a summary down to the detail.',
    poin: ['Views per role with access control', 'Drill down panels and a metric explorer', 'Audit trail of who viewed what'],
  },
  {
    grup: 'Frontend And Product Experience',
    nama: 'Maps And Command Centre Screens',
    isi: 'Data shown where it happens. A full screen map becomes the canvas, with live panels, a news ticker, and a briefing a leader can export as a report.',
    poin: ['Interactive regional maps', 'Executive briefing with PDF export', 'Knowledge graph of how data connects'],
  },
  {
    grup: 'Frontend And Product Experience',
    nama: 'Learning Games And Activities',
    isi: 'One topic turned into many ways to learn. Children pick the format that suits them, from a mind map to a crossword, and get instant feedback.',
    poin: ['Fifteen learning modes', 'Spoken and drawn answers graded by AI', 'Printable worksheets for teachers'],
  },
  {
    grup: 'Frontend And Product Experience',
    nama: 'Admin Console And Sharing',
    isi: 'The management side of an assistant: who can use it, how it is used, and how a conversation is shared with others.',
    poin: ['User management and usage dashboard', 'Public chat and shareable conversation links', 'Answers with clickable citations'],
  },
  {
    grup: 'Quality And Safety',
    nama: 'Guardrails',
    isi: 'Checks that keep the AI safe, accurate, and on topic. Questions are screened before the AI works on them, and answers are screened again before anyone sees them.',
    poin: ['Blocks manipulation attempts', 'Each person sees only their own data', 'Answers stay in the language of the user'],
  },
  {
    grup: 'Quality And Safety',
    nama: 'Evaluation And Testing',
    isi: 'Quality is measured, not assumed. A fixed set of real questions is replayed after every change to check the answer, the steps taken, and the tools used.',
    poin: ['Test cases replayed on every change', 'Full journeys tested end to end', 'Every conversation traced for review'],
  },
]

export const stack = [
  {
    grup: 'AI Systems',
    items: [
      'AI services and backend',
      'Upload and indexing services',
      'Redis Streams, MongoDB',
      'Kubernetes, on premise',
      'Autoscaling on queue backlog',
    ],
  },
  {
    grup: 'Agentic',
    items: [
      'ReAct and function tool calling',
      'Workflow graph agents',
      'Harness agents with loops',
      'Human in the loop',
      'MCP, skills, personas, artefacts',
    ],
  },
  {
    grup: 'Models',
    items: [
      'OpenAI, Claude, Gemini',
      'Llama, Qwen, Deepseek, SeaLLM',
      'vLLM for local serving',
      'Whisper, Google Speech Streaming',
      'ElevenLabs, PlayHT, Coqui',
    ],
  },
  {
    grup: 'Performance',
    items: [
      'Separating CPU, GPU, and IO bound work',
      'CPU throttling and time slices',
      'GPU sizing and MIG',
      'OCR at 400 ms per page',
      'Stress testing and benchmarks',
    ],
  },
  {
    grup: 'Product',
    items: [
      'Feature ideas and product scoping',
      'User journeys and process flows',
      'Mockups and design systems, Figma Make',
      'UI and UX journey review',
      'React, Next.js, streaming UI',
    ],
  },
]

// Actual steps inside the harness loop. Used for the trace strip in the hero.
export const traceSteps = [
  'plan',
  'route',
  'guardrail ‖ intent ‖ metadata',
  'tool: index',
  'observe',
  'human?',
  'artefact',
]

export const patterns = [
  {
    key: 'Pattern A',
    lead: 'Vague, fast iteration.',
    body: 'For services or backends whose shape I already know well. Short prompt, corrections along the way.',
  },
  {
    key: 'Pattern B',
    lead: 'Brainstorm first.',
    body: 'For architectural decisions and trade-offs I have not finished thinking through on my own.',
  },
  {
    key: 'Pattern C',
    lead: 'Reference project.',
    body: 'For work derived from an existing system, where the patterns are there to be inherited.',
  },
  {
    key: 'Pattern D',
    lead: 'Study the documents.',
    body: 'For work that hinges on brand guidelines, API specifications, or external research.',
  },
  {
    key: 'Pattern E.1',
    lead: 'Specification up front.',
    body: 'For high risk work where the direction is already settled before the first prompt.',
  },
]

export const principles = [
  {
    judul: 'Multiple Viewpoints Before Execution',
    isi: 'Before touching code I map five angles at once: technical feasibility, short term against long term, process flow, integration needs, and user experience. How the work gets delivered is decided here, not halfway through.',
  },
  {
    judul: 'Root Cause, Not Symptom',
    isi: 'Slow Whisper means opening up the codebase, not adding servers. A stalling Kubernetes cluster means dissecting CPU throttling, not adding nodes. RAG missing the mark means fixing extraction, not tuning the model.',
  },
  {
    judul: 'Curiosity That Is Never Deferred',
    isi: 'When I wonder how something works I chase it down then and there, not when I finally need it. Plenty of architectural calls I can now make in minutes trace back to an idle question asked months earlier.',
  },
  {
    judul: 'End To End Ownership',
    isi: 'Within a single project I move between roles: interface design, frontend, AI services, worker architecture, and hardware integration research. Not out of a wish to hold everything, but because the seams between the parts are where system failures usually hide.',
  },
  {
    judul: 'The Journey Decides The Architecture',
    isi: 'I work from the product side, not only downstream of it: proposing features, drawing the process flow, building the first mockups, and reviewing the UI and UX journey down to how immersive the interface feels in use. The system is then shaped around that journey, not the other way round. In speech to speech the pause a user can feel is the product itself, so session handling and streaming were designed around it.',
  },
]

export const phases = [
  {
    no: '05',
    span: '2026, current',
    short: { tahun: '2026', label: 'Harness and artefacts' },
    keywords: [
      'Harness agent',
      'DeepAgent Library',
      'Human in the loop',
      'MCP',
      'Artefact',
      'Kubernetes',
      'CPU throttling',
      'On the fly indexing',
    ],
    title: 'Harness Agents, Kubernetes, And On The Fly Indexing',
    body: [
      'The harness agent I work with is built on the DeepAgent Library. Human in the loop is part of the design from the start rather than a patch bolted on later: the agent may request extra context or ask for feedback whenever a user request is ambiguous.',
      'At the infrastructure layer, long discussions with the DevOps team led me into how Kubernetes actually behaves: CPU throttling, time slices, and time freeze. What I found changed the way I split services. One worker per service, separated into microservices, proved more efficient than stacking many workers inside a single node.',
    ],
    limit: {
      label: 'In progress',
      text: 'Artefacts users can operate directly, on the fly indexing from table of contents through to content, and the search for the next limit.',
      open: true,
    },
  },
  {
    no: '04',
    span: '2025',
    short: { tahun: '2025', label: 'Parallel workflows' },
    keywords: [
      'Workflow graph agent',
      'Parallel nodes',
      'Guardrails',
      'Intent classifier',
      'Metadata extraction',
      'Tracing',
      'GPU MIG',
      'Multilingual indexing',
    ],
    title: 'Workflow Graph Agents And Parallel Execution',
    body: [
      'This shift arrived only after I understood function tool calling down to its mechanics. The clearer that became, the clearer it was that agent flow is better designed explicitly by the developer than left for the model to guess.',
      'The biggest gain is parallelism. Guardrails, intent classification, and metadata extraction can run together in a single pass instead of in sequence, and processing time drops sharply. The other consequence is just as valuable: the system flow becomes controllable, and every node can be traced when something fails.',
    ],
    limit: {
      label: 'The limit that moved me on',
      text: 'Deterministic flow. Every use case demands its own path to an end node, so each new requirement means building a new path.',
    },
  },
  {
    no: '03',
    span: '2024',
    short: { tahun: '2024', label: 'ReAct agents' },
    keywords: [
      'ReAct',
      'Function tool calling',
      'Multi agent router',
      'Socket.IO',
      'Session handling',
      'Bidirectional streaming',
      'Speech to speech',
    ],
    title: 'ReAct Agents And Event Driven Streaming',
    body: [
      'The move from a model that answers to an agent that acts. I combined ReAct with function tool calling and a multi agent router, holding Maps, Call Reservation through Twilio, Open Knowledge, taxation, translation, and Minutes of Meeting inside one assistant.',
      'Communication was optimised through Socket.IO with session handling and bidirectional streaming. For speech to speech, perceived latency is not a supporting metric, it is the product itself. The moment the pause becomes noticeable, the whole illusion of conversation collapses.',
    ],
    limit: {
      label: 'The limit that moved me on',
      text: 'The flow was hard to predict and hard to trace. When a use case failed, it was unclear where the reasoning went astray, and there was no way to run steps in parallel.',
    },
  },
  {
    no: '02',
    span: '2022 to 2023',
    short: { tahun: '2022', label: 'Services and on premise' },
    keywords: [
      'Threading',
      'Async',
      'Semaphores',
      'Redis',
      'MongoDB',
      'REST API',
      'On premise',
      'Stress testing',
      'Resource monitoring',
    ],
    title: 'Software Engineering And On Premise Systems',
    body: [
      'I closed the distance to software engineering on my own: threading, async, and semaphores learned as concepts rather than syntax. When to reach for which, and on what grounds. From there I built APIs and services that had to stay alive, not run once and exit, with Redis as the queue and MongoDB holding state.',
      'What stayed with me most was working with on premise systems: measuring real performance, finding the resource ceiling, stress testing, and monitoring. This is where my physics background paid off. Software runs on hardware, and hardware has limits that are anything but abstract.',
    ],
    limit: {
      label: 'The limit that moved me on',
      text: 'The system was stable, but its intelligence was still passive. It could transcribe. It could not yet act.',
    },
  },
  {
    no: '01',
    span: '2018 to 2022',
    short: { tahun: '2018', label: 'Signals' },
    keywords: [
      'Signal processing',
      'Segmentation',
      'PANNs',
      '1D-CNN',
      'PCA',
      'LQR',
      'Feature extraction',
    ],
    title: 'Signal Processing And Physics Foundations',
    body: [
      'I came out of Engineering Physics at ITS rather than computer science, so I never had the luxury of treating AI as a black box. What I learned first was what happens to data long before that data ever reaches a neural network.',
      'For my final year project, cough segmentation was done with pure signal processing before any model was involved at all, and it reached 88.19 percent accuracy. The habit of understanding the data first has never left.',
    ],
    limit: {
      label: 'The limit that moved me on',
      text: 'A model that is accurate in a notebook means nothing until it can run as a system.',
    },
  },
]

export const eras = [
  {
    id: '2026',
    label: '2026',
    sub: 'Ajari Technologies and personal projects',
    items: [
      {
        type: 'personal',
        title: 'AI-Workspace, Document And Slide Editor With An Agent',
        desc: 'A document editor and a slide editor that run in the browser on WebAssembly engines, with an AI agent that plans, researches, writes, and reviews from the files in a personal drive. Accounts, organisations, and roles are handled by one identity service, and files can be shared, discussed, and edited together live.',
      },
      {
        type: 'personal',
        title: 'Claude Code Course',
        desc: 'A public reference course on Claude Code in English and Indonesian: thirteen chapters across four parts, from the agentic loop and permission modes to cost, prompt patterns, and plugin audits. The claims are tied to real usage data, and each chapter carries highlights, diagrams, and a reading time for people who skim.',
      },
      {
        type: 'personal',
        title: 'Rumbel, Tutoring Centre Management System',
        ai: 'Claude Code',
        desc: 'A white label management app and landing page for tutoring centres, sold to other owners. Three roles share one system: the admin runs students, groups, tuition, and payroll, tutors record attendance and progress, and parents follow along. Brand and theme change from a single config file, and the public demo reseeds itself every night.',
      },
      {
        type: 'produk',
        title: 'Enterprise AI Assistant Platform',
        ai: 'Claude Code',
        desc: 'A complete system spanning frontend, backend, AI service, upload service, and indexing service. Session security uses one account per device through access token rotation. Indexing is split by the nature of the load, CPU bound separated from IO bound, with Redis Streams as the queue between workers and autoscaling driven by queue backlog.',
        ms: 'OCR at 400 ms per page',
      },
      {
        type: 'personal',
        title: 'NISA Next Gen, Harness Agent Workspace',
        ai: 'Claude Code',
        desc: 'The evolution of NISA into a harness agent workspace with MCP, skills, personas, and artefacts. Tools for education, teachers, and workspace produce worksheets, reports, and interactive modules. Each user has a private Drive that becomes their indexing hub, ready to be queried or referenced through mentions.',
      },
      {
        type: 'personal',
        title: 'MindMap Learning Assistant',
        ai: 'Claude Code',
        desc: 'A user names the topic they want to master and the system assembles a learning map from starting node to destination node. Every node carries material and a quiz, with experience points earned from reading and completing work that unlock the next stage.',
      },
      {
        type: 'personal',
        title: 'AI Learning Gamification Engine',
        ai: 'Claude Code',
        desc: 'An engine that turns lesson material into several interactive game modes automatically, so that children learn through play instead of memorisation.',
      },
      {
        type: 'produk',
        title: 'Regional Governance Intelligence, Probolinggo',
        desc: 'An analytics platform for a regency government that reads regional data through geolocation intelligence, charts, tables, and streaming analysis, surfacing both gaps and progress across areas without opening reports one by one.',
      },
      {
        type: 'poc',
        title: 'Mineral Resource Compliance Intelligence',
        ai: 'Figma Make',
        desc: 'A mining oversight prototype that checks Kalimantan mining sites against environmental impact assessments and protected forest boundaries, while estimating revenue and assessing the economic potential of reserves not yet exploited.',
        ms: 'Delivered in 3 days',
      },
      {
        type: 'lead',
        title: 'UAT Command, Azerbaijan Ministry Rollout',
        desc: 'Led User Acceptance Testing at ministry level. Set the testing strategy, distributed the load across the team, and made fast technical calls so the entire system flow cleared qualification.',
      },
      {
        type: 'lead',
        title: 'Best Division Award, Town Hall 2026',
        desc: 'The AI team I lead was named best division in the company for consistency of execution and the impact delivered.',
      },
    ],
  },
  {
    id: '2025',
    label: '2025',
    sub: 'Ajari Technologies, Lead AI Engineer since January',
    items: [
      {
        type: 'poc',
        title: 'LearnXpert Military, Readiness Simulation Platform',
        ai: 'Figma Make',
        desc: 'A defense platform with a military themed design system and a mapping intelligence module that simulates cadet readiness against disaster conditions, then recommends deployment locations based on each profile and its readiness.',
        ms: '4 days end to end',
      },
      {
        type: 'poc',
        title: 'LearnXpert Garuda, National Education Platform',
        ai: 'Figma Make',
        desc: 'A national scale education platform serving four roles at once: students, teachers, parents, and government. It includes a talent map and policy recommendations, with scenarios and personas deliberately grounded in an Indonesian context.',
        ms: '4 days end to end',
      },
      {
        type: 'produk',
        title: 'LearnXpert LnD Product Architecture',
        ai: 'Figma Make',
        desc: 'Three months embedded in the product team rather than the engineering team alone. Ran research, drew up planning, mapped user journeys and business processes, and built interface prototypes.',
      },
      {
        type: 'produk',
        title: 'NISA V2, Reasoning Pipeline Upgrade',
        desc: 'A full interface overhaul for NISA alongside a strengthened reasoning pipeline, letting the assistant complete multi step tasks that previously broke down midway.',
      },
      {
        type: 'produk',
        title: 'LearnXpert LnD AI Suite, GITEX 2025',
        desc: 'The AI architecture behind onboarding and corporate learning assistant features, prepared as a showcase on the global GITEX technology stage, with team allocation planned so the demo would be ready on time.',
      },
      {
        type: 'service',
        title: 'On Premise GPU Allocation Strategy',
        desc: 'A model placement strategy for client infrastructure: GPU allocation, MIG to partition physical capacity into isolated instances, and resource division across services so none starves another.',
      },
      {
        type: 'lead',
        title: 'Cross Border Delivery, Indonesia To Azerbaijan',
        desc: 'Handed the system over to a ministry team, consolidated with local vendors on integration, and set the working rhythm for a team split across three time zones so it stayed responsive.',
      },
      {
        type: 'produk',
        title: 'AI Automated Scoring Engine',
        desc: 'An engine that grades answers and assignments automatically, wired into the same material index as the assistant so its judgements rest on an authoritative source.',
      },
      {
        type: 'produk',
        title: 'AI Question Generator',
        desc: 'An automatic question generator that composes items from indexed material, so teachers do not have to rewrite a question bank for every chapter.',
      },
      {
        type: 'produk',
        title: 'Tri Persona Education Assistant, Azerbaijan',
        desc: 'One platform with three roles and three distinct personas: student, teacher, and parent. Each has its own feature set on top of the same national textbook index.',
      },
      {
        type: 'service',
        title: 'National Textbook Parsing And Indexing Pipeline',
        desc: 'A pipeline that extracts and indexes the entire Azerbaijani school textbook corpus into a structured knowledge base, ready for the assistant to call with traceable citations.',
      },
      {
        type: 'poc',
        title: 'Multimodal Intelligence Demo, Kazakhstan',
        desc: 'A system that accepts audio, video, or written articles, then produces transcripts, written analysis, anomaly detection, and sentiment. Frontend and AI service were built together in a single pass.',
        ms: 'Delivered in 4 hours',
      },
      {
        type: 'poc',
        title: 'Empathic Education Assistant, Azerbaijan Ministry',
        desc: 'A prototype for the Ministry of Science and Education: an assistant that delivers understanding and foundational material in an empathic register, not merely one that is academically correct.',
      },
      {
        type: 'produk',
        title: 'Adaptive Learning Guideline Engine',
        desc: 'A curriculum personalisation engine covering several categories of learning disability, translating a learner constraint into module sequencing, teaching strategy, and activity recommendations.',
      },
      {
        type: 'produk',
        title: 'Bappenas Meeting Intelligence',
        desc: 'A real time meeting minutes system that pairs transcription with speaker recognition, so every sentence is bound to a name rather than an anonymous label.',
      },
      {
        type: 'lead',
        title: 'AI Team Leadership',
        desc: 'Coordination across the internal AI team, product managers, other divisions, and management. Distributing work, setting technical strategy, allocating people, and mentoring engineers directly.',
      },
    ],
  },
  {
    id: '2024',
    label: '2024',
    sub: 'Ajari Technologies, AI Engineer Staff since March',
    items: [
      {
        type: 'poc',
        title: 'AI Powered Learning Management Demo',
        desc: 'A learning platform prototype with an assistant connected to learner and instructor data, presenting performance analysis and competency mapping for both.',
      },
      {
        type: 'poc',
        title: 'Wake Word Speech To Speech, UAE Client',
        desc: 'An interactive web demo activated by a dedicated wake word, prepared for the Middle Eastern market with a bidirectional voice conversation pipeline.',
      },
      {
        type: 'poc',
        title: 'Flood Risk Spatial Analytics, BPBD Jakarta',
        desc: 'A spatial interface mapping flood prone areas to support disaster response decisions based on how risk is distributed geographically.',
      },
      {
        type: 'poc',
        title: 'Layout Preserving Document Translation',
        desc: 'A document translation system that preserves the original layout. DocLayout handles structural segmentation, OCR extracts text with coordinates, and bounding box adjustment ensures the translated output fits without overlapping.',
      },
      {
        type: 'poc',
        title: 'Conveyor Brick Dimension Vision System',
        desc: 'A computer vision system that measures brick dimensions while the objects move along the production line, with no need to stop the conveyor to take a measurement.',
      },
      {
        type: 'poc',
        title: 'Indonesian Text To Speech Training',
        desc: 'An experimental text to speech training pipeline using an Indonesian audiobook voice dataset, chasing articulation that stays clear across long durations.',
      },
      {
        type: 'poc',
        title: 'Voice Cloning And Conversion Experiment',
        desc: 'An experiment in replicating vocal characteristics from short audio samples, covering both voice cloning and voice conversion.',
      },
      {
        type: 'produk',
        title: 'AI Focus Rate, Engagement Analytics',
        desc: 'A vision based engagement analysis module that measures participant focus throughout a session, used as an indicator of interaction quality.',
      },
      {
        type: 'produk',
        title: 'NISA Context Aware Persona System',
        desc: 'A persona layer that makes the assistant aware of time, location, and the name of the person it is speaking to. Its greeting adapts to morning or evening, its tone is empathic, and all of it works across languages.',
      },
      {
        type: 'produk',
        title: 'NISA Minutes Of Meeting Agent',
        desc: 'An agent that follows a meeting as it happens, composes the minutes, then remains available for questions about what was discussed after the meeting ends.',
      },
      {
        type: 'produk',
        title: 'NISA Translation Agent',
        desc: 'A translation agent that bridges cross language conversation live, inside a voice session already in progress.',
      },
      {
        type: 'produk',
        title: 'NISA Tax Compliance Agent',
        desc: 'An agent that combines a knowledge base of Indonesian tax regulation with calculation simulation, so its answers can be checked against the numbers immediately.',
      },
      {
        type: 'produk',
        title: 'NISA Open Knowledge Agent',
        desc: 'A real time internet search agent, invoked when the internal knowledge of the model no longer suffices or has gone stale.',
      },
      {
        type: 'produk',
        title: 'NISA Call Reservation Agent',
        desc: 'An autonomous agent that genuinely places a phone call to a destination number through Twilio and completes a restaurant table booking on the user behalf.',
      },
      {
        type: 'produk',
        title: 'NISA Maps Navigation Agent',
        desc: 'A spatial agent that takes location questions, recommends places, helps narrow down a choice, then gives directions, all within the voice conversation.',
      },
      {
        type: 'produk',
        title: 'NISA Multi Agent Router',
        desc: 'An intent router that reads a user request and dispatches it to the right agent, built on the ReAct pattern with function tool calling.',
      },
      {
        type: 'poc',
        title: 'NISA, Speech To Speech Multi Agent Assistant',
        desc: 'A multi agent voice assistant prototype, among the first of its kind in Indonesia. I built the web interface and the Socket.IO integration myself.',
        ms: 'Delivered in 1 week',
      },
      {
        type: 'service',
        title: 'Face Verification And Attendance Service',
        desc: 'A biometric attendance service with face verification, tested with JMeter to map throughput ceilings, processing latency, and server resource consumption.',
      },
      {
        type: 'produk',
        title: 'SeeU Realtime Speech Engine',
        desc: 'A real time speech to speech transcription and translation engine. Built on raw WebSocket, then refactored to Socket.IO for reliable reconnection, room management, and event based streaming.',
      },
    ],
  },
  {
    id: 'bk-produk',
    label: 'Dec 2022 to Feb 2024',
    sub: 'PT Bahasa Kita, Production Staff',
    items: [
      {
        type: 'poc',
        title: 'Speech To Speech Over Radio Intercom',
        desc: 'A client project demanding four roles from one person at once: interface designer, frontend engineer, AI engineer, and systems analyst for integration with radio communication hardware.',
      },
      {
        type: 'service',
        title: 'End To End Integration And Maintenance',
        desc: 'Connecting frontend to backend and backend to service workers, then keeping that data path alive through end to end testing and product performance monitoring.',
      },
      {
        type: 'produk',
        title: 'Dikte.in Product Frontend',
        desc: 'Seven product pages owned single handedly: Keycloak integrated authentication, landing page, streaming transcription, upload with diarization, transcript editor, text translation, and text to speech.',
      },
      {
        type: 'service',
        title: 'Speech And Translation API Suite',
        desc: 'Built more than ten API services for speech to text, text translation, and their derivatives, forming the shared foundation across every product.',
      },
      {
        type: 'service',
        title: 'Speaker Diarization Worker',
        desc: 'A dedicated speaker separation worker standing in isolation, ready for the main architecture to consume without disturbing the transcription path.',
      },
      {
        type: 'service',
        title: 'Text Translation Worker',
        desc: 'A separate, isolated text translation worker, so its load never competes with audio processing.',
      },
      {
        type: 'service',
        title: 'Queue Stress Testing And Hardware Benchmark',
        desc: 'Tested the Redis queue until it was free of race conditions, then benchmarked models and services within a single virtual machine to map the concurrent process ceiling on real hardware.',
      },
      {
        type: 'service',
        title: 'Distributed Transcription Worker',
        desc: 'A transcription worker architecture with Redis as the message queue, MongoDB holding state, threading for parallel execution, and semaphores capping concurrent processes so resources are never exhausted.',
      },
    ],
  },
  {
    id: 'bk-rnd',
    label: 'Sep 2022 to Feb 2024',
    sub: 'PT Bahasa Kita, Research And Development Staff',
    items: [
      {
        type: 'service',
        title: 'Whisper Streaming Via Parent Child Model',
        desc: 'An architecture managing context window, audio buffer, and chunk hierarchy that lets a model designed for thirty second blocks work in streaming mode without losing context.',
      },
      {
        type: 'service',
        title: 'Hallucination Suppression Guided By WER',
        desc: 'A rule based filter guided by Word Error Rate to cut word repetition and hallucination, the defining ailment of transformer based transcription models.',
      },
      {
        type: 'service',
        title: 'Rich Closed Captioning With Audio Events',
        desc: 'Adding non speech event labels such as music and ambient sound into the transcript, so the text carries situational context rather than a bare sequence of words.',
      },
      {
        type: 'service',
        title: 'Streaming Speaker Diarization',
        desc: 'Reworked the diarization pipeline from batch processing to chunk based, so speaker recognition runs live instead of waiting for the recording to finish.',
      },
      {
        type: 'service',
        title: 'Code Switching Transcription With Parallel LID',
        desc: 'Running language identification in parallel so accuracy does not collapse when a speaker switches language mid sentence, a routine occurrence in everyday Indonesian conversation.',
      },
      {
        type: 'service',
        title: 'Whisper Inference Acceleration Via C Engine',
        desc: 'Dissected the Whisper codebase to locate the bottleneck, then moved to C and C plus plus based engines such as faster-whisper and CTranslate2 to cut Python overhead along with CPU and GPU consumption.',
      },
    ],
  },
  {
    id: 'kampus',
    label: '2018 to 2022',
    sub: 'ITS, Engineering Physics, research and mentoring',
    items: [
      {
        type: 'riset',
        title: 'ICML ExVo 2022, Multi Task Sub Challenge',
        desc: 'Took part in the Expressive Vocalization workshop and competition at ICML, working the multi task sub challenge on expressive vocalisation signals.',
        ms: 'Ranked 6th',
      },
      {
        type: 'riset',
        title: 'ComParE 2022, Vocalisation And Stuttering',
        desc: 'Entered two sub challenges at the Computational Paralinguistics Challenge simultaneously: Vocalisations and Stuttering.',
      },
      {
        type: 'riset',
        title: 'Cross Dataset COVID 19 Transfer Learning',
        desc: 'A publication with faculty on cross dataset transfer learning paired with data augmentation, addressing model generalisation across cough data gathered from differing sources.',
        ms: 'Q2 journal',
      },
      {
        type: 'riset',
        title: 'Joint Emotion, Age, And Country Prediction',
        desc: 'Faculty research using pre-trained acoustic embeddings to predict three speaker attributes at once from a single voice signal.',
      },
      {
        type: 'riset',
        title: 'Automatic Cough Segmentation Methods',
        desc: 'Two contributed papers on automatic single cough segmentation: an evaluation of segmentation methods, and a comparison of the Hysteresis Comparator approach against RMS Threshold.',
      },
      {
        type: 'riset',
        title: 'COVID 19 Detection From Cough Audio',
        desc: 'A final year project building PANNs based detection on top of cough segmentation done with pure signal processing, with three crowdsourced datasets combined for generalisation. Awarded university research funding.',
        ms: '88.19 percent accuracy',
      },
      {
        type: 'riset',
        title: 'Respiratory Disease Classification From Lung Sounds',
        desc: 'Respiratory disease classification from stethoscope auscultation sounds using a 1D-CNN operating directly on the one dimensional signal, with no conversion to an image representation.',
        ms: 'PIMNAS 34, gold and bronze',
      },
      {
        type: 'lead',
        title: 'Ship Rudder Control With ANN Model Reference LQR',
        desc: 'Supervised a final year project combining modern control theory with neural networks to govern the rudder dynamics of a seagoing vessel.',
      },
      {
        type: 'lead',
        title: 'Environmental Sound Classification',
        desc: 'Supervised a major assignment classifying environmental and ambient sound using convolutional architectures.',
      },
      {
        type: 'lead',
        title: 'Gender Voice Separation With PCA',
        desc: 'Supervised the separation of male and female voices through a classical approach without deep learning, mapping the audio feature space and then splitting it along principal components.',
      },
      {
        type: 'lead',
        title: 'Audio Masking Separation With RNN',
        desc: 'Supervised a junior student major assignment on audio signal separation and masking using recurrent neural networks.',
      },
    ],
  },
]

export const typeLabels = {
  riset: 'Research',
  service: 'Service',
  poc: 'PoC',
  produk: 'Product',
  personal: 'Personal',
  lead: 'Lead',
}

export const filters = [
  { key: 'all', label: 'All' },
  { key: 'produk', label: 'Product' },
  { key: 'service', label: 'Service' },
  { key: 'poc', label: 'PoC and demo' },
  { key: 'personal', label: 'Personal' },
  { key: 'riset', label: 'Research' },
  { key: 'lead', label: 'Mentoring and lead' },
]

export const totalWorks = eras.reduce((n, e) => n + e.items.length, 0)
