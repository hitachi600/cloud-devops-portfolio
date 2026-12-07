import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Search,
  X,
  ArrowRight,
  Play,
  Copy,
  Check,
  Terminal,
  Compass,
} from 'lucide-react'
import { PAGE_THEMES, PROFILE } from '../data/portfolioData'

const DEMO_LINKS = [
  {
    label: 'CloudOps GitOps Live Demo',
    subtitle: 'Interactive CI/CD, ArgoCD rollback & FinOps simulator',
    path: '/demo/cloudops',
    tag: 'LIVE DEMO',
  },
  {
    label: 'AWS Cloud Storage Live Demo',
    subtitle: 'Interactive S3 vault, SSE-S3 & 300s presigned URL console',
    path: '/demo/cloud-storage',
    tag: 'LIVE DEMO',
  },
]

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    if (open) setQuery('')
  }, [open])

  if (!open) return null

  const q = query.trim().toLowerCase()

  const pages = PAGE_THEMES.filter(
    (p) =>
      p.label.toLowerCase().includes(q) ||
      p.codename.toLowerCase().includes(q) ||
      p.themeLabel.toLowerCase().includes(q)
  )

  const demos = DEMO_LINKS.filter(
    (d) => d.label.toLowerCase().includes(q) || d.subtitle.toLowerCase().includes(q)
  )

  const go = (path) => {
    navigate(path)
    onClose()
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-md flex items-start justify-center pt-20 px-4"
      onClick={onClose}
    >
      <div
        className="glass-panel w-full max-w-xl rounded-2xl border border-white/15 shadow-2xl overflow-hidden animate-page-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10 bg-black/50">
          <Search className="w-4 h-4 text-slate-400 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to page, live demo, or action..."
            className="w-full bg-transparent outline-none text-sm text-white placeholder:text-slate-500 font-mono"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
            aria-label="Close palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
          {pages.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 text-[10px] font-mono uppercase tracking-wider text-slate-400">
                Pages
              </div>
              {pages.map((p) => (
                <button
                  key={p.path}
                  type="button"
                  onClick={() => go(p.path)}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-white/10 text-left transition cursor-pointer group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Compass className={`w-4 h-4 shrink-0 ${p.accentText}`} />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white">{p.label}</div>
                      <div className="text-[11px] font-mono text-slate-400 truncate">
                        {p.codename}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-white transition shrink-0" />
                </button>
              ))}
            </div>
          )}

          {demos.length > 0 && (
            <div className="space-y-1">
              <div className="px-2 text-[10px] font-mono uppercase tracking-wider text-emerald-400">
                Interactive Live Demos
              </div>
              {demos.map((d) => (
                <button
                  key={d.path}
                  type="button"
                  onClick={() => go(d.path)}
                  className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-emerald-500/10 text-left transition cursor-pointer group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Play className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white">{d.label}</div>
                      <div className="text-[11px] text-slate-400 truncate">{d.subtitle}</div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 shrink-0">
                    {d.tag}
                  </span>
                </button>
              ))}
            </div>
          )}

          <div className="space-y-1 border-t border-white/10 pt-2">
            <div className="px-2 text-[10px] font-mono uppercase tracking-wider text-slate-400">
              Quick Actions
            </div>
            <button
              type="button"
              onClick={copyEmail}
              className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-white/10 text-left transition cursor-pointer"
            >
              <div className="flex items-center gap-3">
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 text-amber-400" />
                )}
                <span className="text-sm text-white">
                  {copied ? 'Email copied!' : `Copy Email (${PROFILE.email})`}
                </span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">CLIPBOARD</span>
            </button>
            <button
              type="button"
              onClick={() => go('/terminal')}
              className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-white/10 text-left transition cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span className="text-sm text-white">Open DevOps CLI Console</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400">SHELL</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
