import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Layers,
  ExternalLink,
  Github,
  Check,
  GitBranch,
  ArrowDown,
  X,
  Cpu,
  Play,
  Search,
  LayoutGrid,
  List,
} from 'lucide-react'
import { PROJECTS_DATA } from '../data/portfolioData'

const FILTERS = [
  { id: 'all', label: 'All Deployments' },
  { id: 'aws', label: 'AWS & Serverless' },
  { id: 'devops', label: 'DevOps & GitOps' },
  { id: 'python', label: 'Python' },
  { id: 'fullstack', label: 'Full-Stack' },
]

export default function ProjectsPage() {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [viewMode, setViewMode] = useState('cards')
  const [activeStages, setActiveStages] = useState({})
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    const matchesCat = filter === 'all' || p.category === filter
    const q = search.trim().toLowerCase()
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q))
    return matchesCat && matchesSearch
  })

  const selectTopologyNode = (projectId, idx) => {
    setActiveStages((prev) => ({ ...prev, [projectId]: idx }))
  }

  return (
    <div className="relative min-h-screen bg-[#08060e] vibranium-pattern">
      {/* Black Panther / Wakanda Kinetic Violet & Obsidian Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 right-1/4 w-[520px] h-[520px] rounded-full bg-purple-600/15 blur-[150px]" />
        <div className="absolute bottom-0 -left-24 w-[460px] h-[460px] rounded-full bg-fuchsia-500/10 blur-[150px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-purple-500/35 text-xs font-mono text-purple-300">
            <Layers className="w-4 h-4 text-purple-400" />
            <span>VIBRANIUM // PRODUCTION ARCHITECTURE &amp; DEPLOYMENTS</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            Cloud Architecture &amp;{' '}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-300 to-slate-200 bg-clip-text text-transparent">
              Live Deployments
            </span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Interactive architecture topologies, filterable stack tags, and live simulated demo
            sessions for CloudOps GitOps and AWS Cloud Storage.
          </p>
        </div>

        {/* Filter, Search & View Mode Controls */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-full text-xs font-mono font-semibold transition cursor-pointer ${
                  filter === f.id
                    ? 'bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white shadow-lg shadow-purple-900/30'
                    : 'glass-card border border-white/10 text-slate-300 hover:text-white hover:border-purple-400/40'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 w-full lg:w-auto justify-center">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by tech (EKS, Bedrock)..."
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-black/50 border border-white/15 focus:border-purple-400 outline-none text-xs font-mono text-white"
              />
            </div>

            <div className="flex items-center bg-black/50 border border-white/15 rounded-xl p-1">
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`p-1.5 rounded-lg cursor-pointer transition ${
                  viewMode === 'cards' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
                title="Detailed Architecture View"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg cursor-pointer transition ${
                  viewMode === 'grid' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
                title="Compact Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Projects Display */}
        <div className={viewMode === 'grid' ? 'grid md:grid-cols-2 gap-6' : 'space-y-8'}>
          {filteredProjects.map((project) => {
            const activeNodeIdx = activeStages[project.id] ?? 0
            return (
              <article
                key={project.id}
                className="glass-panel rounded-3xl border border-purple-500/25 hover:border-purple-400/50 p-6 sm:p-8 transition-all duration-300 flex flex-col justify-between"
              >
                <div className={viewMode === 'cards' ? 'grid lg:grid-cols-12 gap-8 items-start' : 'space-y-4'}>
                  {/* Project Info */}
                  <div
                    className={
                      viewMode === 'cards' && project.topology
                        ? 'lg:col-span-7 space-y-4'
                        : 'lg:col-span-12 space-y-4'
                    }
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/35 text-purple-200 text-xs font-mono font-semibold">
                        {project.badge}
                      </span>
                      <span className="text-xs font-mono text-slate-400">{project.tagline}</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-white">{project.title}</h2>

                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Highlights */}
                    <div className="grid sm:grid-cols-2 gap-2 pt-1">
                      {project.highlights.map((h) => (
                        <div key={h} className="flex items-start gap-2 text-xs font-mono text-slate-200">
                          <Check className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md bg-black/50 border border-white/10 text-[11px] font-mono text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3 pt-3">
                      {project.demoPath && (
                        <Link
                          to={project.demoPath}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-black text-xs font-mono font-bold hover:brightness-110 transition shadow-lg shadow-emerald-950/40"
                        >
                          <Play className="w-3.5 h-3.5" />
                          <span>Live Demo Session</span>
                        </Link>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white text-xs font-mono font-semibold hover:brightness-110 transition"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass-card border border-white/15 hover:border-purple-400/50 text-slate-200 text-xs font-mono transition"
                      >
                        <Github className="w-3.5 h-3.5 text-purple-300" />
                        <span>GitHub Repo</span>
                      </a>
                      {project.extraLinks.map((extra) => (
                        <a
                          key={extra.url}
                          href={extra.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl glass-card border border-white/10 hover:border-purple-400/40 text-slate-300 text-xs font-mono transition"
                        >
                          <GitBranch className="w-3.5 h-3.5 text-fuchsia-300" />
                          <span>{extra.label}</span>
                        </a>
                      ))}
                      {project.topology && (
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-purple-500/35 bg-purple-500/10 text-purple-200 hover:bg-purple-500/20 text-xs font-mono transition cursor-pointer"
                        >
                          <Cpu className="w-3.5 h-3.5" />
                          <span>Inspect Flow</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Interactive Architecture Topology Diagram */}
                  {viewMode === 'cards' && project.topology && (
                    <div className="lg:col-span-5 glass-card rounded-2xl border border-purple-500/25 p-5 space-y-3">
                      <div className="flex items-center justify-between border-b border-white/10 pb-2.5 text-xs font-mono">
                        <span className="text-white font-semibold">INTERACTIVE TOPOLOGY</span>
                        <span className="text-emerald-400 font-bold">CLICK LAYER</span>
                      </div>

                      {project.topology.map((node, idx) => {
                        const isNodeActive = activeNodeIdx === idx
                        return (
                          <div key={node.stage} className="space-y-2">
                            <button
                              type="button"
                              onClick={() => selectTopologyNode(project.id, idx)}
                              className={`w-full text-left p-3 rounded-xl border transition cursor-pointer ${
                                isNodeActive
                                  ? 'bg-purple-500/15 border-purple-400 shadow-md'
                                  : 'bg-black/55 border-white/10 hover:border-purple-400/40'
                              }`}
                            >
                              <div className="flex items-center justify-between text-[11px] font-mono">
                                <span className="text-purple-300 font-bold">
                                  0{idx + 1}. {node.stage}
                                </span>
                                {isNodeActive && (
                                  <span className="text-[10px] text-emerald-300">ACTIVE</span>
                                )}
                              </div>
                              <div className="text-xs text-slate-200 mt-1">{node.detail}</div>
                            </button>
                            {idx < project.topology.length - 1 && (
                              <div className="flex justify-center">
                                <ArrowDown className="w-4 h-4 text-purple-400/80" />
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Architecture Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel max-w-xl w-full rounded-3xl border border-purple-500/40 p-6 sm:p-8 relative space-y-5">
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-xs font-mono text-purple-300 uppercase">
                System Flow Breakdown
              </span>
              <h3 className="text-xl font-bold text-white mt-1">{selectedProject.title}</h3>
            </div>

            <div className="space-y-3">
              {selectedProject.topology.map((node, idx) => (
                <div
                  key={node.stage}
                  className="p-4 rounded-xl bg-black/50 border border-purple-500/20"
                >
                  <div className="text-xs font-mono text-purple-300 font-bold">
                    0{idx + 1}. {node.stage}
                  </div>
                  <div className="text-sm text-slate-200 mt-1">{node.detail}</div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3">
              {selectedProject.demoPath && (
                <Link
                  to={selectedProject.demoPath}
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 rounded-xl bg-emerald-500 text-black text-xs font-mono font-bold"
                >
                  Launch Live Demo
                </Link>
              )}
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-mono font-semibold cursor-pointer"
              >
                Close Breakdown
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
