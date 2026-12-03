import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Database, Download, LockKeyhole, Upload, WifiOff } from 'lucide-react'
import { PageHeading } from '../../components/PageHeading'
import { exportBackupText, restoreBackup } from '../../db/backup'
import { backupFileName, parseBackup, type BackupData } from '../../lib/backup'

export function SettingsScreen() {
  const fileRef = useRef<HTMLInputElement>(null)
  const [pending, setPending] = useState<BackupData | null>(null)
  const [message, setMessage] = useState('')
  const [failed, setFailed] = useState(false)
  const report = (text: string, isError = false) => { setMessage(text); setFailed(isError) }
  const clearFile = () => { if (fileRef.current) fileRef.current.value = '' }

  const downloadBackup = async () => {
    try {
      const blob = new Blob([await exportBackupText()], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = backupFileName()
      document.body.appendChild(anchor)
      anchor.click()
      anchor.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 1000)
      report('Backup file created. Keep it somewhere safe, like Drive or your Downloads folder.')
    } catch {
      report('Could not create the backup. Please try again.', true)
    }
  }
  const chooseFile = async (file: File | undefined) => {
    if (!file) return
    const parsed = parseBackup(await file.text())
    if (!parsed) { setPending(null); report('That file is not a Parichay backup.', true); clearFile(); return }
    setPending(parsed)
    setMessage('')
  }
  const confirmRestore = async () => {
    if (!pending) return
    try {
      await restoreBackup(pending)
      report(`Restored ${pending.contacts.length} contact${pending.contacts.length === 1 ? '' : 's'} and your card.`)
    } catch {
      report('Could not restore this backup. Your current data was not changed.', true)
    }
    setPending(null)
    clearFile()
  }

  return (
    <div className="page">
      <PageHeading title="Settings" description="Privacy and app information for this device." />
      <div className="mx-auto max-w-3xl section-stack">
        <section className="surface surface-pad">
          <h2 className="surface-title mb-1">Your privacy</h2>
          <div className="settings-row">
            <div className="flex min-w-0 flex-1 items-start gap-3"><LockKeyhole className="mt-1 shrink-0 text-accent" size={19} /><div><div className="font-semibold">Your details stay here</div><p className="surface-copy mb-0 mt-1 text-sm">Parichay has no account or sync. Your profile, groups and contacts are kept on this device.</p></div></div>
          </div>
          <div className="settings-row">
            <div className="flex min-w-0 flex-1 items-start gap-3"><WifiOff className="mt-1 shrink-0 text-accent" size={19} /><div><div className="font-semibold">Works offline</div><p className="surface-copy mb-0 mt-1 text-sm">Cards are created and scanned on your device. No network connection is needed to exchange details.</p></div></div>
          </div>
          <div className="settings-row flex-wrap">
            <div className="flex min-w-0 flex-[1_1_15rem] items-start gap-3"><Database className="mt-1 shrink-0 text-accent" size={19} /><div><div className="font-semibold">Choose what you share</div><p className="surface-copy mb-0 mt-1 text-sm">Pick a share preset and adjust individual fields. Phone numbers also follow your card privacy setting.</p></div></div>
            <Link className="secondary-button shrink-0 ml-8" to="/card">My card <ArrowRight size={16} /></Link>
          </div>
        </section>
        <section className="surface surface-pad">
          <h2 className="surface-title mb-1">Backup</h2>
          <p className="surface-copy mb-4 mt-1 text-sm">Your data lives only on this device. Save a backup file so you can restore it after clearing app data or switching phones.</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="secondary-button" onClick={downloadBackup}><Download size={17} />Save backup</button>
            <button type="button" className="secondary-button" onClick={() => fileRef.current?.click()}><Upload size={17} />Restore from backup</button>
            <input ref={fileRef} type="file" accept=".json,application/json" className="hidden" aria-label="Backup file" onChange={(event) => void chooseFile(event.target.files?.[0])} />
          </div>
          {pending && (
            <div className="mt-4 rounded-xl border border-line p-4" role="alertdialog" aria-label="Confirm restore">
              <p className="m-0 text-sm font-semibold">Replace everything on this device?</p>
              <p className="mb-3 mt-1 text-sm text-ink-dim">This backup has {pending.contacts.length} contact{pending.contacts.length === 1 ? '' : 's'}. Your current card, groups and contacts will be replaced.</p>
              <div className="flex flex-wrap gap-3">
                <button type="button" className="primary-button" onClick={confirmRestore}>Replace and restore</button>
                <button type="button" className="secondary-button" onClick={() => { setPending(null); clearFile() }}>Cancel</button>
              </div>
            </div>
          )}
          {message && <p role={failed ? 'alert' : 'status'} className={`mb-0 mt-3 text-sm font-medium ${failed ? 'text-[#8D3C30]' : 'text-accent'}`}>{message}</p>}
        </section>
        <section className="surface surface-pad">
          <h2 className="surface-title">About Parichay</h2>
          <p className="surface-copy mb-0 mt-2 text-sm">A simple, private way to exchange contact details face to face. No account, tracking, or service in between.</p>
          <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-sm text-ink-dim"><span>Parichay · Contact exchange</span><a className="inline-link" href="/privacy.html" target="_blank" rel="noopener">Privacy policy</a></div>
        </section>
      </div>
    </div>
  )
}
