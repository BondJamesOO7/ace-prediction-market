import { Clock, Cpu, ShieldCheck } from 'lucide-react'
import { useLocale } from '@/lib/LocaleContext'
import type { Locale } from '@/lib/i18n'

interface PillarItem {
  num: string
  title: string
  detail: string
  Icon: typeof ShieldCheck
}

const TRUST_COPY: Record<Locale, [Omit<PillarItem, 'Icon'>, Omit<PillarItem, 'Icon'>, Omit<PillarItem, 'Icon'>]> = {
  en: [
    { num: '01', title: '100% Non-Custodial USDC', detail: 'Funds stay locked in open-source smart contracts on Base until settlement.' },
    { num: '02', title: 'Triple-Oracle Settlement', detail: 'Automated daily resolution via DeFiLlama, CoinGecko & NASDAQ.' },
    { num: '03', title: '72h Automatic Refund', detail: 'Unilateral 100% principal refund if any market goes unsettled.' },
  ],
  pt: [
    { num: '01', title: '100% USDC Sem Custódia', detail: 'Os fundos ficam bloqueados em contratos inteligentes abertos na Base até a liquidação.' },
    { num: '02', title: 'Liquidação por Oráculo Triplo', detail: 'Resolução diária automatizada via DeFiLlama, CoinGecko e NASDAQ.' },
    { num: '03', title: 'Reembolso Automático em 72h', detail: 'Reembolso unilateral de 100% do valor apostado se algum mercado não for resolvido.' },
  ],
  es: [
    { num: '01', title: '100% USDC Sin Custodia', detail: 'Los fondos permanecen bloqueados en contratos inteligentes abiertos en Base hasta su liquidación.' },
    { num: '02', title: 'Liquidación por Oráculo Triple', detail: 'Resolución diaria automatizada vía DeFiLlama, CoinGecko y NASDAQ.' },
    { num: '03', title: 'Reembolso Automático en 72h', detail: 'Reembolso unilateral del 100% del capital si algún mercado no se resuelve.' },
  ],
  zh: [
    { num: '01', title: '100% 非托管 USDC', detail: '资金在结算前锁定在 Base 上的开源智能合约中。' },
    { num: '02', title: '三重预言机自动结算', detail: '通过 DeFiLlama、CoinGecko 和 NASDAQ 实现每日自动结算。' },
    { num: '03', title: '72小时自动全额退款', detail: '若任何市场未按时结算，可单方面申请 100% 本金退款。' },
  ],
  ru: [
    { num: '01', title: '100% Некастодиальный USDC', detail: 'Средства заблокированы в открытых смарт-контрактах в сети Base до расчёта.' },
    { num: '02', title: 'Тройной оракул расчётов', detail: 'Автоматическое ежедневное разрешение через DeFiLlama, CoinGecko и NASDAQ.' },
    { num: '03', title: 'Автовозврат через 72ч', detail: 'Односторонний возврат 100% суммы, если рынок не был урегулирован.' },
  ],
  ko: [
    { num: '01', title: '100% 비수탁형 USDC', detail: '정산 시까지 Base의 오픈소스 스마트 컨트랙트에 자금이 안전하게 잠깁니다.' },
    { num: '02', title: '트리플 오라클 자동 정산', detail: 'DeFiLlama, CoinGecko 및 NASDAQ를 통한 일일 자동 결과 확정.' },
    { num: '03', title: '72시간 자동 전액 환불', detail: '시장이 미정산될 경우 원금 100%를 즉시 환불받을 수 있습니다.' },
  ],
  fr: [
    { num: '01', title: '100% USDC Non-Dépositaire', detail: 'Les fonds restent verrouillés dans des contrats intelligents ouverts sur Base jusqu’au règlement.' },
    { num: '02', title: 'Règlement par Triple Oracle', detail: 'Résolution quotidienne automatisée via DeFiLlama, CoinGecko et NASDAQ.' },
    { num: '03', title: 'Remboursement Automatique 72h', detail: 'Remboursement unilatéral à 100% du capital si un marché n’est pas résolu.' },
  ],
  ja: [
    { num: '01', title: '100% ノンカストディアル USDC', detail: '決済まで Base 上のオープンソーススマートコントラクトに資金がロックされます。' },
    { num: '02', title: 'トリプルオラクル自動決済', detail: 'DeFiLlama、CoinGecko、NASDAQ による毎日の自動結果確定。' },
    { num: '03', title: '72時間自動全額返金', detail: '市場が未決済の場合、元本100%の一方的な返金が可能です。' },
  ],
  id: [
    { num: '01', title: '100% USDC Non-Kustodial', detail: 'Dana tetap terkunci dalam kontrak pintar sumber terbuka di Base hingga penyelesaian.' },
    { num: '02', title: 'Penyelesaian Triple-Oracle', detail: 'Resolusi harian otomatis melalui DeFiLlama, CoinGecko & NASDAQ.' },
    { num: '03', title: 'Pengembalian Otomatis 72 Jam', detail: 'Pengembalian dana pokok 100% sepihak jika pasar tidak terselesaikan.' },
  ],
  de: [
    { num: '01', title: '100% Nicht-Verwahrendes USDC', detail: 'Gelder bleiben bis zur Abrechnung in Open-Source-Smart-Contracts auf Base gesperrt.' },
    { num: '02', title: 'Dreifach-Orakel-Abrechnung', detail: 'Automatisierte tägliche Auflösung über DeFiLlama, CoinGecko & NASDAQ.' },
    { num: '03', title: '72h Automatische Rückerstattung', detail: 'Einseitige 100%-Rückerstattung des Einsatzes, falls ein Markt nicht abgerechnet wird.' },
  ],
}

const ICONS = [ShieldCheck, Cpu, Clock] as const

export function TrustBar() {
  const { locale } = useLocale()
  const items = TRUST_COPY[locale] ?? TRUST_COPY.en

  return (
    <section
      aria-label="Protocol guarantees"
      className="mb-6 grid gap-3 sm:grid-cols-3"
    >
      {items.map((item, idx) => {
        const Icon = ICONS[idx]
        return (
          <div
            key={item.num}
            className="glass rounded-2xl p-4"
          >
            <div className="flex items-center justify-between">
              <span className="mono text-[11px] font-bold" style={{ color: 'var(--accent)' }}>
                {item.num}
              </span>
              <Icon className="size-4" style={{ color: 'var(--accent)' }} />
            </div>
            <h3 className="mt-2 text-sm font-bold" style={{ color: 'var(--ink)' }}>
              {item.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
              {item.detail}
            </p>
          </div>
        )
      })}
    </section>
  )
}
