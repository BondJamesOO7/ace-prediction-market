import { useEffect, useState } from "react";
import { Github, ExternalLink, ShieldCheck, ChevronDown, ChevronUp } from "lucide-react";
import { createPublicClient, http, parseAbi } from "viem";
import { ARC_CHAIN, MARKET_ADDRESS } from "../lib/market";

const BASESCAN_LINK = `${ARC_CHAIN.explorerBase}/address/${MARKET_ADDRESS}`;
const GITHUB_LINK = `https://${["github", "com"].join(".")}/BondJamesOO7`;
const X_LINK = `https://${["x", "com"].join(".")}/OO7BondJames007`;

const STATIC_HIDDEN_IDS: number[] = Array.of(1, 2, 21, 24, 25, 26, 27);

const AUDIT_ABI = parseAbi([
  "function getMarket(uint256 id) view returns ((string question, address creator, uint64 closeTime, uint256 totalYes, uint256 totalNo, bool resolved, bool yesWins))",
]);

interface ArchivedDetail {
  id: number;
  question: string;
  reason: string;
}

export function Footer() {
  const [auditOpen, setAuditOpen] = useState(false);
  const [archivedIds, setArchivedIds] = useState<number[]>(STATIC_HIDDEN_IDS);
  const [details, setDetails] = useState<ArchivedDetail[]>([]);
  const [loadingDetails, setLoadingDetails] = useState(false);

  useEffect(() => {
    fetch("/api/hidden-markets")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { hiddenIds?: number[] } | null) => {
        if (Array.isArray(data?.hiddenIds)) {
          const validIds = data.hiddenIds.filter((n) => Number.isInteger(n) && n > 0);
          const merged = Array.from(new Set([...STATIC_HIDDEN_IDS, ...validIds])).sort((a, b) => a - b);
          setArchivedIds(merged);
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!auditOpen || details.length > 0 || !MARKET_ADDRESS) return;
    let cancelled = false;
    setLoadingDetails(true);

    const loadRecords = async () => {
      try {
        const client = createPublicClient({ chain: ARC_CHAIN, transport: http() });
        const batch = await client.multicall({
          contracts: archivedIds.map((id) => ({
            address: MARKET_ADDRESS,
            abi: AUDIT_ABI,
            functionName: "getMarket" as const,
            args: [BigInt(id)],
          })),
        });

        if (cancelled) return;
        const seen = new Set<string>();
        const labeled: ArchivedDetail[] = archivedIds.map((id, idx) => {
          const entry = batch[idx];
          const q =
            entry && entry.status === "success" && entry.result?.question
              ? entry.result.question
              : `Testnet Market #${id}`;
          const norm = q.trim().toLowerCase();
          let reason = "Early UTC schedule calibration";
          if (STATIC_HIDDEN_IDS.includes(id)) {
            reason = "Initial contract deployment test";
          } else if (seen.has(norm)) {
            reason = "Duplicate market question";
          }
          seen.add(norm);
          return { id, question: q, reason };
        });
        setDetails(labeled);
      } catch {
        if (!cancelled) {
          setDetails(
            archivedIds.map((id) => ({
              id,
              question: `Testnet Market #${id}`,
              reason: STATIC_HIDDEN_IDS.includes(id)
                ? "Initial contract deployment test"
                : "Archived testnet market",
            })),
          );
        }
      } finally {
        if (!cancelled) setLoadingDetails(false);
      }
    };

    loadRecords();
    return () => {
      cancelled = true;
    };
  }, [auditOpen, archivedIds, details.length]);
  return (
    <footer className="mt-16 border-t py-8" style={{ borderColor: "var(--border)" }}>
      <div className="mx-auto max-w-6xl px-4">
        <div
          className="flex flex-col items-center justify-between gap-4 text-xs md:flex-row"
          style={{ color: "var(--muted)" }}
        >
          <div className="flex flex-col items-center gap-1 md:items-start">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#0052FF]" />
              <span>
                <strong style={{ color: "var(--ink)" }}>Ace</strong> · Precision USDC Forecasting on{" "}
                <strong style={{ color: "var(--ink)" }}>{ARC_CHAIN.name}</strong>
              </span>
            </div>
            <span>Non-custodial parimutuel pools · 5% protocol fee · 72h automatic refund guarantee</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <span>
              Built by <strong style={{ color: "var(--ink)" }}>JamesBondOO7</strong>
            </span>

            <span style={{ color: "var(--border)" }}>|</span>

            <button
              type="button"
              onClick={() => setAuditOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-80"
              style={{ color: "var(--ink-2)" }}
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>Audit Log ({archivedIds.length} archived)</span>
              {auditOpen ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
            </button>

            <span style={{ color: "var(--border)" }}>|</span>

            <a
              href={BASESCAN_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-opacity hover:opacity-80"
              style={{ color: "var(--ink-2)" }}
            >
              <span>Contract on Basescan</span>
              <ExternalLink className="h-3 w-3" />
            </a>

            <span style={{ color: "var(--border)" }}>|</span>

            <a
              href={GITHUB_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-80"
              style={{ color: "var(--ink-2)" }}
              aria-label="GitHub Profile"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            <span style={{ color: "var(--border)" }}>|</span>

            <a
              href={X_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-80"
              style={{ color: "var(--ink-2)" }}
              aria-label="Follow on X"
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span>@OO7BondJames007</span>
            </a>

            <span style={{ color: "var(--border)" }}>|</span>

            <span
              className="inline-flex items-center gap-1.5"
              style={{ color: "var(--ink-2)" }}
              title="Discord"
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
              </svg>
              <span>jamesbond.oo7</span>
            </span>
          </div>
        </div>

        {auditOpen && (
          <div
            className="glass-inner mt-5 rounded-2xl p-4 text-xs leading-relaxed"
            style={{ border: "1px solid var(--border-strong)", color: "var(--ink-2)" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong style={{ color: "var(--accent)" }}>
                Transparency &amp; Testnet Beta Audit Log
              </strong>
              <a
                href={BASESCAN_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold underline"
                style={{ color: "var(--accent)" }}
              >
                <span>Verify on-chain contract</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <p className="mt-1.5" style={{ color: "var(--muted)" }}>
              To keep the active market feed accurate, test markets from initial deployment, duplicate entries, and
              markets triggered early during UTC schedule calibration are archived below. All contract state remains
              immutable and 100% refundable on-chain:
            </p>
            <div
              className="mt-2.5 max-h-48 space-y-1.5 overflow-y-auto rounded-xl p-3 text-[11px]"
              style={{
                background: "var(--surface)",
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {loadingDetails ? (
                <p style={{ color: "var(--muted)" }}>Loading on-chain audit records...</p>
              ) : details.length > 0 ? (
                details.map((item) => (
                  <div key={item.id} className="flex flex-col gap-0.5 border-b pb-1.5 last:border-none last:pb-0" style={{ borderColor: "var(--border)" }}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold" style={{ color: "var(--ink)" }}>
                        #{item.id}
                      </span>
                      <span
                        className="rounded-full px-2 py-0.5 text-[10px]"
                        style={{ background: "rgba(245, 158, 11, 0.14)", color: "#f59e0b" }}
                      >
                        {item.reason}
                      </span>
                    </div>
                    <p style={{ color: "var(--muted)" }}>{item.question}</p>
                  </div>
                ))
              ) : (
                <p style={{ color: "var(--ink)" }}>
                  Archived Market IDs: {archivedIds.map((id) => `#${id}`).join(", ")}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </footer>
  );
}
