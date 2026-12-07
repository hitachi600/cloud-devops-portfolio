import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Cpu,
  Cloud,
  Container,
  GitBranch,
  Terminal,
  Shield,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Server,
  Layers,
  Activity,
  Play,
  RefreshCw,
} from 'lucide-react'
import { CORE_PILLARS, PAGE_THEMES, PROFILE } from '../data/portfolioData'

const TYPED_LINES = [
  'Architecting Serverless & EKS Workloads on AWS',
  'Automating Zero-Key CI/CD with GitHub Actions & Jenkins',
  'Provisioning Reproducible Cloud Infra with Terraform',
  'Securing Linux Systems & CCNA Network Topologies',
]

const REACTOR_MODES = [
  {
    id: 'eks',
    label: 'CLUSTER ENGINE',
    value: 'AWS EKS + ArgoCD',
    coreMetric: '99.98%',
    coreLabel: 'UPTIME',
    summary: 'Auto-synced Helm releases on EKS with verified 34.84s GitOps rollback.',
    pillarId: 'iac',
  },
  {
    id: 'iac',
    label: 'IAC STATE',
    value: 'Terraform S3 Lock',
    coreMetric: 'v1.17',
    coreLabel: 'LOCKED',
    summary: 'Modular AWS VPC, IAM & EKS state stored in S3 with native locking.',
    pillarId: 'aws',
  },
  {
    id: 'sec',
    label: 'SECURITY GATE',
    value: '0 Trivy CVEs',
    coreMetric: 'OIDC',
    coreLabel: 'KEYLESS',
    summary: 'Zero static AWS keys; Gitleaks + Trivy container gates before ECR push.',
    pillarId: 'cicd',
  },
  {
    id: 'ops',
    label: 'AUTOMATION',
    value: 'Python & Bash',
    coreMetric: 'Boto3',
    coreLabel: 'READY',
    summary: 'Automated Linux systemd checks, CCNA subnetting & Flask/FastAPI APIs.',
    pillarId: 'linux',
  },
]

