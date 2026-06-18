import React, { useState, useMemo, useEffect } from 'react'
import { 
  Clock, 
  Cpu, 
  GraduationCap, 
  BookOpen, 
  Terminal, 
  Layers, 
  Activity, 
  Sparkles, 
  Eye, 
  Sliders, 
  FileText, 
  Search, 
  ShieldAlert, 
  Lock, 
  Command, 
  Keyboard, 
  Code2, 
  RefreshCw,
  HelpCircle,
  ArrowRight,
  Sparkle,
  LayoutGrid,
  Code,
  Github,
  Moon,
  X,
  ChevronRight,
  Info,
  WifiOff,
  ExternalLink
} from 'lucide-react'
import nexusBg from './assets/nexus_background.png'
import chronicleBg from './assets/chronicle_bg.png'
import playwrightTutorialBg from './assets/playwright_tutorial_bg.png'
import playwrightSandboxBg from './assets/playwright_sandbox_bg.png'
import sleekhabitsBg from './assets/sleekhabits_bg.png'
import flowstateBg from './assets/flowstate_bg.png'
import aiNotesBg from './assets/ai_notes_bg.png'
import docVaultBg from './assets/doc_vault_bg.png'
import macbookGuideBg from './assets/macbook_guide_bg.png'
import multiformatterBg from './assets/multiformatter_bg.png'

const APPLICATIONS = [
  {
    id: 'chronicle-ai',
    title: 'Chronicle AI',
    index: '01',
    appUrl: 'https://chronicle-productivity-app.vercel.app/',
    manualUrl: '#',
    category: 'Productivity & Habits',
    primaryIcon: Clock,
    secondaryIcon: Cpu,
    cardBg: chronicleBg,
    description: 'A premium, distraction-free productivity OS combining hourly scheduling, gamified streak metrics, interactive analytics dashboards, and an IndexedDB-backed offline sync queue. Powered by Google Gemini API for automated executive coach reports.',
    tags: ['AI Coach', 'Gemini API', 'IndexedDB PWA', 'Analytics']
  },
  {
    id: 'playwright-tutorial',
    title: 'Playwright Tutorial',
    index: '02',
    appUrl: 'https://playwright-tutorial-by-girish.vercel.app/',
    manualUrl: '#',
    category: 'QA & Automation',
    primaryIcon: GraduationCap,
    secondaryIcon: BookOpen,
    cardBg: playwrightTutorialBg,
    description: 'An interactive, comprehensive learning platform guiding users from zero to hero in web automation and E2E testing. Features hands-on labs, quizzes, and practical frameworks for modern testing best practices.',
    tags: ['E2E Testing', 'Web Automation', 'Interactive Labs']
  },
  {
    id: 'playwright-sandbox',
    title: 'Playwright Automation Sandbox',
    index: '03',
    appUrl: 'https://playwright-sandbox.vercel.app/',
    manualUrl: '#',
    category: 'QA & Automation',
    primaryIcon: Terminal,
    secondaryIcon: Layers,
    cardBg: playwrightSandboxBg,
    description: 'A modern Next.js playground designed to help QA engineers master E2E scripts against real-world challenges: Shadow DOM piercing, iframe handling, multi-tab navigation, and dynamic asynchronous loader states.',
    tags: ['Next.js', 'Shadow DOM', 'API Mocks', 'QA Testing']
  },
  {
    id: 'sleekhabits',
    title: 'SleekHabits',
    index: '04',
    appUrl: 'https://sleek-habits.vercel.app/',
    manualUrl: '#',
    category: 'Productivity & Habits',
    primaryIcon: Activity,
    secondaryIcon: Sparkles,
    cardBg: sleekhabitsBg,
    description: 'A modern, glassmorphic habit and wellness tracking dashboard. Record daily routines, monitor core wellness metrics (sleep, hydration, focus), and interact with an AI SleekCoach for gamified XP allocation.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Supabase']
  },
  {
    id: 'flowstate',
    title: 'FlowState (Focus Mode)',
    index: '05',
    appUrl: 'https://focus-mode-omega.vercel.app/',
    manualUrl: '#',
    category: 'Productivity & Habits',
    primaryIcon: Eye,
    secondaryIcon: Sliders,
    cardBg: flowstateBg,
    description: 'A minimalist, local-first ambient focus and Pomodoro app. Features responsive visualizer orbs, integrated audio streaming (lofi & synthesized Brownian focus noise), utilizing Web Audio API for a network-independent crystalline completion chime.',
    tags: ['Web Audio API', 'Vanilla ESM', 'Local-First']
  },
  {
    id: 'ai-notes',
    title: 'AI Notes',
    index: '06',
    appUrl: 'https://super-ai-notes.vercel.app/',
    manualUrl: '#',
    category: 'Dev Tools & Vaults',
    primaryIcon: FileText,
    secondaryIcon: Search,
    cardBg: aiNotesBg,
    description: 'A secure, AI-powered personal workspace to capture, organize, and query thoughts. Supports dynamic markdown notes, category filtering, an AI assistant for contextual querying, and an integrated reading shelf tracker.',
    tags: ['Markdown', 'AI Assistant', 'Task Breakdown']
  },
  {
    id: 'document-vault',
    title: 'Secure Document Vault',
    index: '07',
    appUrl: 'https://documents-hub-three.vercel.app/login',
    manualUrl: '#',
    category: 'Dev Tools & Vaults',
    primaryIcon: ShieldAlert,
    secondaryIcon: Lock,
    cardBg: docVaultBg,
    description: 'A secure personal document vault built with Next.js to store, preview, and organize digital files. Employs OCR indexing for full-text PDF search, automated expiration visual alerts, and cryptographically signed shareable links.',
    tags: ['Next.js', 'OCR Indexing', 'Vercel Blob', 'Crypto Links']
  },
  {
    id: 'macbook-shortcuts',
    title: 'MacBook Shortcut Guide',
    index: '08',
    appUrl: 'https://macbook-shortcut-keys.vercel.app/',
    manualUrl: '#',
    category: 'Dev Tools & Vaults',
    primaryIcon: Command,
    secondaryIcon: Keyboard,
    cardBg: macbookGuideBg,
    description: 'An interactive visual reference guide for macOS keyboard shortcuts built with a clean glassmorphism aesthetic. Features an interactive virtual keyboard that highlights keys on hover and filters shortcuts based on modifier clicks.',
    tags: ['React', 'Virtual Keyboard', 'Local Storage', 'UI/UX']
  },
  {
    id: 'multiformatter',
    title: 'MultiFormatter',
    index: '09',
    appUrl: 'https://multi-formatter.vercel.app/',
    manualUrl: '#',
    category: 'Dev Tools & Vaults',
    primaryIcon: Code2,
    secondaryIcon: RefreshCw,
    cardBg: multiformatterBg,
    description: 'A developer-centric web app simplifying daily data formatting, structural analysis, and validation. Features client-side tools like a Tree Viewer, Hierarchical Validator, Diff Viewer, and in-browser advanced CSV analysis utilities.',
    tags: ['Data Formatting', 'Diff Viewer', 'CSV Analytics', 'Dark Mode']
  }
]

