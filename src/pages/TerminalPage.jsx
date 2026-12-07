import { useEffect, useRef, useState } from 'react'
import { Terminal, Play, RotateCcw, Server, ShieldCheck, Activity, Cpu } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const ENVIRONMENTS = [
  { id: 'aws', label: 'aws-cloud-shell', prompt: 'visitor@aws-ap-south-1:~$' },
  { id: 'eks', label: 'eks-gitops-cluster', prompt: 'visitor@cloudops-eks:~$' },
  { id: 'linux', label: 'linux-sysadmin-node', prompt: 'gautham@ubuntu-prod:~$' },
]

const ALL_COMMANDS = [
  'help',
  'whoami',
  'skills',
  'aws s3 ls',
  'kubectl get pods',
  'terraform plan',
  'docker ps',
  'jenkins status',
  'uname -a',
  'ip addr',
  'projects',
  'hire',
  'clear',
]

const QUICK_COMMANDS = [
  'help',
  'whoami',
  'skills',
  'aws s3 ls',
  'kubectl get pods',
  'terraform plan',
  'docker ps',
  'jenkins status',
  'hire',
  'clear',
]

function evaluateCommand(raw) {
  const cmd = raw.trim().toLowerCase()

  switch (cmd) {
    case 'help':
      return [
        'Available DevOps CLI commands (Tip: press Tab to autocomplete):',
        '  whoami            - Engineer profile & availability',
        '  skills            - AWS, Linux, CCNA, Docker, K8s, Terraform, CI/CD, Python',
        '  aws s3 ls         - Inspect configured Amazon S3 buckets',
        '  kubectl get pods  - View CloudOps EKS / Kind GitOps workloads',
        '  terraform plan    - Preview AWS VPC & EKS IaC state summary',
        '  docker ps         - List active containerized services',
        '  jenkins status    - Inspect Jenkins & GitHub Actions pipeline health',
        '  uname -a          - Linux kernel & system diagnostics',
        '  ip addr           - CCNA interface & subnetting readout',
        '  projects          - List flagship Cloud & DevOps repositories',
        '  hire              - Direct recruiter contact channels',
        '  clear             - Clear terminal output',
      ]
    case 'whoami':
      return [
        `Name       : ${PROFILE.name}`,
        `Role       : ${PROFILE.role}`,
        `Education  : ${PROFILE.degree} (${PROFILE.university})`,
        `Internship : ${PROFILE.internship} (${PROFILE.internshipDates})`,
        `Region     : ${PROFILE.location} | AWS ${PROFILE.awsRegion}`,
        `Status     : ${PROFILE.status}`,
      ]
    case 'skills':
      return [
        '[AWS Cloud]   EC2, S3, IAM, VPC, Lambda, EKS, ECR, Bedrock, API Gateway, DynamoDB',
        '[Containers]  Docker, Docker Compose, Kubernetes (EKS/Kind), Helm, ArgoCD',
        '[IaC & CI/CD] Terraform (S3 Native Lock), Jenkins, GitHub Actions (OIDC), Trivy',
        '[Linux & Net] Ubuntu/CentOS, Bash, Systemd, SSH, CCNA (TCP/IP, VLSM, OSPF, NAT)',
        '[Backend]     Python 3, Boto3, Flask 3.0, FastAPI, SQLAlchemy, Pytest',
      ]
    case 'aws s3 ls':
      return [
        '2026-10-14 09:20:11  cloudops-terraform-state-ap-south-1  (S3 Native Lock)',
        '2026-08-03 14:12:45  enterpriseiq-rag-knowledge-vault     (KMS Encrypted)',
        '2026-06-19 18:05:33  gautham-cloud-storage-vault          (SSE-S3 + Presigned)',
      ]
    case 'kubectl get pods':
      return [
        'NAMESPACE     NAME                                  READY   STATUS    RESTARTS',
        'argocd        argocd-application-controller-0       1/1     Running   0',
        'monitoring    prometheus-kube-prometheus-stack-0    2/2     Running   0',
        'monitoring    grafana-7c9f8b7d4-xk2p9               1/1     Running   0',
        'cloudops      cloudops-api-deployment-6d4b9-q9v4w   2/2     Running   0',
      ]
    case 'terraform plan':
      return [
        'Initializing S3 backend with native state locking...',
        'Acquiring state lock. This may take a few moments...',
        'No changes. Your infrastructure matches the configuration (0 to add, 0 to change, 0 to destroy).',
      ]
    case 'docker ps':
      return [
        'CONTAINER ID   IMAGE                                  STATUS          PORTS',
        '9f3a12bc8e11   cloudops-app:sha-8c41f92               Up 4 days       0.0.0.0:8000->8000/tcp',
        '4b8e71aa2d04   gautham/s3-storage-flask:3.0           Up 6 days       0.0.0.0:5000->5000/tcp',
        '1c7d90ef3a55   prom/prometheus:latest                 Up 4 days       0.0.0.0:9090->9090/tcp',
      ]
    case 'jenkins status':
      return [
        'Jenkins Controller v2.462 : ONLINE',
        'Last Build #148 (cloudops-main) : SUCCESS (1m 42s)',
        'GitHub Actions OIDC Gate        : PASSED (0 Trivy CVEs, 0 Gitleaks findings)',
      ]
    case 'uname -a':
      return [
        'Linux aws-cloud-node 6.8.0-1015-aws #16-Ubuntu SMP x86_64 GNU/Linux | systemd active',
      ]
    case 'ip addr':
      return [
        '2: eth0: <BROADCAST,MULTICAST,UP> mtu 9001 state UP',
        '    inet 10.0.12.44/24 brd 10.0.12.255 scope global eth0 (Private Subnet - ap-south-1a)',
      ]
    case 'projects':
      return [
        '1. EnterpriseIQ-AWS  -> https://github.com/hitachi600/EnterpriseIQ-AWS',
        '2. CloudOps GitOps   -> https://github.com/hitachi600/cloudops-platform (Live Demo: /demo/cloudops)',
        '3. AWS S3 Storage    -> https://github.com/hitachi600/cloud-storage-management-system (Live Demo: /demo/cloud-storage)',
        '4. Rapid Rescue      -> https://github.com/hitachi600/Rapid-rescue_Ambulance',
      ]
    case 'hire':
      return [
        `Email    : ${PROFILE.email}`,
        `Phone    : ${PROFILE.phone}`,
        `LinkedIn : ${PROFILE.linkedin}`,
        `GitHub   : ${PROFILE.github}`,
        'Availability: Immediate Joiner for Cloud / DevOps / SRE / Backend Roles',
      ]
    default:
      return [`bash: ${raw}: command not found. Type 'help' to see available commands.`]
  }
}

