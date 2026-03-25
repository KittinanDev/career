<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const avatarSrc = ref('')
const mobileMenuOpen = ref(false)
const typedText = ref('')
const scrollY = ref(0)
const showCV = ref(false)

function openCV() {
  showCV.value = true
  document.body.style.overflow = 'hidden'
}
function closeCV() {
  showCV.value = false
  document.body.style.overflow = ''
}
function printCV() {
  if (typeof window !== 'undefined') window.print()
}
function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') closeCV()
}

const roles = ['Full-stack Developer', 'Frontend Engineer', 'Backend Developer', 'Open Source Contributor']
let roleIndex = 0
let charIndex = 0
let isDeleting = false
let typingTimer: ReturnType<typeof setTimeout>

function typeLoop() {
  const current = roles[roleIndex]
  if (!isDeleting) {
    typedText.value = current.slice(0, charIndex + 1)
    charIndex++
    if (charIndex === current.length) {
      isDeleting = true
      typingTimer = setTimeout(typeLoop, 1800)
      return
    }
  } else {
    typedText.value = current.slice(0, charIndex - 1)
    charIndex--
    if (charIndex === 0) {
      isDeleting = false
      roleIndex = (roleIndex + 1) % roles.length
    }
  }
  typingTimer = setTimeout(typeLoop, isDeleting ? 60 : 90)
}

// Intersection Observer for scroll reveal
const visibleSections = ref(new Set<string>())
let observer: IntersectionObserver | null = null

function onScroll() {
  scrollY.value = window.scrollY
}

onMounted(() => {
  avatarSrc.value = '/avatar.png'
  typingTimer = setTimeout(typeLoop, 400)
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) visibleSections.value.add(e.target.id || (e.target as HTMLElement).dataset.reveal!)
      })
    },
    { threshold: 0.12 }
  )
  document.querySelectorAll('[data-reveal]').forEach((el) => observer!.observe(el))
})

onUnmounted(() => {
  clearTimeout(typingTimer)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
  observer?.disconnect()
})

