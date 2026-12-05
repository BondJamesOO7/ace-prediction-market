import { Flame, LayoutGrid, PlusCircle, Smartphone, Ticket } from 'lucide-react'
import { useLocale } from '@/lib/LocaleContext'
import type { Locale } from '@/lib/i18n'

type DockTab = 'all' | 'open' | 'mine'

interface MobileDockProps {
  activeFilter: string
  myBetsCount: number
  onSelectFilter: (filter: DockTab) => void
  onCreate: () => void
  onOpenMobile: () => void
}

const DOCK_LABELS: Record<
  Locale,
  { markets: string; open: string; mine: string; create: string; app: string }
> = {
  en: { markets: 'Markets', open: 'Open', mine: 'My Bets', create: 'Create', app: 'App' },
  pt: { markets: 'Mercados', open: 'Abertos', mine: 'Apostas', create: 'Criar', app: 'App' },
  es: { markets: 'Mercados', open: 'Abiertos', mine: 'Apuestas', create: 'Crear', app: 'App' },
  zh: { markets: '市场', open: '进行中', mine: '我的', create: '创建', app: '应用' },
  ru: { markets: 'Рынки', open: 'Открытые', mine: 'Ставки', create: 'Создать', app: 'App' },
  ko: { markets: '마켓', open: '진행중', mine: '내 베팅', create: '생성', app: '앱' },
  fr: { markets: 'Marchés', open: 'Ouverts', mine: 'Paris', create: 'Créer', app: 'App' },
  ja: { markets: '市場', open: '受付中', mine: '履歴', create: '作成', app: 'アプリ' },
  id: { markets: 'Pasar', open: 'Buka', mine: 'Taruhan', create: 'Buat', app: 'App' },
  de: { markets: 'Märkte', open: 'Offen', mine: 'Wetten', create: 'Erstellen', app: 'App' },
}

export function MobileDock({
  activeFilter,
  myBetsCount,
  onSelectFilter,
  onCreate,
  onOpenMobile,
}: MobileDockProps) {
  const { locale } = useLocale()
  const labels = DOCK_LABELS[locale] ?? DOCK_LABELS.en

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-0 bottom-3 z-40 mx-auto w-[calc(100%-1.5rem)] max-w-md md:hidden"
    >
      <div
        className="relative flex items-center justify-around rounded-full px-2 py-1.5 shadow-2xl backdrop-blur-2xl"
        style={{
          background: 'color-mix(in srgb, var(--surface-strong) 82%, transparent)',
          border: '1px solid var(--border-strong)',
          boxShadow:
            '0 12px 32px -6px rgba(0, 0, 0, 0.35), inset 0 1px 0 0 rgba(255, 255, 255, 0.22)',
        }}
      >
        <button
          type="button"
          onClick={() => {
            onSelectFilter('all')
            scrollToTop()
          }}
          className="relative flex min-w-14 flex-col items-center gap-0.5 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition-all active:scale-95"
          style={{
            color: activeFilter === 'all' ? 'var(--accent)' : 'var(--muted)',
            background: activeFilter === 'all' ? 'rgba(59, 130, 246, 0.14)' : 'transparent',
          }}
        >
          <LayoutGrid className="size-4" />
          <span>{labels.markets}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onSelectFilter('open')
            scrollToTop()
          }}
          className="relative flex min-w-14 flex-col items-center gap-0.5 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition-all active:scale-95"
          style={{
            color: activeFilter === 'open' ? 'var(--accent)' : 'var(--muted)',
            background: activeFilter === 'open' ? 'rgba(59, 130, 246, 0.14)' : 'transparent',
          }}
        >
          <Flame className="size-4" />
          <span>{labels.open}</span>
        </button>

        <button
          type="button"
          onClick={onCreate}
          className="btn-primary flex size-11 shrink-0 items-center justify-center rounded-full shadow-lg transition-transform active:scale-90"
          aria-label={labels.create}
          title={labels.create}
        >
          <PlusCircle className="size-5" />
        </button>

        <button
          type="button"
          onClick={() => {
            onSelectFilter('mine')
            scrollToTop()
          }}
          className="relative flex min-w-14 flex-col items-center gap-0.5 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition-all active:scale-95"
          style={{
            color: activeFilter === 'mine' ? 'var(--accent)' : 'var(--muted)',
            background: activeFilter === 'mine' ? 'rgba(59, 130, 246, 0.14)' : 'transparent',
          }}
        >
          <div className="relative">
            <Ticket className="size-4" />
            {myBetsCount > 0 && (
              <span
                className="absolute -right-2 -top-1 flex size-3.5 items-center justify-center rounded-full text-[9px] font-extrabold"
                style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                {myBetsCount}
              </span>
            )}
          </div>
          <span>{labels.mine}</span>
        </button>

        <button
          type="button"
          onClick={onOpenMobile}
          className="relative flex min-w-14 flex-col items-center gap-0.5 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition-all active:scale-95"
          style={{ color: 'var(--muted)' }}
        >
          <Smartphone className="size-4" />
          <span>{labels.app}</span>
        </button>
      </div>
    </nav>
  )
}
