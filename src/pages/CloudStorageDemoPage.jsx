import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  Cloud,
  Upload,
  Lock,
  Link2,
  Trash2,
  HardDrive,
  ShieldCheck,
  Check,
  Copy,
  FileText,
} from 'lucide-react'

const INITIAL_OBJECTS = [
  {
    id: 'obj-1',
    filename: 'eks-terraform-architecture.pdf',
    sizeKb: 428,
    mime: 'application/pdf',
    s3Key: 'users/user_31/a9f3e12b-eks-terraform-architecture.pdf',
    encryption: 'SSE-S3 (AES256)',
    uploadedAt: '2 mins ago',
  },
  {
    id: 'obj-2',
    filename: 'iam-least-privilege-policy.json',
    sizeKb: 14,
    mime: 'application/json',
    s3Key: 'users/user_31/c4d1908a-iam-least-privilege-policy.json',
    encryption: 'SSE-S3 (AES256)',
    uploadedAt: '18 mins ago',
  },
  {
    id: 'obj-3',
    filename: 'vpc-subnet-cidr-diagram.png',
    sizeKb: 892,
    mime: 'image/png',
    s3Key: 'users/user_31/7e21b60f-vpc-subnet-cidr-diagram.png',
    encryption: 'SSE-S3 (AES256)',
    uploadedAt: '1 hr ago',
  },
]

