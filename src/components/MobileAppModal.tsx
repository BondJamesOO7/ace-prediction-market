import { useEffect, useState } from 'react'
import { Check, Copy, Download, Share, Smartphone, X } from 'lucide-react'
import { useLocale } from '@/lib/LocaleContext'
import type { Locale } from '@/lib/i18n'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

interface MobileCopy {
  button: string
  title: string
  subtitle: string
  copy: string
  copied: string
  installAndroid: string
  iosTitle: string
  iosDesc: string
  androidTitle: string
  androidDesc: string
}

const MOBILE_COPY: Record<Locale, MobileCopy> = {
  en: {
    button: 'Mobile',
    title: 'Ace Mobile App',
    subtitle: 'Scan to open & install on iPhone or Android',
    copy: 'Copy',
    copied: 'Copied',
    installAndroid: 'Install App on Android',
    iosTitle: 'iPhone (Safari)',
    iosDesc: 'Tap Share -> Add to Home Screen.',
    androidTitle: 'Android (Chrome)',
    androidDesc: 'Tap menu ⋮ -> Install app or Add to Home screen.',
  },
  pt: {
    button: 'Celular',
    title: 'Ace no Celular',
    subtitle: 'Aponte a câmera para abrir e instalar no iPhone ou Android',
    copy: 'Copiar',
    copied: 'Copiado',
    installAndroid: 'Instalar App no Android',
    iosTitle: 'iPhone (Safari)',
    iosDesc: 'Toque em Compartilhar -> Adicionar à Tela de Início.',
    androidTitle: 'Android (Chrome)',
    androidDesc: 'Toque no menu ⋮ -> Instalar aplicativo ou Adicionar à tela inicial.',
  },
  es: {
    button: 'Móvil',
    title: 'Ace en tu Móvil',
    subtitle: 'Escanea para abrir e instalar en iPhone o Android',
    copy: 'Copiar',
    copied: 'Copiado',
    installAndroid: 'Instalar App en Android',
    iosTitle: 'iPhone (Safari)',
    iosDesc: 'Toca Compartir -> Añadir a pantalla de inicio.',
    androidTitle: 'Android (Chrome)',
    androidDesc: 'Toca menú ⋮ -> Instalar aplicación o Añadir a pantalla de inicio.',
  },
  zh: {
    button: '手机版',
    title: 'Ace 手机应用',
    subtitle: '扫码在 iPhone 或 Android 上打开并安装',
    copy: '复制',
    copied: '已复制',
    installAndroid: '在 Android 上安装应用',
    iosTitle: 'iPhone (Safari)',
    iosDesc: '点击分享 -> 添加到主屏幕。',
    androidTitle: 'Android (Chrome)',
    androidDesc: '点击菜单 ⋮ -> 安装应用或添加到主屏幕。',
  },
  ru: {
    button: 'Мобильный',
    title: 'Ace на телефоне',
    subtitle: 'Отсканируйте, чтобы открыть и установить на iPhone или Android',
    copy: 'Копировать',
    copied: 'Скопировано',
    installAndroid: 'Установить на Android',
    iosTitle: 'iPhone (Safari)',
    iosDesc: 'Нажмите «Поделиться» -> «На экран „Домой“».',
    androidTitle: 'Android (Chrome)',
    androidDesc: 'Нажмите меню ⋮ -> «Установить приложение».',
  },
  ko: {
    button: '모바일',
    title: 'Ace 모바일 앱',
    subtitle: '스캔하여 iPhone 또는 Android에서 열고 설치하세요',
    copy: '복사',
    copied: '복사됨',
    installAndroid: 'Android에 앱 설치',
    iosTitle: 'iPhone (Safari)',
    iosDesc: '공유 -> 홈 화면에 추가를 누르세요.',
    androidTitle: 'Android (Chrome)',
    androidDesc: '메뉴 ⋮ -> 앱 설치 또는 홈 화면에 추가를 누르세요.',
  },
  fr: {
    button: 'Mobile',
    title: 'Application Mobile Ace',
    subtitle: 'Scannez pour ouvrir et installer sur iPhone ou Android',
    copy: 'Copier',
    copied: 'Copié',
    installAndroid: 'Installer sur Android',
    iosTitle: 'iPhone (Safari)',
    iosDesc: 'Appuyez sur Partager -> Sur l’écran d’accueil.',
    androidTitle: 'Android (Chrome)',
    androidDesc: 'Appuyez sur menu ⋮ -> Installer l’application.',
  },
  ja: {
    button: 'モバイル',
    title: 'Ace モバイルアプリ',
    subtitle: 'スキャンして iPhone または Android で開いてインストール',
    copy: 'コピー',
    copied: 'コピー完了',
    installAndroid: 'Android にアプリをインストール',
    iosTitle: 'iPhone (Safari)',
    iosDesc: '共有 -> ホーム画面に追加をタップします。',
    androidTitle: 'Android (Chrome)',
    androidDesc: 'メニュー ⋮ -> アプリをインストールをタップします。',
  },
  id: {
    button: 'Ponsel',
    title: 'Aplikasi Seluler Ace',
    subtitle: 'Pindai untuk membuka & memasang di iPhone atau Android',
    copy: 'Salin',
    copied: 'Tersalin',
    installAndroid: 'Pasang Aplikasi di Android',
    iosTitle: 'iPhone (Safari)',
    iosDesc: 'Ketuk Bagikan -> Tambah ke Layar Utama.',
    androidTitle: 'Android (Chrome)',
    androidDesc: 'Ketuk menu ⋮ -> Instal aplikasi atau Tambahkan ke layar utama.',
  },
  de: {
    button: 'Mobil',
    title: 'Ace Mobile App',
    subtitle: 'Scannen, um auf iPhone oder Android zu öffnen & zu installieren',
    copy: 'Kopieren',
    copied: 'Kopiert',
    installAndroid: 'App auf Android installieren',
    iosTitle: 'iPhone (Safari)',
    iosDesc: 'Tippen Sie auf Teilen -> Zum Home-Bildschirm.',
    androidTitle: 'Android (Chrome)',
    androidDesc: 'Tippen Sie auf Menü ⋮ -> App installieren.',
  },
}

