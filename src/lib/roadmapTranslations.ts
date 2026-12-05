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
          'Installable Mobile PWA (QR Code + Liquid Glass dock) in 10 languages',
        ],
      },
      {
        phase: 'Phase 2 · Active',
        title: 'Multi-Oracle Settlement, RWA & US Equities',
        status: 'active',
        items: [
          'Multi-source oracle engine (DeFiLlama, Kraken, CoinMarketCap & Yahoo Finance)',
          'Crypto, RWA (PAXG Gold, ONDO, LINK) & NVDA (NASDAQ) daily markets',
          'Automated daily settlement at 21:00 UTC (NASDAQ) & 00:00 UTC (Crypto/RWA)',
        ],
      },
      {
        phase: 'Phase 3 · Next',
        title: 'Base Mainnet Launch',
        status: 'upcoming',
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
          'App Mobile PWA instalável (QR Code + barra Liquid Glass) em 10 idiomas',
        ],
      },
      {
        phase: 'Fase 2 · Ativa',
        title: 'Liquidação Multi-Oráculo, RWA e Ações dos EUA',
        status: 'active',
        items: [
          'Motor de oráculo multi-fonte (DeFiLlama, Kraken, CoinMarketCap e Yahoo Finance)',
          'Mercados diários de Cripto, RWA (Ouro PAXG, ONDO, LINK) e NVDA (NASDAQ)',
          'Liquidação automática às 21:00 UTC (NASDAQ) e 00:00 UTC (Cripto/RWA)',
        ],
      },
      {
        phase: 'Fase 3 · Próxima',
        title: 'Lançamento na Base Mainnet',
        status: 'upcoming',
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
          'App Móvil PWA instalable (QR Code + barra Liquid Glass) en 10 idiomas',
        ],
      },
      {
        phase: 'Fase 2 · Activa',
        title: 'Liquidación Multi-Oráculo, RWA y Acciones de EE. UU.',
        status: 'active',
        items: [
          'Motor de oráculo multifuente (DeFiLlama, Kraken, CoinMarketCap y Yahoo Finance)',
          'Mercados diarios de Cripto, RWA (Oro PAXG, ONDO, LINK) y NVDA (NASDAQ)',
          'Liquidación automática a las 21:00 UTC (NASDAQ) y 00:00 UTC (Cripto/RWA)',
        ],
      },
      {
        phase: 'Fase 3 · Siguiente',
        title: 'Lanzamiento en Base Mainnet',
        status: 'upcoming',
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
        phase: '第一阶段 · 已上线',
        title: 'Base Sepolia 测试网与移动 PWA 应用',
        status: 'done',
        items: [
          '非托管 USDC 彩池智能合约，支持 72 小时安全自动退款',
          '50/50 每日涨跌市场、收益模拟器与一键 X 分享',
          '支持 10 种语言的移动端可安装 PWA（二维码 + 液态玻璃导航栏）',
        ],
      },
      {
        phase: '第二阶段 · 进行中',
        title: '多源预言机自动结算、RWA 与美股市场',
        status: 'active',
        items: [
          '多源价格预言机引擎（DeFiLlama、Kraken、CoinMarketCap 与 Yahoo Finance）',
          '加密资产、RWA（PAXG 黄金、ONDO、LINK）及 NVDA（纳斯达克）每日市场',
          '每日 21:00 UTC（纳斯达克）与 00:00 UTC（加密/RWA）自动结算',
        ],
      },
      {
        phase: '第三阶段 · 下一阶段',
        title: 'Base 主网正式上线',
        status: 'upcoming',
        items: [
          '使用原生 USDC 在 Base 主网正式部署',
          'Base Builder Code (ERC-8021) 链上归因与生态排行榜',
          '在 BaseScan 上验证智能合约源码',
        ],
      },
      {
        phase: '第四阶段 · 生态扩展',
        title: '多选项市场、更多美股、体育与链上预言机',
        status: 'upcoming',
        items: [
          '多选项市场（除二元 YES/NO 外支持 3 个及以上结果）',
          '扩展更多美股收盘市场（AAPL、TSLA、COIN、MSTR、GOOGL）',
          '全球足球与重大体育赛事市场',
          '接入 Chainlink / Pyth 链上喂价直接结算',
        ],
      },
    ],
  },
  ru: {
    button: 'Дорожная карта',
    title: 'Дорожная карта',
    subtitle: 'Создаём самый простой некастодиальный рынок прогнозов на Base',
    phases: [
      {
        phase: 'Фаза 1 · Запущено',
        title: 'Бета в сети Base Sepolia и Mobile PWA',
        status: 'done',
        items: [
          'Некастодиальный смарт-контракт пулов в USDC с автовозвратом через 72 ч.',
          'Ежедневные рынки 50/50, симулятор выплат и публикация в X в 1 клик',
          'Устанавливаемое PWA-приложение (QR-код + док Liquid Glass) на 10 языках',
        ],
      },
      {
        phase: 'Фаза 2 · Активно',
        title: 'Мульти-оракул, RWA и акции США',
        status: 'active',
        items: [
          'Движок оракулов из нескольких источников (DeFiLlama, Kraken, CMC и Yahoo Finance)',
          'Ежедневные рынки крипто, RWA (золото PAXG, ONDO, LINK) и NVDA (NASDAQ)',
          'Авторасчёт в 21:00 UTC (NASDAQ) и 00:00 UTC (Крипто/RWA)',
        ],
      },
      {
        phase: 'Фаза 3 · Далее',
        title: 'Запуск в основной сети Base Mainnet',
        status: 'upcoming',
        items: [
          'Развёртывание в сети Base Mainnet с нативным USDC',
          'Атрибуция Base Builder Code (ERC-8021) и таблица лидеров экосистемы',
          'Верифицированный исходный код смарт-контракта в BaseScan',
        ],
      },
      {
        phase: 'Фаза 4 · Расширение',
        title: 'Мульти-исходы, акции, спорт и ончейн-оракулы',
        status: 'upcoming',
        items: [
          'Рынки с несколькими вариантами ответа (3+ исхода помимо YES/NO)',
          'Новые акции США (AAPL, TSLA, COIN, MSTR, GOOGL) на закрытии торгов',
          'Рынки мирового футбола и крупнейших турниров',
          'Прямой ончейн-расчёт через ценовые потоки Chainlink / Pyth',
        ],
      },
    ],
  },
  ko: {
    button: '로드맵',
    title: '제품 로드맵',
    subtitle: 'Base에서 가장 직관적인 비수탁형 예측 시장을 구축합니다',
    phases: [
      {
        phase: '1단계 · 운영 중',
        title: 'Base Sepolia 테스트넷 및 모바일 PWA',
        status: 'done',
        items: [
          '72시간 안전 자동 환불을 지원하는 비수탁형 패리뮤추얼 USDC 스마트 컨트랙트',
          '50/50 데일리 업/다운 마켓, 수익 시뮬레이터 및 원클릭 X 공유',
          '10개 언어를 지원하는 설치형 모바일 PWA (QR 코드 + 리퀴드 글래스 독)',
        ],
      },
      {
        phase: '2단계 · 진행 중',
        title: '다중 오라클 자동 정산, RWA 및 미국 주식',
        status: 'active',
        items: [
          '다중 소스 가격 오라클 엔진 (DeFiLlama, Kraken, CoinMarketCap 및 Yahoo Finance)',
          '암호화폐, RWA(PAXG 금, ONDO, LINK) 및 NVDA(나스닥) 일일 마켓',
          '매일 21:00 UTC(나스닥) 및 00:00 UTC(암호화폐/RWA) 자동 정산',
        ],
      },
      {
        phase: '3단계 · 다음 목표',
        title: 'Base 메인넷 출시',
        status: 'upcoming',
        items: [
          '네이티브 USDC를 지원하는 Base 메인넷 프로덕션 배포',
          'Base Builder Code (ERC-8021) 온체인 어트리뷰션 및 생태계 리더보드',
          'BaseScan 스마트 컨트랙트 소스 코드 검증 완료',
        ],
      },
      {
        phase: '4단계 · 확장',
        title: '다중 선택지, 미국 주식, 스포츠 및 온체인 오라클',
        status: 'upcoming',
        items: [
          '다중 옵션 마켓 (이진 YES/NO 외 3개 이상의 결과 선택지 지원)',
          '미국 주요 주식(AAPL, TSLA, COIN, MSTR, GOOGL) 정규장 마감 마켓 확장',
          '글로벌 축구 및 주요 국제 스포츠 토너먼트 마켓',
          'Chainlink / Pyth 온체인 가격 피드 직접 정산',
        ],
      },
    ],
  },
  fr: {
    button: 'Feuille de route',
    title: 'Feuille de route du produit',
    subtitle: 'Construire le marché prédictif non-custodial le plus simple sur Base',
    phases: [
      {
        phase: 'Phase 1 · En ligne',
        title: 'Bêta Base Sepolia et App Mobile PWA',
        status: 'done',
        items: [
          'Contrat intelligent pari-mutuel USDC non-custodial avec remboursement sous 72 h',
          'Marchés quotidiens 50/50, simulateur de gains et partage X en 1 clic',
          'Application Mobile PWA installable (QR Code + barre Liquid Glass) en 10 langues',
        ],
      },
      {
        phase: 'Phase 2 · Active',
        title: 'Règlement Multi-Oracle, RWA et Actions US',
        status: 'active',
        items: [
          'Moteur d’oracle multi-sources (DeFiLlama, Kraken, CoinMarketCap et Yahoo Finance)',
          'Marchés quotidiens Crypto, RWA (Or PAXG, ONDO, LINK) et NVDA (NASDAQ)',
          'Règlement automatique à 21h00 UTC (NASDAQ) et 00h00 UTC (Crypto/RWA)',
        ],
      },
      {
        phase: 'Phase 3 · À venir',
        title: 'Lancement sur Base Mainnet',
        status: 'upcoming',
        items: [
          'Déploiement en production sur Base Mainnet avec USDC natif',
          'Attribution Base Builder Code (ERC-8021) et classement de l’écosystème',
          'Code source du contrat intelligent vérifié sur BaseScan',
        ],
      },
      {
        phase: 'Phase 4 · Expansion',
        title: 'Choix Multiples, Actions, Sports et Oracles On-Chain',
        status: 'upcoming',
        items: [
          'Marchés à choix multiples (3+ issues par question en plus du binaire OUI/NON)',
          'Extension aux actions US (AAPL, TSLA, COIN, MSTR, GOOGL) à la clôture',
          'Marchés de football mondial et tournois majeurs',
          'Règlement direct on-chain via flux de prix Chainlink / Pyth',
        ],
      },
    ],
  },
  ja: {
    button: 'ロードマップ',
    title: 'プロダクトロードマップ',
    subtitle: 'Base 上で最もシンプルな非カストディアル予測市場を構築',
    phases: [
      {
        phase: 'フェーズ 1 · 公開中',
        title: 'Base Sepolia テストネット & モバイル PWA',
        status: 'done',
        items: [
          '72時間自動返金保証付きの非カストディアル USDC パリミュチュエル契約',
          '50/50 デイリー上下予測、配当シミュレーター、ワンクリック X 共有',
          '10言語対応のインストール可能なモバイル PWA（QRコード + Liquid Glass ドック）',
        ],
      },
      {
        phase: 'フェーズ 2 · 稼働中',
        title: 'マルチオラクル自動決済・RWA・米国株市場',
        status: 'active',
        items: [
          'マルチソース価格オラクル（DeFiLlama、Kraken、CoinMarketCap、Yahoo Finance）',
          '暗号資産、RWA（PAXG ゴールド、ONDO、LINK）、NVDA（NASDAQ）デイリー市場',
          '毎日 21:00 UTC（NASDAQ）および 00:00 UTC（暗号資産/RWA）に自動決済',
        ],
      },
      {
        phase: 'フェーズ 3 · 次のステップ',
        title: 'Base メインネットローンチ',
        status: 'upcoming',
        items: [
          'ネイティブ USDC を用いた Base メインネット本番デプロイ',
          'Base Builder Code (ERC-8021) 帰属とエコシステムリーダーボード',
          'BaseScan でのスマートコントラクトソースコード検証',
        ],
      },
      {
        phase: 'フェーズ 4 · 拡張',
        title: 'マルチ選択肢・米国株拡大・スポーツ・オンチェーンオラクル',
        status: 'upcoming',
        items: [
          'マルチオプション市場（二択 YES/NO に加え3つ以上の選択肢に対応）',
          '米国主要株（AAPL、TSLA、COIN、MSTR、GOOGL）の終値市場を拡大',
          '世界のサッカーおよび主要国際大会の予測市場',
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
        title: 'Beta Base Sepolia & Aplikasi Seluler PWA',
        status: 'done',
        items: [
          'Kontrak pintar parimutuel USDC non-kustodial dengan pengembalian dana 72 jam',
          'Pasar harian 50/50, simulator hasil & berbagi ke X dalam 1 klik',
          'PWA Seluler yang dapat dipasang (Kode QR + dok Liquid Glass) dalam 10 bahasa',
        ],
      },
      {
        phase: 'Fase 2 · Berjalan',
        title: 'Penyelesaian Multi-Oracle, RWA & Saham AS',
        status: 'active',
        items: [
          'Mesin oracle multi-sumber (DeFiLlama, Kraken, CoinMarketCap & Yahoo Finance)',
          'Pasar harian Kripto, RWA (Emas PAXG, ONDO, LINK) & NVDA (NASDAQ)',
          'Penyelesaian otomatis harian pukul 21:00 UTC (NASDAQ) & 00:00 UTC (Kripto/RWA)',
        ],
      },
      {
        phase: 'Fase 3 · Berikutnya',
        title: 'Peluncuran Base Mainnet',
        status: 'upcoming',
        items: [
          'Penerapan produksi di Base Mainnet menggunakan USDC asli',
          'Atribusi Base Builder Code (ERC-8021) & papan peringkat ekosistem',
          'Kode sumber kontrak pintar terverifikasi di BaseScan',
        ],
      },
      {
        phase: 'Fase 4 · Ekspansi',
        title: 'Multi-Hasil, Saham AS, Olahraga & Oracle On-Chain',
        status: 'upcoming',
        items: [
          'Pasar multi-opsi (3+ pilihan hasil selain biner YES/NO)',
          'Perluasan pasar penutupan saham AS (AAPL, TSLA, COIN, MSTR, GOOGL)',
          'Pasar sepak bola global dan turnamen besar',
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
        title: 'Base Sepolia Testnet-Beta & Mobile PWA',
        status: 'done',
        items: [
          'Nicht-verwahrender Parimutuel-USDC-Smart-Contract mit 72h-Rückerstattung',
          '50/50-Tagesmärkte, Auszahlungs-Simulator & 1-Klick-Teilen auf X',
          'Installierbare Mobile PWA (QR-Code + Liquid-Glass-Dock) in 10 Sprachen',
        ],
      },
      {
        phase: 'Phase 2 · Aktiv',
        title: 'Multi-Oracle-Abwicklung, RWA & US-Aktien',
        status: 'active',
        items: [
          'Multi-Source-Preis-Oracle-Engine (DeFiLlama, Kraken, CoinMarketCap & Yahoo Finance)',
          'Tagesmärkte für Krypto, RWA (PAXG-Gold, ONDO, LINK) & NVDA (NASDAQ)',
          'Automatische tägliche Abwicklung um 21:00 UTC (NASDAQ) & 00:00 UTC (Krypto/RWA)',
        ],
      },
      {
        phase: 'Phase 3 · Als Nächstes',
        title: 'Base-Mainnet-Launch',
        status: 'upcoming',
        items: [
          'Produktivstart auf dem Base Mainnet mit nativem USDC',
          'Base Builder Code (ERC-8021) Attribution & Ökosystem-Bestenliste',
          'Verifizierter Smart-Contract-Quellcode auf BaseScan',
        ],
      },
      {
        phase: 'Phase 4 · Expansion',
        title: 'Multi-Outcome, US-Aktien, Sport & On-Chain-Oracles',
        status: 'upcoming',
        items: [
          'Multi-Options-Märkte (3+ Ergebnisse pro Frage neben binärem JA/NEIN)',
          'Erweiterte US-Aktien-Schlussmärkte (AAPL, TSLA, COIN, MSTR, GOOGL)',
          'Weltweiter Fußball & große Turniermärkte',
          'Direkte On-Chain-Abwicklung über Chainlink- / Pyth-Preisfeeds',
        ],
      },
    ],
  },
}