export default function HomePage() {
  const [lineIndex, setLineIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [activeMode, setActiveMode] = useState(REACTOR_MODES[0])
  const [checkingHealth, setCheckingHealth] = useState(false)
  const [latencies, setLatencies] = useState({
    eks: '14ms',
    s3: '11ms',
    bedrock: '28ms',
  })

  useEffect(() => {
    const current = TYPED_LINES[lineIndex]
    const delay = deleting ? 24 : charIndex === current.length ? 1600 : 45

    const timer = setTimeout(() => {
      if (!deleting && charIndex < current.length) {
        setCharIndex((c) => c + 1)
      } else if (!deleting && charIndex === current.length) {
        setDeleting(true)
      } else if (deleting && charIndex > 0) {
        setCharIndex((c) => c - 1)
      } else {
        setDeleting(false)
        setLineIndex((i) => (i + 1) % TYPED_LINES.length)
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [charIndex, deleting, lineIndex])

  const runHealthProbe = () => {
    if (checkingHealth) return
    setCheckingHealth(true)
    setTimeout(() => {
      setLatencies({
        eks: `${10 + Math.floor(Math.random() * 9)}ms`,
        s3: `${8 + Math.floor(Math.random() * 7)}ms`,
        bedrock: `${21 + Math.floor(Math.random() * 14)}ms`,
      })
      setCheckingHealth(false)
    }, 450)
  }

  const pillarIcons = {
    aws: Cloud,
    iac: Layers,
    cicd: GitBranch,
    linux: Server,
  }

  return (
    <div className="relative min-h-screen bg-[#07060a] eng-grid">
      {/* Iron Man Ambient Crimson & Gold Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-32 w-[520px] h-[520px] rounded-full bg-red-600/15 blur-[140px]" />
        <div className="absolute top-1/3 -right-32 w-[480px] h-[480px] rounded-full bg-amber-500/12 blur-[140px]" />
      </div>

      {/* HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-14 lg:pt-18 lg:pb-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-card border border-amber-500/35 text-xs font-mono text-amber-300">
              <Cpu className="w-4 h-4 text-red-400" />
              <span>MARK-XLII TELEMETRY // AWS • DEVOPS • LINUX • PYTHON</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-outfit tracking-tight leading-[1.08] text-white">
              Engineering Resilient{' '}
              <span className="bg-gradient-to-r from-red-500 via-amber-400 to-yellow-300 bg-clip-text text-transparent">
                Cloud Infrastructure
              </span>{' '}
              &amp; Automated{' '}
              <span className="bg-gradient-to-r from-amber-300 to-red-400 bg-clip-text text-transparent">
                DevOps Pipelines
              </span>
              .
            </h1>

            {/* Dynamic Typing Telemetry */}
            <div className="flex items-center gap-2 font-mono text-sm sm:text-base text-slate-200 bg-black/45 border border-red-500/25 rounded-xl px-4 py-2.5 w-fit max-w-full">
              <span className="text-amber-400 font-bold">&gt;_</span>
              <span className="truncate">{TYPED_LINES[lineIndex].slice(0, charIndex)}</span>
              <span className="w-2 h-4 bg-amber-400 animate-pulse inline-block shrink-0" />
            </div>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              Hi, I&apos;m <strong className="text-white">{PROFILE.name}</strong> — a{' '}
              <span className="text-amber-300 font-medium">{PROFILE.degree}</span> and{' '}
              <span className="text-red-300 font-medium">{PROFILE.internship}</span>. I build
              production-minded architectures across <strong>AWS</strong>,{' '}
              <strong>Docker &amp; Kubernetes</strong>, <strong>Terraform</strong>,{' '}
              <strong>Jenkins &amp; GitHub Actions</strong>, <strong>Linux</strong>,{' '}
              <strong>CCNA Networking</strong>, and <strong>Python</strong>.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 text-white font-semibold text-sm shadow-lg shadow-red-900/30 hover:brightness-110 transition"
              >
                <Container className="w-4 h-4" />
                <span>Explore Architecture Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/demo/cloudops"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-200 hover:bg-emerald-500/25 font-mono text-xs font-semibold transition"
              >
                <Play className="w-3.5 h-3.5 text-emerald-400" />
                <span>CloudOps Live Demo</span>
              </Link>

              <Link
                to="/demo/cloud-storage"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl glass-card border border-amber-500/35 text-amber-200 hover:bg-amber-500/10 font-mono text-xs font-semibold transition"
              >
                <Play className="w-3.5 h-3.5 text-amber-400" />
                <span>AWS S3 Live Demo</span>
              </Link>
            </div>

            {/* Direct Quick Links */}
            <div className="flex flex-wrap items-center gap-4 pt-2 text-slate-400 text-xs font-mono">
              <span className="uppercase tracking-wider text-slate-500">Direct Channels:</span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-amber-300 transition"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-amber-300 transition"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:text-amber-300 transition"
              >
                <Mail className="w-4 h-4" />
                <span>{PROFILE.email}</span>
              </a>
              <Link
                to="/terminal"
                className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 transition"
              >
                <Terminal className="w-4 h-4" />
                <span>CLI Shell</span>
              </Link>
            </div>
          </div>

          {/* Right Hero: Interactive Arc-Reactor Diagnostic HUD */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-md glass-panel rounded-3xl border border-red-500/35 p-6 sm:p-7 shadow-2xl overflow-hidden">
              {/* Top Metallic Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-[11px] font-mono text-amber-300 tracking-wider uppercase">
                  ARC DIAGNOSTIC // AP-SOUTH-1
                </span>
                <button
                  type="button"
                  onClick={runHealthProbe}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-amber-300 transition cursor-pointer"
                  title="Ping AWS Region Endpoints"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${checkingHealth ? 'animate-spin' : ''}`} />
                </button>
              </div>

              {/* Animated Arc-Reactor Circular Glow */}
              <div className="relative mx-auto w-52 h-52 sm:w-56 sm:h-56 flex items-center justify-center my-2">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-red-600/25 via-amber-500/20 to-cyan-400/25 blur-2xl animate-reactor-pulse" />

                <svg
                  viewBox="0 0 240 240"
                  className="absolute inset-0 w-full h-full animate-spin-slower"
                >
                  <circle
                    cx="120"
                    cy="120"
                    r="112"
                    fill="none"
                    stroke="rgba(245, 158, 11, 0.38)"
                    strokeWidth="2"
                    strokeDasharray="14 8 4 8"
                  />
                  <circle
                    cx="120"
                    cy="120"
                    r="102"
                    fill="none"
                    stroke="rgba(220, 38, 38, 0.45)"
                    strokeWidth="1.5"
                    strokeDasharray="30 12"
                  />
                </svg>

                <svg
                  viewBox="0 0 240 240"
                  className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] animate-spin-reverse"
                >
                  <circle
                    cx="120"
                    cy="120"
                    r="92"
                    fill="none"
                    stroke="rgba(56, 189, 248, 0.55)"
                    strokeWidth="4"
                    strokeDasharray="18 14"
                  />
                  <circle
                    cx="120"
                    cy="120"
                    r="76"
                    fill="none"
                    stroke="rgba(251, 191, 36, 0.55)"
                    strokeWidth="2"
                    strokeDasharray="6 10"
                  />
                </svg>

                <svg
                  viewBox="0 0 240 240"
                  className="absolute inset-10 w-[calc(100%-5rem)] h-[calc(100%-5rem)] animate-spin-slow"
                >
                  <circle
                    cx="120"
                    cy="120"
                    r="64"
                    fill="none"
                    stroke="rgba(56, 189, 248, 0.75)"
                    strokeWidth="3"
                    strokeDasharray="10 6"
                  />
                </svg>

                {/* Center Interactive Reactor Readout */}
                <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400/25 via-amber-400/20 to-red-600/30 border border-cyan-300/60 flex flex-col items-center justify-center shadow-[0_0_35px_rgba(56,189,248,0.45)] animate-reactor-pulse">
                  <Sparkles className="w-5 h-5 text-cyan-300 mb-0.5" />
                  <span className="font-mono text-xs font-bold text-white tracking-wider">
                    {activeMode.coreMetric}
                  </span>
                  <span className="font-mono text-[9px] text-amber-300">
                    {activeMode.coreLabel}
                  </span>
                </div>
              </div>

              {/* Active Mode Summary */}
              <div className="mt-3 p-3 rounded-xl bg-black/55 border border-amber-500/25 text-xs text-slate-300 leading-relaxed">
                <div className="flex items-center justify-between font-mono text-[10px] text-amber-300 mb-1">
                  <span>INSPECTING: {activeMode.value}</span>
                  <span className="text-emerald-400">EKS {latencies.eks} • S3 {latencies.s3}</span>
                </div>
                {activeMode.summary}
              </div>

              {/* Interactive Quadrant Buttons */}
              <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px]">
                {REACTOR_MODES.map((mode) => {
                  const selected = activeMode.id === mode.id
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setActiveMode(mode)}
                      className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                        selected
                          ? 'bg-gradient-to-r from-red-600/25 to-amber-500/20 border-amber-400/60 shadow-md'
                          : 'bg-black/45 border-white/10 hover:border-amber-500/35'
                      }`}
                    >
                      <div className="text-slate-400 text-[9px] flex items-center justify-between">
                        <span>{mode.label}</span>
                        {selected && <Activity className="w-3 h-3 text-amber-300" />}
                      </div>
                      <div className="text-white font-semibold mt-0.5 truncate">{mode.value}</div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE ENGINEERING PILLARS */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold">
              01 // Core Architecture Domains
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Cloud, Infrastructure &amp; Automation Stack
            </h2>
          </div>
          <Link
            to="/skills"
            className="text-xs font-mono text-amber-300 hover:text-amber-200 inline-flex items-center gap-1.5"
          >
            <span>Inspect Full Arsenal</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CORE_PILLARS.map((pillar) => {
            const Icon = pillarIcons[pillar.id] || Shield
            const isHighlighted = activeMode.pillarId === pillar.id
            return (
              <div
                key={pillar.id}
                onMouseEnter={() => {
                  const match = REACTOR_MODES.find((m) => m.pillarId === pillar.id)
                  if (match) setActiveMode(match)
                }}
                className={`glass-panel rounded-2xl border p-6 transition-all duration-300 group ${
                  isHighlighted
                    ? 'border-amber-400/60 shadow-[0_0_25px_rgba(245,158,11,0.12)] -translate-y-0.5'
                    : 'border-white/10 hover:border-amber-500/40'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600/25 to-amber-500/25 border border-amber-500/30 flex items-center justify-center text-amber-300 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-red-500/10 border border-red-500/30 text-red-300">
                    {pillar.metric}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
                <p className="text-[11px] font-mono text-amber-300/90 mt-1 mb-3">
                  {pillar.subtitle}
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">{pillar.description}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* SIX-MODULE PORTFOLIO NAVIGATION MATRIX */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="glass-panel rounded-3xl border border-red-500/25 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <span className="text-xs font-mono text-red-400 uppercase tracking-widest">
                02 // Multi-Theme Engineering Modules
              </span>
              <h2 className="text-2xl font-bold text-white mt-1">
                Explore All 6 Portfolio Sectors
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-400">
              Press Ctrl+K anywhere for Quick Jump
            </span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PAGE_THEMES.map((page) => (
              <Link
                key={page.path}
                to={page.path}
                className="p-4 rounded-2xl bg-black/45 border border-white/10 hover:border-white/25 hover:-translate-y-0.5 transition group flex items-center justify-between gap-3"
              >
                <div>
                  <div className={`text-[11px] font-mono font-bold ${page.accentText}`}>
                    {page.codename}
                  </div>
                  <div className="text-base font-bold text-white mt-0.5">{page.label}</div>
                  <div className="text-[11px] text-slate-400 mt-1">{page.themeLabel}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-1 transition shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
