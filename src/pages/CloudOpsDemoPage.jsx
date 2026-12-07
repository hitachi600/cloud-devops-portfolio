import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Play,
  RotateCcw,
  ShieldCheck,
  GitBranch,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  DollarSign,
  Server,
  Activity,
  Terminal,
  Lock,
} from 'lucide-react'

const INITIAL_STAGES = [
  { id: 'pytest', name: 'Pytest Unit & API Suite', detail: '42/42 tests passed', status: 'success' },
  { id: 'gitleaks', name: 'Gitleaks Secret Scan', detail: '0 secrets detected', status: 'success' },
  { id: 'oidc', name: 'GitHub OIDC -> Amazon ECR', detail: 'Keyless STS token • sha-8c41f92', status: 'success' },
  { id: 'trivy', name: 'Trivy Image Scan', detail: '0 Critical / 0 High CVEs', status: 'success' },
  { id: 'argocd', name: 'ArgoCD Sync -> AWS EKS', detail: 'Helm release v2.4.1 Healthy', status: 'success' },
]

export default function CloudOpsDemoPage() {
  const [stages, setStages] = useState(INITIAL_STAGES)
  const [running, setRunning] = useState(false)
  const [revision, setRevision] = useState('sha-8c41f92')
  const [clusterHealth, setClusterHealth] = useState('Healthy')
  const [mttr, setMttr] = useState('34.84s')
  const [finopsTeardown, setFinopsTeardown] = useState(false)
  const [logs, setLogs] = useState([
    '[argocd] Application cloudops-api synced at revision sha-8c41f92',
    '[oidc] Assumed role arn:aws:iam::123456789012:role/github-ecr-push (no static keys)',
    '[prometheus] Scrape target cloudops-api:8000 UP • Error rate 0.00%',
  ])

  const appendLog = (msg) => {
    setLogs((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 12))
  }

  useEffect(() => {
    return () => {}
  }, [])

  const runPipeline = () => {
    if (running || finopsTeardown) return
    setRunning(true)
    const nextSha = `sha-${Math.random().toString(16).slice(2, 9)}`
    setClusterHealth('Progressing')
    setStages(INITIAL_STAGES.map((s) => ({ ...s, status: 'pending' })))
    appendLog(`Triggered GitHub Actions workflow on commit ${nextSha}`)

    INITIAL_STAGES.forEach((stage, idx) => {
      setTimeout(() => {
        setStages((prev) =>
          prev.map((s, i) => (i === idx ? { ...s, status: 'running' } : s))
        )
      }, idx * 550)

      setTimeout(() => {
        setStages((prev) =>
          prev.map((s, i) =>
            i === idx
              ? {
                  ...s,
                  status: 'success',
                  detail:
                    s.id === 'oidc'
                      ? `Keyless STS token • ${nextSha}`
                      : s.detail,
                }
              : s
          )
        )
        appendLog(`Stage passed: ${stage.name}`)

        if (idx === INITIAL_STAGES.length - 1) {
          setRevision(nextSha)
          setClusterHealth('Healthy')
          setRunning(false)
          appendLog(`ArgoCD reconciled ${nextSha} onto AWS EKS (0 downtime)`)
        }
      }, idx * 550 + 420)
    })
  }

  const simulateRollback = () => {
    if (running || finopsTeardown) return
    setRunning(true)
    setClusterHealth('Degraded')
    setStages((prev) =>
      prev.map((s) =>
        s.id === 'argocd'
          ? { ...s, status: 'failed', detail: 'Readiness probe failed on bad-canary' }
          : s
      )
    )
    appendLog('ALERT: Pod readiness probe failed on bad-canary deployment!')

    setTimeout(() => {
      appendLog('ArgoCD auto-rollback initiated -> reverting Helm chart to sha-8c41f92...')
    }, 800)

    setTimeout(() => {
      setStages(INITIAL_STAGES)
      setRevision('sha-8c41f92')
      setClusterHealth('Healthy')
      setMttr('34.84s')
      setRunning(false)
      appendLog('RECOVERY COMPLETE: Cluster restored to sha-8c41f92 in 34.84s MTTR')
    }, 1900)
  }

  const toggleFinops = () => {
    if (running) return
    const next = !finopsTeardown
    setFinopsTeardown(next)
    if (next) {
      setClusterHealth('Scaled to Zero')
      appendLog('Terraform FinOps teardown executed: EKS node group scaled to 0 ($0.00/hr)')
    } else {
      setClusterHealth('Healthy')
      appendLog('Terraform apply restored EKS managed node group (ap-south-1)')
    }
  }

  return (
    <div className="relative min-h-screen bg-[#07060d] vibranium-pattern py-12 sm:py-16 px-4 sm:px-6">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-36 right-1/4 w-[480px] h-[480px] rounded-full bg-emerald-500/12 blur-[150px]" />
        <div className="absolute bottom-0 left-1/4 w-[460px] h-[460px] rounded-full bg-purple-600/12 blur-[150px]" />
      </div>

      <div className="relative max-w-6xl mx-auto space-y-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-card border border-white/15 text-xs font-mono text-slate-200 hover:text-white hover:border-purple-400/50 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </Link>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-xs font-mono text-emerald-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>LIVE INTERACTIVE DEMO // CLOUDOPS GITOPS</span>
          </div>
        </div>

        {/* Title & Controls */}
        <div className="glass-panel rounded-3xl border border-emerald-500/30 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
              CloudOps – Security-First GitOps Simulator
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl">
              Trigger a keyless GitHub OIDC CI/CD run, test automated ArgoCD rollback recovery
              (34.84s MTTR), or toggle Terraform FinOps teardown to $0.00/hr.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              disabled={running || finopsTeardown}
              onClick={runPipeline}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 disabled:opacity-45 text-white text-xs font-mono font-semibold hover:brightness-110 transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Run CI/CD Deploy</span>
            </button>

            <button
              type="button"
              disabled={running || finopsTeardown}
              onClick={simulateRollback}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500/15 border border-rose-400/40 disabled:opacity-45 text-rose-200 hover:bg-rose-500/25 text-xs font-mono font-semibold transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Inject Failure &amp; Rollback</span>
            </button>

            <button
              type="button"
              disabled={running}
              onClick={toggleFinops}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-mono font-semibold transition cursor-pointer ${
                finopsTeardown
                  ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                  : 'glass-card border-white/15 text-slate-200 hover:border-amber-400/40'
              }`}
            >
              <DollarSign className="w-3.5 h-3.5" />
              <span>{finopsTeardown ? 'Restore EKS Infra' : 'FinOps Teardown ($0/hr)'}</span>
            </button>
          </div>
        </div>

        {/* Live KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-panel rounded-2xl border border-white/10 p-4">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Server className="w-4 h-4 text-emerald-400" />
              <span>EKS CLUSTER STATUS</span>
            </div>
            <div
              className={`text-lg font-bold mt-1 ${
                clusterHealth === 'Degraded'
                  ? 'text-rose-400'
                  : clusterHealth === 'Scaled to Zero'
                  ? 'text-amber-300'
                  : 'text-emerald-300'
              }`}
            >
              {clusterHealth}
            </div>
          </div>

          <div className="glass-panel rounded-2xl border border-white/10 p-4">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <GitBranch className="w-4 h-4 text-cyan-400" />
              <span>ACTIVE REVISION</span>
            </div>
            <div className="text-lg font-bold font-mono text-white mt-1">{revision}</div>
          </div>

          <div className="glass-panel rounded-2xl border border-white/10 p-4">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Activity className="w-4 h-4 text-purple-400" />
              <span>VERIFIED MTTR</span>
            </div>
            <div className="text-lg font-bold font-mono text-purple-300 mt-1">{mttr}</div>
          </div>

          <div className="glass-panel rounded-2xl border border-white/10 p-4">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <Lock className="w-4 h-4 text-amber-400" />
              <span>AWS HOURLY COST</span>
            </div>
            <div className="text-lg font-bold font-mono text-amber-300 mt-1">
              {finopsTeardown ? '$0.00 / hr' : '$0.14 / hr'}
            </div>
          </div>
        </div>

        {/* Pipeline Stages + Live Log Console */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 glass-panel rounded-3xl border border-white/10 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>DevSecOps Pipeline Gates</span>
              </h2>
              <span className="text-[11px] font-mono text-slate-400">Keyless OIDC + S3 Lock</span>
            </div>

            <div className="space-y-3">
              {stages.map((stage) => (
                <div
                  key={stage.id}
                  className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition ${
                    stage.status === 'failed'
                      ? 'bg-rose-500/10 border-rose-500/40'
                      : stage.status === 'running'
                      ? 'bg-amber-500/10 border-amber-400/40'
                      : stage.status === 'pending'
                      ? 'bg-black/40 border-white/10 opacity-60'
                      : 'bg-black/50 border-emerald-500/25'
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold text-white">{stage.name}</div>
                    <div className="text-xs font-mono text-slate-400 mt-0.5">{stage.detail}</div>
                  </div>
                  {stage.status === 'running' && (
                    <Loader2 className="w-4 h-4 text-amber-300 animate-spin shrink-0" />
                  )}
                  {stage.status === 'success' && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  )}
                  {stage.status === 'failed' && (
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 glass-panel rounded-3xl border border-white/10 p-6 flex flex-col">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>ArgoCD &amp; Terraform Event Stream</span>
              </h2>
              <span className="text-[11px] font-mono text-emerald-400">LIVE</span>
            </div>

            <div className="flex-1 bg-black/70 rounded-2xl border border-white/10 p-4 font-mono text-xs space-y-2.5 max-h-[340px] overflow-y-auto">
              {logs.map((entry, idx) => (
                <div
                  key={idx}
                  className={
                    entry.includes('ALERT')
                      ? 'text-rose-300'
                      : entry.includes('RECOVERY') || entry.includes('reconciled')
                      ? 'text-emerald-300'
                      : 'text-slate-300'
                  }
                >
                  {entry}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
