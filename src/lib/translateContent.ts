import type { Locale } from './i18n'

const CLOSE_ABOVE: Record<Locale, (asset: string, price: string, date: string) => string> = {
  en: (a, p, d) => `Will ${a} close above ${p} on ${d}?`,
  pt: (a, p, d) => `O ${a} vai fechar acima de ${p} em ${d}?`,
  es: (a, p, d) => `¿Cerrará ${a} por encima de ${p} el ${d}?`,
  zh: (a, p, d) => `${a} 在 ${d} 收盘价会高于 ${p} 吗？`,
  ru: (a, p, d) => `Закроется ли ${a} выше ${p} (${d})?`,
  ko: (a, p, d) => `${d}에 ${a} 가격이 ${p} 이상으로 마감할까요?`,
  fr: (a, p, d) => `${a} clôturera-t-il au-dessus de ${p} le ${d} ?`,
  ja: (a, p, d) => `${d}に${a}は${p}以上で終値を迎えますか？`,
  id: (a, p, d) => `Apakah ${a} akan ditutup di atas ${p} pada ${d}?`,
  de: (a, p, d) => `Wird ${a} am ${d} über ${p} schließen?`,
}

const CLOSE_BELOW: Record<Locale, (asset: string, price: string, date: string) => string> = {
  en: (a, p, d) => `Will ${a} close below ${p} on ${d}?`,
  pt: (a, p, d) => `O ${a} vai fechar abaixo de ${p} em ${d}?`,
  es: (a, p, d) => `¿Cerrará ${a} por debajo de ${p} el ${d}?`,
  zh: (a, p, d) => `${a} 在 ${d} 收盘价会低于 ${p} 吗？`,
  ru: (a, p, d) => `Закроется ли ${a} ниже ${p} (${d})?`,
  ko: (a, p, d) => `${d}에 ${a} 가격이 ${p} 미만으로 마감할까요?`,
  fr: (a, p, d) => `${a} clôturera-t-il en dessous de ${p} le ${d} ?`,
  ja: (a, p, d) => `${d}に${a}は${p}未満で終値を迎えますか？`,
  id: (a, p, d) => `Apakah ${a} akan ditutup di bawah ${p} pada ${d}?`,
  de: (a, p, d) => `Wird ${a} am ${d} unter ${p} schließen?`,
}

const HIT_PRICE: Record<Locale, (asset: string, price: string, date: string) => string> = {
  en: (a, p, d) => `Will ${a} reach ${p} before ${d}?`,
  pt: (a, p, d) => `O ${a} vai atingir ${p} antes de ${d}?`,
  es: (a, p, d) => `¿Alcanzará ${a} los ${p} antes de ${d}?`,
  zh: (a, p, d) => `${a} 会在 ${d} 之前达到 ${p} 吗？`,
  ru: (a, p, d) => `Достигнет ли ${a} отметки ${p} до ${d}?`,
  ko: (a, p, d) => `${d} 전에 ${a} 가격이 ${p}에 도달할까요?`,
  fr: (a, p, d) => `${a} atteindra-t-il ${p} avant ${d} ?`,
  ja: (a, p, d) => `${d}までに${a}は${p}に到達しますか？`,
  id: (a, p, d) => `Apakah ${a} akan mencapai ${p} sebelum ${d}?`,
  de: (a, p, d) => `Wird ${a} vor ${d} ${p} erreichen?`,
}

