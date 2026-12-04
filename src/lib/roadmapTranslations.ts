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
        title: 'Base Sepolia Testnet Beta',
        status: 'done',
        items: [
          'Non-custodial parimutuel USDC smart contract with 3-day safety refund',
          'Multi-language interface supporting 10 global languages',
          'Post-bet confirmation flow & 1-click X (Twitter) market sharing',
        ],
      },
      {
        phase: 'Phase 2 · Active',
        title: 'Automated Settlement & RWA Markets',
        status: 'active',
        items: [
          'Triple-source price oracle engine (DeFiLlama, CoinGecko & CoinMarketCap)',
          'Real-World Assets (RWA) markets: tokenized gold (PAXG/XAUT) & RWA tokens (ONDO, LINK)',
          'Scheduled daily settlement at 00:02 UTC with dedicated auto-resolver signer',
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
          'US Equities (NVDA, AAPL, TSLA, COIN, MSTR, GOOGL) regular-close markets',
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
        title: 'Beta na Testnet Base Sepolia',
        status: 'done',
        items: [
          'Contrato inteligente parimutuel não-custodial em USDC com reembolso de segurança em 3 dias',
          'Interface multilíngue com suporte a 10 idiomas globais',
          'Fluxo de confirmação pós-aposta e compartilhamento no X (Twitter) em 1 clique',
        ],
      },
      {
        phase: 'Fase 2 · Ativa',
        title: 'Liquidação Automatizada e Mercados RWA',
        status: 'active',
        items: [
          'Motor de oráculo com fonte tripla de preços (DeFiLlama, CoinGecko e CoinMarketCap)',
          'Mercados de Ativos do Mundo Real (RWA): ouro tokenizado (PAXG/XAUT) e tokens RWA (ONDO, LINK)',
          'Liquidação diária agendada às 00:02 UTC com assinante automático dedicado',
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
          'Mercados de ações dos EUA (NVDA, AAPL, TSLA, COIN, MSTR, GOOGL) no fechamento regular',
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
        title: 'Beta en Testnet Base Sepolia',
        status: 'done',
        items: [
          'Contrato inteligente parimutuel sin custodia en USDC con reembolso de seguridad en 3 días',
          'Interfaz multilingüe compatible con 10 idiomas globales',
          'Confirmación post-apuesta y publicación en X (Twitter) en 1 clic',
        ],
      },
      {
        phase: 'Fase 2 · Activa',
        title: 'Liquidación Automatizada y Mercados RWA',
        status: 'active',
        items: [
          'Motor de oráculo de triple fuente (DeFiLlama, CoinGecko y CoinMarketCap)',
          'Mercados de Activos del Mundo Real (RWA): oro tokenizado (PAXG/XAUT) y tokens RWA (ONDO, LINK)',
          'Liquidación diaria programada a las 00:02 UTC con firmante automático dedicado',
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
          'Mercados de acciones de EE. UU. (NVDA, AAPL, TSLA, COIN, MSTR, GOOGL) al cierre',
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
        title: 'Base Sepolia 测试网公测',
        status: 'done',
        items: [
          '非托管彩池模式 USDC 智能合约，支持 3 天安全自动退款',
          '支持全球 10 种语言的多语言界面',
          '下注确认流程及一键分享至 X (Twitter)',
        ],
      },
      {
        phase: '第二阶段 · 进行中',
        title: '自动结算与 RWA 现实资产市场',
        status: 'active',
        items: [
          '三源价格预言机引擎（DeFiLlama、CoinGecko 与 CoinMarketCap）',
          '现实世界资产（RWA）市场：代币化黄金（PAXG/XAUT）及 RWA 代币（ONDO、LINK）',
          '每日 00:02 UTC 定时自动结算与专用签名器',
        ],
      },
      {
        phase: '第三阶段 · 即将推出',
        title: 'Base 主网正式发布',
        status: 'upcoming',
        items: [
          '基于原生 USDC 部署至 Base 主网生产环境',
          'Base Builder Code (ERC-8021) 归因及生态排行榜',
          'BaseScan 智能合约源码开源验证',
        ],
      },
      {
        phase: '第四阶段 · 生态扩展',
        title: '多结果预测、美股、体育与链上预言机',
        status: 'upcoming',
        items: [
          '多选项市场（除二元 YES/NO 外支持 3 个及以上结果）',
          '美股常规收盘预测市场（NVDA、AAPL、TSLA、COIN、MSTR、GOOGL）',
          '全球足球与大型体育赛事市场',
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
        phase: 'Фаза 1 · Запущено',
        title: 'Бета-тест в Base Sepolia Testnet',
        status: 'done',
        items: [
          'Некастодиальный пари-мутуэль смарт-контракт в USDC с защитным возвратом через 3 дня',
          'Мультиязычный интерфейс с поддержкой 10 мировых языков',
          'Подтверждение ставок и публикация рынков в X (Twitter) в 1 клик',
        ],
      },
      {
        phase: 'Фаза 2 · Активна',
        title: 'Автоматический расчёт и рынки RWA',
        status: 'active',
        items: [
          'Ценовой оракул из трёх источников (DeFiLlama, CoinGecko и CoinMarketCap)',
          'Рынки реальных активов (RWA): токенизированное золото (PAXG/XAUT) и токены ONDO, LINK',
          'Ежедневный автоматический расчёт в 00:02 UTC',
        ],
      },
      {
        phase: 'Фаза 3 · Далее',
        title: 'Запуск в Base Mainnet',
        status: 'upcoming',
        items: [
          'Развёртывание в основной сети Base Mainnet с нативным USDC',
          'Атрибуция Base Builder Code (ERC-8021) и таблица лидеров экосистемы',
          'Верифицированный исходный код контракта в BaseScan',
        ],
      },
      {
        phase: 'Фаза 4 · Расширение',
        title: 'Мульти-исходы, акции, спорт и ончейн-оракулы',
        status: 'upcoming',
        items: [
          'Рынки с несколькими исходами (3+ варианта помимо бинарных YES/NO)',
          'Рынки акций США (NVDA, AAPL, TSLA, COIN, MSTR, GOOGL) на закрытии торгов',
          'Мировой футбол и крупнейшие турниры',
          'Прямой расчёт по ончейн-фидам Chainlink / Pyth',
        ],
      },
    ],
  },
  ko: {
    button: '로드맵',
    title: '제품 로드맵',
    subtitle: 'Base 네트워크에서 가장 간편한 비수탁 예측 시장을 구축합니다',
    phases: [
      {
        phase: '1단계 · 운영 중',
        title: 'Base Sepolia 테스트넷 베타',
        status: 'done',
        items: [
          '3일 안전 환불 기능이 포함된 비수탁 패리뮤추얼 USDC 스마트 컨트랙트',
          '전 세계 10개 언어를 지원하는 다국어 인터페이스',
          '베팅 확인 플로우 및 원클릭 X(트위터) 마켓 공유',
        ],
      },
      {
        phase: '2단계 · 진행 중',
        title: '자동 정산 및 RWA 시장',
        status: 'active',
        items: [
          '3중 소스 가격 오라클 엔진 (DeFiLlama, CoinGecko 및 CoinMarketCap)',
          '실물연계자산(RWA) 시장: 토큰화 금(PAXG/XAUT) 및 RWA 토큰(ONDO, LINK)',
          '매일 00:02 UTC 자동 정산 스케줄러',
        ],
      },
      {
        phase: '3단계 · 다음 목표',
        title: 'Base 메인넷 출시',
        status: 'upcoming',
        items: [
          '네이티브 USDC 기반 Base 메인넷 프로덕션 배포',
          'Base Builder Code (ERC-8021) 어트리뷰션 및 생태계 리더보드',
          'BaseScan 스마트 컨트랙트 소스 코드 검증',
        ],
      },
      {
        phase: '4단계 · 확장',
        title: '다중 결과, 미국 주식, 스포츠 및 온체인 오라클',
        status: 'upcoming',
        items: [
          '다중 선택 시장 (이진 YES/NO 외 질문당 3개 이상 결과 지원)',
          '미국 주식(NVDA, AAPL, TSLA, COIN, MSTR, GOOGL) 정규장 마감 시장',
          '글로벌 축구 및 주요 토너먼트 시장',
          'Chainlink / Pyth 온체인 가격 피드 직접 정산',
        ],
      },
    ],
  },
  fr: {
    button: 'Feuille de route',
    title: 'Feuille de route produit',
    subtitle: 'Construire le marché de prédiction non-custodial le plus simple sur Base',
    phases: [
      {
        phase: 'Phase 1 · En ligne',
        title: 'Bêta Testnet Base Sepolia',
        status: 'done',
        items: [
          'Contrat intelligent pari-mutuel USDC non-custodial avec remboursement de sécurité sous 3 jours',
          'Interface multilingue prenant en charge 10 langues mondiales',
          'Confirmation après pari et partage en 1 clic sur X (Twitter)',
        ],
      },
      {
        phase: 'Phase 2 · Active',
        title: 'Règlement automatisé et marchés RWA',
        status: 'active',
        items: [
          'Moteur d’oracle de prix à triple source (DeFiLlama, CoinGecko et CoinMarketCap)',
          'Marchés d’actifs réels (RWA) : or tokenisé (PAXG/XAUT) et jetons RWA (ONDO, LINK)',
          'Règlement quotidien programmé à 00:02 UTC avec signataire automatique dédié',
        ],
      },
      {
        phase: 'Phase 3 · À venir',
        title: 'Lancement sur Base Mainnet',
        status: 'upcoming',
        items: [
          'Déploiement en production sur Base Mainnet avec USDC natif',
          'Attribution Base Builder Code (ERC-8021) et classement de l’écosystème',
          'Code source du contrat vérifié sur BaseScan',
        ],
      },
      {
        phase: 'Phase 4 · Expansion',
        title: 'Multi-issues, actions, sports et oracles on-chain',
        status: 'upcoming',
        items: [
          'Marchés à choix multiples (3+ issues par question en plus du binaire OUI/NON)',
          'Marchés d’actions américaines (NVDA, AAPL, TSLA, COIN, MSTR, GOOGL) à la clôture',
          'Football mondial et grands tournois sportifs',
          'Règlement direct on-chain via flux de prix Chainlink / Pyth',
        ],
      },
    ],
  },
  ja: {
    button: 'ロードマップ',
    title: 'プロダクト・ロードマップ',
    subtitle: 'Base 上で最もシンプルな非カストディアル予測市場を構築',
    phases: [
      {
        phase: 'フェーズ 1 · 稼働中',
        title: 'Base Sepolia テストネット・ベータ',
        status: 'done',
        items: [
          '3日間の安全返金保証を備えた非カストディアル・パリミュチュエル方式 USDC コントラクト',
          '世界10言語に対応したマルチリンガル UI',
          'ベット確認フローと X (Twitter) へのワンクリック共有',
        ],
      },
      {
        phase: 'フェーズ 2 · 進行中',
        title: '自動決済と RWA マーケット',
        status: 'active',
        items: [
          'トリプルソース価格オラクル（DeFiLlama、CoinGecko、CoinMarketCap）',
          '現実資産（RWA）市場：トークン化ゴールド（PAXG/XAUT）および RWA トークン（ONDO、LINK）',
          '毎日 00:02 UTC の自動決済スケジュール機能',
        ],
      },
      {
        phase: 'フェーズ 3 · 次期予定',
        title: 'Base メインネット公開',
        status: 'upcoming',
        items: [
          'ネイティブ USDC を用いた Base メインネット本番デプロイ',
          'Base Builder Code (ERC-8021) アトリビューションとリーダーボード',
          'BaseScan でのスマートコントラクトソース検証',
        ],
      },
      {
        phase: 'フェーズ 4 · 拡張',
        title: 'マルチアウトカム、米国株、スポーツ、オンチェーンオラクル',
        status: 'upcoming',
        items: [
          '複数選択肢マーケット（二択 YES/NO に加え3つ以上の結果に対応）',
          '米国株式（NVDA、AAPL、TSLA、COIN、MSTR、GOOGL）通常取引終値マーケット',
          '世界のサッカーおよび主要トーナメント市場',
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
        title: 'Beta Testnet Base Sepolia',
        status: 'done',
        items: [
          'Kontrak pintar parimutuel USDC non-kustodial dengan pengembalian dana aman 3 hari',
          'Antarmuka multibahasa yang mendukung 10 bahasa global',
          'Alur konfirmasi taruhan & berbagi pasar ke X (Twitter) dalam 1 klik',
        ],
      },
      {
        phase: 'Fase 2 · Berjalan',
        title: 'Penyelesaian Otomatis & Pasar RWA',
        status: 'active',
        items: [
          'Mesin oracle harga tiga sumber (DeFiLlama, CoinGecko & CoinMarketCap)',
          'Pasar Aset Dunia Nyata (RWA): emas tertokenisasi (PAXG/XAUT) & token RWA (ONDO, LINK)',
          'Penyelesaian harian terjadwal pukul 00:02 UTC dengan penanda tangan otomatis',
        ],
      },
      {
        phase: 'Fase 3 · Berikutnya',
        title: 'Peluncuran Base Mainnet',
        status: 'upcoming',
        items: [
          'Penerapan produksi di Base Mainnet dengan USDC asli',
          'Atribusi Base Builder Code (ERC-8021) & papan peringkat ekosistem',
          'Kode sumber kontrak pintar terverifikasi di BaseScan',
        ],
      },
      {
        phase: 'Fase 4 · Ekspansi',
        title: 'Multi-Hasil, Saham AS, Olahraga & Oracle On-Chain',
        status: 'upcoming',
        items: [
          'Pasar multi-opsi (3+ hasil per pertanyaan selain biner YES/NO)',
          'Pasar Saham AS (NVDA, AAPL, TSLA, COIN, MSTR, GOOGL) saat penutupan reguler',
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
        title: 'Base Sepolia Testnet Beta',
        status: 'done',
        items: [
          'Nicht-verwahrender Parimutuel-USDC-Smart-Contract mit 3-Tage-Sicherheitsrückerstattung',
          'Mehrsprachige Benutzeroberfläche mit Unterstützung für 10 Weltsprachen',
          'Bestätigungsablauf nach Wetten & 1-Klick-Teilen auf X (Twitter)',
        ],
      },
      {
        phase: 'Phase 2 · Aktiv',
        title: 'Automatisierte Abwicklung & RWA-Märkte',
        status: 'active',
        items: [
          'Dreifach-Preis-Orakel-Engine (DeFiLlama, CoinGecko & CoinMarketCap)',
          'Real-World-Assets (RWA)-Märkte: tokenisiertes Gold (PAXG/XAUT) & RWA-Token (ONDO, LINK)',
          'Geplante tägliche Abwicklung um 00:02 UTC mit dediziertem Auto-Resolver',
        ],
      },
      {
        phase: 'Phase 3 · Als Nächstes',
        title: 'Base Mainnet Start',
        status: 'upcoming',
        items: [
          'Produktiv-Deployment auf dem Base Mainnet mit nativem USDC',
          'Base Builder Code (ERC-8021) Attribution & Ökosystem-Bestenliste',
          'Verifizierter Smart-Contract-Quellcode auf BaseScan',
        ],
      },
      {
        phase: 'Phase 4 · Erweiterung',
        title: 'Multi-Ergebnisse, Aktien, Sport & On-Chain-Orakel',
        status: 'upcoming',
        items: [
          'Multi-Options-Märkte (3+ Ergebnisse pro Frage neben binärem JA/NEIN)',
          'US-Aktienmärkte (NVDA, AAPL, TSLA, COIN, MSTR, GOOGL) zum regulären Börsenschluss',
          'Globaler Fußball & große Turniermärkte',
          'Direkte On-Chain-Abwicklung über Chainlink- / Pyth-Preisfeeds',
        ],
      },
    ],
  },
}
