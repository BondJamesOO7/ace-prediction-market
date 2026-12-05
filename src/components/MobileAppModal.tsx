import { useEffect, useState } from 'react'
import { Check, Copy, Download, Share, Smartphone, X } from 'lucide-react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export function MobileAppModal() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)

  const appUrl = typeof window !== 'undefined' ? window.location.origin : 'https://vercel.app'
  const qrUrl = `https://qrserver.com{encodeURIComponent(appUrl)}`

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
    }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const handleInstallAndroid = async () => {
    if (!deferredPrompt) return
    await deferredPrompt.prompt()
    await deferredPrompt.userChoice
    setDeferredPrompt(null)
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(appUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {}
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Mobile App"
        className="glass-inner flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors hover:bg-white/15"
        style={{ color: 'var(--ink)' }}
      >
        <Smartphone className="size-3.5" style={{ color: 'var(--accent)' }} />
        <span>Mobile</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="glass relative w-full max-w-md rounded-3xl p-6 shadow-2xl"
            style={{ background: 'var(--surface-strong)', border: '1px solid var(--border-strong)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full p-1.5 transition-opacity hover:opacity-75"
              style={{ color: 'var(--muted)' }}
            >
              <X className="size-4" />
            </button>

            <div className="flex items-center gap-2.5">
              <div
                className="flex size-10 items-center justify-center rounded-2xl"
                style={{ background: 'var(--surface)', color: 'var(--accent)' }}
              >
                <Smartphone className="size-5" />
              </div>
              <div>
                <h2 className="display text-lg font-bold" style={{ color: 'var(--ink)' }}>
                  Ace Mobile App
                </h2>
                <p className="text-xs" style={{ color: 'var(--muted)' }}>
                  Scan to open &amp; install on iOS or Android
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-col items-center">
              <div className="rounded-2xl bg-white p-2.5 shadow-md">
                <img
                  src={qrUrl}
                  alt="QR Code to open Ace on mobile"
                  width={188}
                  height={188}
                  className="block rounded-xl"
                />
              </div>

              <div className="mt-3 flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                <span className="truncate font-mono" style={{ color: 'var(--muted)' }}>
                  {appUrl}
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopy()}
                  className="inline-flex shrink-0 items-center gap-1 font-semibold"
                  style={{ color: 'var(--accent)' }}
                >
                  {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {deferredPrompt && (
              <button
                type="button"
                onClick={() => void handleInstallAndroid()}
                className="btn-primary mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl text-sm font-bold"
              >
                <Download className="size-4" />
                <span>Install App on Android</span>
              </button>
            )}

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-2xl p-3 text-xs" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                <p className="font-bold" style={{ color: 'var(--ink)' }}>
                  iPhone (Safari)
                </p>
                <p className="mt-1 leading-relaxed" style={{ color: 'var(--muted)' }}>
                  Tap <Share className="inline size-3.5" /> <strong>Share</strong> -&gt; <strong>Add to Home Screen</strong>.
                </p>
              </div>
              <div className="rounded-2xl p-3 text-xs" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
                <p className="font-bold" style={{ color: 'var(--ink)' }}>
                  Android (Chrome)
                </p>
                <p className="mt-1 leading-relaxed" style={{ color: 'var(--muted)' }}>
                  Tap menu <strong>⋮</strong> -&gt; <strong>Install app</strong> or <strong>Add to Home screen</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