export function translateMarketQuestion(question: string, locale: Locale): string {
  if (locale === 'en') return question
  const trimmed = question.trim()

  const aboveMatch = trimmed.match(/^Will\s+(.+?)\s+close\s+above\s+(\$[0-9,.\w]+)\s+(?:on|by)\s+(.+?)\??$/i)
  if (aboveMatch) {
    return CLOSE_ABOVE[locale](aboveMatch[1], aboveMatch[2], aboveMatch[3])
  }

  const higherMatch = trimmed.match(/^Will\s+(.+?)\s+close\s+higher\s+(?:on|by)\s+(.+?)\s+than\s+(\$[0-9,.\w]+)\??$/i)
  if (higherMatch) {
    return CLOSE_ABOVE[locale](higherMatch[1], higherMatch[3], higherMatch[2])
  }

  const belowMatch = trimmed.match(/^Will\s+(.+?)\s+close\s+below\s+(\$[0-9,.\w]+)\s+(?:on|by)\s+(.+?)\??$/i)
  if (belowMatch) {
    return CLOSE_BELOW[locale](belowMatch[1], belowMatch[2], belowMatch[3])
  }

  const hitMatch = trimmed.match(/^Will\s+(.+?)\s+(?:reach|hit)\s+(\$[0-9,.\w]+)\s+(?:by|before|on)\s+(.+?)\??$/i)
  if (hitMatch) {
    return HIT_PRICE[locale](hitMatch[1], hitMatch[2], hitMatch[3])
  }

  return question
}
export interface HowItWorksCopy {
  button: string
  title: string
  subtitle: string
  steps: { title: string; desc: string }[]
  guaranteeTitle: string
  guaranteeDesc: string
}

