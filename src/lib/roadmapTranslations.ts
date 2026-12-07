import type { Locale } from './i18n'

export interface RoadmapPhase {
  phase: string
  title: string
  status: 'done' | 'active' | 'upcoming'
  items: string[]
}

export interface RoadmapCopy {
  button: string
  title: string
  subtitle: string
  phases: RoadmapPhase[]
}

export const ROADMAP_COPY: Record<Locale, RoadmapCopy> = {
  en: {
    button: 'Roadmap',
    title: 'Product Roadmap',
    subtitle: 'Building the simplest non-custodial prediction market on Base',
    phases: [
      {
        phase: 'Phase 1 · Live',
        title: 'Base Sepolia Testnet Beta & Mobile PWA',
        status: 'done',
        items: [
          'Non-custodial parimutuel USDC smart contract with 72h safety refund',
          '50/50 Daily Up/Down markets, payout simulator & 1-click X sharing',
          'Installable iPhone & Android Mobile PWA (QR Code + Liquid Glass UI) in 10 languages',
        ],
      },
      {
        phase: 'Phase 2 · Live',
        title: 'Multi-Oracle Settlement, RWA & US Equities',
        status: 'done',
        items: [
          'Multi-source oracle engine (DeFiLlama, Kraken, CoinMarketCap & Yahoo Finance)',
          'Crypto, RWA (PAXG Gold, ONDO, LINK) & NVDA (NASDAQ) daily markets',
          'Automated daily settlement at 21:00 UTC (NASDAQ) & 00:00 UTC (Crypto/RWA)',
        ],
      },
      {
        phase: 'Phase 3 · Active',
        title: 'Base Mainnet Launch',
        status: 'active',
        items: [
          'Production deployment on Base Mainnet with native USDC',
          'Base Builder Code (ERC-8021) attribution & ecosystem leaderboard',
          'Verified smart contract source on BaseScan',
        ],
      },
      {
        phase: 'Phase 4 · Expansion',
        title: 'Multi-Outcome, Equities, Sports & Onchain Oracles',
        status: 'upcoming',
        items: [
          'Multi-option markets (3+ outcomes per question alongside binary YES/NO)',
          'Expanded US Equities (AAPL, TSLA, COIN, MSTR, GOOGL) regular-close markets',
          'Global football & major tournament markets',
          'Direct Chainlink / Pyth onchain price feed settlement',
        ],
      },
    ],
  },
  pt: {
    button: 'Roadmap',
    title: 'Roadmap do Produto',
    subtitle: 'Construindo o mercado de previsões não-custodial mais simples da Base',
    phases: [
      {
        phase: 'Fase 1 · No Ar',
        title: 'Beta na Base Sepolia e App Mobile PWA',
        status: 'done',
        items: [
          'Contrato inteligente parimutuel não-custodial em USDC com reembolso em 72h',
          'Mercados diários 50/50, simulador de ganhos e compartilhamento no X em 1 clique',
          'App Mobile PWA instalável para iPhone e Android (QR Code + Liquid Glass) em 10 idiomas',
        ],
      },
      {
        phase: 'Fase 2 · No Ar',
        title: 'Liquidação Multi-Oráculo, RWA e Ações dos EUA',
        status: 'done',
        items: [
          'Motor de oráculo multi-fonte (DeFiLlama, Kraken, CoinMarketCap e Yahoo Finance)',
          'Mercados diários de Cripto, RWA (Ouro PAXG, ONDO, LINK) e NVDA (NASDAQ)',
          'Liquidação automática às 21:00 UTC (NASDAQ) e 00:00 UTC (Cripto/RWA)',
        ],
      },
      {
        phase: 'Fase 3 · Ativa',
        title: 'Lançamento na Base Mainnet',
        status: 'active',
        items: [
          'Implantação em produção na Base Mainnet com USDC nativo',
          'Atribuição Base Builder Code (ERC-8021) e ranking do ecossistema',
          'Código-fonte do contrato inteligente verificado no BaseScan',
        ],
      },
      {
        phase: 'Fase 4 · Expansão',
        title: 'Múltiplos Resultados, Ações, Esportes e Oráculos On-Chain',
        status: 'upcoming',
        items: [
          'Mercados de múltiplas opções (3+ resultados por pergunta além do binário SIM/NÃO)',
          'Mais ações dos EUA (AAPL, TSLA, COIN, MSTR, GOOGL) no fechamento regular',
          'Mercados de futebol global e grandes torneios',
          'Liquidação direta on-chain via feeds de preços Chainlink / Pyth',
        ],
      },
    ],
  },
  es: {
    button: 'Hoja de Ruta',
    title: 'Hoja de Ruta del Producto',
    subtitle: 'Construyendo el mercado de predicciones sin custodia más simple en Base',
    phases: [
      {
        phase: 'Fase 1 · En Vivo',
        title: 'Beta en Base Sepolia y App Móvil PWA',
        status: 'done',
        items: [
          'Contrato inteligente parimutuel sin custodia en USDC con reembolso en 72h',
          'Mercados diarios 50/50, simulador de pagos y publicación en X en 1 clic',
          'App Móvil PWA instalable para iPhone y Android (QR Code + Liquid Glass) en 10 idiomas',
        ],
      },
      {
        phase: 'Fase 2 · En Vivo',
        title: 'Liquidación Multi-Oráculo, RWA y Acciones de EE. UU.',
        status: 'done',
        items: [
          'Motor de oráculo multifuente (DeFiLlama, Kraken, CoinMarketCap y Yahoo Finance)',
          'Mercados diarios de Cripto, RWA (Oro PAXG, ONDO, LINK) y NVDA (NASDAQ)',
          'Liquidación automática a las 21:00 UTC (NASDAQ) y 00:00 UTC (Cripto/RWA)',
        ],
      },
      {
        phase: 'Fase 3 · Activa',
        title: 'Lanzamiento en Base Mainnet',
        status: 'active',
        items: [
          'Despliegue en producción en Base Mainnet con USDC nativo',
          'Atribución Base Builder Code (ERC-8021) y clasificación del ecosistema',
          'Código fuente del contrato verificado en BaseScan',
        ],
      },
      {
        phase: 'Fase 4 · Expansión',
        title: 'Múltiples Resultados, Acciones, Deportes y Oráculos On-Chain',
        status: 'upcoming',
        items: [
          'Mercados de múltiples opciones (3+ resultados además de SÍ/NO binario)',
          'Más acciones de EE. UU. (AAPL, TSLA, COIN, MSTR, GOOGL) al cierre regular',
          'Mercados de fútbol global y grandes torneos',
          'Liquidación directa on-chain mediante oráculos Chainlink / Pyth',
        ],
      },
    ],
  },
  zh: {
    button: '路线图',
    title: '产品路线图',
    subtitle: '打造 Base 上最简洁的非托管预测市场',
    phases: [
      {
        phase: '阶段 1 · 已上线',
        title: 'Base Sepolia 测试网与移动 PWA 应用',
        status: 'done',
        items: [
          '带有 72 小时安全退款机制的非托管 USDC 智能合约',
          '每日涨跌预测市场、收益模拟器与一键分享至 X',
          '支持 iPhone 和 Android 安装的 PWA 应用（二维码 + 10 种语言）',
        ],
      },
      {
        phase: '阶段 2 · 已上线',
        title: '多预言机自动结算、RWA 与美股市场',
        status: 'done',
        items: [
          '多源预言机引擎（DeFiLlama、Kraken、CoinMarketCap 与 Yahoo Finance）',
          '加密货币、RWA（PAXG 黄金、ONDO、LINK）与 NVDA（纳斯达克）每日市场',
          '每日 21:00 UTC（纳斯达克）与 00:00 UTC（加密/RWA）自动结算',
        ],
      },
      {
        phase: '阶段 3 · 进行中',
        title: 'Base 主网正式上线',
        status: 'active',
        items: [
          '部署至 Base 主网并支持原生 USDC',
          '集成 Base Builder Code (ERC-8021) 归因与生态排行榜',
          '在 BaseScan 上完成智能合约源码验证',
        ],
      },
      {
        phase: '阶段 4 · 生态扩展',
        title: '多结果市场、更多美股、体育与链上预言机',
        status: 'upcoming',
        items: [
          '支持 3 个及以上选项的多结果预测市场',
          '扩展更多美股（AAPL、TSLA、COIN、MSTR、GOOGL）收盘市场',
          '全球足球及大型体育赛事预测市场',
          '接入 Chainlink / Pyth 链上喂价直接结算',
        ],
      },
    ],
  },
  ru: {
    button: 'Дорожная карта',
    title: 'Дорожная карта продукта',
    subtitle: 'Создаём самый простой некастодиальный рынок прогнозов в сети Base',
    phases: [
      {
        phase: 'Этап 1 · Запущено',
        title: 'Бета в Base Sepolia и мобильное PWA',
        status: 'done',
        items: [
          'Некастодиальный паримутуэль-контракт USDC с автовозвратом через 72ч',
          'Ежедневные рынки вверх/вниз, симулятор выплат и репост в X в 1 клик',
          'Устанавливаемое PWA для iPhone и Android (QR-код) на 10 языках',
        ],
      },
      {
        phase: 'Этап 2 · Запущено',
        title: 'Мульти-оракул расчётов, RWA и акции США',
        status: 'done',
        items: [
          'Мульти-источниковый оракул (DeFiLlama, Kraken, CoinMarketCap и Yahoo Finance)',
          'Ежедневные рынки Крипто, RWA (золото PAXG, ONDO, LINK) и NVDA (NASDAQ)',
          'Автоматический расчёт в 21:00 UTC (NASDAQ) и 00:00 UTC (Крипто/RWA)',
        ],
      },
      {
        phase: 'Этап 3 · В работе',
        title: 'Запуск в сети Base Mainnet',
        status: 'active',
        items: [
          'Развёртывание в основной сети Base Mainnet с нативным USDC',
          'Атрибуция Base Builder Code (ERC-8021) и таблица лидеров',
          'Верификация исходного кода смарт-контракта на BaseScan',
        ],
      },
      {
        phase: 'Этап 4 · Расширение',
        title: 'Множественные исходы, акции, спорт и ончейн-оракулы',
        status: 'upcoming',
        items: [
          'Рынки с 3+ вариантами исхода наряду с бинарными ДА/НЕТ',
          'Расширенный список акций США (AAPL, TSLA, COIN, MSTR, GOOGL)',
          'Мировой футбол и крупнейшие спортивные турниры',
          'Прямые ончейн-оракулы цен Chainlink / Pyth',
        ],
      },
    ],
  },
  ko: {
    button: '로드맵',
    title: '제품 로드맵',
    subtitle: 'Base에서 가장 간편한 비수탁형 예측 시장을 구축합니다',
    phases: [
      {
        phase: '1단계 · 출시됨',
        title: 'Base Sepolia 테스트넷 베타 및 모바일 PWA',
        status: 'done',
        items: [
          '72시간 안전 환불 기능이 포함된 비수탁형 USDC 스마트 컨트랙트',
          '일일 상승/하락 예측 시장, 수익 시뮬레이터 및 원클릭 X 공유',
          '10개 언어를 지원하는 iPhone 및 Android 설치형 모바일 PWA',
        ],
      },
      {
        phase: '2단계 · 출시됨',
        title: '멀티 오라클 정산, RWA 및 미국 주식',
        status: 'done',
        items: [
          '다중 소스 오라클 엔진 (DeFiLlama, Kraken, CoinMarketCap & Yahoo Finance)',
          '암호화폐, RWA (PAXG 금, ONDO, LINK) 및 NVDA (NASDAQ) 일일 시장',
          '매일 21:00 UTC (NASDAQ) 및 00:00 UTC (암호화폐/RWA) 자동 정산',
        ],
      },
      {
        phase: '3단계 · 진행 중',
        title: 'Base 메인넷 출시',
        status: 'active',
        items: [
          '네이티브 USDC를 지원하는 Base 메인넷 프로덕션 배포',
          'Base Builder Code (ERC-8021) 어트리뷰션 및 생태계 리더보드',
          'BaseScan 스마트 컨트랙트 소스 코드 검증',
        ],
      },
      {
        phase: '4단계 · 확장',
        title: '다중 결과, 미국 주식, 스포츠 및 온체인 오라클',
        status: 'upcoming',
        items: [
          '이진 YES/NO 외에 3개 이상의 선택지를 제공하는 다중 결과 시장',
          '미국 주요 주식 (AAPL, TSLA, COIN, MSTR, GOOGL) 종가 예측 시장 확대',
          '글로벌 축구 및 주요 스포츠 토너먼트 시장',
          'Chainlink / Pyth 온체인 가격 피드 직접 정산',
        ],
      },
    ],
  },
  fr: {
    button: 'Feuille de route',
    title: 'Feuille de Route Produit',
    subtitle: 'Construire le marché de prédiction non-dépositaire le plus simple sur Base',
    phases: [
      {
        phase: 'Phase 1 · En ligne',
        title: 'Bêta Base Sepolia et PWA Mobile',
        status: 'done',
        items: [
          'Contrat intelligent parimutuel USDC non-dépositaire avec remboursement sous 72h',
          'Marchés quotidiens Hausse/Baisse, simulateur de gains et partage X en 1 clic',
          'PWA Mobile installable sur iPhone et Android (QR Code) en 10 langues',
        ],
      },
      {
        phase: 'Phase 2 · En ligne',
        title: 'Règlement Multi-Oracle, RWA et Actions US',
        status: 'done',
        items: [
          'Moteur d’oracle multi-sources (DeFiLlama, Kraken, CoinMarketCap & Yahoo Finance)',
          'Marchés quotidiens Crypto, RWA (Or PAXG, ONDO, LINK) et NVDA (NASDAQ)',
          'Règlement automatique à 21h00 UTC (NASDAQ) et 00h00 UTC (Crypto/RWA)',
        ],
      },
      {
        phase: 'Phase 3 · Active',
        title: 'Lancement sur Base Mainnet',
        status: 'active',
        items: [
          'Déploiement en production sur Base Mainnet avec USDC natif',
          'Attribution Base Builder Code (ERC-8021) et classement de l’écosystème',
          'Code source du contrat intelligent vérifié sur BaseScan',
        ],
      },
      {
        phase: 'Phase 4 · Expansion',
        title: 'Multi-Issues, Actions, Sports et Oracles On-Chain',
        status: 'upcoming',
        items: [
          'Marchés à choix multiples (3+ issues en plus du binaire OUI/NON)',
          'Extension aux actions US (AAPL, TSLA, COIN, MSTR, GOOGL) à la clôture',
          'Football mondial et grands tournois sportifs',
          'Règlement direct via flux de prix on-chain Chainlink / Pyth',
        ],
      },
    ],
  },
  ja: {
    button: 'ロードマップ',
    title: 'プロダクトロードマップ',
    subtitle: 'Base 上で最もシンプルなノンカストディアル予測市場を構築',
    phases: [
      {
        phase: 'フェーズ 1 · 公開中',
        title: 'Base Sepolia テストネット版 & モバイル PWA',
        status: 'done',
        items: [
          '72時間自動返金機能付きのノンカストディアル USDC スマートコントラクト',
          '毎日の価格上昇/下落マーケット、配当シミュレーター、ワンクリック X 共有',
          'iPhone・Android 対応インストール可能 PWA（QRコード・10言語対応）',
        ],
      },
      {
        phase: 'フェーズ 2 · 公開中',
        title: 'マルチオラクル自動決済・RWA・米国株式',
        status: 'done',
        items: [
          'マルチソースオラクルエンジン（DeFiLlama、Kraken、CoinMarketCap、Yahoo Finance）',
          '暗号資産、RWA（PAXG ゴールド、ONDO、LINK）、NVDA（NASDAQ）日次マーケット',
          '毎日 21:00 UTC（NASDAQ）および 00:00 UTC（暗号資産/RWA）に自動決済',
        ],
      },
      {
        phase: 'フェーズ 3 · 進行中',
        title: 'Base メインネットローンチ',
        status: 'active',
        items: [
          'ネイティブ USDC を使用した Base メインネット本番デプロイ',
          'Base Builder Code (ERC-8021) アトリビューションとリーダーボード',
          'BaseScan でのスマートコントラクトソースコード検証',
        ],
      },
      {
        phase: 'フェーズ 4 · 拡張',
        title: '複数選択肢・米国株拡大・スポーツ・オンチェーンオラクル',
        status: 'upcoming',
        items: [
          '二択（YES/NO）に加えて3つ以上の選択肢を持つマルチアウトカム市場',
          '主要米国株（AAPL、TSLA、COIN、MSTR、GOOGL）の終値予測市場拡大',
          '世界のサッカーおよび主要スポーツ大会マーケット',
          'Chainlink / Pyth オンチェーン価格フィードによる直接決済',
        ],
      },
    ],
  },
  id: {
    button: 'Peta Jalan',
    title: 'Peta Jalan Produk',
    subtitle: 'Membangun pasar prediksi non-kustodial paling sederhana di Base',
    phases: [
      {
        phase: 'Fase 1 · Aktif',
        title: 'Beta Testnet Base Sepolia & PWA Seluler',
        status: 'done',
        items: [
          'Kontrak pintar USDC parimutuel non-kustodial dengan pengembalian dana 72 jam',
          'Pasar harian Naik/Turun 50/50, simulator pembayaran & berbagi ke X 1-klik',
          'PWA Seluler iPhone & Android yang dapat diinstal (Kode QR) dalam 10 bahasa',
        ],
      },
      {
        phase: 'Fase 2 · Aktif',
        title: 'Penyelesaian Multi-Oracle, RWA & Saham AS',
        status: 'done',
        items: [
          'Mesin oracle multi-sumber (DeFiLlama, Kraken, CoinMarketCap & Yahoo Finance)',
          'Pasar harian Kripto, RWA (Emas PAXG, ONDO, LINK) & NVDA (NASDAQ)',
          'Penyelesaian otomatis harian pukul 21:00 UTC (NASDAQ) & 00:00 UTC (Kripto/RWA)',
        ],
      },
      {
        phase: 'Fase 3 · Berjalan',
        title: 'Peluncuran Base Mainnet',
        status: 'active',
        items: [
          'Penerapan produksi di Base Mainnet dengan USDC asli',
          'Atribusi Base Builder Code (ERC-8021) & papan peringkat ekosistem',
          'Verifikasi kode sumber kontrak pintar di BaseScan',
        ],
      },
      {
        phase: 'Fase 4 · Ekspansi',
        title: 'Multi-Hasil, Saham AS, Olahraga & Oracle On-Chain',
        status: 'upcoming',
        items: [
          'Pasar multi-opsi (3+ hasil selain biner YA/TIDAK)',
          'Perluasan pasar penutupan reguler Saham AS (AAPL, TSLA, COIN, MSTR, GOOGL)',
          'Pasar sepak bola global & turnamen besar',
          'Penyelesaian langsung on-chain melalui feed harga Chainlink / Pyth',
        ],
      },
    ],
  },
  de: {
    button: 'Roadmap',
    title: 'Produkt-Roadmap',
    subtitle: 'Der einfachste nicht-verwahrende Prognosemarkt auf Base',
    phases: [
      {
        phase: 'Phase 1 · Live',
        title: 'Base Sepolia Testnet Beta & Mobile PWA',
        status: 'done',
        items: [
          'Nicht-verwahrender USDC-Smart-Contract mit automatischer 72h-Rückerstattung',
          'Tägliche 50/50-Märkte, Auszahlungs-Simulator & 1-Klick-Teilen auf X',
          'Installierbare iPhone & Android Mobile PWA (QR-Code) in 10 Sprachen',
        ],
      },
      {
        phase: 'Phase 2 · Live',
        title: 'Multi-Orakel-Abrechnung, RWA & US-Aktien',
        status: 'done',
        items: [
          'Multi-Quellen-Orakel-Engine (DeFiLlama, Kraken, CoinMarketCap & Yahoo Finance)',
          'Tägliche Krypto-, RWA- (PAXG Gold, ONDO, LINK) & NVDA- (NASDAQ) Märkte',
          'Automatische tägliche Abrechnung um 21:00 UTC (NASDAQ) & 00:00 UTC (Krypto/RWA)',
        ],
      },
      {
        phase: 'Phase 3 · Aktiv',
        title: 'Base Mainnet Start',
        status: 'active',
        items: [
          'Produktivbetrieb im Base Mainnet mit nativem USDC',
          'Base Builder Code (ERC-8021) Zuordnung & Ökosystem-Bestenliste',
          'Verifizierter Smart-Contract-Quellcode auf BaseScan',
        ],
      },
      {
        phase: 'Phase 4 · Erweiterung',
        title: 'Multi-Outcome, US-Aktien, Sport & Onchain-Orakel',
        status: 'upcoming',
        items: [
          'Multi-Options-Märkte (3+ Ergebnisse zusätzlich zu binärem JA/NEIN)',
          'Erweiterte US-Aktienmärkte (AAPL, TSLA, COIN, MSTR, GOOGL) zum Handelsschluss',
          'Weltweiter Fußball & große Sportturniere',
          'Direkte Onchain-Abrechnung über Chainlink- / Pyth-Preisfeeds',
        ],
      },
    ],
  },
}
