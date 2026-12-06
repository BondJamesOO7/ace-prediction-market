import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { AceLogo } from './AceLogo'
import { TrustBar } from './TrustBar'
import { LanguageSelector } from './LanguageSelector'
import { MobileAppModal } from './MobileAppModal'
import { ThemeToggle } from './ThemeToggle'
import { useLocale } from '@/lib/LocaleContext'
import type { Locale } from '@/lib/i18n'

interface WelcomeCopy {
  badge: string
  subtitle: string
  enter: string
  syncing: string
  footer: string
}

const WELCOME_COPY: Record<Locale, WelcomeCopy> = {
  en: {
    badge: 'Precision Forecasting · Base Network',
    subtitle: 'Named after an unreturnable serve — precision peer-to-peer USDC prediction pools enforced by code, with zero house edge.',
    enter: 'Enter',
    syncing: 'Syncing live USDC pools on Base...',
    footer: 'Non-custodial USDC prediction markets · Built on Base',
  },
  pt: {
    badge: 'Previsões de Precisão · Rede Base',
    subtitle: 'Inspirado em um saque indefensável — pools peer-to-peer de previsão em USDC garantidos por código, com zero taxa da casa.',
    enter: 'Entrar',
    syncing: 'Sincronizando pools de USDC na Base...',
    footer: 'Mercados de previsão em USDC sem custódia · Construído na Base',
  },
  es: {
    badge: 'Pronósticos de Precisión · Red Base',
    subtitle: 'Inspirado en un saque imposible de devolver — pools peer-to-peer de predicción en USDC ejecutados por código, sin ventaja de la casa.',
    enter: 'Entrar',
    syncing: 'Sincronizando pools de USDC en Base...',
    footer: 'Mercados de predicción en USDC sin custodia · Construido en Base',
  },
  zh: {
    badge: '精准预测 · Base 网络',
    subtitle: '源自无法回击的发球——由智能合约执行的点对点 USDC 预测池，零庄家抽水。',
    enter: '进入',
    syncing: '正在同步 Base 上的实时 USDC 资金池...',
    footer: '非托管 USDC 预测市场 · 基于 Base 构建',
  },
  ru: {
    badge: 'Точные прогнозы · Сеть Base',
    subtitle: 'Назван в честь неберущейся подачи — одноранговые пулы прогнозов в USDC на смарт-контрактах без комиссии заведения.',
    enter: 'Войти',
    syncing: 'Синхронизация пулов USDC в сети Base...',
    footer: 'Некастодиальные рынки прогнозов USDC · Построено на Base',
  },
  ko: {
    badge: '정밀 예측 · Base 네트워크',
    subtitle: '받아칠 수 없는 서브에서 유래 — 하우스 엣지 없이 코드로 실행되는 P2P USDC 예측 풀.',
    enter: '입장하기',
    syncing: 'Base의 실시간 USDC 풀 동기화 중...',
    footer: '비수탁형 USDC 예측 시장 · Base 기반 구축',
  },
  fr: {
    badge: 'Prévisions de Précision · Réseau Base',
    subtitle: 'Inspiré d’un service imparable — pools de prédiction USDC pair-à-pair exécutés par le code, sans avantage maison.',
    enter: 'Entrer',
    syncing: 'Synchronisation des pools USDC sur Base...',
    footer: 'Marchés de prédiction USDC non-dépositaires · Construit sur Base',
  },
  ja: {
    badge: '高精度予測 · Base ネットワーク',
    subtitle: '返球不能なサービスエースに由来 — ハウスエッジゼロ、コードで実行されるP2P USDC予測プール。',
    enter: '入る',
    syncing: 'Base 上のライブ USDC プールを同期中...',
    footer: 'ノンカストディアル USDC 予測市場 · Base 上に構築',
  },
  id: {
    badge: 'Prediksi Presisi · Jaringan Base',
    subtitle: 'Terinspirasi dari servis tak terbalaskan — pool prediksi USDC peer-to-peer yang dijalankan oleh kode, tanpa potongan bandar.',
    enter: 'Masuk',
    syncing: 'Menyinkronkan pool USDC langsung di Base...',
    footer: 'Pasar prediksi USDC non-kustodial · Dibangun di Base',
  },
  de: {
    badge: 'Präzisionsprognosen · Base-Netzwerk',
    subtitle: 'Benannt nach einem unhaltbaren Aufschlag — Peer-to-Peer-USDC-Prognosepools durch Code gesichert, ohne Hausvorteil.',
    enter: 'Eintreten',
    syncing: 'Live-USDC-Pools auf Base werden synchronisiert...',
    footer: 'Nicht-verwahrende USDC-Prognosemärkte · Entwickelt auf Base',
  },
}

