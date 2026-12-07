import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Zap,
  Cloud,
  Container,
  GitBranch,
  Terminal,
  Network,
  Code2,
  Activity,
  Check,
  ArrowRight,
  Search,
  Copy,
} from 'lucide-react'
import { SKILLS_DATA } from '../data/portfolioData'

const CATEGORIES = [
  { id: 'all', label: 'All Arsenal' },
  { id: 'aws', label: 'AWS Cloud' },
  { id: 'containers', label: 'Docker & Kubernetes' },
  { id: 'cicd', label: 'Terraform & CI/CD' },
  { id: 'systems', label: 'Linux & CCNA' },
  { id: 'python', label: 'Python' },
]

function getSkillIcon(name) {
  if (name.includes('AWS')) return Cloud
  if (name.includes('Docker') || name.includes('Kubernetes')) return Container
  if (name.includes('Terraform') || name.includes('Jenkins')) return GitBranch
  if (name.includes('Linux')) return Terminal
  if (name.includes('CCNA')) return Network
  if (name.includes('Python')) return Code2
  return Activity
}

export default function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSkill, setSelectedSkill] = useState(SKILLS_DATA[0])
  const [copiedSnippet, setCopiedSnippet] = useState(false)

  const filteredSkills = SKILLS_DATA.filter((s) => {
    const matchesCat = activeCategory === 'all' || s.category === activeCategory
    const q = searchQuery.trim().toLowerCase()
    const matchesSearch =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.summary.toLowerCase().includes(q) ||
      s.highlights.some((h) => h.toLowerCase().includes(q))
    return matchesCat && matchesSearch
  })

  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(selectedSkill.snippet)
      setCopiedSnippet(true)
      setTimeout(() => setCopiedSnippet(false), 1800)
    } catch {
      setCopiedSnippet(false)
    }
  }

  return (
    <div className="relative min-h-screen bg-[#060913] eng-grid">
      {/* Thor Storm Slate, Lightning Cyan & Indigo Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-36 left-1/4 w-[520px] h-[520px] rounded-full bg-sky-500/14 blur-[140px]" />
        <div className="absolute bottom-0 right-10 w-[440px] h-[440px] rounded-full bg-indigo-600/14 blur-[140px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-sky-400/35 text-xs font-mono text-sky-300">
            <Zap className="w-4 h-4 text-sky-400" />
            <span>STORM // TECHNICAL ARSENAL &amp; TOOLING MATRIX</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            High-Voltage{' '}
            <span className="bg-gradient-to-r from-sky-300 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              Cloud &amp; DevOps Stack
            </span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Search, filter, and click any domain below to inspect real CLI commands, IaC patterns,
            and production project applications.
          </p>
        </div>

        {/* Search + Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-mono font-semibold transition cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-900/30'
                    : 'glass-card border border-white/10 text-slate-300 hover:text-white hover:border-sky-400/40'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tool (e.g. Terraform, OIDC)..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-black/50 border border-white/15 focus:border-sky-400 outline-none text-xs font-mono text-white"
            />
          </div>
        </div>

        {/* Interactive Skill Inspector Bar */}
        <div className="glass-panel rounded-2xl border border-sky-400/35 p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono text-sky-400 uppercase">
                Active Skill Inspector • Used in {selectedSkill.projectRef}
              </div>
              <h2 className="text-xl font-bold text-white mt-0.5">{selectedSkill.name}</h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-xs font-mono text-slate-300">
                Readiness:{' '}
                <span className="text-sky-300 font-bold">{selectedSkill.proficiency}%</span>
              </div>
              <div className="w-28 h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-sky-400 to-indigo-500 transition-all duration-500"
                  style={{ width: `${selectedSkill.proficiency}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 bg-black/65 border border-white/10 rounded-xl px-4 py-3 font-mono text-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <Terminal className="w-4 h-4 text-sky-400 shrink-0" />
              <code className="text-sky-100 truncate">{selectedSkill.snippet}</code>
            </div>
            <button
              type="button"
              onClick={copySnippet}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white cursor-pointer shrink-0"
            >
              {copiedSnippet ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
              <span>{copiedSnippet ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill) => {
            const Icon = getSkillIcon(skill.name)
            const isSelected = selectedSkill.name === skill.name
            return (
              <button
                key={skill.name}
                type="button"
                onClick={() => setSelectedSkill(skill)}
                className={`glass-panel rounded-2xl border p-6 text-left transition-all duration-300 flex flex-col justify-between group cursor-pointer ${
                  isSelected
                    ? 'border-sky-400 bg-sky-500/10 shadow-[0_0_26px_rgba(56,189,248,0.16)] -translate-y-0.5'
                    : 'border-white/10 hover:border-sky-400/50'
                }`}
              >
                <div className="space-y-4 w-full">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-11 h-11 rounded-xl bg-sky-500/15 border border-sky-400/35 flex items-center justify-center text-sky-300 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200">
                      {skill.level}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white">{skill.name}</h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">
                      {skill.summary}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-5 border-t border-white/10 space-y-2 w-full">
                  {skill.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-xs font-mono text-sky-200">
                      <Check className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </button>
            )
          })}
        </div>

        {/* Tooling Strip */}
        <div className="glass-panel rounded-2xl border border-sky-500/25 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center md:text-left">
            <div className="text-xs font-mono text-sky-400 uppercase tracking-wider">
              Ready to see this stack in production?
            </div>
            <div className="text-lg font-bold text-white">
              Launch live interactive demos for CloudOps &amp; AWS S3 Storage
            </div>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white font-mono text-xs font-semibold hover:brightness-110 transition shrink-0"
          >
            <span>View Projects Showcase</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
