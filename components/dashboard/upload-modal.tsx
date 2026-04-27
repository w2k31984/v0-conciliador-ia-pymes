'use client'

import { useCallback, useRef, useState } from 'react'
import { toast } from 'sonner'
import {
  Upload,
  FileText,
  FileSpreadsheet,
  File,
  X,
  CheckCircle2,
  AlertCircle,
  CloudUpload,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import { useI18n } from '@/lib/i18n'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
type FileStatus = 'idle' | 'uploading' | 'success' | 'error'

interface UploadFile {
  id: string
  file: File
  status: FileStatus
  progress: number
  error?: string
  type: 'invoice' | 'bank' | 'other'
}

const ACCEPTED_EXTENSIONS = ['.xml', '.pdf', '.csv', '.xlsx', '.ofx']
const ACCEPTED_MIME = [
  'text/xml',
  'application/xml',
  'application/pdf',
  'text/csv',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-excel',
  'application/x-ofx',
]
const MAX_SIZE_BYTES = 20 * 1024 * 1024 // 20 MB

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function detectFileType(file: File): 'invoice' | 'bank' | 'other' {
  const ext = file.name.split('.').pop()?.toLowerCase()
  if (ext === 'xml' || ext === 'pdf') return 'invoice'
  if (ext === 'csv' || ext === 'xlsx' || ext === 'ofx') return 'bank'
  return 'other'
}

function FileIcon({ type, ext }: { type: UploadFile['type']; ext: string }) {
  if (ext === 'pdf') return <FileText className="h-4 w-4 text-red-500" />
  if (ext === 'xml') return <FileText className="h-4 w-4 text-orange-500" />
  if (ext === 'csv' || ext === 'xlsx') return <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
  if (ext === 'ofx') return <FileSpreadsheet className="h-4 w-4 text-blue-500" />
  return <File className="h-4 w-4 text-muted-foreground" />
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

// Simulates upload with increasing progress
function simulateUpload(
  onProgress: (p: number) => void,
  onDone: (success: boolean) => void,
) {
  let progress = 0
  const interval = setInterval(() => {
    progress += Math.random() * 25 + 10
    if (progress >= 100) {
      clearInterval(interval)
      onProgress(100)
      setTimeout(() => onDone(true), 200)
    } else {
      onProgress(Math.round(progress))
    }
  }, 180)
}

// ---------------------------------------------------------------------------
// File row
// ---------------------------------------------------------------------------
function FileRow({
  entry,
  onRemove,
  t,
}: {
  entry: UploadFile
  onRemove: (id: string) => void
  t: (k: any) => string
}) {
  const ext = entry.file.name.split('.').pop()?.toLowerCase() ?? ''
  return (
    <div
      className={cn(
        'flex items-center gap-3 rounded-lg border px-3 py-2.5 transition-colors',
        entry.status === 'success' && 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-950/20',
        entry.status === 'error' && 'border-red-200 bg-red-50/50 dark:border-red-900 dark:bg-red-950/20',
        entry.status === 'idle' && 'border-border bg-muted/30',
        entry.status === 'uploading' && 'border-primary/30 bg-primary/5',
      )}
    >
      {/* Icon */}
      <div className="shrink-0">
        <FileIcon type={entry.type} ext={ext} />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{entry.file.name}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-[11px] text-muted-foreground">{formatBytes(entry.file.size)}</span>
          <span className="text-[11px] text-muted-foreground">·</span>
          <span className="text-[11px] text-muted-foreground capitalize">
            {t(`upload.type${entry.type.charAt(0).toUpperCase() + entry.type.slice(1)}` as any)}
          </span>
          {entry.error && (
            <span className="text-[11px] text-red-600">{entry.error}</span>
          )}
        </div>
        {/* Progress bar */}
        {entry.status === 'uploading' && (
          <div className="mt-1.5 h-1.5 w-full rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-primary transition-all duration-200"
              style={{ width: `${entry.progress}%` }}
            />
          </div>
        )}
      </div>

      {/* Status indicator */}
      <div className="shrink-0 flex items-center gap-2">
        {entry.status === 'success' && (
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
        )}
        {entry.status === 'error' && (
          <AlertCircle className="h-4 w-4 text-red-500" />
        )}
        {entry.status === 'uploading' && (
          <span className="text-[11px] font-medium text-primary">{entry.progress}%</span>
        )}
        {(entry.status === 'idle' || entry.status === 'error') && (
          <button
            onClick={() => onRemove(entry.id)}
            aria-label={t('upload.remove')}
            className="flex h-5 w-5 items-center justify-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export function UploadModal() {
  const [open, setOpen] = useState(false)
  const [files, setFiles] = useState<UploadFile[]>([])
  const [dragging, setDragging] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const { t } = useI18n()

  const validate = (file: File): string | null => {
    if (file.size > MAX_SIZE_BYTES) return t('upload.tooBig')
    const ext = '.' + file.name.split('.').pop()?.toLowerCase()
    if (!ACCEPTED_EXTENSIONS.includes(ext)) return t('upload.invalidType')
    return null
  }

  const addFiles = useCallback(
    (incoming: FileList | File[]) => {
      const list = Array.from(incoming)
      const newEntries: UploadFile[] = list.map((file) => ({
        id: `${file.name}-${Date.now()}-${Math.random()}`,
        file,
        status: 'idle' as FileStatus,
        progress: 0,
        type: detectFileType(file),
        error: validate(file) ?? undefined,
      }))
      setFiles((prev) => [...prev, ...newEntries])
    },
    [],
  )

  const removeFile = (id: string) =>
    setFiles((prev) => prev.filter((f) => f.id !== id))

  const updateFile = (id: string, patch: Partial<UploadFile>) =>
    setFiles((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)))

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    if (e.dataTransfer.files) addFiles(e.dataTransfer.files)
  }

  const handleProcess = async () => {
    const validFiles = files.filter((f) => f.status === 'idle' && !f.error)
    if (validFiles.length === 0) return

    setIsProcessing(true)

    await Promise.all(
      validFiles.map(
        (entry) =>
          new Promise<void>((resolve) => {
            updateFile(entry.id, { status: 'uploading', progress: 0 })
            simulateUpload(
              (p) => updateFile(entry.id, { progress: p }),
              (success) => {
                updateFile(entry.id, {
                  status: success ? 'success' : 'error',
                  error: success ? undefined : t('upload.error'),
                })
                resolve()
              },
            )
          }),
      ),
    )

    setIsProcessing(false)

    const successCount = validFiles.length
    if (successCount === 1) {
      toast.success(`"${validFiles[0].file.name}" — ${t('upload.success')}`, {
        icon: <CheckCircle2 className="h-4 w-4 text-emerald-600" />,
        duration: 4000,
      })
    } else {
      toast.success(`${successCount} ${t('upload.successMulti')}`, {
        icon: <CheckCircle2 className="h-4 w-4 text-emerald-600" />,
        duration: 4000,
      })
    }
  }

  const handleClose = () => {
    if (isProcessing) return
    setOpen(false)
    // Small delay so the dialog closes before resetting
    setTimeout(() => setFiles([]), 300)
  }

  const idleFiles = files.filter((f) => f.status === 'idle' && !f.error)
  const hasValidFiles = idleFiles.length > 0

  return (
    <Dialog open={open} onOpenChange={(v) => (v ? setOpen(true) : handleClose())}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-1.5 h-9">
          <Upload className="h-4 w-4" />
          {t('upload.title')}
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-lg p-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-border">
          <DialogTitle className="flex items-center gap-2 text-base font-semibold">
            <CloudUpload className="h-4 w-4 text-primary" />
            {t('upload.title')}
          </DialogTitle>
          <p className="text-sm text-muted-foreground mt-0.5">{t('upload.subtitle')}</p>
        </DialogHeader>

        <div className="px-6 py-4 space-y-4">
          {/* Drop zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            role="button"
            tabIndex={0}
            aria-label={t('upload.drag')}
            onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
            className={cn(
              'relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-8 text-center cursor-pointer transition-all duration-150 select-none',
              dragging
                ? 'border-primary bg-primary/5 scale-[1.01]'
                : 'border-border bg-muted/30 hover:border-primary/50 hover:bg-muted/50',
            )}
          >
            <div className={cn(
              'flex h-12 w-12 items-center justify-center rounded-full transition-colors mb-3',
              dragging ? 'bg-primary/15' : 'bg-muted',
            )}>
              <Upload className={cn('h-5 w-5 transition-colors', dragging ? 'text-primary' : 'text-muted-foreground')} />
            </div>
            <p className="text-sm font-medium">
              {t('upload.drag')}{' '}
              <span className="text-primary underline underline-offset-2">
                {t('upload.browse')}
              </span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{t('upload.formats')}</p>
            <input
              ref={inputRef}
              type="file"
              multiple
              accept={ACCEPTED_EXTENSIONS.join(',')}
              className="sr-only"
              onChange={(e) => e.target.files && addFiles(e.target.files)}
            />
          </div>

          {/* File list */}
          {files.length > 0 && (
            <div className="space-y-2 max-h-52 overflow-y-auto pr-0.5">
              {files.map((entry) => (
                <FileRow key={entry.id} entry={entry} onRemove={removeFile} t={t} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 px-6 pb-5">
          <Button variant="ghost" size="sm" onClick={handleClose} disabled={isProcessing}>
            {t('upload.cancel')}
          </Button>
          <Button
            size="sm"
            className="gap-1.5"
            onClick={handleProcess}
            disabled={!hasValidFiles || isProcessing}
          >
            {isProcessing ? (
              <>
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                {t('upload.uploading')}
              </>
            ) : (
              <>
                <CloudUpload className="h-3.5 w-3.5" />
                {t('upload.submit')}
                {hasValidFiles && (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary-foreground/20 text-[10px] font-bold">
                    {idleFiles.length}
                  </span>
                )}
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