const skillGroups = [
  {
    label: 'Languages',
    items: [
      { name: 'HTML5',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS3',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
      { name: 'React.js',   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Nuxt.js',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nuxtjs/nuxtjs-original.svg' },
      { name: 'Next.js',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
      { name: 'Flutter',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'Node.js',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
      { name: 'PHP',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
      { name: 'Laravel',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
    ],
  },
  {
    label: 'Database',
    items: [
      { name: 'MySQL',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
      { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
      { name: 'MongoDB',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    ],
  },
  {
    label: 'API / API Testing',
    items: [
      { name: 'Postman',    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg' },
      { name: 'Bruno',      icon: '/icon-bruno-real.png' },
    ],
  },
  {
    label: 'Tools',
    items: [
      { name: 'Git',        icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
      { name: 'GitHub',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
      { name: 'Docker',     icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'XAMPP',      icon: '/icon-xampp-real.jpg' },
      { name: 'Laragon',    icon: '/icon-laragon-real.jpg' },
    ],
  },
  {
    label: 'Server / DevOps',
    items: [
      { name: 'Linux',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
      { name: 'VPS',         icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/digitalocean/digitalocean-original.svg' },
      { name: 'Nginx',       icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg' },
      { name: 'Docker',      icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'SSH/Proxy',   icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg' },
    ],
  },
]

const projects = [
  {
    title: 'Event Management Registration System',
    type: 'Full-stack Web App',
    from: '#0369A1', to: '#22D3EE', label: 'EVENT',
    cover: '/cover-eventhub.png',
    link: 'https://github.com/KittinanDev/Event-Management-Registration-System',
    desc: 'An event registration management system with data management features and a clear registration workflow.',
  },
  {
    title: 'kiraeve-overlay-pages',
    type: 'Overlay UI Project',
    from: '#7C3AED', to: '#EC4899', label: 'OVERLAY',
    cover: '/cover-kiraeve.png',
    link: 'https://github.com/KittinanDev/kiraeve-overlay-pages',
    desc: 'A set of overlay web pages for live streaming and real-time display use cases.',
  },
  {
    title: 'youngdev-workshop',
    type: 'Learning Platform',
    from: '#15803D', to: '#84CC16', label: 'WORKSHOP',
    cover: '/cover-youngdev.png',
    link: 'https://github.com/KittinanDev/youngdev-workshop',
    desc: 'A workshop project designed for learning and improving junior developer skills.',
  },
];

const experiences = [
  {
    organization: 'BRU Go Green - Recyclable Waste Bank',
    role: 'Full-stack Developer',
    period: 'Nov 2024 - Feb 2025',
    detail: 'Developed a web platform for Buriram Rajabhat University, handling backend and frontend development and designing UX/UI for students and staff usability.',
    impact: 'Built a recyclable waste bank registration and data management system that streamlined workflows and reduced paperwork.',
    tech: 'Laravel, PHP, Blade, MySQL, JavaScript, Tailwind CSS',
  },
  {
    organization: 'Kiraeve Overlay Pages',
    role: 'Freelance Full-stack Developer',
    period: 'Oct 2024 - Jan 2025',
    detail: 'Built overlay pages on Cloudflare Pages for TikTok Studio, including real-time data integration for live stream displays.',
    impact: 'Improved overlay structure for faster loading and easier deployment in production use.',
    tech: 'HTML, CSS, JavaScript, Cloudflare Pages, Cloudflare KV, Serverless Functions',
  },
  {
    organization: 'Open Source & Personal Projects',
    role: 'Full-stack Developer',
    period: '2024 - Present',
    detail: 'Continuously developing personal and open-source projects to strengthen system design skills and a production-ready mindset.',
    impact: 'Improved API design, database modeling, and structured collaboration using Git/GitHub.',
    tech: 'Node.js, Nuxt.js, Next.js, PostgreSQL, MongoDB, Docker',
  },
];


const contacts = {
  email:     'kittinan.work05@gmail.com',
  instagram: 'https://www.instagram.com/_mewoz/',
  facebook:  'https://www.facebook.com/pykung123/',
  youtube:   'https://www.youtube.com/@clayyer1712',
  github:    'https://github.com/KittinanDev',
}
</script>

<template>
  <div class="relative min-h-screen overflow-x-hidden">

    <!-- ── PARTICLES BACKGROUND ────────────────────────── -->
    <div class="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div class="particle" style="left:8%;top:15%;animation-delay:0s;width:3px;height:3px" />
      <div class="particle" style="left:22%;top:70%;animation-delay:1.2s;width:2px;height:2px" />
      <div class="particle" style="left:40%;top:30%;animation-delay:2.4s;width:4px;height:4px" />
      <div class="particle" style="left:58%;top:80%;animation-delay:0.7s;width:2px;height:2px" />
      <div class="particle" style="left:72%;top:10%;animation-delay:1.8s;width:3px;height:3px" />
      <div class="particle" style="left:85%;top:50%;animation-delay:3.1s;width:2px;height:2px" />
      <div class="particle" style="left:15%;top:90%;animation-delay:2.0s;width:3px;height:3px" />
      <div class="particle" style="left:93%;top:35%;animation-delay:0.4s;width:2px;height:2px" />
      <div class="particle" style="left:50%;top:55%;animation-delay:1.5s;width:2px;height:2px" />
      <div class="particle" style="left:30%;top:45%;animation-delay:3.7s;width:3px;height:3px" />
      <div class="particle" style="left:65%;top:65%;animation-delay:2.9s;width:2px;height:2px" />
      <div class="particle" style="left:78%;top:22%;animation-delay:1.1s;width:4px;height:4px" />
      <!-- glow orbs -->
      <div class="glow-orb" style="left:-10%;top:20%;width:500px;height:500px;background:radial-gradient(circle,rgba(139,92,246,0.12) 0%,transparent 70%)" />
      <div class="glow-orb" style="right:-10%;top:50%;width:600px;height:600px;background:radial-gradient(circle,rgba(6,182,212,0.09) 0%,transparent 70%)" />
      <div class="glow-orb" style="left:30%;top:70%;width:400px;height:400px;background:radial-gradient(circle,rgba(236,72,153,0.07) 0%,transparent 70%)" />
    </div>

    <!-- ── NAV ──────────────────────────────────────────── -->
    <header
      class="sticky top-0 z-40 border-b border-white/[0.06] transition-all duration-300"
      :class="scrollY > 20 ? 'bg-[#0b0b13]/98 backdrop-blur-2xl shadow-2xl shadow-black/50' : 'bg-[#0b0b13]/80 backdrop-blur-xl'"
    >
      <div class="nav-gradient-bar absolute inset-x-0 top-0 h-[2px]" />
      <nav class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <span class="font-heading text-xl font-black tracking-tight text-white">
          <span class="text-gradient">Ktn</span><span class="text-white">.</span>
        </span>

        <!-- Desktop nav -->
        <ul class="hidden items-center gap-6 text-sm text-slate-400 sm:flex">
          <li v-for="link in [['#home','Home'],['#projects','Projects'],['#experience','Experience'],['#contact','Contact']]" :key="link[0]">
            <a :href="link[0]" class="relative py-1 transition-colors hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-gradient-to-r after:from-violet-400 after:to-cyan-400 after:transition-all after:duration-300 hover:after:w-full">{{ link[1] }}</a>
          </li>
        </ul>

        <!-- Mobile menu button -->
        <button
          class="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/10 sm:hidden"
          aria-label="Toggle menu"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <span class="block h-[1.5px] w-5 rounded-full bg-slate-300 transition-all duration-300" :class="mobileMenuOpen ? 'translate-y-[5px] rotate-45' : ''" />
          <span class="block h-[1.5px] w-5 rounded-full bg-slate-300 transition-all duration-300" :class="mobileMenuOpen ? 'opacity-0' : ''" />
          <span class="block h-[1.5px] w-5 rounded-full bg-slate-300 transition-all duration-300" :class="mobileMenuOpen ? '-translate-y-[5px] -rotate-45' : ''" />
        </button>
      </nav>

      <!-- Mobile dropdown -->
      <div
        class="overflow-hidden border-t border-white/[0.06] transition-all duration-300 sm:hidden"
        :class="mobileMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'"
      >
        <ul class="flex flex-col px-4 py-3 gap-1">
          <li v-for="link in [['#home','Home'],['#projects','Projects'],['#experience','Experience'],['#contact','Contact']]" :key="link[0]">
            <a :href="link[0]" class="block rounded-lg px-4 py-2.5 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white" @click="mobileMenuOpen = false">{{ link[1] }}</a>
          </li>
        </ul>
      </div>
    </header>


    <!-- ── HERO ────────────────────────────────────────── -->
    <section id="home" class="relative z-10 mx-auto max-w-2xl px-4 pt-16 pb-14 text-center sm:px-6 sm:pt-20">

      <!-- Avatar with animated ring -->
      <div
        data-reveal="hero-avatar"
        class="reveal-fade-up relative mx-auto mb-8 h-32 w-32 sm:h-36 sm:w-36"
        :class="visibleSections.has('hero-avatar') ? 'revealed' : ''"
      >
        <div class="avatar-ring absolute inset-0 rounded-full p-[3px]">
          <div class="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#0b0b13]">
            <img
              :src="avatarSrc"
              alt="Kittinan S."
              class="h-full w-full rounded-full object-cover transition-transform duration-500 hover:scale-110"
            />
          </div>
        </div>
        <!-- Pulse rings -->
        <div class="avatar-pulse absolute inset-0 rounded-full" style="animation-delay:0s" />
        <div class="avatar-pulse absolute inset-0 rounded-full" style="animation-delay:0.8s" />
      </div>

      <!-- Role badge -->
      <div
        data-reveal="hero-badge"
        class="reveal-fade-up inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5"
        :class="visibleSections.has('hero-badge') ? 'revealed' : ''"
        style="animation-delay: 0.1s"
      >
        <span class="status-dot" />
        <span class="text-xs font-semibold uppercase tracking-[0.18em] text-violet-300">Available for Projects</span>
      </div>

      <h1
        data-reveal="hero-title"
        class="reveal-fade-up mt-5 font-heading text-4xl font-black leading-[1.15] text-white sm:text-5xl lg:text-6xl"
        :class="visibleSections.has('hero-title') ? 'revealed' : ''"
        style="animation-delay: 0.2s"
      >
        Hi, I'm <span class="text-gradient">Kittinan S.</span>
      </h1>

      <!-- Typing effect -->
      <div
        data-reveal="hero-typed"
        class="reveal-fade-up mt-3 flex items-center justify-center gap-2"
        :class="visibleSections.has('hero-typed') ? 'revealed' : ''"
        style="animation-delay: 0.3s"
      >
        <span class="text-base font-semibold text-cyan-400 sm:text-lg">{{ typedText }}</span>
        <span class="typing-cursor" />
      </div>

      <p
        data-reveal="hero-bio"
        class="reveal-fade-up mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base"
        :class="visibleSections.has('hero-bio') ? 'revealed' : ''"
        style="animation-delay: 0.4s"
      >
        I am a third-year university student in the Faculty of Science, majoring in Information Technology at Buriram Rajabhat University.
        I have a strong interest in Full-stack Web Development with hands-on experience in frontend and backend development,
        including database design and API integration, and I enjoy learning new technologies through real-world projects.
      </p>

      <div
        data-reveal="hero-btns"
        class="reveal-fade-up mt-8 flex flex-wrap justify-center gap-3"
        :class="visibleSections.has('hero-btns') ? 'revealed' : ''"
        style="animation-delay: 0.5s"
      >
        <a href="#contact" class="btn-primary">Get in Touch</a>
        <button type="button" class="btn-secondary" @click="openCV()">View Resume / CV</button>
      </div>

      <!-- Skills -->
      <div
        data-reveal="hero-skills"
        class="reveal-fade-up mt-14 space-y-6 text-left"
        :class="visibleSections.has('hero-skills') ? 'revealed' : ''"
        style="animation-delay: 0.6s"
      >
        <p class="text-center text-[10px] uppercase tracking-[0.22em] text-slate-500">Technical Skills</p>
        <div class="space-y-5">
          <div v-for="group in skillGroups" :key="group.label">
            <p class="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">{{ group.label }}</p>
            <div class="flex flex-wrap gap-2">
              <div
                v-for="s in group.items"
                :key="s.name"
                class="skill-chip group flex cursor-default items-center gap-2 rounded-xl border border-white/[0.08] bg-[#111119] px-3 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:bg-[#191926] hover:shadow-lg hover:shadow-black/40"
              >
                <img :src="s.icon" :alt="s.name" class="h-4 w-4 object-contain sm:h-5 sm:w-5" style="mix-blend-mode: lighten" />
                <span class="text-xs text-slate-300 group-hover:text-white">{{ s.name }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>


    <!-- ── PROJECTS ────────────────────────────────────── -->
    <section id="projects" class="relative z-10 mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <div
        data-reveal="projects-title"
        class="reveal-fade-up mb-3 text-center"
        :class="visibleSections.has('projects-title') ? 'revealed' : ''"
      >
        <p class="text-xs uppercase tracking-[0.2em] text-slate-500">What I've Built</p>
        <h2 class="mt-2 font-heading text-2xl font-black uppercase tracking-[0.12em] sm:text-3xl">
          <span class="text-gradient-orange">Projects</span>
        </h2>
      </div>

      <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <a
          v-for="(p, i) in projects"
          :key="p.title"
          :href="p.link"
          target="_blank"
          rel="noopener noreferrer"
          :data-reveal="`proj-${i}`"
          class="reveal-fade-up group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111119] transition-all duration-300 hover:-translate-y-2 hover:border-white/[0.2] hover:shadow-2xl hover:shadow-black/70"
          :class="visibleSections.has(`proj-${i}`) ? 'revealed' : ''"
          :style="`animation-delay: ${i * 0.12}s`"
        >
          <div
            class="relative flex h-44 items-center justify-center overflow-hidden"
            :style="p.cover ? '' : `background: linear-gradient(145deg, ${p.from}, ${p.to})`"
          >
            <!-- Cover image -->
            <img
              v-if="p.cover"
              :src="p.cover"
              :alt="p.title"
              class="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <!-- Overlay gradient on image -->
            <div v-if="p.cover" class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <!-- Fallback label (no cover) -->
            <span v-if="!p.cover" class="select-none font-heading text-8xl font-black text-white/[0.15] transition-transform duration-500 group-hover:scale-105">{{ p.label }}</span>
            <div class="absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
            <span class="project-arrow-btn absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-[13px] font-bold text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">↗</span>
          </div>
          <div class="p-4 sm:p-5">
            <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">{{ p.type }}</p>
            <h3 class="mt-1 font-heading text-sm font-bold text-white sm:text-base">{{ p.title }}</h3>
            <p class="mt-1.5 text-xs leading-relaxed text-slate-400">{{ p.desc }}</p>
            <div class="mt-3 flex items-center gap-1 text-[10px] font-semibold text-cyan-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span>View on GitHub</span>
              <span>→</span>
            </div>
          </div>
        </a>
      </div>
    </section>


    <!-- ── EXPERIENCE ──────────────────────────────────── -->
    <section id="experience" class="relative z-10 mx-auto max-w-5xl px-4 py-14 sm:px-6">
      <div
        data-reveal="exp-title"
        class="reveal-fade-up mb-3 text-center"
        :class="visibleSections.has('exp-title') ? 'revealed' : ''"
      >
        <p class="text-xs uppercase tracking-[0.2em] text-slate-500">What I've Done</p>
        <h2 class="mt-2 font-heading text-2xl font-black uppercase tracking-[0.12em] sm:text-3xl">
          <span class="text-gradient-sky">Experience</span>
        </h2>
      </div>

      <div class="mt-10 space-y-4">
        <article
          v-for="(item, i) in experiences"
          :key="`${item.organization}-${item.period}`"
          :data-reveal="`exp-${i}`"
          class="reveal-fade-up experience-card group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111119] p-5 transition-all duration-300 hover:border-white/[0.15] hover:shadow-2xl hover:shadow-black/60 sm:p-6"
          :class="visibleSections.has(`exp-${i}`) ? 'revealed' : ''"
          :style="`animation-delay: ${i * 0.15}s`"
        >
          <!-- Left accent bar -->
          <div class="absolute left-0 top-0 h-full w-0.5 rounded-full bg-gradient-to-b from-violet-500 via-cyan-400 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
            <h3 class="text-sm font-bold text-white sm:text-base">
              {{ item.role }}
              <span class="font-normal text-slate-500"> @ {{ item.organization }}</span>
            </h3>
            <span class="shrink-0 rounded-full border border-white/[0.06] bg-white/[0.04] px-2.5 py-1 text-[10px] tracking-wide text-slate-400">{{ item.period }}</span>
          </div>
          <p class="mt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">{{ item.detail }}</p>
          <p class="mt-2 text-xs leading-relaxed text-slate-400">{{ item.impact }}</p>
          <div class="mt-3 flex flex-wrap gap-1.5">
            <span
              v-for="t in item.tech.split(', ')"
              :key="t"
              class="rounded-md border border-cyan-400/20 bg-cyan-400/10 px-2 py-0.5 text-[10px] font-medium text-cyan-300"
            >{{ t }}</span>
          </div>
        </article>
      </div>
    </section>


    <!-- ── CONTACT ────────────────────────────────────────── -->
    <footer id="contact" class="relative z-10 mx-auto max-w-5xl px-4 pb-16 sm:px-6">
      <div
        data-reveal="contact"
        class="reveal-fade-up overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111119]"
        :class="visibleSections.has('contact') ? 'revealed' : ''"
      >
        <!-- Top gradient bar -->
        <div class="h-[2px] w-full bg-gradient-to-r from-violet-500 via-cyan-400 to-pink-400" />

        <div class="p-6 sm:p-8 lg:p-10">
          <div class="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div class="max-w-lg">
              <p class="text-[10px] uppercase tracking-[0.2em] text-slate-500">Get in Touch</p>
              <h2 class="mt-2 font-heading text-2xl font-black text-white sm:text-3xl">Let's work together</h2>
              <p class="mt-3 text-sm leading-relaxed text-slate-400">
                Third-year Information Technology student, Faculty of Science,
                Buriram Rajabhat University, and an aspiring Full-stack Developer.
                Ready to contribute to real projects, collaborate with teams,
                and keep growing in modern web technologies.
              </p>
              <a
                :href="`mailto:${contacts.email}`"
                class="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm text-slate-300 transition-all duration-200 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
              >
                <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
                {{ contacts.email }}
              </a>
            </div>

            <!-- Social links -->
            <div class="flex flex-col gap-4">
              <p class="text-[10px] uppercase tracking-[0.2em] text-slate-500">Find me on</p>
              <div class="flex flex-wrap gap-3">
                <a :href="contacts.instagram" target="_blank" rel="noopener" title="Instagram"
                  class="social-btn group flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 transition-all duration-200 hover:border-pink-400/40 hover:bg-pink-400/10">
                  <svg class="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-pink-400" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                  <span class="text-xs text-slate-400 transition group-hover:text-pink-400">Instagram</span>
                </a>
                <a :href="contacts.facebook" target="_blank" rel="noopener" title="Facebook"
                  class="social-btn group flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 transition-all duration-200 hover:border-blue-400/40 hover:bg-blue-400/10">
                  <svg class="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-blue-400" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12.07C22 6.49 17.52 2 12 2S2 6.49 2 12.07c0 5.03 3.66 9.2 8.44 9.93v-7.03H7.9v-2.9h2.54V9.86c0-2.52 1.49-3.91 3.78-3.91 1.1 0 2.25.2 2.25.2v2.47h-1.27c-1.25 0-1.64.78-1.64 1.58v1.9h2.8l-.45 2.9h-2.35V22c4.78-.73 8.44-4.9 8.44-9.93z"/></svg>
                  <span class="text-xs text-slate-400 transition group-hover:text-blue-400">Facebook</span>
                </a>
                <a :href="contacts.youtube" target="_blank" rel="noopener" title="YouTube"
                  class="social-btn group flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 transition-all duration-200 hover:border-red-400/40 hover:bg-red-400/10">
                  <svg class="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-red-400" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  <span class="text-xs text-slate-400 transition group-hover:text-red-400">YouTube</span>
                </a>
                <a :href="contacts.github" target="_blank" rel="noopener" title="GitHub"
                  class="social-btn group flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 transition-all duration-200 hover:border-white/30 hover:bg-white/10">
                  <svg class="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                  <span class="text-xs text-slate-400 transition group-hover:text-white">GitHub</span>
                </a>
              </div>
            </div>
          </div>

          <div class="mt-8 border-t border-white/[0.06] pt-6 text-center text-xs text-slate-600">
            © 2025 Kittinan S. — Built with Nuxt.js & Tailwind CSS
          </div>
        </div>
      </div>
    </footer>

  </div>

  <!-- ── CV MODAL ──────────────────────────────────────── -->
  <Teleport to="body">
    <Transition name="cv-modal">
      <div
        v-if="showCV"
        class="cv-overlay fixed inset-0 z-[999] flex items-start justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm sm:p-8"
        @click.self="closeCV()"
      >
        <div class="cv-sheet relative mx-auto w-full max-w-[794px] rounded-2xl bg-white text-gray-900 shadow-2xl print:rounded-none print:shadow-none">

          <!-- Modal action bar (hidden when printing) -->
          <div class="no-print sticky top-0 z-10 flex items-center justify-between rounded-t-2xl border-b border-gray-100 bg-white/90 px-6 py-3 backdrop-blur-sm">
            <span class="text-sm font-semibold text-gray-600">Resume Preview</span>
            <div class="flex items-center gap-2">
              <button
                class="flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-violet-700 active:scale-95"
                @click="printCV()"
              >
                <svg class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M17 17h2a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2m2 4h6a2 2 0 0 0 2-2v-4H9v4a2 2 0 0 0 2 2zm8-12V5a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v4h10z"/></svg>
                Print / Save PDF
              </button>
              <button
                class="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                aria-label="Close"
                @click="closeCV()"
              >
                <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12"/></svg>
              </button>
            </div>
          </div>

          <!-- ── CV CONTENT: 2-column layout ──── -->
          <div class="cv-body flex min-h-[900px] overflow-hidden rounded-b-2xl">

            <!-- LEFT SIDEBAR -->
            <div class="cv-sidebar w-[38%] shrink-0 bg-[#e8e8e8] px-6 py-8">

              <!-- Photo -->
              <div class="flex justify-center">
                <div class="cv-photo-wrap h-28 w-28 overflow-hidden rounded-full border-4 border-white shadow-md">
                  <img :src="avatarSrc" alt="Kittinan S." class="cv-photo h-full w-full object-cover" />
                </div>
              </div>

              <!-- CONTACT -->
              <div class="cv-sb-section mt-7">
                <h2 class="cv-sb-title">Contact</h2>
                <ul class="mt-3 space-y-2 text-xs text-gray-700">
                  <li class="flex items-start gap-2">
                    <svg class="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                    <span>kittinan.work05@gmail.com</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <svg class="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657 13.414 20.9a2 2 0 0 1-2.827 0l-4.244-4.243a8 8 0 1 1 11.314 0z"/><circle cx="12" cy="11" r="3"/></svg>
                    <span>Thailand</span>
                  </li>
                  <li class="flex items-start gap-2">
                    <svg class="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                    <a href="https://github.com/KittinanDev" target="_blank" class="underline-offset-2 hover:underline">GitHub</a>
                  </li>
                  <li class="flex items-start gap-2">
                    <svg class="mt-0.5 h-3.5 w-3.5 shrink-0 text-gray-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                    <a href="https://www.instagram.com/_mewoz/" target="_blank" class="underline-offset-2 hover:underline">Instagram</a>
                  </li>
                </ul>
              </div>

              <!-- EDUCATION -->
              <div class="cv-sb-section mt-6">
                <h2 class="cv-sb-title">Education</h2>
                <div class="mt-3 text-xs text-gray-700">
                  <p class="font-bold leading-tight text-gray-900">Bachelor of Science in Information Technology</p>
                  <p class="mt-0.5 text-gray-600">(3rd Year Undergraduate)</p>
                  <p class="mt-1 text-gray-500">2024 – Present</p>
                </div>
              </div>

              <!-- KEY SKILLS -->
              <div class="cv-sb-section mt-6">
                <h2 class="cv-sb-title">Key Skills</h2>
                <div class="mt-3 space-y-3">
                  <div v-for="group in skillGroups" :key="group.label">
                    <p class="mb-1.5 text-[9px] font-bold uppercase tracking-widest text-gray-500">{{ group.label }}</p>
                    <div class="flex flex-wrap gap-1">
                      <div
                        v-for="s in group.items"
                        :key="s.name"
                        class="flex items-center gap-1 rounded-md border border-gray-300 bg-white px-1.5 py-0.5"
                      >
                        <img :src="s.icon" :alt="s.name" class="h-3 w-3 object-contain" />
                        <span class="text-[9px] text-gray-700">{{ s.name }}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- INTERESTS -->
              <div class="cv-sb-section mt-6">
                <h2 class="cv-sb-title">Hobbies / Interests</h2>
                <ul class="mt-3 list-disc space-y-1 pl-4 text-xs text-gray-700">
                  <li>Open-source contributions on GitHub</li>
                  <li>Building side projects and tools</li>
                  <li>Watching tech talks &amp; dev content on YouTube</li>
                  <li>Participating in coding challenges</li>
                </ul>
              </div>

              <!-- LANGUAGES -->
              <div class="cv-sb-section mt-6">
                <h2 class="cv-sb-title">Languages</h2>
                <ul class="mt-3 space-y-1 text-xs text-gray-700">
                  <li class="flex justify-between"><span>Thai</span><span class="text-gray-500">Native</span></li>
                  <li class="flex justify-between"><span>English</span><span class="text-gray-500">Intermediate</span></li>
                </ul>
              </div>

            </div>

            <!-- RIGHT MAIN -->
            <div class="flex-1 bg-white px-7 py-8">

              <!-- Name + Title -->
              <div class="border-b-2 border-gray-900 pb-4">
                <h1 class="font-heading text-3xl font-black uppercase tracking-wide text-gray-900">Kittinan S.</h1>
                <p class="mt-1 text-xs font-semibold uppercase tracking-[0.22em] text-gray-500">Full-Stack Developer</p>
              </div>

              <!-- PROFESSIONAL SUMMARY -->
              <div class="cv-main-section mt-5">
                <h2 class="cv-main-title">Professional Summary</h2>
                <p class="mt-2 text-xs leading-relaxed text-gray-600">
                  Third-year Information Technology student, Faculty of Science, Buriram Rajabhat University,
                  with hands-on experience in full-stack web development.
                  Skilled in frontend and backend technologies including React, Nuxt.js, Node.js, and Laravel.
                  Experienced in database design, REST API integration, and deploying projects on cloud platforms.
                  Passionate about clean code architecture, modern UI/UX, and contributing to real-world projects.
                </p>
              </div>

              <!-- PROFESSIONAL EXPERIENCE -->
              <div class="cv-main-section mt-5">
                <h2 class="cv-main-title">Professional Experience</h2>

                <div class="mt-3 space-y-4">
                  <div>
                    <p class="text-sm font-bold text-gray-900">Full-stack Developer</p>
                    <p class="text-xs text-gray-500">BRU Go Green — Recyclable Waste Bank (Nov 2024 – Feb 2025)</p>
                    <ul class="mt-1.5 list-disc space-y-0.5 pl-4 text-xs leading-relaxed text-gray-600">
                      <li>Developed a full-stack web platform for Buriram Rajabhat University's recyclable waste bank system</li>
                      <li>Handled backend (Laravel/PHP/MySQL) and frontend (Blade/Tailwind CSS/JavaScript)</li>
                      <li>Designed UX/UI for ease of use by students and university staff</li>
                      <li>Streamlined registration and data management workflows, reducing paperwork significantly</li>
                    </ul>
                  </div>

                  <div>
                    <p class="text-sm font-bold text-gray-900">Freelance Full-stack Developer</p>
                    <p class="text-xs text-gray-500">Kiraeve Overlay Pages (Oct 2024 – Jan 2025)</p>
                    <ul class="mt-1.5 list-disc space-y-0.5 pl-4 text-xs leading-relaxed text-gray-600">
                      <li>Built live-streaming overlay web pages on Cloudflare Pages for TikTok Studio</li>
                      <li>Integrated real-time data display using Cloudflare KV and Serverless Functions</li>
                      <li>Improved overlay structure for faster loading and easier production deployment</li>
                    </ul>
                  </div>

                  <div>
                    <p class="text-sm font-bold text-gray-900">Full-stack Developer</p>
                    <p class="text-xs text-gray-500">Open Source &amp; Personal Projects (2024 – Present)</p>
                    <ul class="mt-1.5 list-disc space-y-0.5 pl-4 text-xs leading-relaxed text-gray-600">
                      <li>Continuously building personal and open-source projects to sharpen system design skills</li>
                      <li>Improved API design, database modeling, and collaboration using Git/GitHub</li>
                    </ul>
                  </div>
                </div>
              </div>

              <!-- PROJECTS -->
              <div class="cv-main-section mt-5">
                <h2 class="cv-main-title">Projects</h2>
                <div class="mt-3 space-y-2.5">
                  <div>
                    <div class="flex flex-wrap items-baseline justify-between gap-x-2">
                      <p class="text-xs font-bold text-gray-900">Event Management Registration System</p>
                      <a href="https://github.com/KittinanDev/Event-Management-Registration-System" target="_blank" class="text-[10px] text-gray-400 hover:underline">github.com/KittinanDev/Event-Management…</a>
                    </div>
                    <p class="mt-0.5 text-xs leading-relaxed text-gray-600">Full-stack web app for event registration with data management and clear workflow.</p>
                  </div>
                  <div>
                    <div class="flex flex-wrap items-baseline justify-between gap-x-2">
                      <p class="text-xs font-bold text-gray-900">Kiraeve Overlay Pages</p>
                      <a href="https://github.com/KittinanDev/kiraeve-overlay-pages" target="_blank" class="text-[10px] text-gray-400 hover:underline">github.com/KittinanDev/kiraeve-overlay-pages</a>
                    </div>
                    <p class="mt-0.5 text-xs leading-relaxed text-gray-600">Live-streaming overlay pages with real-time data integration on Cloudflare Pages.</p>
                  </div>
                  <div>
                    <div class="flex flex-wrap items-baseline justify-between gap-x-2">
                      <p class="text-xs font-bold text-gray-900">YoungDev Workshop</p>
                      <a href="https://github.com/KittinanDev/youngdev-workshop" target="_blank" class="text-[10px] text-gray-400 hover:underline">github.com/KittinanDev/youngdev-workshop</a>
                    </div>
                    <p class="mt-0.5 text-xs leading-relaxed text-gray-600">Workshop platform for junior developers to learn modern web development skills.</p>
                  </div>
                </div>
              </div>

              <!-- ACHIEVEMENTS -->
              <div class="cv-main-section mt-5">
                <h2 class="cv-main-title">Achievements &amp; Certifications</h2>
                <ul class="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-gray-600">
                  <li>Completed BRU Go Green university platform — deployed and used in production</li>
                  <li>Built and maintained freelance overlay project for live TikTok Studio streaming</li>
                  <li>Active contributor to personal GitHub repositories with consistent commit history</li>
                  <li>Continuously learning cloud technologies (Cloudflare, Docker, PostgreSQL)</li>
                </ul>
              </div>

              <!-- Footer -->
              <div class="mt-6 border-t border-gray-100 pt-3 text-right text-[10px] text-gray-400">
                Last updated March 2026 · kittinan.work05@gmail.com
              </div>

            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>

</template>

<style scoped>
/* ── Gradient text ────────────────────────── */
.text-gradient {
  background: linear-gradient(135deg, #a78bfa, #22d3ee, #f472b6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.text-gradient-orange {
  background: linear-gradient(135deg, #fb923c, #f59e0b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.text-gradient-sky {
  background: linear-gradient(135deg, #38bdf8, #818cf8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* ── Nav gradient bar ─────────────────────── */
.nav-gradient-bar {
  background: linear-gradient(90deg, #7c3aed, #22d3ee 50%, #ec4899);
  animation: shimmer 4s linear infinite;
  background-size: 200% 100%;
}
@keyframes shimmer {
  0%   { background-position: 0% 50% }
  100% { background-position: 200% 50% }
}

/* ── Avatar ring ──────────────────────────── */
.avatar-ring {
  background: linear-gradient(135deg, #ec4899, #7c3aed, #f59e0b);
  animation: spin-slow 8s linear infinite;
}
@keyframes spin-slow {
  from { transform: rotate(0deg) }
  to   { transform: rotate(360deg) }
}

/* ── Avatar pulse ─────────────────────────── */
.avatar-pulse {
  border: 1.5px solid rgba(139, 92, 246, 0.35);
  animation: pulse-ring 2.5s ease-out infinite;
}
@keyframes pulse-ring {
  0%   { transform: scale(1); opacity: 0.6 }
  100% { transform: scale(1.6); opacity: 0 }
}

/* ── Typing cursor ────────────────────────── */
.typing-cursor {
  display: inline-block;
  width: 2px;
  height: 1.2em;
  background: #22d3ee;
  border-radius: 1px;
  animation: blink 1s step-end infinite;
  vertical-align: middle;
}
@keyframes blink {
  0%, 100% { opacity: 1 }
  50%       { opacity: 0 }
}

/* ── Status dot ───────────────────────────── */
.status-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 0 2px rgba(74, 222, 128, 0.3);
  animation: status-pulse 2s ease infinite;
}
@keyframes status-pulse {
  0%, 100% { box-shadow: 0 0 0 2px rgba(74,222,128,.3) }
  50%       { box-shadow: 0 0 0 6px rgba(74,222,128,.0) }
}

/* ── Buttons ──────────────────────────────── */
.btn-primary {
  border-radius: 9999px;
  background: linear-gradient(135deg, #7c3aed, #06b6d4);
  padding: 0.625rem 1.75rem;
  font-size: 0.875rem;
  font-weight: 700;
  color: #fff;
  transition: all 0.2s;
  box-shadow: 0 0 0 0 rgba(139, 92, 246, 0);
}
.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(124, 58, 237, 0.45);
}
.btn-secondary {
  border-radius: 9999px;
  border: 1px solid rgba(255,255,255,0.2);
  padding: 0.625rem 1.75rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: #fff;
  transition: all 0.2s;
  background: transparent;
}
.btn-secondary:hover {
  background: rgba(255,255,255,0.06);
  border-color: rgba(255,255,255,0.35);
  transform: translateY(-2px);
}

/* ── Particles ────────────────────────────── */
.particle {
  position: absolute;
  border-radius: 50%;
  background: rgba(139, 92, 246, 0.5);
  animation: float-particle 6s ease-in-out infinite;
}
.particle:nth-child(even) { background: rgba(6, 182, 212, 0.45); }
.particle:nth-child(3n)   { background: rgba(236, 72, 153, 0.35); }
@keyframes float-particle {
  0%, 100% { transform: translateY(0px) scale(1); opacity: 0.5 }
  33%       { transform: translateY(-20px) scale(1.2); opacity: 0.9 }
  66%       { transform: translateY(10px) scale(0.9); opacity: 0.4 }
}

/* ── Glow orbs ────────────────────────────── */
.glow-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(40px);
  animation: glow-pulse 8s ease-in-out infinite alternate;
}
@keyframes glow-pulse {
  from { opacity: 0.6; transform: scale(1) }
  to   { opacity: 1;   transform: scale(1.1) }
}

/* ── Scroll reveal ────────────────────────── */
.reveal-fade-up {
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.65s ease, transform 0.65s ease;
}
.reveal-fade-up.revealed {
  opacity: 1;
  transform: translateY(0);
}

/* ── Experience card left bar glow ─────────── */
.experience-card:hover {
  background: linear-gradient(135deg, #111119, #13131f);
}

/* ── Responsive touch targets ─────────────── */
@media (max-width: 640px) {
  .social-btn { min-height: 44px; }
  .btn-primary, .btn-secondary { min-height: 44px; padding-left: 1.5rem; padding-right: 1.5rem; }
}

/* ── CV Modal animation ───────────────────── */
.cv-modal-enter-active,
.cv-modal-leave-active {
  transition: opacity 0.25s ease;
}
.cv-modal-enter-active .cv-sheet,
.cv-modal-leave-active .cv-sheet {
  transition: transform 0.3s cubic-bezier(.22,.68,0,1.2), opacity 0.25s ease;
}
.cv-modal-enter-from,
.cv-modal-leave-to {
  opacity: 0;
}
.cv-modal-enter-from .cv-sheet {
  transform: translateY(40px) scale(0.96);
  opacity: 0;
}
.cv-modal-leave-to .cv-sheet {
  transform: translateY(20px) scale(0.97);
  opacity: 0;
}

/* ── CV internal styles (2-column layout) ── */
.cv-photo {
  /* color photo */
}

/* Sidebar section title */
.cv-sb-title {
  font-size: 0.65rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: #111827;
  border-bottom: 1.5px solid #9ca3af;
  padding-bottom: 0.3rem;
}

/* Main area section title */
.cv-main-title {
  font-size: 0.65rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: #111827;
  border-bottom: 1.5px solid #d1d5db;
  padding-bottom: 0.3rem;
}

/* Old classes kept for compatibility */
.cv-section-title {
  font-size: 0.65rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: #111827;
  border-bottom: 1.5px solid #d1d5db;
  padding-bottom: 0.3rem;
}
.cv-skill-row { display: flex; flex-direction: column; gap: 0.1rem; }
.cv-skill-label { font-size: 0.6rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #374151; }
.cv-skill-val { font-size: 0.72rem; color: #4b5563; }
.cv-exp-item { border-left: 2px solid #d1d5db; padding-left: 0.75rem; }
</style>

<!-- ── Global print styles (NOT scoped — must apply to Teleported elements) ── -->
<style>
@media print {
  /* Force background colors to print */
  * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }

  /* A4 page setup */
  @page { size: A4 portrait; margin: 0; }
  html, body {
    width: 210mm;
    height: 297mm;
    margin: 0 !important;
    padding: 0 !important;
    overflow: hidden !important;
    background: white !important;
  }

  /* Hide everything */
  body > * { display: none !important; }

  /* Show only the CV overlay (Teleport renders directly on body) */
  body > .cv-overlay { display: block !important; }

  /* Overlay: flat, full-page */
  .cv-overlay {
    position: fixed !important;
    top: 0 !important; left: 0 !important;
    width: 210mm !important;
    height: 297mm !important;
    background: none !important;
    padding: 0 !important;
    overflow: hidden !important;
    backdrop-filter: none !important;
  }

  /* Scale CV to fit exactly on A4:
     zoom: 0.78 shrinks layout size too, so set dimensions = A4 / 0.78
     so that after zoom the visual result is exactly 210mm × 297mm */
  .cv-sheet {
    box-shadow: none !important;
    border-radius: 0 !important;
    width: calc(210mm / 0.78) !important;
    max-width: calc(210mm / 0.78) !important;
    height: calc(297mm / 0.78) !important;
    margin: 0 !important;
    overflow: hidden !important;
    zoom: 0.78;
    /* flex column so cv-body fills remaining height after header */
    display: flex !important;
    flex-direction: column !important;
  }

  /* 2-column body stretches to fill whatever space remains in cv-sheet */
  .cv-body {
    display: flex !important;
    flex: 1 !important;
    min-height: 0 !important;
  }

  /* Sidebar fills full cv-body height (default flex stretch) */
  .cv-sidebar {
    background-color: #e8e8e8 !important;
    width: 38% !important;
    flex-shrink: 0 !important;
    overflow: hidden !important;
    align-self: stretch !important;
  }

  /* Main content fills full cv-body height */
  .cv-body > div:last-child {
    background: white !important;
    flex: 1 !important;
    overflow: hidden !important;
    align-self: stretch !important;
  }

  /* Hide action bar + any UI elements */
  .no-print,
  .cv-overlay .sticky { display: none !important; }
}
</style>

