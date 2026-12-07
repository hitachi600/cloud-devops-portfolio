import { useState } from 'react'
import {
  Mail,
  Linkedin,
  Github,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  Radio,
  Eye,
  Briefcase,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const ENGAGEMENT_PRESETS = [
  {
    id: 'cloud',
    label: 'AWS Cloud / DevOps Role',
    subject: 'AWS Cloud & DevOps Engineer Opportunity',
    template:
      'Hi Gautham,\n\nWe reviewed your CloudOps and EnterpriseIQ-AWS projects and would like to discuss an AWS Cloud / DevOps Engineer role with our team.',
  },
  {
    id: 'sre',
    label: 'SRE / Kubernetes Platform',
    subject: 'Site Reliability & Kubernetes Platform Role',
    template:
      'Hi Gautham,\n\nYour Terraform, ArgoCD, and EKS GitOps experience aligns well with our infrastructure team. Are you available for an introductory call?',
  },
  {
    id: 'interview',
    label: 'Technical Interview Invite',
    subject: 'Technical Interview Invitation — Gautham R',
    template:
      'Hi Gautham,\n\nWe would like to schedule a 30-minute technical discussion regarding your AWS, Linux, and DevOps experience.',
  },
]

export default function ContactPage() {
  const [copiedField, setCopiedField] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [showPreview, setShowPreview] = useState(false)
  const [activePreset, setActivePreset] = useState('')
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const copyValue = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      setTimeout(() => setCopiedField(''), 2000)
    } catch {
      setCopiedField('')
    }
  }

  const applyPreset = (preset) => {
    setActivePreset(preset.id)
    setForm((prev) => ({
      ...prev,
      subject: preset.subject,
      message: preset.template,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const mailtoSubject = encodeURIComponent(form.subject || 'Cloud / DevOps Opportunity')
    const mailtoBody = encodeURIComponent(
      `Hi Gautham,\n\nFrom: ${form.name} (${form.email})\n\n${form.message}`
    )
    window.location.href = `mailto:${PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4500)
  }

  return (
    <div className="relative min-h-screen bg-[#07080d] eng-grid">
      {/* Spider-Tech Charcoal, Crimson & Electric Blue Glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-36 -right-24 w-[500px] h-[500px] rounded-full bg-rose-600/15 blur-[150px]" />
        <div className="absolute bottom-0 -left-24 w-[480px] h-[480px] rounded-full bg-blue-600/15 blur-[150px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-rose-500/35 text-xs font-mono text-rose-300">
            <Radio className="w-4 h-4 text-rose-400 animate-pulse" />
            <span>COMMS // RECRUITER &amp; DIRECT CHANNELS</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            Connect with{' '}
            <span className="bg-gradient-to-r from-rose-400 via-red-400 to-blue-400 bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Open for full-time AWS Cloud Engineer, DevOps Engineer, SRE, and Python Backend
            opportunities. Immediate joiner.
          </p>
        </div>

        {/* 1-Click Recruiter Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href={`mailto:${PROFILE.email}`}
            className="glass-panel rounded-2xl border border-rose-500/30 hover:border-rose-400 p-5 text-center transition group"
          >
            <div className="w-11 h-11 mx-auto rounded-xl bg-rose-500/15 border border-rose-400/35 flex items-center justify-center text-rose-300 mb-3 group-hover:scale-110 transition-transform">
              <Mail className="w-5 h-5" />
            </div>
            <div className="font-bold text-white">Email</div>
            <div className="text-xs font-mono text-rose-200 mt-1 truncate">{PROFILE.email}</div>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel rounded-2xl border border-blue-500/30 hover:border-blue-400 p-5 text-center transition group"
          >
            <div className="w-11 h-11 mx-auto rounded-xl bg-blue-500/15 border border-blue-400/35 flex items-center justify-center text-blue-300 mb-3 group-hover:scale-110 transition-transform">
              <Linkedin className="w-5 h-5" />
            </div>
            <div className="font-bold text-white">LinkedIn</div>
            <div className="text-xs font-mono text-blue-200 mt-1">Gautham R</div>
          </a>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel rounded-2xl border border-white/15 hover:border-rose-400 p-5 text-center transition group"
          >
            <div className="w-11 h-11 mx-auto rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-slate-200 mb-3 group-hover:scale-110 transition-transform">
              <Github className="w-5 h-5" />
            </div>
            <div className="font-bold text-white">GitHub</div>
            <div className="text-xs font-mono text-slate-300 mt-1">{PROFILE.githubHandle}</div>
          </a>

          <a
            href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
            className="glass-panel rounded-2xl border border-blue-500/30 hover:border-blue-400 p-5 text-center transition group"
          >
            <div className="w-11 h-11 mx-auto rounded-xl bg-blue-500/15 border border-blue-400/35 flex items-center justify-center text-blue-300 mb-3 group-hover:scale-110 transition-transform">
              <Phone className="w-5 h-5" />
            </div>
            <div className="font-bold text-white">Phone</div>
            <div className="text-xs font-mono text-blue-200 mt-1">{PROFILE.phone}</div>
          </a>
        </div>

        {/* Contact Grid */}
        <div className="grid md:grid-cols-12 gap-8">
          {/* Left Details + Quick Copy Actions */}
          <div className="md:col-span-5 space-y-5">
            <div className="glass-panel rounded-2xl border border-white/10 p-6 space-y-4">
              <h2 className="text-lg font-bold text-white">Direct Telemetry &amp; Quick Copy</h2>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[11px] font-mono uppercase text-slate-400">
                    Location &amp; Primary AWS Region
                  </div>
                  <div className="text-sm text-white mt-0.5">
                    {PROFILE.location} • {PROFILE.awsRegion}
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => copyValue('email', PROFILE.email)}
                  className="w-full py-2.5 px-4 rounded-xl bg-blue-500/15 border border-blue-400/35 hover:bg-blue-500/25 text-blue-200 font-mono text-xs flex items-center justify-between gap-2 transition cursor-pointer"
                >
                  <span className="truncate">{PROFILE.email}</span>
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <Copy className="w-4 h-4 shrink-0" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => copyValue('phone', PROFILE.phone)}
                  className="w-full py-2.5 px-4 rounded-xl bg-black/45 border border-white/15 hover:border-rose-400/40 text-slate-200 font-mono text-xs flex items-center justify-between gap-2 transition cursor-pointer"
                >
                  <span>{PROFILE.phone}</span>
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <Copy className="w-4 h-4 shrink-0" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => copyValue('github', PROFILE.github)}
                  className="w-full py-2.5 px-4 rounded-xl bg-black/45 border border-white/15 hover:border-blue-400/40 text-slate-200 font-mono text-xs flex items-center justify-between gap-2 transition cursor-pointer"
                >
                  <span className="truncate">{PROFILE.github}</span>
                  {copiedField === 'github' ? (
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <Copy className="w-4 h-4 shrink-0" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Form with Smart Engagement Presets */}
          <div className="md:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass-panel rounded-3xl border border-white/10 p-6 sm:p-8 space-y-4"
            >
              {/* Quick Template Presets */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-rose-400" />
                    <span>Quick Inquiry Templates</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowPreview((p) => !p)}
                    className="inline-flex items-center gap-1 text-blue-300 hover:text-blue-200 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{showPreview ? 'Hide Preview' : 'Preview Payload'}</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {ENGAGEMENT_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => applyPreset(preset)}
                      className={`px-3 py-1.5 rounded-lg text-[11px] font-mono transition cursor-pointer ${
                        activePreset === preset.id
                          ? 'bg-gradient-to-r from-rose-600 to-blue-600 text-white font-semibold'
                          : 'bg-black/45 border border-white/10 text-slate-300 hover:border-blue-400/40'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Alex Rivera"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/15 focus:border-blue-400 outline-none text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-slate-300 uppercase mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="e.g. alex@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/15 focus:border-blue-400 outline-none text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="e.g. AWS Cloud / DevOps Engineer Role"
                  className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/15 focus:border-rose-400 outline-none text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 uppercase mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share role details, team stack, or interview schedule..."
                  className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/15 focus:border-blue-400 outline-none text-sm text-white resize-none"
                />
              </div>

              {showPreview && (
                <div className="p-3.5 rounded-xl bg-black/60 border border-blue-500/30 font-mono text-xs text-slate-300 space-y-1">
                  <div className="text-blue-300">TO: {PROFILE.email}</div>
                  <div>SUBJECT: {form.subject || '(none)'}</div>
                  <div className="text-slate-400 whitespace-pre-wrap pt-1">
                    {form.message || '(empty message)'}
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-rose-600 to-blue-600 hover:brightness-110 text-white font-mono text-sm font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message via Email Client</span>
              </button>

              {submitted && (
                <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-mono text-center">
                  Mail draft opened! You can also reach me directly at {PROFILE.email}.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
