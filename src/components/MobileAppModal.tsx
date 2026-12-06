// === PARTE 1 DE 3 ===
import { useEffect, useState } from 'react'
import { Check, Copy, Download, Share, Smartphone, X } from 'lucide-react'
import { useLocale } from '@/lib/LocaleContext'
import type { Locale } from '@/lib/i18n'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

interface MobileCopy {
  buttonBoth: string
  buttonAndroid: string
  buttonIos: string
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
    buttonBoth: 'iPhone & Android',
    buttonAndroid: 'Download for Android',
    buttonIos: 'Download for iPhone',
    title: 'Ace Mobile App',
    subtitle: 'Scan with your phone camera to open & install on iOS or Android',
    copy: 'Copy link',
    copied: 'Copied',
    installAndroid: 'Install App on Android',
    iosTitle: 'iPhone (Safari)',
    iosDesc: 'Tap Share -> Add to Home Screen.',
    androidTitle: 'Android (Chrome)',
    androidDesc: 'Tap menu ⋮ -> Install app or Add to Home screen.',
  },
  pt: {
    buttonBoth: 'iPhone e Android',
    buttonAndroid: 'Baixe para Android',
    buttonIos: 'Baixe para iPhone',
    title: 'Ace no Celular',
    subtitle: 'Aponte a câmera do celular para abrir e instalar no iOS ou Android',
    copy: 'Copiar link',
    copied: 'Copiado',
    installAndroid: 'Instalar App no Android',
    iosTitle: 'iPhone (Safari)',
    iosDesc: 'Toque em Compartilhar -> Adicionar à Tela de Início.',
    androidTitle: 'Android (Chrome)',
    androidDesc: 'Toque no menu ⋮ -> Instalar app ou Adicionar à tela inicial.',
  },
  es: {
    buttonBoth: 'iPhone y Android',
    buttonAndroid: 'Descarga para Android',
    buttonIos: 'Descarga para iPhone',
    title: 'Ace en tu Móvil',
    subtitle: 'Escanea con tu cámara para abrir e instalar en iOS o Android',
    copy: 'Copiar enlace',
    copied: 'Copiado',
    installAndroid: 'Instalar App en Android',
    iosTitle: 'iPhone (Safari)',
    iosDesc: 'Toca Compartir -> Añadir a pantalla de inicio.',
    androidTitle: 'Android (Chrome)',
    androidDesc: 'Toca menú ⋮ -> Instalar app o Añadir a pantalla de inicio.',
  },
  zh: {
    buttonBoth: 'iPhone 和 Android',
    buttonAndroid: '下载 Android 版',
    buttonIos: '下载 iPhone 版',
    title: 'Ace 手机应用',
    subtitle: '使用手机相机扫码即可在 iOS 或 Android 上打开并安装',
    copy: '复制链接',
    copied: '已复制',
    installAndroid: '在 Android 上安装应用',
    iosTitle: 'iPhone (Safari)',
    iosDesc: '点击分享 -> 添加到主屏幕。',
    androidTitle: 'Android (Chrome)',
    androidDesc: '点击菜单 ⋮ -> 安装应用或添加到主屏幕。',
  },
  ru: {
    buttonBoth: 'iPhone и Android',
    buttonAndroid: 'Скачать для Android',
    buttonIos: 'Скачать для iPhone',
    title: 'Мобильное приложение Ace',
    subtitle: 'Наведите камеру телефона, чтобы открыть и установить на iOS или Android',
    copy: 'Копировать',
    copied: 'Скопировано',
    installAndroid: 'Установить на Android',
    iosTitle: 'iPhone (Safari)',
    iosDesc: 'Нажмите Поделиться -> На экран «Домой».',
    androidTitle: 'Android (Chrome)',
    androidDesc: 'Нажмите меню ⋮ -> Установить приложение.',
  },
  ko: {
    buttonBoth: 'iPhone 및 Android',
    buttonAndroid: 'Android용 다운로드',
    buttonIos: 'iPhone용 다운로드',
    title: 'Ace 모바일 앱',
    subtitle: '휴대폰 카메라로 스캔하여 iOS 또는 Android에서 열고 설치하세요',
    copy: '링크 복사',
    copied: '복사됨',
    installAndroid: 'Android에 앱 설치',
    iosTitle: 'iPhone (Safari)',
    iosDesc: '공유 -> 홈 화면에 추가를 누르세요.',
    androidTitle: 'Android (Chrome)',
    androidDesc: '메뉴 ⋮ -> 앱 설치를 누르세요.',
  },
  fr: {
    buttonBoth: 'iPhone et Android',
    buttonAndroid: 'Télécharger pour Android',
    buttonIos: 'Télécharger pour iPhone',
    title: 'Application Mobile Ace',
    subtitle: 'Scannez avec votre appareil photo pour ouvrir et installer sur iOS ou Android',
    copy: 'Copier',
    copied: 'Copié',
    installAndroid: 'Installer sur Android',
    iosTitle: 'iPhone (Safari)',
    iosDesc: 'Appuyez sur Partager -> Sur l’écran d’accueil.',
    androidTitle: 'Android (Chrome)',
    androidDesc: 'Appuyez sur menu ⋮ -> Installer l’application.',
  },
  ja: {
    buttonBoth: 'iPhone・Android',
    buttonAndroid: 'Android版をダウンロード',
    buttonIos: 'iPhone版をダウンロード',
    title: 'Ace モバイルアプリ',
    subtitle: 'スマホのカメラで読み取り、iOS または Android にインストール',
    copy: 'コピー',
    copied: 'コピー完了',
    installAndroid: 'Android にアプリをインストール',
    iosTitle: 'iPhone (Safari)',
    iosDesc: '共有 -> ホーム画面に追加をタップ。',
    androidTitle: 'Android (Chrome)',
    androidDesc: 'メニュー ⋮ -> アプリをインストールをタップ。',
  },
  id: {
    buttonBoth: 'iPhone & Android',
    buttonAndroid: 'Unduh untuk Android',
    buttonIos: 'Unduh untuk iPhone',
    title: 'Aplikasi Seluler Ace',
    subtitle: 'Pindai dengan kamera ponsel untuk membuka & memasang di iOS atau Android',
    copy: 'Salin',
    copied: 'Disalin',
    installAndroid: 'Pasang Aplikasi di Android',
    iosTitle: 'iPhone (Safari)',
    iosDesc: 'Ketuk Bagikan -> Tambah ke Layar Utama.',
    androidTitle: 'Android (Chrome)',
    androidDesc: 'Ketuk menu ⋮ -> Instal aplikasi.',
  },
  de: {
    buttonBoth: 'iPhone & Android',
    buttonAndroid: 'Für Android herunterladen',
    buttonIos: 'Für iPhone herunterladen',
    title: 'Ace Mobile App',
    subtitle: 'Mit der Handykamera scannen und auf iOS oder Android installieren',
    copy: 'Kopieren',
    copied: 'Kopiert',
    installAndroid: 'App auf Android installieren',
    iosTitle: 'iPhone (Safari)',
    iosDesc: 'Tippen Sie auf Teilen -> Zum Home-Bildschirm.',
    androidTitle: 'Android (Chrome)',
    androidDesc: 'Tippen Sie auf Menü ⋮ -> App installieren.',
  },
}
// === PARTE 2 DE 3 ===
function IphoneDeviceIcon({ className = 'h-10 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 68" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="aceIphoneFrame" x1="0" y1="0" x2="36" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="50%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
        <linearGradient id="aceIphoneScreen" x1="3" y1="3" x2="33" y2="65" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#080D1A" />
          <stop offset="100%" stopColor="#0038A8" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="34" height="66" rx="8.5" fill="url(#aceIphoneFrame)" stroke="#CBD5E1" strokeWidth="1" />
      <rect x="3" y="3" width="30" height="62" rx="6.8" fill="url(#aceIphoneScreen)" />
      <rect x="12" y="5.2" width="12" height="3" rx="1.5" fill="#020617" />
      <circle cx="21.5" cy="6.7" r="0.7" fill="#38BDF8" />
      <circle cx="18" cy="14" r="3.2" fill="#0052FF" stroke="#93C5FD" strokeWidth="0.7" />
      <rect x="13" y="18.2" width="10" height="2.2" rx="1" fill="#F8FAFC" />
      <rect x="6" y="23" width="24" height="16" rx="2.5" fill="#0F172A" stroke="#334155" strokeWidth="0.6" />
      <rect x="8.5" y="26" width="15" height="2" rx="1" fill="#E2E8F0" />
      <rect x="8.5" y="30" width="19" height="2.6" rx="1.3" fill="#1E293B" />
      <rect x="8.5" y="30" width="11" height="2.6" rx="1.3" fill="#22C55E" />
      <rect x="19.5" y="30" width="8" height="2.6" rx="1.3" fill="#EF4444" />
      <rect x="8.5" y="34.5" width="9" height="3" rx="1" fill="#22C55E" fillOpacity="0.85" />
      <rect x="18.5" y="34.5" width="9" height="3" rx="1" fill="#EF4444" fillOpacity="0.85" />
      <rect x="7" y="42.5" width="22" height="10" rx="2" fill="#0B1221" stroke="#1E293B" strokeWidth="0.6" />
      <rect x="9.5" y="45" width="12" height="1.8" rx="0.9" fill="#94A3B8" />
      <rect x="9.5" y="48.5" width="17" height="2" rx="1" fill="#0052FF" />
      <rect x="7" y="57.5" width="22" height="3.5" rx="1.75" fill="#1E293B" />
      <rect x="13" y="62.5" width="10" height="1.3" rx="0.65" fill="#E2E8F0" fillOpacity="0.85" />
    </svg>
  )
}