export default function CloudStorageDemoPage() {
  const [engineMode, setEngineMode] = useState('s3')
  const [objects, setObjects] = useState(INITIAL_OBJECTS)
  const [presigned, setPresigned] = useState(null)
  const [secondsLeft, setSecondsLeft] = useState(0)
  const [copiedUrl, setCopiedUrl] = useState(false)
  const [auditLogs, setAuditLogs] = useState([
    'PBKDF2-SHA256 session verified for tenant user_31',
    'Connected boto3.client("s3", region_name="ap-south-1") -> cloud-storage-vault',
  ])

  useEffect(() => {
    if (secondsLeft <= 0) return
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [secondsLeft])

  const logEvent = (msg) => {
    setAuditLogs((prev) => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 10))
  }

  const addSimulatedFile = (fileObj) => {
    const uuid = Math.random().toString(16).slice(2, 10)
    const cleanName = fileObj.name.replace(/\s+/g, '-').toLowerCase()
    const newEntry = {
      id: `obj-${Date.now()}`,
      filename: fileObj.name,
      sizeKb: Math.max(1, Math.round(fileObj.size / 1024)),
      mime: fileObj.type || 'application/octet-stream',
      s3Key:
        engineMode === 's3'
          ? `users/user_31/${uuid}-${cleanName}`
          : `/var/data/storage/user_31/${uuid}-${cleanName}`,
      encryption: engineMode === 's3' ? 'SSE-S3 (AES256)' : 'Local AES-256 Disk',
      uploadedAt: 'Just now',
    }
    setObjects((prev) => [newEntry, ...prev])
    logEvent(
      engineMode === 's3'
        ? `boto3 put_object(Bucket="cloud-storage-vault", Key="${newEntry.s3Key}", ServerSideEncryption="AES256")`
        : `Saved ${cleanName} to local fallback storage engine`
    )
  }

  const handleFileInput = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    addSimulatedFile(file)
    e.target.value = ''
  }

  const handleUploadSample = () => {
    const samples = [
      { name: 'jenkinsfile-ci-cd.groovy', size: 18400, type: 'text/plain' },
      { name: 'docker-compose-prod.yml', size: 12200, type: 'text/yaml' },
      { name: 'ccna-ospf-lab-config.txt', size: 24600, type: 'text/plain' },
    ]
    const pick = samples[Math.floor(Math.random() * samples.length)]
    addSimulatedFile(pick)
  }

  const generatePresignedUrl = (item) => {
    const sig = Math.random().toString(36).slice(2, 14)
    const url =
      engineMode === 's3'
        ? `https://cloud-storage-vault.s3.ap-south-1.amazonaws.com/${item.s3Key}?X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Expires=300&X-Amz-Signature=${sig}`
        : `https://storage-api.local/download?key=${encodeURIComponent(item.s3Key)}&token=${sig}`
    setPresigned({ filename: item.filename, url })
    setSecondsLeft(300)
    setCopiedUrl(false)
    logEvent(`Generated 300s presigned download URL for ${item.filename} (0 backend bandwidth)`)
  }

  const deleteObject = (id, filename) => {
    setObjects((prev) => prev.filter((o) => o.id !== id))
    logEvent(`Deleted object ${filename} from ${engineMode === 's3' ? 'S3 bucket' : 'local disk'}`)
  }

  const copyPresigned = async () => {
    if (!presigned) return
    try {
      await navigator.clipboard.writeText(presigned.url)
      setCopiedUrl(true)
      setTimeout(() => setCopiedUrl(false), 2000)
    } catch {
      setCopiedUrl(false)
    }
  }

  const totalKb = objects.reduce((sum, obj) => sum + obj.sizeKb, 0)

  return (
    <div className="relative min-h-screen bg-[#07060e] vibranium-pattern py-12 sm:py-16 px-4 sm:px-6">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-36 left-1/4 w-[480px] h-[480px] rounded-full bg-amber-500/12 blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-[460px] h-[460px] rounded-full bg-cyan-500/12 blur-[150px]" />
      </div>

      <div className="relative max-w-6xl mx-auto space-y-8">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass-card border border-white/15 text-xs font-mono text-slate-200 hover:text-white hover:border-amber-400/50 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </Link>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/35 text-xs font-mono text-amber-300">
            <Cloud className="w-4 h-4" />
            <span>LIVE INTERACTIVE DEMO // AWS S3 CLOUD STORAGE VAULT</span>
          </div>
        </div>

        {/* Header + Engine Mode Switcher */}
        <div className="glass-panel rounded-3xl border border-amber-500/30 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
              AWS Cloud Storage Management Console
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl">
              Interactive simulation of the Flask 3.0 + Boto3 storage vault with dual-mode engine
              switching, tenant-scoped keys, SSE-S3 encryption, and 300s presigned download URLs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 bg-black/50 p-1.5 rounded-2xl border border-white/10 shrink-0">
            <button
              type="button"
              onClick={() => {
                setEngineMode('s3')
                logEvent('Switched storage engine to AWS S3 (ap-south-1)')
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition cursor-pointer ${
                engineMode === 's3'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-black'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              AWS S3 Engine
            </button>
            <button
              type="button"
              onClick={() => {
                setEngineMode('local')
                logEvent('Switched storage engine to Local Disk Fallback')
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition cursor-pointer ${
                engineMode === 'local'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Local Disk Mode
            </button>
          </div>
        </div>

        {/* Storage Analytics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="glass-panel rounded-2xl border border-white/10 p-4">
            <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-amber-400" />
              <span>VAULT OBJECTS</span>
            </div>
            <div className="text-xl font-bold text-white mt-1">{objects.length} files</div>
          </div>

          <div className="glass-panel rounded-2xl border border-white/10 p-4">
            <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
              <Cloud className="w-4 h-4 text-cyan-400" />
              <span>TOTAL FOOTPRINT</span>
            </div>
            <div className="text-xl font-bold font-mono text-cyan-300 mt-1">
              {(totalKb / 1024).toFixed(2)} MB
            </div>
          </div>

          <div className="glass-panel rounded-2xl border border-white/10 p-4">
            <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
              <Lock className="w-4 h-4 text-emerald-400" />
              <span>ENCRYPTION</span>
            </div>
            <div className="text-xl font-bold font-mono text-emerald-300 mt-1">100% SSE-S3</div>
          </div>

          <div className="glass-panel rounded-2xl border border-white/10 p-4">
            <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-purple-400" />
              <span>TENANT SCOPE</span>
            </div>
            <div className="text-xl font-bold font-mono text-purple-300 mt-1">user_31</div>
          </div>
        </div>

        {/* Upload Actions + Presigned URL Output */}
        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 glass-panel rounded-3xl border border-white/10 p-6 space-y-5">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Upload className="w-4 h-4 text-amber-400" />
              <span>Upload to {engineMode === 's3' ? 'Amazon S3 Vault' : 'Local Disk'}</span>
            </h2>

            <label className="block border-2 border-dashed border-amber-400/35 hover:border-amber-400/70 rounded-2xl p-6 text-center cursor-pointer bg-black/40 transition">
              <Upload className="w-7 h-7 text-amber-300 mx-auto mb-2" />
              <div className="text-sm font-semibold text-white">
                Click to select any local file
              </div>
              <div className="text-xs font-mono text-slate-400 mt-1">
                Simulated client-side upload • Scoped under users/user_31/
              </div>
              <input type="file" onChange={handleFileInput} className="hidden" />
            </label>

            <button
              type="button"
              onClick={handleUploadSample}
              className="w-full py-2.5 px-4 rounded-xl bg-amber-500/15 border border-amber-400/35 hover:bg-amber-500/25 text-amber-200 font-mono text-xs font-semibold transition cursor-pointer"
            >
              + Upload Sample DevOps Artifact
            </button>

            {presigned && (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/35 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-emerald-300 font-bold">
                    Presigned URL ({presigned.filename})
                  </span>
                  <span className="text-amber-300 font-bold">{secondsLeft}s TTL</span>
                </div>
                <div className="text-[11px] font-mono text-slate-300 break-all bg-black/50 p-2.5 rounded-lg">
                  {presigned.url}
                </div>
                <button
                  type="button"
                  onClick={copyPresigned}
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-300 hover:text-cyan-200 cursor-pointer"
                >
                  {copiedUrl ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedUrl ? 'Copied Signed URL' : 'Copy Signed URL'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Stored Objects Table */}
          <div className="lg:col-span-7 glass-panel rounded-3xl border border-white/10 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>Stored Objects ({engineMode === 's3' ? 'cloud-storage-vault' : 'local'})</span>
              </h2>
              <span className="text-[11px] font-mono text-slate-400">ap-south-1</span>
            </div>

            <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
              {objects.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-xl bg-black/50 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white truncate">{item.filename}</div>
                    <div className="text-[11px] font-mono text-slate-400 truncate mt-0.5">
                      {item.s3Key}
                    </div>
                    <div className="flex flex-wrap gap-2 mt-1.5 text-[10px] font-mono">
                      <span className="px-2 py-0.5 rounded bg-white/5 text-slate-300">
                        {item.sizeKb} KB
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300">
                        {item.encryption}
                      </span>
                      <span className="text-slate-500">{item.uploadedAt}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => generatePresignedUrl(item)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/15 border border-cyan-400/35 text-cyan-200 hover:bg-cyan-500/25 text-xs font-mono cursor-pointer"
                    >
                      <Link2 className="w-3.5 h-3.5" />
                      <span>Presign</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteObject(item.id, item.filename)}
                      className="p-1.5 rounded-lg border border-rose-500/30 text-rose-300 hover:bg-rose-500/15 cursor-pointer"
                      aria-label={`Delete ${item.filename}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Boto3 Audit Trail */}
            <div className="pt-2 border-t border-white/10">
              <div className="text-[11px] font-mono text-slate-400 uppercase mb-2">
                Boto3 &amp; IAM Audit Stream
              </div>
              <div className="bg-black/65 rounded-xl border border-white/10 p-3 font-mono text-[11px] text-emerald-300 space-y-1 max-h-28 overflow-y-auto">
                {auditLogs.map((log, i) => (
                  <div key={i}>{log}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