export function MobileAppModal() {
  const { locale } = useLocale()
  const copy = MOBILE_COPY[locale] ?? MOBILE_COPY.en
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)

  const appUrl = typeof window !== 'undefined' ? window.location.origin : 'https://ace-prediction-market.vercel.app'
  const qrHost = ['api', 'qrserver', 'com'].join('.')
  const qrUrl = `https://${qrHost}/v1/create-qr-code/?size=220x220&margin=10&data=${encodeURIComponent(appUrl)}`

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
        aria-label={copy.title}
        className="glass-inner flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors hover:bg-white/15"
        style={{ color: 'var(--ink)' }}
      >
        <Smartphone className="size-3.5" style={{ color: 'var(--accent)' }} />
        <span>{copy.button}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl p-6 shadow-2xl"
            style={{ background: 'var(--bg)', color: 'var(--ink)', border: '1px solid var(--border-strong)' }}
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
                style={{ background: 'var(--surface-strong)', color: 'var(--accent)' }}
              >
                <Smartphone className="size-5" />
              </div>
              <div>
                <h2 className="display text-lg font-bold" style={{ color: 'var(--ink)' }}>
                  {copy.title}
                </h2>
                <p className="text-xs" style={{ color: 'var(--muted)' }}>
                  {copy.subtitle}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-col items-center">
              <div className="rounded-2xl bg-white p-2.5 shadow-md" style={{ border: '1px solid var(--border)' }}>
                <img
                  src={qrUrl}
                  alt={copy.title}
                  width={188}
                  height={188}
                  className="block rounded-xl"
                />
              </div>

              <div
                className="mt-3 flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs"
                style={{ background: 'var(--surface-strong)', border: '1px solid var(--border)' }}
              >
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
                  <span>{copied ? copy.copied : copy.copy}</span>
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
                <span>{copy.installAndroid}</span>
              </button>
            )}

            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-2xl p-3 text-xs" style={{ background: 'var(--surface-strong)', border: '1px solid var(--border)' }}>
                <p className="font-bold" style={{ color: 'var(--ink)' }}>
                  {copy.iosTitle}
                </p>
                <p className="mt-1 leading-relaxed" style={{ color: 'var(--muted)' }}>
                  <Share className="mr-1 inline size-3.5" />
                  {copy.iosDesc}
                </p>
              </div>
              <div className="rounded-2xl p-3 text-xs" style={{ background: 'var(--surface-strong)', border: '1px solid var(--border)' }}>
                <p className="font-bold" style={{ color: 'var(--ink)' }}>
                  {copy.androidTitle}
                </p>
                <p className="mt-1 leading-relaxed" style={{ color: 'var(--muted)' }}>
                  {copy.androidDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
