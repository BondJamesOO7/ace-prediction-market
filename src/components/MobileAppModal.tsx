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
function CutoutPhoneImage({ src, alt }: { src: string; alt: string }) {
  const [cleanSrc, setCleanSrc] = useState<string>(src)

  useEffect(() => {
    let active = true
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      try {
        const w = img.naturalWidth
        const h = img.naturalHeight
        const canvas = document.createElement('canvas')
        canvas.width = w
        canvas.height = h
        const ctx = canvas.getContext('2d')
        if (!ctx) return
        ctx.drawImage(img, 0, 0)
        const imgData = ctx.getImageData(0, 0, w, h)
        const d = imgData.data
        const visited = new Uint8Array(w * h)
        const queue = new Int32Array(w * h)
        let head = 0
        let tail = 0

        const isBg = (idx: number) => {
          const p = idx * 4
          return d[p] > 236 && d[p + 1] > 236 && d[p + 2] > 236
        }

        const push = (x: number, y: number) => {
          if (x < 0 || y < 0 || x >= w || y >= h) return
          const idx = y * w + x
          if (visited[idx] || !isBg(idx)) return
          visited[idx] = 1
          queue[tail++] = idx
        }

        for (let x = 0; x < w; x++) {
          push(x, 0)
          push(x, h - 1)
        }
        for (let y = 0; y < h; y++) {
          push(0, y)
          push(w - 1, y)
        }

        while (head < tail) {
          const idx = queue[head++]
          d[idx * 4 + 3] = 0
          const x = idx % w
          const y = (idx - x) / w
          push(x - 1, y)
          push(x + 1, y)
          push(x, y - 1)
          push(x, y + 1)
        }

        ctx.putImageData(imgData, 0, 0)
        if (active) setCleanSrc(canvas.toDataURL('image/png'))
      } catch {
        if (active) setCleanSrc(src)
      }
    }
    img.src = src
    return () => {
      active = false
    }
  }, [src])

  return (
    <img
      src={cleanSrc}
      alt={alt}
      className="h-72 w-auto object-contain drop-shadow-[0_22px_34px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:scale-[1.04] lg:h-80"
    />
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
