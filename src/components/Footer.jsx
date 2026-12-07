import { Link, useLocation } from 'react-router-dom'
import { Cloud, Github, Linkedin, Mail, ArrowUp } from 'lucide-react'
import { PAGE_THEMES, PROFILE } from '../data/portfolioData'

export default function Footer() {
  const location = useLocation()
  const activeTheme =
    PAGE_THEMES.find((t) => t.path === location.pathname) ||
    (location.pathname.startsWith('/demo/') ? PAGE_THEMES[3] : PAGE_THEMES[0])

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#05060a]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2 text-sm font-mono text-slate-300">
            <Cloud className={`w-4 h-4 ${activeTheme.accentText}`} />
            <span>© 2026 {PROFILE.name} • AWS Cloud &amp; DevOps Engineer</span>
          </div>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="text-[11px] font-mono text-slate-400">
            {activeTheme.themeLabel}
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
          <Link
            to="/contact"
            className="hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Mail className="w-4 h-4" />
            <span>Contact</span>
          </Link>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="p-2 rounded-lg border border-white/10 hover:border-white/25 text-slate-300 hover:text-white transition"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