function SamsungDeviceIcon({ className = 'h-10 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 68" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="aceGalaxyFrame" x1="0" y1="0" x2="36" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#CBD5E1" />
          <stop offset="50%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>
        <linearGradient id="aceGalaxyScreen" x1="3" y1="3" x2="33" y2="65" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#080D1A" />
          <stop offset="100%" stopColor="#064E3B" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="34" height="66" rx="4" fill="url(#aceGalaxyFrame)" stroke="#E2E8F0" strokeWidth="1" />
      <rect x="2.6" y="2.6" width="30.8" height="62.8" rx="2.6" fill="url(#aceGalaxyScreen)" />
      <circle cx="18" cy="5.5" r="1.15" fill="#020617" stroke="#475569" strokeWidth="0.5" />
      <circle cx="18" cy="13" r="3.2" fill="#0052FF" stroke="#93C5FD" strokeWidth="0.7" />
      <rect x="13" y="17.2" width="10" height="2.2" rx="1" fill="#F8FAFC" />
      <rect x="5.5" y="22" width="25" height="16.5" rx="2" fill="#0F172A" stroke="#1E293B" strokeWidth="0.6" />
      <rect x="8" y="25" width="15" height="2" rx="1" fill="#E2E8F0" />
      <rect x="8" y="29" width="20" height="2.6" rx="1.3" fill="#1E293B" />
      <rect x="8" y="29" width="12" height="2.6" rx="1.3" fill="#10B981" />
      <rect x="20" y="29" width="8" height="2.6" rx="1.3" fill="#F43F5E" />
      <rect x="8" y="33.5" width="9.5" height="3" rx="1" fill="#10B981" fillOpacity="0.9" />
      <rect x="18.5" y="33.5" width="9.5" height="3" rx="1" fill="#F43F5E" fillOpacity="0.9" />
      <rect x="6.5" y="42" width="23" height="10" rx="1.8" fill="#090D16" stroke="#1E293B" strokeWidth="0.6" />
      <rect x="9" y="44.5" width="13" height="1.8" rx="0.9" fill="#94A3B8" />
      <rect x="9" y="48" width="18" height="2" rx="1" fill="#38BDF8" />
      <rect x="6.5" y="57.5" width="23" height="3.5" rx="1.75" fill="#0F172A" />
      <rect x="13.5" y="62.8" width="9" height="1.2" rx="0.6" fill="#E2E8F0" fillOpacity="0.85" />
    </svg>
  )
}