// Styling maps per category
const CATEGORY_STYLES = {
  'Productivity & Habits': {
    glowClass: 'glow-violet',
    accentText: 'text-violet-600 group-hover:text-violet-700',
    badgeStyle: 'bg-violet-50 text-violet-600 border-violet-100',
    iconBg: 'bg-violet-50 text-violet-500 group-hover:bg-violet-100',
    tagBg: 'bg-white text-violet-700 border-violet-100 hover:border-violet-300'
  },
  'QA & Automation': {
    glowClass: 'glow-cyan',
    accentText: 'text-cyan-600 group-hover:text-cyan-700',
    badgeStyle: 'bg-cyan-50 text-cyan-600 border-cyan-100',
    iconBg: 'bg-cyan-50 text-cyan-500 group-hover:bg-cyan-100',
    tagBg: 'bg-white text-cyan-700 border-cyan-100 hover:border-cyan-300'
  },
  'Dev Tools & Vaults': {
    glowClass: 'glow-emerald',
    accentText: 'text-emerald-600 group-hover:text-emerald-700',
    badgeStyle: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    iconBg: 'bg-emerald-50 text-emerald-500 group-hover:bg-emerald-100',
    tagBg: 'bg-white text-emerald-700 border-emerald-100 hover:border-emerald-300'
  }
}

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeManualApp, setActiveManualApp] = useState(null)

  // Unique categories
  const categories = ['All', 'Productivity & Habits', 'QA & Automation', 'Dev Tools & Vaults']

  // Filter application list
  const filteredApps = useMemo(() => {
    return APPLICATIONS.filter((app) => {
      const matchesCategory = selectedCategory === 'All' || app.category === selectedCategory
      const matchesSearch = searchQuery.trim() === '' || 
        app.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchQuery])

  // Count helper
  const getCategoryCount = (category) => {
    if (category === 'All') return APPLICATIONS.length
    return APPLICATIONS.filter(app => app.category === category).length
  }

  return (
    <div className="relative min-h-screen pb-16">
      
      {/* Premium background artwork */}
      <div className="fixed inset-0 -z-20 pointer-events-none overflow-hidden select-none">
        <img 
          src={nexusBg} 
          alt="" 
          className="w-full h-full object-cover opacity-[0.04] mix-blend-multiply scale-105 filter blur-[0.5px]" 
        />
      </div>

      {/* 3D Glowing Ambient Orbs */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] rounded-full bg-indigo-400/20 blur-[150px] animate-float-1"></div>
        <div className="absolute top-[40%] -right-[10%] w-[50vw] h-[50vw] rounded-full bg-cyan-400/15 blur-[150px] animate-float-2"></div>
        <div className="absolute -bottom-[20%] left-[20%] w-[55vw] h-[55vw] rounded-full bg-violet-400/10 blur-[150px] animate-float-1"></div>
      </div>

      {/* Decorative Grid Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-25 -z-10 pointer-events-none"></div>

      {/* Main Header / Layout wrapper */}
      <header className="w-full max-w-7xl mx-auto px-4 pt-4 flex flex-col sm:flex-row gap-3 sm:gap-0 justify-between items-center relative z-20">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Sparkle className="w-5 h-5 text-white animate-pulse" />
          </div>
          <span className="font-outfit font-bold text-lg tracking-wider bg-gradient-to-r from-indigo-800 to-slate-800 bg-clip-text text-transparent">
            THE NEXUS
          </span>
        </div>
        
        {/* Search Input in Header */}
        <div className="relative w-full max-w-[280px] sm:w-48 md:w-64">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-3.5 h-3.5" />
          </span>
          <input 
            type="text"
            placeholder="Search workspaces..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8.5 pr-8 py-1.5 rounded-full border border-slate-200 bg-white/70 text-slate-800 placeholder-slate-400 text-xs focus:outline-none focus:border-indigo-500/40 focus:bg-white transition-all duration-300 shadow-sm"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-[10px] text-slate-400 hover:text-slate-655"
            >
              Clear
            </button>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="w-full max-w-7xl mx-auto px-4 mt-12 md:mt-20 relative z-10">
        
        {/* HERO SECTION */}
        <section className="text-center max-w-3xl mx-auto mb-8 md:mb-12">
          {/* Active web app pill badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-200 bg-indigo-50 text-indigo-600 font-semibold text-xs tracking-wider uppercase mb-6 shadow-[0_2px_10px_rgba(99,102,241,0.04)] select-none">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            ⚡ 9 Active Production Web Apps
          </div>

          {/* Title */}
          <h1 className="font-outfit text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-none text-slate-900">
            The Nexus <span className="text-gradient">Workspace</span>
          </h1>

          {/* Subtitle */}
          <p className="text-slate-600 text-lg md:text-xl font-normal leading-relaxed">
            A curated ecosystem of high-performance productivity engines, automated testing sandboxes, and developer utilities built by Girish.
          </p>
        </section>        {/* NAVIGATION & UTILITIES */}
        <div className="flex justify-center max-w-5xl mx-auto mb-12 px-2">
          
          {/* DYNAMIC FILTER SWITCHER */}
          <nav className="flex items-center justify-start sm:justify-center p-1 rounded-full border border-slate-200/80 bg-slate-100/60 backdrop-blur-md overflow-x-auto max-w-full no-scrollbar flex-nowrap sm:flex-wrap gap-1">
            {categories.map((category) => {
              const isActive = selectedCategory === category
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-4 md:px-5 py-2 text-xs md:text-sm font-semibold rounded-full transition-all duration-300 outline-none select-none shrink-0 ${
                    isActive 
                      ? 'bg-white border border-indigo-500/25 text-indigo-650 shadow-[0_2px_12px_rgba(99,102,241,0.06)]' 
                      : 'border border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-200/40'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {category === 'All' && <LayoutGrid className="w-3.5 h-3.5" />}
                    {category === 'Productivity & Habits' && <Activity className="w-3.5 h-3.5" />}
                    {category === 'QA & Automation' && <Terminal className="w-3.5 h-3.5" />}
                    {category === 'Dev Tools & Vaults' && <Code className="w-3.5 h-3.5" />}
                    {category}
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-200 text-slate-500'}`}>
                      {getCategoryCount(category)}
                    </span>
                  </span>
                </button>
              )
            })}
          </nav>
        </div>

        {/* ECOSYSTEM GRID (BENTO CARD ARCHITECTURE) */}
        {filteredApps.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {filteredApps.map((app) => {
              const styles = CATEGORY_STYLES[app.category] || CATEGORY_STYLES['Dev Tools & Vaults']
              const PrimaryIcon = app.primaryIcon
              const SecondaryIcon = app.secondaryIcon

              return (
                <article
                  key={app.id}
                  className={`glass-card p-6 rounded-2xl border border-slate-200/60 transition-all duration-500 group relative flex flex-col justify-between hover:-translate-y-1 hover:z-20 ${styles.glowClass}`}
                >
                  
                  {/* Background clipping wrapper (restricts graphics to rounded card corners while allowing tooltips to bleed out) */}
                  <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden rounded-2xl">
                    {app.cardBg && (
                      <>
                        <img 
                          src={app.cardBg} 
                          alt="" 
                          className="w-full h-full object-cover opacity-[0.03] group-hover:opacity-[0.09] transition-all duration-700 scale-105 group-hover:scale-100 mix-blend-multiply"
                        />
                        {/* Light overlay to ensure text readability */}
                        <div className="absolute inset-0 bg-white/10 group-hover:bg-transparent transition-all duration-500"></div>
                      </>
                    )}
                    {/* Decorative corner grid background on group-hover */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-indigo-500/5 to-cyan-500/5 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>

                  <div className="relative z-10">
                    {/* Top Meta info */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <span className={`text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full border ${styles.badgeStyle}`}>
                          {app.category}
                        </span>
                        {/* Faint large index watermark in the empty space of header */}
                        <span className="font-outfit text-5xl font-black text-slate-800/15 group-hover:text-slate-800/35 select-none transition-colors duration-500 leading-none">
                          {app.index}
                        </span>
                      </div>
                      
                      {/* Interactive Dual Icons */}
                      <div className="flex items-center gap-1.5">
                        <div className={`p-2.5 rounded-xl transition-all duration-500 ${styles.iconBg}`}>
                          <PrimaryIcon className="w-4 h-4" />
                        </div>
                        {SecondaryIcon && (
                          <div className="p-2.5 rounded-xl bg-slate-50 text-slate-400 group-hover:text-slate-500 group-hover:bg-slate-100 transition-all duration-500 border border-slate-100">
                            <SecondaryIcon className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Card Title */}
                    <h2 className="font-outfit text-xl font-bold text-slate-800 group-hover:text-slate-900 mb-3 tracking-wide transition-colors duration-300">
                      {app.title}
                    </h2>

                    {/* Card Description */}
                    <p className="text-slate-500 text-sm leading-relaxed mb-6 font-normal group-hover:text-slate-600 transition-colors duration-300">
                      {app.description}
                    </p>
                  </div>

                  <div className="relative z-10">
                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {app.tags.map((tag) => (
                        <span 
                          key={tag} 
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-md transition-all duration-300 ${styles.tagBg}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Footer */}
                    <div className="flex items-center gap-2 pt-4 border-t border-slate-100">
                      <a 
                        href={app.appUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:brightness-110 shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 active:scale-[0.98] transition-all duration-300 select-none cursor-pointer"
                      >
                        <span>Launch App</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </a>
                      
                      <button 
                        onClick={() => setActiveManualApp(app)}
                        data-tooltip="View End-User Manual"
                        className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/50 text-slate-400 hover:text-indigo-650 hover:bg-slate-100 hover:border-slate-300 active:scale-[0.96] transition-all duration-300 cursor-pointer focus:outline-none"
                      >
                        <BookOpen className="w-4.5 h-4.5" />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          /* Empty Search State */
          <div className="text-center py-20 glass-card max-w-lg mx-auto rounded-3xl border border-slate-200 p-8">
            <HelpCircle className="w-12 h-12 text-slate-400 mx-auto mb-4 animate-bounce" />
            <h3 className="text-lg font-outfit font-bold text-slate-800 mb-2">No workspaces found</h3>
            <p className="text-sm text-slate-500 mb-6">
              We couldn't find any app matching "{searchQuery}" in this category.
            </p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="px-4 py-2 bg-indigo-50 text-indigo-650 border border-indigo-100 hover:bg-indigo-100 rounded-full text-xs font-semibold transition-all animate-pulse"
            >
              Reset Filters
            </button>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="w-full max-w-7xl mx-auto px-4 mt-24 text-center relative z-10">
        <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent w-full mb-8"></div>
        <p className="text-xs text-slate-500 tracking-wider">
          Designed and Orchestrated by Girish. Powered by Antigravity.
        </p>
        <p className="text-[10px] text-slate-400 mt-2 font-mono">
          &copy; {new Date().getFullYear()} The Nexus Workspace. All rights reserved.
        </p>
      </footer>

      {activeManualApp && (
        <UserManualModal 
          app={activeManualApp} 
          onClose={() => setActiveManualApp(null)} 
        />
      )}
    </div>
  )
}

function UserManualModal({ app, onClose }) {
  const [activeSection, setActiveSection] = useState(0)

  useEffect(() => {
    // Disable body scroll when modal is active
    document.body.style.overflow = 'hidden'
    
    // Keyboard ESC key listener
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  if (!app) return null

  const styles = CATEGORY_STYLES[app.category] || CATEGORY_STYLES['Dev Tools & Vaults']
  const PrimaryIcon = app.primaryIcon  // Sidebar navigation sections for Chronicle AI
  const CHRONICLE_SECTIONS = [
    { title: '1. Logging Tasks', icon: Clock },
    { title: '2. Reviewing Metrics', icon: Activity },
    { title: '3. AI Coaching', icon: Sparkles },
    { title: '4. Customizing Tags', icon: Sliders },
    { title: '5. Installing & Offline', icon: Cpu }
  ]

  // Sidebar navigation sections for Playwright Tutorial
  const PLAYWRIGHT_SECTIONS = [
    { title: '1. Getting Started', icon: Terminal },
    { title: '2. Interface Features', icon: Sliders },
    { title: '3. Search & AI Assistant', icon: Search },
    { title: '4. Practice Sandbox', icon: Layers },
    { title: '5. Editing Curriculum', icon: FileText }
  ]

  // Sidebar navigation sections for Playwright Sandbox
  const SANDBOX_SECTIONS = [
    { title: '1. Getting Started', icon: Terminal },
    { title: '2. UI Controls & Tables', icon: Sliders },
    { title: '3. Async & DOM Piercing', icon: Cpu },
    { title: '4. Auth, APIs & Wizard', icon: Lock },
    { title: '5. Best Practices', icon: Sparkles }
  ]

  // Sidebar navigation sections for SleekHabits
  const SLEEKHABITS_SECTIONS = [
    { title: '1. Overview & Trackers', icon: LayoutGrid },
    { title: '2. Deep Work Timer', icon: Clock },
    { title: '3. Quick Log & Goals', icon: Sliders },
    { title: '4. Gamification & XP', icon: Sparkles },
    { title: '5. Analytics & AI Coach', icon: Cpu }
  ]

  const sections = 
    app.id === 'chronicle-ai' ? CHRONICLE_SECTIONS :
    app.id === 'playwright-tutorial' ? PLAYWRIGHT_SECTIONS :
    app.id === 'playwright-sandbox' ? SANDBOX_SECTIONS :
    SLEEKHABITS_SECTIONS

  const hasManual = ['chronicle-ai', 'playwright-tutorial', 'playwright-sandbox', 'sleekhabits'].includes(app.id)

  return (
    <div 
      className="fixed inset-0 bg-slate-900/30 backdrop-blur-md z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-white/90 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-2xl max-w-5xl w-full h-[85vh] flex flex-col overflow-hidden animate-scale-in relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Large faint background watermark */}
        <span className="absolute right-6 top-16 font-outfit text-8xl font-black text-slate-850/5 select-none pointer-events-none">
          {app.index}
        </span>

        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 md:p-6 border-b border-slate-100 bg-white/40 z-10">
          <div className="flex items-center gap-3">
            <span className={`text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full border ${styles.badgeStyle}`}>
              {app.category}
            </span>
            <h2 className="font-outfit text-lg sm:text-2xl font-bold text-slate-800 tracking-wide">
              {app.title} Manual
            </h2>
          </div>
          
          <button 
            onClick={onClose}
            className="p-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-655 transition-all active:scale-95 cursor-pointer focus:outline-none"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden z-10">
          {hasManual ? (
            <>
              {/* Sidebar Navigation */}
              <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-slate-100 p-3 md:p-4 flex flex-row md:flex-col gap-1 overflow-x-auto no-scrollbar md:overflow-x-visible shrink-0 bg-slate-50/40">
                {sections.map((section, idx) => {
                  const Icon = section.icon
                  const isActive = activeSection === idx
                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveSection(idx)}
                      className={`flex items-center gap-2.5 px-4 py-3 text-xs md:text-sm font-semibold rounded-xl transition-all duration-300 w-auto md:w-full shrink-0 md:shrink text-left outline-none whitespace-nowrap md:whitespace-normal select-none cursor-pointer ${
                        isActive 
                          ? 'bg-white border border-indigo-500/25 text-indigo-650 shadow-sm' 
                          : 'border border-transparent text-slate-500 hover:text-slate-850 hover:bg-slate-200/40'
                      }`}
                    >
                      <Icon className="w-4.5 h-4.5 shrink-0" />
                      <span className="truncate">{section.title}</span>
                    </button>
                  )
                })}
              </div>

              {/* Content viewport */}
              <div className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar bg-white/30">
                {app.id === 'chronicle-ai' ? (
                  <>
                    {activeSection === 0 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">1. Logging Your Daily Work (Planner View)</h3>
                          <p className="text-slate-600 text-sm leading-relaxed font-normal">
                            The <strong>Planner</strong> is where you schedule your day and record how you spent your time. Keep your schedule distraction-free and structured.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-outfit text-xs font-bold text-slate-400 uppercase tracking-wider">How to Log a Task</h4>
                          
                          <div className="grid gap-3">
                            {[
                              { step: '1', title: 'Create a Row', desc: 'Click "Add Another Task" at the bottom of the table to insert a new row.' },
                              { step: '2', title: 'Task Name', desc: 'Type a description of your work (e.g., "Write project proposal" or "Code review").' },
                              { step: '3', title: 'Planned vs. Actual Time', desc: 'Enter "Intended (Hrs)" for planned time and "Actual (Hrs)" for how long you actually spent completing it.' },
                              { step: '4', title: 'Tag Category', desc: 'Click one of the color pills to tag your task category (e.g., #Coding and testing or #Meetings).' },
                              { step: '5', title: 'Productivity Rating', desc: 'Slide the Score slider (from 1 to 5) to rate how focused you were during the task block.' }
                            ].map((item) => (
                              <div key={item.step} className="flex gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50/80 transition-colors">
                                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-violet-50 text-violet-600 border border-violet-100 text-xs font-bold shrink-0">
                                  {item.step}
                                </span>
                                <div>
                                  <h5 className="text-sm font-bold text-slate-800">{item.title}</h5>
                                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100/50 space-y-2">
                          <div className="flex items-center gap-2 text-indigo-700 font-bold text-sm font-outfit">
                            <Sparkles className="w-4.5 h-4.5 shrink-0 text-indigo-500 animate-pulse" />
                            <span>Fast Logging Utilities</span>
                          </div>
                          <ul className="text-xs text-slate-600 space-y-2 list-disc list-inside leading-relaxed pl-1">
                            <li><strong>Quick Add Presets:</strong> Tap preset tags (e.g. <em>Sprint planning</em>, <em>Technical Research</em>) in the header to instantly create a pre-configured task row.</li>
                            <li><strong>Copy Previous Day:</strong> Clone yesterday's task checklist with one click to quickly start your day.</li>
                            <li><strong>Copy from Specific Date:</strong> Use the date selector to duplicate rows from any custom calendar day.</li>
                          </ul>
                        </div>

                        <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-100/60 border border-slate-200/50 text-xs text-slate-500">
                          <Info className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" />
                          <p className="leading-relaxed">
                            <strong>Save Indicators:</strong> Chronicle AI auto-saves your task when you click out of an input box or slider. The row state transitions from a white <strong>"Save"</strong> button to a green checkmark <strong>"Saved"</strong> badge automatically.
                          </p>
                        </div>
                      </div>
                    )}

                    {activeSection === 1 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">2. Reviewing Your Metrics (Dashboard View)</h3>
                          <p className="text-slate-600 text-sm leading-relaxed font-normal">
                            The <strong>Dashboard</strong> aggregates your operational logs and provides clean, visual insights into your focus habits.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-4 rounded-xl border border-slate-150 bg-white shadow-sm space-y-2">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-outfit">Date Range Selectors</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              Filter your dashboard by <strong>Current Week</strong>, <strong>Monthly View</strong>, or set a <strong>Custom Range</strong> with the calendar start/end selectors in the toolbar.
                            </p>
                          </div>
                          <div className="p-4 rounded-xl border border-slate-150 bg-white shadow-sm space-y-2">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-outfit">XP and Streaks</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              Earn <strong>+10 XP</strong> for every task row scheduled. Maintain consistency to grow your consecutive day streak widget!
                            </p>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-outfit text-xs font-bold text-slate-400 uppercase tracking-wider">Metrics Breakdown</h4>
                          <div className="space-y-3">
                            {[
                              { name: 'Time Completed', desc: 'Progress bar tracking cumulative actual hours vs. planned hours. Helps check if you are overworking.' },
                              { name: 'Intentionality Ratio', desc: 'Measures planning accuracy. High ratios indicate your time spent aligned perfectly with your intended schedule.' },
                              { name: 'Avg Focus Rating', desc: 'Weighted average of your task focus scores (1-5), helping check overall mental clarity.' }
                            ].map((metric, idx) => (
                              <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                                <h5 className="text-sm font-bold text-slate-800">{metric.name}</h5>
                                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{metric.desc}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100/50 space-y-2">
                          <h4 className="text-sm font-bold text-indigo-700 font-outfit">Dashboard Charts &amp; Records</h4>
                          <ul className="text-xs text-slate-600 space-y-1.5 list-disc list-inside leading-relaxed pl-1">
                            <li><strong>Intentionality Matrix:</strong> Visual comparison bar chart tracking planned vs actual hours day-by-day.</li>
                            <li><strong>Category Distribution:</strong> A donut segment breakdown displaying where your hours are allocated.</li>
                            <li><strong>Productivity Heatmap:</strong> A grid layout showing logged activity frequency over the last 16 weeks.</li>
                            <li><strong>Export Utilities:</strong> Click <strong>"Export CSV"</strong> to download a spreadsheet, or <strong>"Copy Markdown"</strong> to get a markdown table.</li>
                          </ul>
                        </div>
                      </div>
                    )}

                    {activeSection === 2 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">3. Receiving AI Coaching (Coach Reports)</h3>
                          <p className="text-slate-600 text-sm leading-relaxed font-normal">
                            Receive personalized performance reviews and action plans based on your daily data, analyzed by Google Gemini API.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-outfit text-xs font-bold text-slate-400 uppercase tracking-wider">Requesting a Coaching Review</h4>
                          <div className="grid gap-3">
                            {[
                              { step: '1', title: 'Open Coach Tab', desc: 'Go to the Coach Report tab in the primary header navigation.' },
                              { step: '2', title: 'Select Personality Tone', desc: 'Choose a coach voice, ranging from "Direct & Candid" to "Sarcastic Critic" or "Positive Affirmation".' },
                              { step: '3', title: 'Analyze Performance', desc: 'Click "Analyze Performance" to trigger the model and generate your report.' }
                            ].map((item) => (
                              <div key={item.step} className="flex gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-cyan-50 text-cyan-600 border border-cyan-100 text-xs font-bold shrink-0">
                                  {item.step}
                                </span>
                                <div>
                                  <h5 className="text-sm font-bold text-slate-800">{item.title}</h5>
                                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-violet-50/50 border border-violet-100/50 space-y-2">
                          <h4 className="text-sm font-bold text-violet-700 font-outfit">Navigating the Report</h4>
                          <ul className="text-xs text-slate-600 space-y-2 list-disc list-inside leading-relaxed pl-1">
                            <li><strong>Executive Summary:</strong> Fast assessment highlighting strengths and productivity blocks.</li>
                            <li><strong>Accomplishments:</strong> Sleek card panels highlighting your weekly accomplishments.</li>
                            <li><strong>Interactive Recommendations Checklist:</strong> Action items suggested by the AI coach. You can click to check off items as you complete them.</li>
                          </ul>
                        </div>

                        <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-100/60 border border-slate-200/50 text-xs text-slate-500">
                          <Info className="w-4.5 h-4.5 text-slate-400 shrink-0 mt-0.5" />
                          <p className="leading-relaxed">
                            <strong>Printing &amp; PDF:</strong> Click <strong>"Print Report"</strong> to print or export as PDF. Sidebars, tabs, and menus are automatically hidden for standard document layouts.
                          </p>
                        </div>
                      </div>
                    )}

                    {activeSection === 3 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">4. Customizing Your Tags (Settings View)</h3>
                          <p className="text-slate-600 text-sm leading-relaxed font-normal">
                            Configure customized task tags to track and filter your workspaces based on your workflow.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-outfit text-xs font-bold text-slate-400 uppercase tracking-wider">Creating Tag Categories</h4>
                          <div className="grid gap-3">
                            {[
                              { step: '1', title: 'Open Settings', desc: 'Find the "Custom Category Tag Manager" card in the Settings panel.' },
                              { step: '2', title: 'Configure Tag Badge', desc: 'Type your custom tag name (the hashtag # is prefixed automatically).' },
                              { step: '3', title: 'Select Tag Color', desc: 'Choose from the color pills or use the custom color picker for a custom HEX code.' },
                              { step: '4', title: 'Save Tag', desc: 'Click "Add Category Tag" to immediately add it to your planner dropdowns.' }
                            ].map((item) => (
                              <div key={item.step} className="flex gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-violet-50 text-violet-600 border border-violet-100 text-xs font-bold shrink-0">
                                  {item.step}
                                </span>
                                <div>
                                  <h5 className="text-sm font-bold text-slate-800">{item.title}</h5>
                                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100/50 space-y-2">
                          <h4 className="text-sm font-bold text-indigo-700 font-outfit">Editing &amp; Deleting Tags</h4>
                          <ul className="text-xs text-slate-605 space-y-1.5 list-disc list-inside leading-relaxed pl-1">
                            <li><strong>Edit Tag:</strong> Click "Edit" next to any tag to change its label or color, then click "Save".</li>
                            <li><strong>Delete Tag:</strong> Click "Delete" next to a tag to remove it from future selections. Existing task logs using this deleted tag will retain the name but default to an outline format.</li>
                          </ul>
                        </div>
                      </div>
                    )}

                    {activeSection === 4 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">5. Installing the Application (PWA Setup)</h3>
                          <p className="text-slate-600 text-sm leading-relaxed font-normal">
                            Configure Chronicle AI as a standalone Progressive Web App on your mobile device or desktop.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-4 rounded-xl border border-slate-150 bg-white shadow-sm space-y-2">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-outfit">iOS Safari Setup</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              Open the web app in Safari, tap the <strong>Share</strong> button, scroll down, and select <strong>"Add to Home Screen"</strong>.
                        </p>
                          </div>
                          <div className="p-4 rounded-xl border border-slate-150 bg-white shadow-sm space-y-2">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-outfit">Android Chrome Setup</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              Open the web app in Chrome, tap the three dots in the top-right, and select <strong>"Install App"</strong> or <strong>"Add to Home Screen"</strong>.
                        </p>
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100/50 space-y-3">
                          <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm font-outfit">
                            <WifiOff className="w-4.5 h-4.5 shrink-0" />
                            <span>Zero-Interruption Offline Mode</span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed pl-1">
                            Log tasks, drag score sliders, and update tags even with a weak or disconnected network. All data changes are saved in an in-browser <strong>IndexedDB local cache</strong>.
                          </p>
                          <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold pl-1">
                            <Layers className="w-3.5 h-3.5" />
                            <span>Automatic Background Sync</span>
                          </div>
                          <p className="text-[11px] text-slate-500 leading-relaxed pl-1">
                            As soon as your device goes back online, Chronicle AI background syncs all pending updates to your cloud database automatically.
                          </p>
                        </div>
                      </div>
                    )}
                  </>
                ) : app.id === 'playwright-tutorial' ? (
                  /* Playwright Tutorial manual content */
                  <>
                    {activeSection === 0 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">1. Getting Started</h3>
                          <p className="text-slate-600 text-sm leading-relaxed font-normal">
                            To run the **Playwright Tutorial Web Application** locally, follow these standard initialization steps.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-outfit text-xs font-bold text-slate-400 uppercase tracking-wider">Step-by-step Setup</h4>
                          
                          <div className="grid gap-3">
                            {[
                              { step: '1', title: 'Check Node.js Installation', desc: 'Ensure Node.js version 20.0 or higher is installed on your local computer.' },
                              { step: '2', title: 'Install Dependencies', desc: 'Open your terminal in the cloned root folder and run "npm install".' },
                              { step: '3', title: 'Start Dev Server', desc: 'Launch the Vite development server locally by executing "npm run dev".' },
                              { step: '4', title: 'Open in Browser', desc: 'The server runs by default on http://localhost:5173. Open it to start learning.' }
                            ].map((item) => (
                              <div key={item.step} className="flex gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50/85 transition-colors">
                                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-cyan-50 text-cyan-600 border border-cyan-100 text-xs font-bold shrink-0">
                                  {item.step}
                                </span>
                                <div>
                                  <h5 className="text-sm font-bold text-slate-800">{item.title}</h5>
                                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-slate-100/60 border border-slate-200/50 space-y-2">
                          <h4 className="text-xs font-bold text-slate-450 uppercase tracking-wider font-outfit">Quick Terminal Reference</h4>
                          <pre className="text-xs text-slate-650 bg-white p-3 rounded-lg border border-slate-150 font-mono leading-relaxed overflow-x-auto">
{`# 1. Install packages
npm install

# 2. Run local server
npm run dev`}
                          </pre>
                        </div>
                      </div>
                    )}

                    {activeSection === 1 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">2. Key Interface Features</h3>
                          <p className="text-slate-600 text-sm leading-relaxed font-normal">
                            The platform provides several user experience features designed to facilitate hands-on learning.
                          </p>
                        </div>

                        <div className="space-y-4">
                          {[
                            { title: 'Dynamic Resizable Sidebar', desc: 'Drag the right border of the sidebar to resize it anywhere from 200px to 600px. Click the Menu toggle in the header to fully collapse it to focus on writing code.' },
                            { title: 'Progress Tracking & Metrics', desc: 'A real-time progress bar tracks your document completion percentage. Completed items show green checkmarks, and stats are saved in localStorage.' },
                            { title: 'Dark & Light Themes', desc: 'Toggle between dark and light modes using the Sun/Moon header icon. The app respects your system prefers-color-scheme by default.' }
                          ].map((feature, idx) => (
                            <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                              <h5 className="text-sm font-bold text-slate-800">{feature.title}</h5>
                              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{feature.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeSection === 2 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">3. Search &amp; AI Assistant</h3>
                          <p className="text-slate-650 text-sm leading-relaxed font-normal">
                            Open the integrated search palette by pressing <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-xs font-mono">Cmd + K</kbd> (Mac) or <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-205 text-xs font-mono">Ctrl + K</kbd> (Windows).
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-4 rounded-xl border border-slate-150 bg-white shadow-sm space-y-2">
                            <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs md:text-sm font-outfit">
                              <Search className="w-4 h-4 text-indigo-500" />
                              <span>Mode A: Local Search</span>
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              Performs instantaneous, client-side keyword matches across all Markdown curriculum headings. Fast navigation with Arrow keys.
                            </p>
                          </div>
                          <div className="p-4 rounded-xl border border-slate-150 bg-white shadow-sm space-y-2">
                            <div className="flex items-center gap-2 text-cyan-700 font-bold text-xs md:text-sm font-outfit">
                              <Sparkles className="w-4 h-4 text-cyan-500 animate-pulse" />
                              <span>Mode B: AI Assistant</span>
                            </div>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              Ask the AI questions. Powered by OpenAI GPT-4o, the assistant fetches matching sections, processes context, and returns targeted answers.
                            </p>
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-cyan-50/50 border border-cyan-100/50 space-y-2">
                          <h4 className="text-xs font-bold text-cyan-800 uppercase tracking-wider font-outfit">Setup Recommendation</h4>
                          <p className="text-xs text-slate-600 leading-relaxed pl-1">
                            To enable AI-powered semantic search questions, ensure you configure your API key in your root <code>.env</code> file:
                          </p>
                          <pre className="text-xs text-slate-650 bg-white p-2.5 rounded-lg border border-slate-150 font-mono leading-relaxed overflow-x-auto mt-2">
VITE_OPENAI_API_KEY=your_openai_api_key_here
                          </pre>
                        </div>
                      </div>
                    )}

                    {activeSection === 3 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">4. Playwright Sandbox Labs</h3>
                          <p className="text-slate-600 text-sm leading-relaxed font-normal">
                            Practice E2E scripts against real-world QA challenges in the integrated sandbox.
                          </p>
                        </div>

                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2 max-h-[40vh] overflow-y-auto custom-scrollbar">
                          <h4 className="text-xs font-bold text-slate-405 uppercase tracking-wider font-outfit mb-3">14 Practice Challenges</h4>
                          <div className="grid gap-2">
                            {[
                              { id: '1', title: 'Basic UI Controls', desc: 'Radio buttons, checkboxes, visibility verification.' },
                              { id: '2', title: 'Forms & Controls', desc: 'Character counters, masked inputs, file dropzones.' },
                              { id: '3', title: 'Multi-Type Dropdowns', desc: 'Dependent selections, searchable comboboxes.' },
                              { id: '4', title: 'Tables & Grids', desc: 'Pagination, parsing tables, sorting columns.' },
                              { id: '5', title: 'Async Challenges', desc: 'Delayed overlays, dynamic async loaders.' },
                              { id: '6', title: 'DOM & Locating', desc: 'Shadow DOM, nested iframes, browser alert boxes.' },
                              { id: '7', title: 'Advanced Actions', desc: 'Drag-and-drop, sliders, hover menus.' },
                              { id: '8', title: 'Calendars & Pickers', desc: 'Interactive ranges and custom calendars.' },
                              { id: '9', title: 'Multi-Tab & Windows', desc: 'Browser popups, tabs, target redirects.' },
                              { id: '10', title: 'Geolocation & Permissions', desc: 'Coordinate spoofing, mocking locations.' },
                              { id: '11', title: 'Storage & Auth', desc: 'Token caching, sessionStorage, session timeouts.' },
                              { id: '12', title: 'API Sandbox', desc: 'Bearer token headers, hybrid UI/API verification.' },
                              { id: '13', title: 'Form Wizard', desc: 'Multi-step forms flow, input steps validation.' },
                              { id: '14', title: 'POM & Loops Lab', desc: 'Page Object Model structures, fixtures, looping tests.' }
                            ].map((lab) => (
                              <div key={lab.id} className="flex gap-3 text-xs border-b border-slate-100 pb-2">
                                <span className="font-bold text-cyan-600 shrink-0 w-5">#{lab.id}</span>
                                <div>
                                  <strong className="text-slate-800">{lab.title}</strong>
                                  <span className="text-slate-500 ml-1.5">— {lab.desc}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <a 
                          href="https://playwright-sandbox.vercel.app/" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-xs text-indigo-600 hover:text-indigo-750 font-bold hover:underline"
                        >
                          <span>Open Playwright Practice Sandbox directly</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    )}

                    {activeSection === 4 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">5. Editing &amp; Expanding the Curriculum</h3>
                          <p className="text-slate-600 text-sm leading-relaxed font-normal">
                            The learning curriculum is fully modular, allowing you to append new chapters.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <div className="grid gap-3">
                            {[
                              { step: '1', title: 'Add Markdown Files', desc: 'Create standard Markdown (.md) documents inside the docs/ directory.' },
                              { step: '2', title: 'Register in Sidebars config', desc: 'Add the unique path ID (relative docs path without extension) to the list in src/sidebars.ts.' },
                              { step: '3', title: 'Vite Hot-Reloading', desc: 'Vite reads the update instantly, auto-rendering the chapter with progressive checkmarks active.' }
                            ].map((item) => (
                              <div key={item.step} className="flex gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100 text-xs font-bold shrink-0">
                                  {item.step}
                                </span>
                                <div>
                                  <h5 className="text-sm font-bold text-slate-800">{item.title}</h5>
                                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                ) : app.id === 'playwright-sandbox' ? (
                  /* Playwright Sandbox manual content */
                  <>
                    {activeSection === 0 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">1. Getting Started</h3>
                          <p className="text-slate-600 text-sm leading-relaxed font-normal">
                            To run the **Playwright Automation Practice Sandbox** locally, follow these standard initialization steps.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <h4 className="font-outfit text-xs font-bold text-slate-400 uppercase tracking-wider">Step-by-step Setup</h4>
                          
                          <div className="grid gap-3">
                            {[
                              { step: '1', title: 'Verify Node.js Version', desc: 'Ensure you have Node.js version 20 or higher installed on your machine.' },
                              { step: '2', title: 'Install Dependencies', desc: 'Navigate to the project root in your terminal and run "npm install".' },
                              { step: '3', title: 'Launch Development Server', desc: 'Run "npm run dev" to spin up the local Next.js development server.' },
                              { step: '4', title: 'Access the Sandbox', desc: 'Open http://localhost:3000 in your browser to view the automation dashboard.' }
                            ].map((item) => (
                              <div key={item.step} className="flex gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50/85 transition-colors">
                                <span className="flex items-center justify-center w-7 h-7 rounded-full bg-cyan-50 text-cyan-600 border border-cyan-100 text-xs font-bold shrink-0">
                                  {item.step}
                                </span>
                                <div>
                                  <h5 className="text-sm font-bold text-slate-800">{item.title}</h5>
                                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{item.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100/50 space-y-2">
                          <h4 className="text-sm font-bold text-indigo-750 font-outfit">User Interface Layout</h4>
                          <ul className="text-xs text-slate-600 space-y-2 list-disc list-inside leading-relaxed pl-1">
                            <li><strong>Sticky Header:</strong> Quick links to dashboard and a grouped dropdown for all 13 challenges.</li>
                            <li><strong>Testing Status Badge:</strong> A pulsing green indicator showing that all automation hooks are active.</li>
                            <li><strong>Dashboard Cards Grid:</strong> Isolated sections labeled with sequential numbers and tagging attributes.</li>
                          </ul>
                        </div>
                      </div>
                    )}

                    {activeSection === 1 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">2. UI Controls &amp; Data Grids</h3>
                          <p className="text-slate-600 text-sm leading-relaxed font-normal">
                            Master the automation of basic inputs, file upload zones, tagging lists, and dynamic data tables.
                          </p>
                        </div>

                        <div className="space-y-4">
                          {[
                            { title: 'Basic Controls & Visibility', desc: 'Verify gender radio group states, toggle visibility grids, and validate class changes on checkbox actions.' },
                            { title: 'Forms Validation & File Chooser', desc: 'Test real-time password strength updates, debounced username lookup API checks, phone mask formatting, and E2E multi-file drag-and-drop zones.' },
                            { title: 'Dropdown Types & Comboboxes', desc: 'Select options in native select elements, type in searchable suggestions comboboxes, clear tag selections, and verify cascading dependent dropdown changes.' },
                            { title: 'Tables sorting & paginations', desc: 'Extract row lists, check cell values, sorting columns (ascending/descending) by clicking headers, search filtration, and paginate rows.' }
                          ].map((item, idx) => (
                            <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                              <h5 className="text-sm font-bold text-slate-800">{item.title}</h5>
                              <p className="text-xs text-slate-505 mt-1 leading-relaxed">{item.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeSection === 2 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">3. Async Operations, DOM Piercing &amp; Tab Contexts</h3>
                          <p className="text-slate-600 text-sm leading-relaxed font-normal">
                            Test non-deterministic loads, piercing standard boundary encapsulation structures, and window switching.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="p-4 rounded-xl border border-slate-150 bg-white shadow-sm space-y-2">
                            <h4 className="text-xs font-bold text-indigo-700 uppercase tracking-wider font-outfit">Async Spinners</h4>
                            <p className="text-xs text-slate-505 leading-relaxed">
                              Wait for progressive elements, dynamic spin loaders, and API AJAX race conditions without using hardcoded sleeps.
                            </p>
                          </div>
                          <div className="p-4 rounded-xl border border-slate-150 bg-white shadow-sm space-y-2">
                            <h4 className="text-xs font-bold text-cyan-700 uppercase tracking-wider font-outfit">Shadow DOM Piercing</h4>
                            <p className="text-xs text-slate-505 leading-relaxed">
                              Pierce standard iFrames and custom components enclosed inside Shadow roots using Playwright selector engine.
                            </p>
                          </div>
                          <div className="p-4 rounded-xl border border-slate-150 bg-white shadow-sm space-y-2">
                            <h4 className="text-xs font-bold text-violet-700 uppercase tracking-wider font-outfit">Multi-Tab redirects</h4>
                            <p className="text-xs text-slate-505 leading-relaxed">
                              Monitor window.open calls and target="_blank" redirection paths. Toggle context between parent and secondary tabs.
                            </p>
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-cyan-50/50 border border-cyan-100/50 space-y-2">
                          <h4 className="text-xs font-bold text-cyan-800 uppercase tracking-wider font-outfit">Advanced Mouse Interactions</h4>
                          <ul className="text-xs text-slate-600 space-y-2 list-disc list-inside leading-relaxed pl-1">
                            <li><strong>Pointer Events:</strong> Simulate hover menus, double click, and right-click configurations.</li>
                            <li><strong>Drawing Canvas:</strong> Write automation script that triggers exact drag coordinates across canvas boards.</li>
                            <li><strong>Key modifiers:</strong> Send hotkey commands like Control+Shift+S to check system state adjustments.</li>
                          </ul>
                        </div>
                      </div>
                    )}

                    {activeSection === 3 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">4. Storage, APIs, and Wizard Workflows</h3>
                          <p className="text-slate-600 text-sm leading-relaxed font-normal">
                            Check state retention structures, location requests, wizard progression logic, and request mocking procedures.
                          </p>
                        </div>

                        <div className="space-y-4">
                          {[
                            { title: 'Geolocation & Browser Permissions', desc: 'Spoof Latitude/Longitude metrics and grant/deny camera/microphone requests dynamically inside your runner script.' },
                            { title: 'Session Cache & Authentications', desc: 'Login, save cookies, and write sessionStorage JSON to reuse cookies across parallel threads. Assert auto-logout alerts.' },
                            { title: 'API Intercepts & Mocking', desc: 'Intercept fetch requests, mock JSON response payloads, customize custom authorization headers, and execute direct E2E API checks.' },
                            { title: 'Guided Wizards Flow', desc: 'Automate progress checkouts. Test step validation logic and verify that backtracking actions preserves input states.' }
                          ].map((item, idx) => (
                            <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                              <h5 className="text-sm font-bold text-slate-800">{item.title}</h5>
                              <p className="text-xs text-slate-505 mt-1 leading-relaxed">{item.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeSection === 4 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">5. Locator Best Practices</h3>
                          <p className="text-slate-600 text-sm leading-relaxed font-normal">
                            Rely on robust Playwright locator strategies to write E2E automation tests that resist layout changes.
                          </p>
                        </div>

                        <div className="space-y-4">
                          {[
                            { title: '1. Test ID Selectors (data-testid)', desc: 'The sandbox includes data-testid properties for key interaction elements. Target these with page.getByTestId("draggable-box").' },
                            { title: '2. Role Locators', desc: 'Target HTML5 semantic tags directly: page.getByRole("button", { name: "Submit" }).' },
                            { title: '3. Text Assertions', desc: 'Verify alerts, errors, and success tags: expect(page.getByText("Dropped Successfully!")).toBeVisible();' }
                          ].map((tip, idx) => (
                            <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                              <h5 className="text-sm font-bold text-slate-800">{tip.title}</h5>
                              <p className="text-xs text-slate-505 mt-1 leading-relaxed">{tip.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  /* SleekHabits manual content */
                  <>
                    {activeSection === 0 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">1. Overview &amp; Premium Trackers</h3>
                          <p className="text-slate-600 text-sm leading-relaxed font-normal">
                            SleekHabits organizes your daily self-improvement cycle into beautiful, interactive trackers right on your main dashboard.
                          </p>
                        </div>

                        <div className="space-y-4">
                          {[
                            { title: '🛌 Sleep Tracker Heatmap', desc: 'A 4-week grid visualization of sleep consistency. Click any day square to log rest hours. Cells scale from Light Pink (deficit) to Deep Ruby (8.5+ hours).' },
                            { title: '🎭 Mood & Energy Curve', desc: 'Log your energy and motivation using 5 wellness states (Peak, High, Good, Meh, Awful). Displays a smooth SVG Bezier curve showing mood trends over 7 days.' },
                            { title: '📋 Daily Habits Checklist', desc: 'Organizes tasks by category. Complete checkbox boolean habits or adjust progress-based items (like read count) with simple +/- controls.' },
                            { title: '💧 Hydration Tracker Card', desc: 'Pre-loaded utility to track water portions. Tap +250ml or +500ml quick-add controls to reach your 3000ml (3L) daily target.' }
                          ].map((tracker, idx) => (
                            <div key={idx} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                              <h5 className="text-sm font-bold text-slate-800">{tracker.title}</h5>
                              <p className="text-xs text-slate-550 mt-1 leading-relaxed">{tracker.desc}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeSection === 1 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">2. Focus &amp; Deep Work (Pomodoro Timer)</h3>
                          <p className="text-slate-600 text-sm leading-relaxed font-normal">
                            An immersive focus environment designed to block distractions and ease you into a state of deep flow.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-4 rounded-xl border border-slate-150 bg-white shadow-sm space-y-2">
                            <h4 className="text-xs font-bold text-indigo-755 uppercase tracking-wider font-outfit">Focus Timer Settings</h4>
                            <ul className="text-xs text-slate-500 space-y-1.5 list-disc list-inside leading-relaxed">
                              <li><strong>Timer Presets:</strong> Quickly toggle between 25-minute and 50-minute Pomodoro sessions.</li>
                              <li><strong>Manual Logging:</strong> Use the vertical slider controls to quickly adjust logged minutes by 15-minute intervals.</li>
                            </ul>
                          </div>
                          <div className="p-4 rounded-xl border border-slate-150 bg-white shadow-sm space-y-2">
                            <h4 className="text-xs font-bold text-cyan-755 uppercase tracking-wider font-outfit">Minimalist Fullscreen</h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                              Tap the expand button to open Deep Focus. Highlights a clean, distraction-free overlay screen with a wave visualization that flows relative to remaining time.
                            </p>
                          </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-violet-50/50 border border-violet-100/50 space-y-3">
                          <h4 className="text-xs font-bold text-violet-850 uppercase tracking-wider font-outfit">Synthesized Ambient Sounds</h4>
                          <div className="grid gap-2">
                            {[
                              { sound: '🌧️ Rain', desc: 'Low-pass filtered Brownian noise simulating soft rain.' },
                              { sound: '🌊 Ocean Waves', desc: 'Brownian noise modulated by a low-frequency oscillator.' },
                              { sound: '🌌 Space Drone', desc: 'Triangle-wave chords with a slow frequency sweeping filter.' }
                            ].map((sound, idx) => (
                              <div key={idx} className="flex justify-between items-center text-xs pb-1.5 border-b border-violet-100/30">
                                <strong>{sound.sound}</strong>
                                <span className="text-slate-550 text-right">{sound.desc}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeSection === 2 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">3. Quick Log &amp; Goal Planner</h3>
                          <p className="text-slate-655 text-sm leading-relaxed font-normal">
                            Frictionless dashboards to help you submit daily logs and schedule future milestone accomplishments.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors space-y-2">
                            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded-md bg-indigo-50 border border-indigo-100 text-xs font-semibold text-indigo-650">⚡ Quick Log Modal</span>
                            </h4>
                            <p className="text-xs text-slate-550 leading-relaxed">
                              Tap the Quick Log button beside the date selector to open a unified input sheet. Submit sleep duration, water index, mood ratings, and scheduled habits simultaneously to trigger XP confetti animations.
                            </p>
                          </div>

                          <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors space-y-2">
                            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                              <span className="px-2 py-0.5 rounded-md bg-cyan-50 border border-cyan-100 text-xs font-semibold text-cyan-650">🎯 Long-Term Goal Planner</span>
                            </h4>
                            <p className="text-xs text-slate-550 leading-relaxed">
                              Step back from daily details to structure achievements. Define master goals, establish milestones, and organize checklists of granular subtasks with custom XP incentives.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeSection === 3 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">4. Gamification, XP, &amp; Badges</h3>
                          <p className="text-slate-655 text-sm leading-relaxed font-normal">
                            Every productive wellness action rewards experience points. Advance your level progress ring in the dashboard header!
                          </p>
                        </div>

                        <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100/50 space-y-2">
                          <h4 className="text-xs font-bold text-indigo-850 uppercase tracking-wider font-outfit mb-3">XP Reward Table (300 XP Per Level)</h4>
                          <div className="grid gap-2 text-xs">
                            {[
                              { action: 'Complete Daily Habit', points: '+15 XP' },
                              { action: 'Deep Focus Work', points: '+1 XP per focus minute' },
                              { action: 'Log Rest Sleep', points: '+5 XP per sleep hour' },
                              { action: 'Complete Goal Milestone', points: '+100 XP' },
                              { action: 'Complete Goal Subtask', points: '+20 XP' }
                            ].map((row, idx) => (
                              <div key={idx} className="flex justify-between items-center pb-2 border-b border-indigo-100/30">
                                <span className="text-slate-600 font-semibold">{row.action}</span>
                                <span className="font-bold text-indigo-650 font-mono">{row.points}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-outfit text-xs font-bold text-slate-400 uppercase tracking-wider">Unlockable Achievement Badges</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                            {[
                              { icon: '🧘', name: 'Mindfulness Monk', desc: 'Log a mindfulness habit 7 days consecutively.' },
                              { icon: '⚡', name: 'Deep Flow Wizard', desc: 'Focus 120+ minutes in a single day.' },
                              { icon: '👑', name: 'Consistent King', desc: 'Achieve 100% habit completions on 3 days.' },
                              { icon: '😴', name: 'Healthy Sleeper', desc: 'Log 7 to 9 hours of sleep on 5 separate days.' }
                            ].map((badge, idx) => (
                              <div key={idx} className="p-3 rounded-xl border border-slate-100 bg-slate-50/50 flex gap-2">
                                <span className="text-lg shrink-0">{badge.icon}</span>
                                <div>
                                  <strong>{badge.name}</strong>
                                  <p className="text-[11px] text-slate-500 mt-0.5">{badge.desc}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeSection === 4 && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-outfit text-xl font-bold text-slate-800 mb-2">5. Analytics &amp; AI Advisor</h3>
                          <p className="text-slate-600 text-sm leading-relaxed font-normal">
                            Analyze correlations between your sleep, focus, and habits, and consult SleekCoach.
                          </p>
                        </div>

                        <div className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 space-y-3 hover:bg-slate-50 transition-colors">
                          <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded-md bg-indigo-50 border border-indigo-100 text-xs font-semibold text-indigo-650">📊 Analysis Charts</span>
                          </h4>
                          <p className="text-xs text-slate-550 leading-relaxed">
                            Features interactive Recharts layouts comparing habit checks (0/1 binary lines) against continuous parameters (focus minutes and rest sleep duration) to identify wellness correlations.
                          </p>
                        </div>

                        <div className="p-4 rounded-2xl bg-cyan-50/50 border border-cyan-100/50 space-y-2">
                          <div className="flex items-center gap-2 text-cyan-805 font-bold text-xs md:text-sm font-outfit">
                            <Sparkles className="w-4 h-4 text-cyan-500 animate-pulse" />
                            <span>SleekCoach AI Performance Assistant</span>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed pl-1">
                            Consult with your chatbot performance coach. The assistant stays updated on dashboard logs and focus completions, suggesting custom habits and sending motivation updates.
                          </p>
                        </div>
                      </div>
                    )}
                  </>
                )}
              </div>
            </>
          ) : (
            /* General App "Coming Soon" View */
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8 max-w-md mx-auto space-y-6">
              <div className={`p-5 rounded-full ${styles.iconBg} border border-slate-200/50 shadow-sm animate-pulse`}>
                <PrimaryIcon className="w-12 h-12" />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-outfit text-xl font-bold text-slate-800">User Manual Coming Soon</h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  We are compiling the complete guide and documentation for <strong>{app.title}</strong>. It will feature structural guides, setup tips, and tutorials.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50/50 border border-slate-100 w-full text-left space-y-2">
                <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-outfit">Key Features to Explore</h4>
                <ul className="text-xs text-slate-600 space-y-1.5">
                  {app.tags.map((tag) => (
                    <li key={tag} className="flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full bg-slate-400`} />
                      <span>{tag}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a 
                href={app.appUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:brightness-110 shadow-lg shadow-indigo-500/10 hover:shadow-indigo-500/20 active:scale-95 transition-all select-none cursor-pointer"
              >
                <span>Launch App Directly</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-2 z-10">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 border border-slate-200 bg-white hover:bg-slate-50 hover:text-slate-700 transition-all select-none cursor-pointer focus:outline-none"
          >
            Close
          </button>
          
          <a
            href={app.appUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-cyan-500 hover:brightness-110 shadow-md transition-all select-none cursor-pointer"
          >
            <span>Launch App</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  )
}

export default App