export const HOW_IT_WORKS_COPY: Record<Locale, HowItWorksCopy> = {
  en: {
    button: 'How It Works',
    title: 'How Ace Prediction Market Works',
    subtitle: 'Peer-to-peer USDC prediction pools settled transparently on Base.',
    steps: [
      { title: '1. Pick a Market & Side', desc: 'Choose any open event and bet USDC on YES or NO. Odds update dynamically based on pool liquidity.' },
      { title: '2. Winners Share the Losing Pool', desc: 'When the market closes, the winning side splits the losing pool proportionally (minus a 5% protocol fee).' },
      { title: '3. Automated On-Chain Settlement', desc: 'Crypto, RWA, and stock markets settle automatically using verified DeFiLlama, CoinGecko, and Yahoo Finance feeds.' },
    ],
    guaranteeTitle: '3-Day Automatic Refund Guarantee',
    guaranteeDesc: 'If any market is not settled within 72 hours after closing, 100% of your bet becomes unilaterally refundable on-chain.',
  },
  pt: {
    button: 'Como Funciona',
    title: 'Como o Ace Prediction Market Funciona',
    subtitle: 'Pools de previsão ponto a ponto em USDC liquidados de forma transparente na Base.',
    steps: [
      { title: '1. Escolha um Mercado e um Lado', desc: 'Selecione um evento aberto e aposte USDC em SIM (YES) ou NÃO (NO). As odds se ajustam conforme a liquidez.' },
      { title: '2. Vencedores Dividem o Pool Perdedor', desc: 'Quando o mercado fecha, o lado vencedor divide proporcionalmente todo o pool perdedor (menos 5% de taxa do protocolo).' },
      { title: '3. Liquidação Automática On-Chain', desc: 'Mercados de cripto, RWA e ações são liquidados automaticamente via feeds oficiais DeFiLlama, CoinGecko e Yahoo Finance.' },
    ],
    guaranteeTitle: 'Garantia Automática de Reembolso em 3 Dias',
    guaranteeDesc: 'Se algum mercado não for liquidado em até 72 horas após o fechamento, 100% da sua aposta fica disponível para reembolso direto no contrato.',
  },
  es: {
    button: 'Cómo Funciona',
    title: 'Cómo Funciona Ace Prediction Market',
    subtitle: 'Pools de predicción P2P en USDC liquidados de forma transparente en Base.',
    steps: [
      { title: '1. Elige un Mercado y un Lado', desc: 'Selecciona cualquier evento abierto y apuesta USDC al SÍ (YES) o al NO. Las cuotas se ajustan según la liquidez.' },
      { title: '2. Los Ganadores Reparten el Pool Perdedor', desc: 'Al cerrar el mercado, el lado ganador divide proporcionalmente el pool perdedor (menos 5% de comisión del protocolo).' },
      { title: '3. Liquidación Automática On-Chain', desc: 'Los mercados de cripto, RWA y acciones se liquidan automáticamente con fuentes verificadas de DeFiLlama, CoinGecko y Yahoo Finance.' },
    ],
    guaranteeTitle: 'Garantía de Reembolso Automático en 3 Días',
    guaranteeDesc: 'Si un mercado no se liquida dentro de las 72 horas posteriores al cierre, el 100% de tu apuesta es reembolsable en el contrato.',
  },
  zh: {
    button: '运作方式',
    title: 'Ace 预测市场运作方式',
    subtitle: '基于 Base 链上透明结算的点对点 USDC 预测资金池。',
    steps: [
      { title: '1. 选择市场与方向', desc: '选择任意开放事件并使用 USDC 投注 YES 或 NO，赔率随资金池流动性实时变化。' },
      { title: '2. 赢家瓜分输家资金池', desc: '市场结束后，获胜方按比例瓜分失败方资金池（扣除 5% 协议费用）。' },
      { title: '3. 链上自动结算', desc: '加密资产、RWA 和美股市场通过 DeFiLlama、CoinGecko 和 Yahoo Finance 官方数据自动结算。' },
    ],
    guaranteeTitle: '3 天自动退款保障',
    guaranteeDesc: '若市场在关闭后 72 小时内未完成结算，您可直接在链上全额退回 100% 本金。',
  },
  ru: {
    button: 'Как это работает',
    title: 'Как работает Ace Prediction Market',
    subtitle: 'P2P-пулы прогнозов в USDC с прозрачным расчётом в сети Base.',
    steps: [
      { title: '1. Выберите рынок и исход', desc: 'Выберите открытое событие и сделайте ставку в USDC на YES или NO. Коэффициенты обновляются динамически.' },
      { title: '2. Победители делят пул проигравших', desc: 'После закрытия рынка победившая сторона пропорционально делит пул проигравших (за вычетом 5% комиссии протокола).' },
      { title: '3. Автоматический расчёт ончейн', desc: 'Рынки крипто, RWA и акций рассчитываются автоматически по данным DeFiLlama, CoinGecko и Yahoo Finance.' },
    ],
    guaranteeTitle: 'Гарантия автовозврата через 3 дня',
    guaranteeDesc: 'Если рынок не рассчитан в течение 72 часов после закрытия, 100% вашей ставки можно вернуть напрямую через смарт-контракт.',
  },
  ko: {
    button: '이용 방법',
    title: 'Ace 예측 시장 작동 방식',
    subtitle: 'Base 네트워크에서 투명하게 정산되는 P2P USDC 예측 풀입니다.',
    steps: [
      { title: '1. 마켓 및 포지션 선택', desc: '진행 중인 이벤트를 선택하고 USDC로 YES 또는 NO에 베팅하세요. 배당률은 풀 유동성에 따라 실시간 반영됩니다.' },
      { title: '2. 승자가 패자 풀 분배', desc: '마켓 종료 후 승리한 쪽이 패배한 쪽의 풀을 지분 비율대로 나눠 갖습니다 (프로토콜 수수료 5% 제외).' },
      { title: '3. 자동 온체인 정산', desc: '암호화폐, RWA, 주식 마켓은 DeFiLlama, CoinGecko, Yahoo Finance 공식 피드로 자동 정산됩니다.' },
    ],
    guaranteeTitle: '3일 자동 환불 보장',
    guaranteeDesc: '마감 후 72시간 이내에 결과가 확정되지 않으면 온체인에서 베팅 금액의 100%를 즉시 환불받을 수 있습니다.',
  },
  fr: {
    button: 'Fonctionnement',
    title: 'Comment fonctionne Ace Prediction Market',
    subtitle: 'Pools de prédiction USDC pair-à-pair réglés en toute transparence sur Base.',
    steps: [
      { title: '1. Choisissez un marché et un camp', desc: 'Sélectionnez un événement ouvert et pariez des USDC sur OUI (YES) ou NON (NO). Les cotes évoluent selon la liquidité.' },
      { title: '2. Les gagnants partagent le pool perdant', desc: 'À la clôture, le camp gagnant se partage proportionnellement le pool perdant (moins 5 % de frais de protocole).' },
      { title: '3. Règlement automatisé on-chain', desc: 'Les marchés crypto, RWA et actions sont réglés automatiquement via DeFiLlama, CoinGecko et Yahoo Finance.' },
    ],
    guaranteeTitle: 'Garantie de remboursement automatique sous 3 jours',
    guaranteeDesc: 'Si un marché n’est pas réglé dans les 72 heures suivant sa clôture, 100 % de votre mise est remboursable on-chain.',
  },
  ja: {
    button: '仕組み',
    title: 'Ace 予測マーケットの仕組み',
    subtitle: 'Base チェーン上で透明に決済される P2P 型 USDC 予測プール。',
    steps: [
      { title: '1. マーケットと予想を選択', desc: '開催中のイベントを選び、USDC で YES または NO にベットします。オッズはプール流動性に応じて変動します。' },
      { title: '2. 勝者が敗者プールを山分け', desc: '締切後、勝利サイドが敗者サイドのプールを比率に応じて分配します（プロトコル手数料 5% を除く）。' },
      { title: '3. 自動オンチェーン決済', desc: '暗号資産・RWA・株式市場は DeFiLlama、CoinGecko、Yahoo Finance の公式データで自動決済されます。' },
    ],
    guaranteeTitle: '3日間自動返金保証',
    guaranteeDesc: '締切から72時間以内に結果が確定しない場合、コントラクトからベット額の100%を返金できます。',
  },
  id: {
    button: 'Cara Kerja',
    title: 'Cara Kerja Ace Prediction Market',
    subtitle: 'Pool prediksi USDC peer-to-peer yang diselesaikan secara transparan di jaringan Base.',
    steps: [
      { title: '1. Pilih Pasar & Sisi Taruhan', desc: 'Pilih acara yang terbuka dan pasang USDC pada YES atau NO. Peluang diperbarui secara dinamis sesuai likuiditas.' },
      { title: '2. Pemenang Membagi Pool yang Kalah', desc: 'Saat pasar ditutup, pihak pemenang membagi pool yang kalah secara proporsional (dikurangi biaya protokol 5%).' },
      { title: '3. Penyelesaian Otomatis On-Chain', desc: 'Pasar kripto, RWA, dan saham diselesaikan otomatis menggunakan data resmi DeFiLlama, CoinGecko, dan Yahoo Finance.' },
    ],
    guaranteeTitle: 'Jaminan Pengembalian Dana Otomatis 3 Hari',
    guaranteeDesc: 'Jika pasar tidak diselesaikan dalam 72 jam setelah ditutup, 100% taruhan Anda dapat ditarik kembali secara on-chain.',
  },
  de: {
    button: 'So funktioniert’s',
    title: 'So funktioniert Ace Prediction Market',
    subtitle: 'Peer-to-Peer-USDC-Prognosepools mit transparenter Abwicklung auf Base.',
    steps: [
      { title: '1. Markt & Seite wählen', desc: 'Wähle ein offenes Ereignis und setze USDC auf JA (YES) oder NEIN (NO). Die Quoten passen sich dynamisch an.' },
      { title: '2. Gewinner teilen den Verlierer-Pool', desc: 'Nach Marktschluss teilt die Gewinnerseite den Verlierer-Pool anteilig unter sich auf (abzüglich 5 % Protokollgebühr).' },
      { title: '3. Automatische On-Chain-Abwicklung', desc: 'Krypto-, RWA- und Aktienmärkte werden automatisch über DeFiLlama, CoinGecko und Yahoo Finance abgerechnet.' },
    ],
    guaranteeTitle: '3-Tage-Rückerstattungsgarantie',
    guaranteeDesc: 'Wird ein Markt nicht innerhalb von 72 Stunden nach Schließung abgerechnet, sind 100 % Ihres Einsatzes on-chain erstattungsfähig.',
  },
}
