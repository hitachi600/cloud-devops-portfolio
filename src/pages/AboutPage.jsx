import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Shield,
  GraduationCap,
  Briefcase,
  Award,
  ArrowRight,
  FileText,
  Printer,
  X,
  CheckCircle2,
  MapPin,
  Copy,
  Check,
  ChevronDown,
  Terminal,
} from 'lucide-react'
import { MILESTONES, PROFILE, PROGRESSION_STEPS } from '../data/portfolioData'

const TIMELINE_FILTERS = ['All', 'Internship', 'Projects', 'Education']

export default function AboutPage() {
  const [showResume, setShowResume] = useState(false)
  const [resumeTab, setResumeTab] = useState('overview')
  const [selectedLayer, setSelectedLayer] = useState(PROGRESSION_STEPS[0])
  const [copiedCmd, setCopiedCmd] = useState(false)
  const [timelineFilter, setTimelineFilter] = useState('All')
  const [expandedMilestone, setExpandedMilestone] = useState(MILESTONES[0].title)

  const copySampleCommand = async () => {
    try {
      await navigator.clipboard.writeText(selectedLayer.sampleCmd)
      setCopiedCmd(true)
      setTimeout(() => setCopiedCmd(false), 1800)
    } catch {
      setCopiedCmd(false)
    }
  }

  const filteredMilestones = MILESTONES.filter((m) => {
    if (timelineFilter === 'All') return true
    if (timelineFilter === 'Internship') return m.title.includes('Intern')
    if (timelineFilter === 'Education') return m.title.includes('B.E.')
    return m.title.includes('CloudOps') || m.title.includes('EnterpriseIQ')
  })

  return (
    <div className="relative min-h-screen bg-[#060b16] eng-grid">
      {/* Captain America Tactical Navy, Cobalt & Silver Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-blue-600/15 blur-[140px]" />
        <div className="absolute bottom-0 -left-32 w-[460px] h-[460px] rounded-full bg-slate-300/10 blur-[140px]" />
        <svg
          viewBox="0 0 600 600"
          className="absolute -right-40 top-24 w-[620px] h-[620px] opacity-[0.06]"
        >
          <circle cx="300" cy="300" r="270" fill="none" stroke="#ef4444" strokeWidth="18" />
          <circle cx="300" cy="300" r="215" fill="none" stroke="#e2e8f0" strokeWidth="18" />
          <circle cx="300" cy="300" r="160" fill="none" stroke="#3b82f6" strokeWidth="18" />
          <circle cx="300" cy="300" r="105" fill="none" stroke="#e2e8f0" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-14">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-blue-500/35 text-xs font-mono text-blue-300">
            <Shield className="w-4 h-4 text-blue-400" />
            <span>SENTINEL DOSSIER // PROFESSIONAL NARRATIVE</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            Disciplined{' '}
            <span className="bg-gradient-to-r from-blue-400 via-slate-100 to-red-400 bg-clip-text text-transparent">
              Cloud Foundations
            </span>{' '}
            &amp; Engineering Journey
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Built from the ground up — from CCNA networking packets and Linux kernels to AWS
            cloud infrastructure, Python automation, and declarative GitOps pipelines.
          </p>
        </div>

        {/* Narrative Card */}
        <div className="glass-panel rounded-3xl border border-blue-500/30 p-7 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap gap-2.5 text-xs font-mono">
              <span className="px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/35 text-blue-300 font-semibold">
                {PROFILE.internship}
              </span>
              <span className="px-3 py-1 rounded-full bg-slate-200/10 border border-slate-300/30 text-slate-200 font-semibold">
                {PROFILE.degree}
              </span>
            </div>

            <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
              I am <strong>{PROFILE.name}</strong>, a Computer Science graduate (May 2026) from{' '}
              <span className="text-blue-300 font-medium">{PROFILE.university}</span> and a{' '}
              <strong>Cloud &amp; DevOps Engineer Intern</strong> at BDreamz Global Solution
              Private Limited (Chennai), bringing 6 months of hands-on internship and project
              experience in cloud infrastructure, security, automation, and monitoring.
            </p>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              My engineering ethos combines reliability with security-first execution: keyless
              OIDC pipelines, least-privilege IAM, Infrastructure as Code with Terraform,
              container orchestration on Docker and Kubernetes, and Linux + CCNA networking fluency.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono text-slate-300">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/40 border border-white/10">
                <MapPin className="w-3.5 h-3.5 text-blue-400" />
                {PROFILE.location}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/40 border border-white/10">
                <Award className="w-3.5 h-3.5 text-red-400" />
                Besant Technologies Certified
              </span>
            </div>
          </div>

          {/* Right Quick Profile / Resume Card */}
          <div className="lg:col-span-4 glass-card rounded-2xl border border-slate-300/20 p-6 space-y-4 text-center">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-blue-600/30 via-slate-200/20 to-red-600/30 border border-blue-400/40 flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-300" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Interactive Resume Briefing</h3>
              <p className="text-xs text-slate-400 mt-1">
                Inspect structured credentials, project metrics &amp; print directly.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowResume(true)}
              className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:brightness-110 text-white font-mono text-xs font-semibold transition cursor-pointer"
            >
              Open Resume Briefing
            </button>
            <Link
              to="/contact"
              className="block w-full py-2.5 px-4 rounded-xl border border-white/15 hover:bg-white/5 text-slate-200 font-mono text-xs transition"
            >
              Schedule Interview
            </Link>
          </div>
        </div>

        {/* Interactive 5-Step Core Engineering Progression */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
                01 // Interactive Systems Mastery
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                5-Layer Engineering Stack (Click any layer)
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-400">Packet -&gt; Kernel -&gt; Cloud -&gt; GitOps</span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROGRESSION_STEPS.map((item) => {
              const active = selectedLayer.step === item.step
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setSelectedLayer(item)}
                  className={`glass-panel rounded-2xl border p-5 text-left transition cursor-pointer ${
                    active
                      ? 'border-blue-400 bg-blue-500/10 shadow-[0_0_24px_rgba(59,130,246,0.2)]'
                      : 'border-white/10 hover:border-blue-400/40'
                  }`}
                >
                  <div className="text-xs font-mono font-bold text-blue-400 mb-2">
                    LAYER {item.step}
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{item.label}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.detail}</p>
                </button>
              )
            })}
          </div>

          {/* Interactive Layer Inspection Panel */}
          <div className="glass-panel rounded-2xl border border-blue-400/35 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2">
              <div className="text-xs font-mono text-blue-300 uppercase">
                Layer {selectedLayer.step} Deep-Dive — {selectedLayer.label}
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedLayer.tools.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-md bg-blue-500/15 border border-blue-400/30 text-xs font-mono text-blue-100"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 bg-black/60 border border-white/10 rounded-xl px-4 py-2.5 font-mono text-xs">
              <Terminal className="w-4 h-4 text-blue-400 shrink-0" />
              <code className="text-slate-200 truncate max-w-[280px] sm:max-w-md">
                {selectedLayer.sampleCmd}
              </code>
              <button
                type="button"
                onClick={copySampleCommand}
                className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white cursor-pointer shrink-0"
                title="Copy sample command"
              >
                {copiedCmd ? (
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Filterable & Expandable Milestones Timeline */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-red-400 uppercase tracking-widest">
                02 // Operational Timeline
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                Experience, Architecture &amp; Education
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {TIMELINE_FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setTimelineFilter(f)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition cursor-pointer ${
                    timelineFilter === f
                      ? 'bg-blue-600 text-white font-semibold'
                      : 'glass-card border border-white/10 text-slate-300 hover:text-white'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredMilestones.map((m, idx) => {
              const isExpanded = expandedMilestone === m.title
              return (
                <div
                  key={m.title}
                  className={`glass-panel rounded-2xl border transition ${
                    isExpanded ? 'border-blue-400/50' : 'border-white/10 hover:border-blue-500/35'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedMilestone(isExpanded ? '' : m.title)
                    }
                    className="w-full p-6 text-left flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/35 flex items-center justify-center text-blue-300 shrink-0">
                        {idx === 1 ? (
                          <Briefcase className="w-5 h-5" />
                        ) : idx === 3 ? (
                          <GraduationCap className="w-5 h-5" />
                        ) : (
                          <Shield className="w-5 h-5" />
                        )}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">{m.title}</h3>
                        <div className="text-xs font-mono text-blue-300 mt-0.5">
                          {m.period} • <span className="text-slate-400">{m.org}</span>
                        </div>
                      </div>
                    </div>

                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 transition-transform shrink-0 ${
                        isExpanded ? 'rotate-180 text-blue-300' : ''
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="px-6 pb-6 pt-0 space-y-3 border-t border-white/10 mt-1 pt-4">
                      <p className="text-sm text-slate-300 leading-relaxed">{m.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {m.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-blue-500/10 border border-blue-400/25 text-blue-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center pt-2">
          <Link
            to="/skills"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-slate-600 text-white font-mono text-sm font-semibold hover:brightness-110 transition"
          >
            <span>Proceed to Cloud &amp; DevOps Skills Arsenal</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Tabbed Resume Briefing Modal */}
      {showResume && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-panel max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-3xl border border-blue-500/40 p-6 sm:p-8 relative space-y-6">
            <button
              type="button"
              onClick={() => setShowResume(false)}
              className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
              aria-label="Close resume modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 pr-10">
              <div>
                <h2 className="text-2xl font-bold text-white">{PROFILE.name} — Resume</h2>
                <p className="text-xs font-mono text-blue-300 mt-1">
                  AWS Cloud • DevOps • Kubernetes • Terraform • Linux • CCNA • Python
                </p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-500/20 border border-blue-400/40 text-blue-200 text-xs font-mono hover:bg-blue-500/30 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save PDF</span>
              </button>
            </div>

            {/* Interactive Resume Tabs */}
            <div className="flex gap-2 border-b border-white/10 pb-3">
              {[
                { id: 'overview', label: 'Overview' },
                { id: 'skills', label: 'Technical Matrix' },
                { id: 'experience', label: 'Experience & Projects' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setResumeTab(t.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
                    resumeTab === t.id
                      ? 'bg-blue-600 text-white font-semibold'
                      : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {resumeTab === 'overview' && (
              <div className="space-y-4 text-sm text-slate-300">
                <p className="leading-relaxed">{PROFILE.summary}</p>
                <div className="grid sm:grid-cols-2 gap-3 text-xs font-mono">
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                    <span className="text-blue-300 font-bold">Degree:</span> {PROFILE.degree}
                  </div>
                  <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                    <span className="text-blue-300 font-bold">Certification:</span> Besant
                    Technologies Cloud Computing
                  </div>
                </div>
              </div>
            )}

            {resumeTab === 'skills' && (
              <div className="grid sm:grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
                  <span className="text-blue-300 font-bold">Cloud &amp; IaC:</span> AWS (EC2, S3,
                  IAM, VPC, Lambda, EKS, Bedrock), Terraform
                </div>
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
                  <span className="text-blue-300 font-bold">CI/CD &amp; GitOps:</span> Jenkins,
                  GitHub Actions (OIDC), ArgoCD, Helm, Docker
                </div>
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
                  <span className="text-blue-300 font-bold">Systems &amp; Network:</span> Linux
                  (Bash, Systemd, SSH), CCNA (TCP/IP, VLSM, OSPF)
                </div>
                <div className="p-3.5 rounded-xl bg-black/40 border border-white/10">
                  <span className="text-blue-300 font-bold">Code &amp; Observability:</span>{' '}
                  Python, Boto3, Flask, Pytest, Prometheus, Grafana
                </div>
              </div>
            )}

            {resumeTab === 'experience' && (
              <div className="space-y-2.5">
                {MILESTONES.map((item) => (
                  <div
                    key={item.title}
                    className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <div className="text-xs">
                      <div className="text-white font-semibold">
                        {item.title}{' '}
                        <span className="text-blue-300 font-mono">({item.period})</span>
                      </div>
                      <div className="text-slate-400 mt-0.5">{item.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
