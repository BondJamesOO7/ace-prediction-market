import { useState } from "react";
import { HelpCircle, ShieldCheck, Trophy, Coins, X } from "lucide-react";
import { useLocale } from "@/lib/LocaleContext";
import { HOW_IT_WORKS_COPY } from "@/lib/translateContent";
import type { Locale } from "@/lib/i18n";

const GOT_IT_LABEL: Record<Locale, string> = {
  en: "Got it",
  pt: "Entendi",
  es: "Entendido",
  zh: "知道了",
  ru: "Понятно",
  ko: "확인",
  fr: "Compris",
  ja: "了解",
  id: "Mengerti",
  de: "Verstanden",
};

export function HowItWorksModal() {
  const [open, setOpen] = useState(false);
  const { locale } = useLocale();
  const copy = HOW_IT_WORKS_COPY[locale] ?? HOW_IT_WORKS_COPY.en;

  const stepIcons = [
    <Coins key="coins" className="h-5 w-5 shrink-0" style={{ color: "var(--accent)" }} />,
    <Trophy key="trophy" className="h-5 w-5 shrink-0" style={{ color: "var(--success)" }} />,
    <ShieldCheck key="shield" className="h-5 w-5 shrink-0" style={{ color: "var(--accent)" }} />,
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={copy.button}
        title={copy.button}
        className="glass inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-sm font-medium transition-colors hover:border-[var(--border-strong)]"
        style={{ color: "var(--ink)" }}
      >
        <HelpCircle className="h-4 w-4" style={{ color: "var(--accent)" }} />
        <span className="hidden sm:inline">{copy.button}</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="how-it-works-title"
        >
          <div
            className="relative w-full max-w-xl rounded-3xl p-6 sm:p-7 shadow-2xl"
            style={{
              background: "var(--bg)",
              border: "1px solid var(--border-strong)",
              color: "var(--ink)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h2 id="how-it-works-title" className="display text-2xl font-bold">
                  {copy.title}
                </h2>
                <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
                  {copy.subtitle}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close modal"
                className="glass inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:border-[var(--border-strong)]"
                style={{ color: "var(--ink)" }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              {copy.steps.map((step, idx) => (
                <div key={step.title} className="glass-inner rounded-2xl p-5">
                  <div className="mb-1.5 flex items-center gap-2.5 text-base font-bold">
                    {stepIcons[idx] ?? stepIcons[0]}
                    <span>{step.title}</span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--ink-2)" }}>
                    {step.desc}
                  </p>
                </div>
              ))}

              <div className="glass-inner rounded-2xl p-5">
                <div className="mb-1.5 flex items-center gap-2.5 text-base font-bold">
                  <ShieldCheck className="h-5 w-5 shrink-0" style={{ color: "var(--success)" }} />
                  <span>{copy.guaranteeTitle}</span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--ink-2)" }}>
                  {copy.guaranteeDesc}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="btn-primary mt-6 w-full rounded-full py-3 text-base font-semibold transition-colors"
            >
              {GOT_IT_LABEL[locale] ?? GOT_IT_LABEL.en}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