interface MobileAppModalProps {
  platform?: 'android' | 'ios'
}

export function MobileAppModal({ platform }: MobileAppModalProps) {
  const { locale } = useLocale()
  const copy = MOBILE_COPY[locale] ?? MOBILE_COPY.en
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)

  const appUrl = typeof window !== 'undefined' ? window.location.origin : 'https://vercel.app'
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
// === PARTE 3 DE 3 ===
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

  const buttonLabel =
    platform === 'android' ? copy.buttonAndroid : platform === 'ios' ? copy.buttonIos : copy.buttonBoth

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={buttonLabel}
        title={buttonLabel}
        className="glass-inner flex min-h-13 items-center gap-2.5 rounded-2xl px-3.5 py-1.5 text-xs font-bold transition-all hover:bg-white/15 active:scale-95 sm:text-sm"
        style={{ color: 'var(--ink)' }}
      >
        {platform === 'android' && <SamsungDeviceIcon className="h-10 w-5 shrink-0 drop-shadow-md" />}
        {platform === 'ios' && <IphoneDeviceIcon className="h-10 w-5 shrink-0 drop-shadow-md" />}
        {!platform && (
          <span className="inline-flex items-center gap-1">
            <SamsungDeviceIcon className="h-8 w-4 shrink-0" />
            <IphoneDeviceIcon className="h-8 w-4 shrink-0" />
          </span>
        )}
        <span className="text-left leading-tight">{buttonLabel}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={() => setOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl p-6 text-left shadow-2xl"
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
                <img src={qrUrl} alt={copy.title} width={188} height={188} className="block rounded-xl" />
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

            {deferredPrompt && platform !== 'ios' && (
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
              <div
                className="rounded-2xl p-3 text-xs"
                style={{
                  background: 'var(--surface-strong)',
                  border: platform === 'ios' ? '1px solid var(--accent)' : '1px solid var(--border)',
                }}
              >
                <p className="flex items-center gap-1.5 font-bold" style={{ color: 'var(--ink)' }}>
                  <IphoneDeviceIcon className="h-5 w-3 shrink-0" />
                  <span>{copy.iosTitle}</span>
                </p>
                <p className="mt-1 leading-relaxed" style={{ color: 'var(--muted)' }}>
                  <Share className="mr-1 inline size-3.5" />
                  {copy.iosDesc}
                </p>
              </div>
              <div
                className="rounded-2xl p-3 text-xs"
                style={{
                  background: 'var(--surface-strong)',
                  border: platform === 'android' ? '1px solid var(--accent)' : '1px solid var(--border)',
                }}
              >
                <p className="flex items-center gap-1.5 font-bold" style={{ color: 'var(--ink)' }}>
                  <SamsungDeviceIcon className="h-5 w-3 shrink-0" />
                  <span>{copy.androidTitle}</span>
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
