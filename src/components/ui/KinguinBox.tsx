import { ExternalLink } from "lucide-react";

// Links de afiliado da Kinguin (Admitad) e o nosso código de parceiro.
const KINGUIN_URL = "https://ficca2021.com/g/n13gsai21dfdfdb0ebf973f469699a/?i=3";
const KINGUIN_BANNER_URL = "https://ficca2021.com/g/yy5u9llru3fdfdb0ebf973f469699a/?i=4";
const KINGUIN_BANNER_IMAGE = "https://ad.admitad.com/b/yy5u9llru3fdfdb0ebf973f469699a/";
const KINGUIN_CODE = "NEWGAMEPLUS6";

const LINK_REL = "sponsored nofollow noopener noreferrer";

/**
 * Caixa de parceria com a Kinguin, sempre identificada como publicidade /
 * ligação de afiliado. Os links usam rel="sponsored" para o Google perceber
 * que são ligações pagas. O banner (250x250) é uma imagem externa da
 * Admitad, por isso usa <img> normal e não passa pela otimização de imagens
 * da Vercel.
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
      <div className="mt-3 flex flex-col items-center gap-4 sm:flex-row">
        <a
          href={KINGUIN_BANNER_URL}
          target="_blank"
          rel={LINK_REL}
          className="block shrink-0"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={KINGUIN_BANNER_IMAGE}
            width={250}
            height={250}
            alt="Kinguin"
            loading="lazy"
            className="h-auto w-full max-w-[250px]"
          />
        </a>
        <div className="flex flex-col gap-3 sm:flex-1">
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-wide text-ink">
              Vais comprar jogos? Vê as ofertas da Kinguin
            </p>
            <p className="mt-1 text-xs text-ink-muted">
              Usa o nosso código{" "}
              <span className="font-semibold text-ink">{KINGUIN_CODE}</span>. Se
              comprares através deste link, podemos receber uma comissão, sem custo
              adicional para ti. Não influencia as nossas análises.
            </p>
          </div>
          <a
            href={KINGUIN_URL}
            target="_blank"
            rel={LINK_REL}
            className="inline-flex w-fit items-center justify-center gap-1.5 rounded-sm bg-primary px-4 py-2 text-sm font-semibold text-white shadow-glow hover:bg-primary-light"
          >
            Ver na Kinguin
            <ExternalLink width={14} height={14} />
          </a>
        </div>
      </div>
    </aside>
  );
}
