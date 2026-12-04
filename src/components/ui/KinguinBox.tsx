import { ExternalLink } from "lucide-react";

// Link de afiliado da Kinguin (Admitad) e o nosso código de parceiro.
const KINGUIN_URL = "https://ficca2021.com/g/n13gsai21dfdfdb0ebf973f469699a/?i=3";
const KINGUIN_CODE = "NEWGAMEPLUS6";

/**
 * Caixa de parceria com a Kinguin, sempre identificada como publicidade /
 * ligação de afiliado. O link usa rel="sponsored" para o Google perceber
 * que é uma ligação paga.
 */
export function KinguinBox({ className = "" }: { className?: string }) {
  return (
    <aside
      className={`rounded-sm border border-border bg-bg-surface p-4 ${className}`}
      aria-label="Publicidade: parceria com a Kinguin"
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-ink-dim">
        Publicidade · Link de afiliado
      </p>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-wide text-ink">
            Vais comprar jogos? Vê as ofertas da Kinguin
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Usa o nosso código <span className="font-semibold text-ink">{KINGUIN_CODE}</span>.
            Se comprares através deste link, podemos receber uma comissão, sem custo
            adicional para ti. Não influencia as nossas análises.
          </p>
        </div>
        <a
          href={KINGUIN_URL}
          target="_blank"
          rel="sponsored nofollow noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-sm bg-primary px-4 py-2 text-sm font-semibold text-white shadow-glow hover:bg-primary-light"
        >
          Ver na Kinguin
          <ExternalLink width={14} height={14} />
        </a>
      </div>
    </aside>
  );
}
