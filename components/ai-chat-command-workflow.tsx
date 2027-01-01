'use client'

import { useState, useRef } from 'react'
import { COMMANDS, REQUIRED, createDraft, draftExport, localMetadata, type CommandId, type Draft, type LocalAttachment } from '@/lib/ai-chat-command-draft'

type Props = { text: string; workspace: string; modelLabel: string; revisionIds: string[] }
const FORMATS = ['md', 'csv', 'json', 'jdm', 'fv'] as const

export function CommandWorkflow({ text, workspace, modelLabel, revisionIds }: Props) {
  const [selected, setSelected] = useState<CommandId[]>([...REQUIRED])
  const [hint, setHint] = useState('')
  const [attachments, setAttachments] = useState<LocalAttachment[]>([])
  const [draft, setDraft] = useState<Draft | null>(null)
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const picker = useRef<HTMLInputElement>(null)
  async function addFiles(files: File[]) {
    setBusy(true)
    setDraft(null)
    try {
      const capacity = 20 - attachments.length
      const next: LocalAttachment[] = []
      for (const file of files.slice(0, capacity)) next.push(await localMetadata(file))
      setAttachments(current => [...current, ...next].slice(0, 20))
      setStatus(files.length > capacity ? 'Metadata limit reached (20 files).' : 'Metadata added. Original bytes were not stored or uploaded.')
    } catch { setStatus('Could not read the selected file metadata.') }
    finally { setBusy(false); if (picker.current) picker.current.value = '' }
  }
  function prepare() {
    try {
      setDraft(createDraft({text, workspace, modelLabel, revisionIds, selected, attachments, runId: crypto.randomUUID(), utc: new Date().toISOString()}))
      setStatus('Local draft prepared for review. Export it before changing the request.')
    } catch (error) { setDraft(null); setStatus(error instanceof Error ? error.message : 'Could not prepare draft.') }
  }
  function download(format: typeof FORMATS[number]) {
    if (!draft) return
    const url = URL.createObjectURL(new Blob([draftExport(draft, format)], {type: format === 'csv' ? 'text/csv;charset=utf-8' : format === 'md' ? 'text/markdown;charset=utf-8' : 'application/json'}))
    const link = document.createElement('a')
    link.href = url; link.download = 'flexvision-' + draft.run_id + '.' + format
    document.body.appendChild(link); link.click(); link.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <section aria-label="Command workflow" className="mt-3 rounded-xl border border-border bg-card p-3">
      <h3 className="text-sm font-semibold">Command workflow</h3>
      <p className="mt-1 text-xs text-muted-foreground">Read and Read record are required. Select additional draft steps.</p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {COMMANDS.map(command => {
          const required = REQUIRED.includes(command.id)
          const pressed = selected.includes(command.id)
          return <button key={command.id} type="button" aria-pressed={pressed} aria-label={command.label + (required ? ' (required)' : '')}
            onClick={() => { setHint(command.instruction); if (!required) { setSelected(current => current.includes(command.id) ? current.filter(id => id !== command.id) : [...current, command.id]); setDraft(null) } }}
            className={'flex min-h-11 items-center gap-2 rounded-lg border px-2 py-2 text-left text-xs focus-visible:outline-2 focus-visible:outline-primary ' + (pressed ? 'border-primary bg-primary/10 text-foreground' : 'border-border text-muted-foreground hover:bg-muted')}>
            <CommandIcon id={command.id} /><span>{command.label}{required && <span className="block text-[10px] text-muted-foreground">Required</span>}</span>
          </button>
        })}
      </div>
      {hint && <p className="mt-2 text-xs text-muted-foreground" role="status">{hint}</p>}
      <div className="mt-3 flex flex-wrap gap-2">
        <input ref={picker} aria-label="Select local file metadata" type="file" multiple className="hidden" onChange={event => void addFiles(Array.from(event.target.files ?? []))} />
        <button type="button" disabled={busy || attachments.length >= 20} onClick={() => picker.current?.click()} className="rounded-lg border border-border px-3 py-2 text-xs disabled:opacity-50">Add local file metadata</button>
        <button type="button" disabled={busy || !text.trim()} onClick={prepare} className="rounded-lg bg-primary px-3 py-2 text-xs text-primary-foreground disabled:opacity-50">Create local draft</button>
      </div>
      {attachments.length > 0 && <ul className="mt-2 space-y-1">{attachments.map((file, index) => <li key={index} className="flex items-center justify-between gap-2 text-xs"><span className="min-w-0 break-all">{file.original_filename} · {file.bytes} bytes{file.frame_sequence && ' · Frame ' + file.frame_sequence}</span><button type="button" disabled={busy} onClick={() => { setAttachments(current => current.filter((_, i) => i !== index)); setDraft(null) }} className="text-muted-foreground">Remove</button></li>)}</ul>}
      {status && <p className="mt-2 text-xs text-muted-foreground" role="status">{status}</p>}
      {draft && (draft.text !== text || draft.model_label !== modelLabel || JSON.stringify(draft.evidence_revision_ids) !== JSON.stringify([...new Set(revisionIds)])) && <p className="mt-2 text-xs text-muted-foreground">This export is a snapshot of the earlier request. Create a new draft to include edits.</p>}
      <div className="mt-3 flex flex-wrap gap-2">{FORMATS.map(format => <button key={format} type="button" disabled={!draft} onClick={() => download(format)} className="rounded-lg border border-border px-3 py-2 text-xs disabled:opacity-40">{format === 'md' ? 'Markdown' : format === 'fv' ? 'FV receipt' : format.toUpperCase()}</button>)}</div>
      <p className="mt-2 text-xs text-muted-foreground">Local-only export. No commands execute; no file bytes, model requests, or hardware signals are sent by this panel. The existing Send request and upload controls are unchanged.</p>
    </section>
  )
}

// Original Flex-Vision command geometry, rendered inline for reliable contrast.
function CommandIcon({ id }: { id: CommandId }) {
  switch (id) {
    case 'model-search': return <svg aria-hidden="true" className="size-5 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3l6 3.500v6L10 16l-6-3.500v-6z"/><circle cx="16" cy="16" r="3.500"/><path d="M19 19l2.500 2.500"/></svg>
    case 'read': return <svg aria-hidden="true" className="size-5 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18c3-5 6-5 9-2 3-3 6-3 9 2"/><path d="M8 8h.01M12 6h.01M16 8h.01"/></svg>
    case 'record': return <svg aria-hidden="true" className="size-5 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7l5-2 3 2 5-1 1 4-5 5h5l3-1M4 7l1 9 3 2"/></svg>
    case 'search': return <svg aria-hidden="true" className="size-5 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 5c4 4 4 10 0 14M10 5v5M14 5v5M18 5v5M11 19l2-4M15 19l2-4M19 19l2-4"/></svg>
    case 'unpack': return <svg aria-hidden="true" className="size-5 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 4l6 6-3 10M12 10h7"/><circle cx="20" cy="10" r="1.5"/><circle cx="6" cy="4" r="1.5"/></svg>
    case 'used': return <svg aria-hidden="true" className="size-5 shrink-0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg>
  }
}
