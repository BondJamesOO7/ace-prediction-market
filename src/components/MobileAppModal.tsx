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
function IphoneDeviceIcon({ className = 'h-60 w-32' }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 216" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="ipShowcaseFrame" x1="0" y1="0" x2="110" y2="216" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#CBD5E1" />
          <stop offset="45%" stopColor="#334155" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id="ipShowcaseScreen" x1="6" y1="6" x2="104" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#F4F8FF" />
          <stop offset="100%" stopColor="#E6EEFF" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="106" height="212" rx="24" fill="url(#ipShowcaseFrame)" stroke="#E2E8F0" strokeWidth="2" />
      <rect x="6.5" y="6.5" width="97" height="203" rx="20" fill="url(#ipShowcaseScreen)" />
      <rect x="38" y="13" width="34" height="8" rx="4" fill="#0F172A" />
      <circle cx="65" cy="17" r="2" fill="#38BDF8" />
      <circle cx="55" cy="40" r="11" fill="#0052FF" />
      <polygon points="55,32 61,46 49,46" fill="#FFFFFF" />
      <rect x="33" y="56" width="44" height="4" rx="2" fill="#DBEAFE" />
      <rect x="22" y="64" width="66" height="6" rx="3" fill="#0F172A" />
      <rect x="28" y="74" width="54" height="4" rx="2" fill="#64748B" />
      <rect x="14" y="86" width="82" height="38" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
      <rect x="20" y="93" width="46" height="4.5" rx="2.2" fill="#1E293B" />
      <rect x="20" y="102" width="70" height="5" rx="2.5" fill="#E2E8F0" />
      <rect x="20" y="102" width="42" height="5" rx="2.5" fill="#16A34A" />
      <rect x="62" y="102" width="28" height="5" rx="2.5" fill="#DC2626" />
      <rect x="20" y="112" width="32" height="7" rx="3.5" fill="#DCFCE7" />
      <rect x="58" y="112" width="32" height="7" rx="3.5" fill="#FEE2E2" />
      <rect x="14" y="130" width="82" height="32" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
      <rect x="20" y="137" width="40" height="4" rx="2" fill="#334155" />
      <rect x="20" y="146" width="56" height="4" rx="2" fill="#94A3B8" />
      <rect x="28" y="172" width="54" height="14" rx="7" fill="#0052FF" />
      <rect x="42" y="177.5" width="26" height="3" rx="1.5" fill="#FFFFFF" />
      <rect x="39" y="201" width="32" height="3" rx="1.5" fill="#94A3B8" />
    </svg>
  )
}

function SamsungDeviceIcon({ className = 'h-60 w-32' }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 216" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="s25ShowcaseFrame" x1="0" y1="0" x2="110" y2="216" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="50%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="s25ShowcaseScreen" x1="6" y1="6" x2="104" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#071947" />
          <stop offset="55%" stopColor="#05102E" />
          <stop offset="100%" stopColor="#03091A" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="106" height="212" rx="11" fill="url(#s25ShowcaseFrame)" stroke="#CBD5E1" strokeWidth="2" />
      <rect x="5.5" y="5.5" width="99" height="205" rx="8" fill="url(#s25ShowcaseScreen)" />
      <circle cx="55" cy="14" r="3" fill="#020617" stroke="#475569" strokeWidth="1" />
      <circle cx="55" cy="39" r="11" fill="#0052FF" stroke="#93C5FD" strokeWidth="1.2" />
      <polygon points="55,31 61,45 49,45" fill="#FFFFFF" />
      <rect x="33" y="55" width="44" height="4" rx="2" fill="#1E3A8A" />
      <rect x="22" y="63" width="66" height="6" rx="3" fill="#FFFFFF" />
      <rect x="28" y="73" width="54" height="4" rx="2" fill="#94A3B8" />
      <rect x="14" y="85" width="82" height="38" rx="7" fill="#0B1D4A" stroke="#3B82F6" strokeWidth="1.2" />
      <rect x="20" y="92" width="46" height="4.5" rx="2.2" fill="#E2E8F0" />
      <rect x="20" y="101" width="70" height="5" rx="2.5" fill="#1E293B" />
      <rect x="20" y="101" width="42" height="5" rx="2.5" fill="#4ADE80" />
      <rect x="62" y="101" width="28" height="5" rx="2.5" fill="#F87171" />
      <rect x="20" y="111" width="32" height="7" rx="3.5" fill="#14532D" />
      <rect x="58" y="111" width="32" height="7" rx="3.5" fill="#7F1D1D" />
      <rect x="14" y="129" width="82" height="32" rx="7" fill="#0B1D4A" stroke="#1E3A8A" strokeWidth="1.2" />
      <rect x="20" y="136" width="40" height="4" rx="2" fill="#CBD5E1" />
      <rect x="20" y="145" width="56" height="4" rx="2" fill="#64748B" />
      <rect x="28" y="171" width="54" height="14" rx="7" fill="#0052FF" />
      <rect x="42" y="176.5" width="26" height="3" rx="1.5" fill="#FFFFFF" />
      <rect x="40" y="202" width="30" height="3" rx="1.5" fill="#CBD5E1" fillOpacity="0.8" />
    </svg>
  )
}

interface MobileAppModalProps {
  platform?: 'android' | 'ios'
  variant?: 'pill' | 'showcase'
}

export function MobileAppModal({ platform, variant = 'pill' }: MobileAppModalProps) {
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
      {variant === 'showcase' ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={buttonLabel}
          title={buttonLabel}
          className="group flex flex-col items-center gap-2.5 bg-transparent p-2 transition-transform duration-300 hover:-translate-y-1.5 hover:scale-105 active:scale-95"
        >
          <div className="relative">
            <div
              className="pointer-events-none absolute -inset-3 rounded-full opacity-35 blur-2xl transition-opacity group-hover:opacity-60"
              style={{ background: 'var(--accent)' }}
            />
            {platform === 'android' ? (
              <SamsungDeviceIcon className="relative z-10 h-56 w-28 -rotate-3 drop-shadow-2xl transition-transform duration-300 group-hover:rotate-0 lg:h-64 lg:w-32" />
            ) : (
              <IphoneDeviceIcon className="relative z-10 h-56 w-28 rotate-3 drop-shadow-2xl transition-transform duration-300 group-hover:rotate-0 lg:h-64 lg:w-32" />
            )}
          </div>
          <span
            className="glass-inner rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide transition-colors group-hover:border-[var(--accent)]"
            style={{ color: 'var(--ink)' }}
          >
            {buttonLabel}
          </span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={buttonLabel}
          title={buttonLabel}
          className="glass-inner flex min-h-10 items-center gap-2 rounded-full px-3.5 text-xs font-semibold transition-all hover:bg-white/15 active:scale-95 sm:text-sm"
          style={{ color: 'var(--ink)' }}
        >
          <Smartphone className="size-4 shrink-0" style={{ color: 'var(--accent)' }} />
          <span>{buttonLabel}</span>
        </button>
      )}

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
                <p className="font-bold" style={{ color: 'var(--ink)' }}>
                  {copy.iosTitle}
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
