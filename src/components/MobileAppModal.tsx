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
function Phone3DMockup({ side }: { side: 'android' | 'ios' }) {
  const isAndroid = side === 'android'

  return (
    <div style={{ perspective: '1000px' }} className="select-none">
      <div
        className="relative h-[300px] w-[158px] transition-transform duration-500 group-hover:scale-[1.03]"
        style={{
          borderRadius: isAndroid ? '20px' : '32px',
          background: isAndroid
            ? 'linear-gradient(145deg, #64748b 0%, #1e293b 40%, #090d16 100%)'
            : 'linear-gradient(145deg, #ffffff 0%, #94a3b8 45%, #334155 100%)',
          padding: '4.5px',
          transform: isAndroid
            ? 'rotateY(20deg) rotateX(3deg)'
            : 'rotateY(-20deg) rotateX(3deg)',
          boxShadow: isAndroid
            ? '-16px 24px 44px rgba(2, 6, 23, 0.45), inset 0 1px 1px rgba(255,255,255,0.45)'
            : '16px 24px 44px rgba(15, 23, 42, 0.25), inset 0 1px 1px rgba(255,255,255,0.9)',
        }}
      >
        <div
          className="relative flex h-full w-full flex-col justify-between overflow-hidden px-3 pb-2.5 pt-3 text-left"
          style={{
            borderRadius: isAndroid ? '16px' : '28px',
            background: isAndroid
              ? 'linear-gradient(180deg, #0b1630 0%, #060c1c 100%)'
              : 'linear-gradient(180deg, #ffffff 0%, #f0f6ff 100%)',
            color: isAndroid ? '#f8fafc' : '#0f172a',
          }}
        >
          <div className="flex items-center justify-between text-[8px] font-bold opacity-75">
            <span>{isAndroid ? '11:30' : '9:41'}</span>
            {isAndroid ? (
              <span className="size-2.5 rounded-full bg-black ring-1 ring-slate-600" />
            ) : (
              <span className="h-3 w-12 rounded-full bg-black" />
            )}
            <span>5G</span>
          </div>

          <div className="mt-1.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="flex size-4 items-center justify-center rounded-full bg-[#0052ff] text-[8px] font-black text-white">
                A
              </span>
              <span className="text-[10px] font-extrabold tracking-tight">Ace</span>
            </div>
            <span className="rounded-full bg-[#0052ff]/15 px-1.5 py-0.5 text-[7px] font-bold text-[#3b82f6]">
              LIVE
            </span>
          </div>

          <div className="mt-1.5">
            <p className="text-[7px] font-semibold uppercase tracking-wider opacity-60">Prediction Chart</p>
            <div className="relative mt-1 h-20 w-full overflow-hidden rounded-xl border border-blue-500/20 bg-blue-500/5 p-1.5">
              <svg viewBox="0 0 120 48" className="h-full w-full overflow-visible">
                <defs>
                  <linearGradient id={`chartFill-${side}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,36 Q18,30 30,33 T60,20 T90,24 T120,8 L120,48 L0,48 Z"
                  fill={`url(#chartFill-${side})`}
                />
                <path
                  d="M0,36 Q18,30 30,33 T60,20 T90,24 T120,8"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="120" cy="8" r="2.8" fill="#60a5fa" />
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <div
              className="rounded-xl p-1.5"
              style={{
                background: isAndroid ? 'rgba(255,255,255,0.06)' : '#ffffff',
                border: '1px solid rgba(59,130,246,0.2)',
              }}
            >
              <p className="text-[9px] font-extrabold tabular-nums">40.865</p>
              <span className="inline-block rounded bg-emerald-500/20 px-1 text-[6.5px] font-bold text-emerald-500">
                +47%
              </span>
            </div>
            <div
              className="rounded-xl p-1.5"
              style={{
                background: isAndroid ? 'rgba(255,255,255,0.06)' : '#ffffff',
                border: '1px solid rgba(59,130,246,0.2)',
              }}
            >
              <p className="text-[9px] font-extrabold tabular-nums">36.775</p>
              <span className="inline-block rounded bg-rose-500/20 px-1 text-[6.5px] font-bold text-rose-500">
                +17%
              </span>
            </div>
          </div>

          <div className="mt-1 flex items-center justify-around border-t border-slate-500/20 pt-1.5">
            <span className="size-2 rounded-full bg-slate-400/50" />
            <span className="flex size-5 items-center justify-center rounded-full bg-[#0052ff] text-[9px] font-bold text-white shadow">
              →
            </span>
            <span className="size-2 rounded-full bg-slate-400/50" />
          </div>
        </div>
      </div>
    </div>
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
          className="group relative flex flex-col items-center gap-3 bg-transparent p-1 transition-transform duration-300 hover:-translate-y-1"
        >
          <span
            className="glass-inner inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide shadow-sm transition-colors group-hover:border-[var(--accent)]"
            style={{ color: 'var(--ink)' }}
          >
            <Download className="size-3.5" style={{ color: 'var(--accent)' }} />
            <span>{buttonLabel}</span>
          </span>
          <div className="relative">
            <div
              className="pointer-events-none absolute inset-4 rounded-full opacity-35 blur-2xl transition-opacity group-hover:opacity-65"
              style={{ background: 'var(--accent)' }}
            />
            <Phone3DMockup side={platform === 'ios' ? 'ios' : 'android'} />
          </div>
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
