import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { Cloud, Menu, X, Terminal, ShieldCheck, Search } from 'lucide-react'
import { PAGE_THEMES, PROFILE } from '../data/portfolioData'

export default function Navbar({ onOpenPalette }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const activeTheme =
    PAGE_THEMES.find((t) => t.path === location.pathname) ||
    (location.pathname.startsWith('/demo/') ? PAGE_THEMES[3] : PAGE_THEMES[0])

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#06070b]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <NavLink
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 group shrink-0"
        >
          <div
            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${activeTheme.navGlow} p-[1px] shadow-lg transition-all duration-300 group-hover:scale-105`}
          >
            <div className="w-full h-full rounded-[11px] bg-[#090b12] flex items-center justify-center">
              <Cloud className={`w-5 h-5 ${activeTheme.accentText}`} />
            </div>
          </div>
          <div>
            <div className="font-outfit font-bold text-lg tracking-tight text-white leading-none">
              GAUTHAM<span className={activeTheme.accentText}>.cloud</span>
            </div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mt-1">
              {activeTheme.codename}
            </div>
          </div>
        </NavLink>

        {/* Desktop 6-Page Navigation */}
        <nav className="hidden lg:flex items-center gap-1.5 bg-white/[0.03] border border-white/10 rounded-full px-2 py-1.5">
          {PAGE_THEMES.map((page) => (
            <NavLink
              key={page.path}
              to={page.path}
              className={({ isActive }) =>
                `px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200 ${
                  isActive
                    ? `bg-gradient-to-r ${page.navGlow} text-white shadow-md`
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`
              }
            >
              {page.label}
            </NavLink>
          ))}
        </nav>

        {/* Status, Quick Search & Console */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg glass-card border border-white/10 hover:border-white/25 text-xs font-mono text-slate-300 hover:text-white transition cursor-pointer"
            title="Quick Command Palette (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <span className="hidden md:inline">Quick Jump</span>
            <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-slate-300">
              Ctrl K
            </kbd>
          </button>

          <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border border-emerald-500/30">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-mono text-emerald-300 font-semibold">
              {PROFILE.status}
            </span>
          </div>

          <NavLink
            to="/terminal"
            className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ${activeTheme.accentBorder} ${activeTheme.accentBg} ${activeTheme.accentText} text-xs font-mono font-semibold hover:brightness-125 transition`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>CLI</span>
          </NavLink>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#080a10]/95 backdrop-blur-xl px-4 py-4 space-y-2">
          {PAGE_THEMES.map((page) => (
            <NavLink
              key={page.path}
              to={page.path}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-mono transition ${
                  isActive
                    ? `bg-gradient-to-r ${page.navGlow} text-white font-semibold`
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <span>{page.label}</span>
              <span className="text-[10px] opacity-80">{page.codename}</span>
            </NavLink>
          ))}
          <div className="pt-2 flex items-center gap-2 text-xs font-mono text-emerald-400 px-2">
            <ShieldCheck className="w-4 h-4" />
            <span>{PROFILE.degree}</span>
          </div>
        </div>
      )}
    </header>
  )
}