interface WelcomeScreenProps {
  onEnter: () => void
}

export function WelcomeScreen({ onEnter }: WelcomeScreenProps) {
  const { locale } = useLocale()
  const copy = WELCOME_COPY[locale] ?? WELCOME_COPY.en
  const [entering, setEntering] = useState(false)

  const handleStart = () => {
    if (entering) return
    setEntering(true)
    setTimeout(() => {
      onEnter()
    }, 1250)
  }

  return (
    <div className="relative mx-auto flex min-h-dvh max-w-6xl flex-col justify-between px-4 py-3 sm:px-8 sm:py-4">
      {entering && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center backdrop-blur-xl transition-opacity duration-300"
          style={{ background: 'color-mix(in srgb, var(--bg) 92%, transparent)' }}
        >
          <div className="relative flex items-center justify-center">
            <span
              className="absolute size-44 animate-ping rounded-full opacity-20"
              style={{ background: 'var(--accent)' }}
            />
            <AceLogo className="relative z-10 animate-pulse drop-shadow-2xl" style={{ width: 128, height: 128 }} />
          </div>

          <p
            className="display mt-6 text-xl font-extrabold uppercase tracking-[0.22em]"
            style={{ color: 'var(--ink)' }}
          >
            Ace Prediction Market
          </p>
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: 'var(--accent)' }}>
            {copy.syncing}
          </p>

          <div
            className="mt-5 h-2 w-64 overflow-hidden rounded-full"
            style={{ background: 'var(--surface-strong)' }}
          >
            <div
              className="h-full rounded-full"
              style={{
                background: 'var(--accent)',
                animation: 'aceLaunchBar 1.2s cubic-bezier(0.22, 1, 0.36, 1) forwards',
              }}
            />
          </div>

          <style>{`
            @keyframes aceLaunchBar {
              0% { width: 0%; }
              100% { width: 100%; }
            }
          `}</style>
        </div>
      )}

      <header className="relative z-30 flex items-center justify-end gap-2.5">
        <ThemeToggle />
        <LanguageSelector />
      </header>

      <main
        className="my-auto flex flex-col items-center py-1 transition-all duration-500"
        style={{
          opacity: entering ? 0 : 1,
          transform: entering ? 'scale(0.97)' : 'scale(1)',
        }}
      >
        <AceLogo className="mb-1 drop-shadow-xl" style={{ width: 92, height: 92 }} />

        <div className="grid w-full grid-cols-1 items-center gap-4 lg:grid-cols-[auto_1fr_auto] lg:gap-8">
          <div className="order-2 flex justify-center lg:order-1">
            <MobileAppModal platform="android" variant="showcase" />
          </div>

          <div className="order-1 flex flex-col items-center text-center lg:order-2">
            <span
              className="mb-2.5 rounded-full px-4 py-1 text-[11px] font-bold uppercase tracking-[0.2em]"
              style={{
                background: 'var(--surface-strong)',
                color: 'var(--accent)',
                border: '1px solid var(--border-strong)',
              }}
            >
              {copy.badge}
            </span>

            <h1
              className="display text-balance text-4xl font-extrabold tracking-tight sm:text-6xl"
              style={{ color: 'var(--ink)' }}
            >
              Ace Prediction Market
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-relaxed sm:text-lg" style={{ color: 'var(--muted)' }}>
              {copy.subtitle}
            </p>
          </div>

          <div className="order-3 flex justify-center">
            <MobileAppModal platform="ios" variant="showcase" />
          </div>
        </div>

        <div className="relative z-20 mt-4 w-full text-left">
          <TrustBar />
        </div>

        <button
          type="button"
          onClick={handleStart}
          disabled={entering}
          className="btn-primary group relative z-30 mt-5 inline-flex min-h-13 items-center gap-3 rounded-full px-12 text-base font-bold uppercase tracking-[0.18em] shadow-xl transition-all hover:scale-[1.03] active:scale-[0.98] disabled:opacity-70"
        >
          <span>{copy.enter}</span>
          <ArrowRight className="size-5 transition-transform group-hover:translate-x-1.5" />
        </button>
      </main>

      <footer className="pt-2 text-center text-xs" style={{ color: 'var(--subtle)' }}>
        {copy.footer}
      </footer>
    </div>
  )
}