export default function TerminalPage() {
  const [env, setEnv] = useState(ENVIRONMENTS[0])
  const [history, setHistory] = useState([
    {
      type: 'system',
      lines: [
        'SANCTUM // CloudOps & AWS Interactive Console [v2026.2]',
        'Connected: ap-south-1 | Cluster: cloudops-eks | Status: OPERATIONAL',
        "Type 'help', press Tab to autocomplete, or click any telemetry card above.",
      ],
    },
  ])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const outputRef = useRef(null)

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight
    }
  }, [history])

  const execute = (rawCmd) => {
    const trimmed = rawCmd.trim()
    if (!trimmed) return

    if (trimmed.toLowerCase() === 'clear') {
      setHistory([])
      setInput('')
      return
    }

    const resultLines = evaluateCommand(trimmed)
    setHistory((prev) => [
      ...prev,
      { type: 'input', prompt: env.prompt, command: trimmed },
      { type: 'output', lines: resultLines },
    ])
    setCmdHistory((prev) => [trimmed, ...prev])
    setHistoryIdx(-1)
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      execute(input)
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const partial = input.trim().toLowerCase()
      if (!partial) return
      const match = ALL_COMMANDS.find((c) => c.startsWith(partial))
      if (match) setInput(match)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (cmdHistory.length > 0) {
        const nextIdx = Math.min(historyIdx + 1, cmdHistory.length - 1)
        setHistoryIdx(nextIdx)
        setInput(cmdHistory[nextIdx])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1
        setHistoryIdx(nextIdx)
        setInput(cmdHistory[nextIdx])
      } else {
        setHistoryIdx(-1)
        setInput('')
      }
    }
  }

  return (
    <div className="relative min-h-screen bg-[#050908] eng-grid">
      {/* Doctor Strange Astral Black, Arcane Emerald & Gold Glow + Geometric Mandala */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-36 left-1/3 w-[520px] h-[520px] rounded-full bg-emerald-500/12 blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[460px] h-[460px] rounded-full bg-amber-500/10 blur-[150px]" />
        <svg
          viewBox="0 0 400 400"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] opacity-[0.06] animate-spin-slower"
        >
          <circle cx="200" cy="200" r="185" fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="8 6" />
          <polygon points="200,25 351,287 49,287" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
          <polygon points="200,375 351,113 49,113" fill="none" stroke="#f59e0b" strokeWidth="1.5" />
          <circle cx="200" cy="200" r="110" fill="none" stroke="#10b981" strokeWidth="1.5" />
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 space-y-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border border-emerald-500/35 text-xs font-mono text-emerald-300">
            <Terminal className="w-4 h-4 text-emerald-400" />
            <span>SANCTUM // INTERACTIVE DEVOPS &amp; AWS CLI CONSOLE</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white">
            CloudOps{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent">
              Command Shell
            </span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Switch node contexts, click any telemetry card to run diagnostics, or use Tab
            autocompletion inside the shell.
          </p>
        </div>

        {/* Clickable Telemetry Status Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            type="button"
            onClick={() => execute('kubectl get pods')}
            className="glass-panel rounded-2xl border border-emerald-500/25 hover:border-emerald-400 p-4 text-left transition cursor-pointer"
          >
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-300">
              <Server className="w-4 h-4" />
              <span>EKS + ArgoCD</span>
            </div>
            <div className="text-lg font-bold text-white mt-1">Synced / Healthy</div>
            <div className="text-[11px] font-mono text-slate-400 mt-0.5">Click -&gt; kubectl get pods</div>
          </button>

          <button
            type="button"
            onClick={() => execute('jenkins status')}
            className="glass-panel rounded-2xl border border-amber-500/25 hover:border-amber-400 p-4 text-left transition cursor-pointer"
          >
            <div className="flex items-center gap-2 text-xs font-mono text-amber-300">
              <ShieldCheck className="w-4 h-4" />
              <span>OIDC &amp; Trivy</span>
            </div>
            <div className="text-lg font-bold text-white mt-1">0 Critical CVEs</div>
            <div className="text-[11px] font-mono text-slate-400 mt-0.5">Click -&gt; jenkins status</div>
          </button>

          <button
            type="button"
            onClick={() => execute('terraform plan')}
            className="glass-panel rounded-2xl border border-emerald-500/25 hover:border-emerald-400 p-4 text-left transition cursor-pointer"
          >
            <div className="flex items-center gap-2 text-xs font-mono text-emerald-300">
              <Cpu className="w-4 h-4" />
              <span>Terraform IaC</span>
            </div>
            <div className="text-lg font-bold text-white mt-1">S3 Native Lock</div>
            <div className="text-[11px] font-mono text-slate-400 mt-0.5">Click -&gt; terraform plan</div>
          </button>

          <button
            type="button"
            onClick={() => execute('aws s3 ls')}
            className="glass-panel rounded-2xl border border-amber-500/25 hover:border-amber-400 p-4 text-left transition cursor-pointer"
          >
            <div className="flex items-center gap-2 text-xs font-mono text-amber-300">
              <Activity className="w-4 h-4" />
              <span>AWS S3 Vault</span>
            </div>
            <div className="text-lg font-bold text-white mt-1">3 Encrypted Buckets</div>
            <div className="text-[11px] font-mono text-slate-400 mt-0.5">Click -&gt; aws s3 ls</div>
          </button>
        </div>

        {/* Interactive Terminal Box */}
        <div className="glass-panel rounded-3xl border border-emerald-500/35 overflow-hidden shadow-2xl">
          {/* Titlebar + Environment Tabs */}
          <div className="bg-black/65 px-5 py-3 border-b border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-400/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {ENVIRONMENTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setEnv(item)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition cursor-pointer ${
                    env.id === item.id
                      ? 'bg-emerald-500/20 border border-emerald-400/40 text-emerald-200'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => execute('clear')}
              className="text-xs font-mono text-slate-400 hover:text-white inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>

          {/* Output Window */}
          <div
            ref={outputRef}
            className="p-5 sm:p-6 font-mono text-xs sm:text-sm min-h-[320px] max-h-[420px] overflow-y-auto space-y-3 bg-[#040706]/85"
          >
            {history.map((entry, idx) => (
              <div key={idx} className="space-y-1">
                {entry.type === 'input' ? (
                  <div className="flex items-center gap-2 text-emerald-300">
                    <span className="text-amber-400 font-bold">{entry.prompt}</span>
                    <span className="text-white">{entry.command}</span>
                  </div>
                ) : (
                  entry.lines.map((line, lineIdx) => (
                    <div
                      key={lineIdx}
                      className={`whitespace-pre-wrap leading-relaxed ${
                        entry.type === 'system' ? 'text-emerald-300/90' : 'text-slate-300'
                      }`}
                    >
                      {line}
                    </div>
                  ))
                )}
              </div>
            ))}
          </div>

          {/* Quick Command Chips */}
          <div className="bg-black/50 border-t border-white/10 px-4 py-3 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono text-slate-400 mr-1">Quick run:</span>
            {QUICK_COMMANDS.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={() => execute(cmd)}
                className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/25 hover:border-amber-400/50 text-emerald-200 hover:text-amber-200 text-xs font-mono transition cursor-pointer"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Input Prompt */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              execute(input)
            }}
            className="bg-black/80 border-t border-white/10 px-4 sm:px-5 py-3.5 flex items-center gap-3"
          >
            <span className="text-emerald-400 font-mono text-xs sm:text-sm font-bold shrink-0">
              {env.prompt}
            </span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a command (Tab to autocomplete)..."
              className="w-full bg-transparent outline-none text-white font-mono text-xs sm:text-sm placeholder:text-slate-500"
              autoComplete="off"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30 text-xs font-mono inline-flex items-center gap-1 cursor-pointer shrink-0"
            >
              <Play className="w-3 h-3" />
              <span>Run</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
