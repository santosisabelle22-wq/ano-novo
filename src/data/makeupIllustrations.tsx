import type { ReactElement, ReactNode } from 'react';

interface Props {
  className?: string;
}

function SvgWrap({ children, className, title }: { children: ReactNode; className?: string; title: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label={title} xmlns="http://www.w3.org/2000/svg">
      {children}
    </svg>
  );
}

export function PrimerIcon({ className }: Props) {
  return (
    <SvgWrap className={className} title="Primer">
      <defs>
        <linearGradient id="pr1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe6f0" />
          <stop offset="100%" stopColor="#f4bfd3" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="98" rx="26" ry="6" fill="#eadde5" />
      <rect x="42" y="52" width="36" height="42" rx="8" fill="url(#pr1)" stroke="#e8b7cb" strokeWidth="2" />
      <rect x="46" y="28" width="28" height="28" rx="6" fill="#f7d6e4" stroke="#e8b7cb" strokeWidth="2" />
      <rect x="52" y="18" width="16" height="14" rx="4" fill="#f09ab9" />
      <rect x="48" y="58" width="24" height="10" rx="3" fill="rgba(255,255,255,0.7)" />
      <text x="60" y="82" textAnchor="middle" fontSize="7" fontWeight="800" fontFamily="Nunito, sans-serif" fill="#c86a90">PRIMER</text>
      <circle cx="73" cy="40" r="2" fill="rgba(255,255,255,0.8)" />
    </SvgWrap>
  );
}

export function BaseIcon({ className }: Props) {
  return (
    <SvgWrap className={className} title="Base">
      <defs>
        <linearGradient id="ba1" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#f7d7be" />
          <stop offset="100%" stopColor="#e8bf9e" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="100" rx="24" ry="5" fill="#eadde5" />
      <rect x="46" y="30" width="28" height="62" rx="8" fill="#fbeee5" stroke="#e8cdb8" strokeWidth="2" />
      <rect x="46" y="58" width="28" height="34" rx="8" fill="url(#ba1)" />
      <rect x="52" y="20" width="16" height="14" rx="3" fill="#d9a98a" />
      <path d="M52 20h16v4c0 2-3 4-8 4s-8-2-8-4z" fill="#c99574" />
      <rect x="50" y="64" width="20" height="8" rx="2" fill="rgba(255,255,255,0.55)" />
      <path d="M68 46c4 2 6 5 6 8" stroke="rgba(255,255,255,0.8)" strokeWidth="2" strokeLinecap="round" />
    </SvgWrap>
  );
}

export function CorretivoIcon({ className }: Props) {
  return (
    <SvgWrap className={className} title="Corretivo">
      <defs>
        <linearGradient id="co1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdebd3" />
          <stop offset="100%" stopColor="#f0d2ae" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="100" rx="20" ry="5" fill="#eadde5" />
      <rect x="48" y="50" width="24" height="44" rx="8" fill="url(#co1)" stroke="#e8cfb0" strokeWidth="2" />
      <rect x="50" y="28" width="20" height="26" rx="6" fill="#f7e2c8" stroke="#e8cfb0" strokeWidth="2" />
      <path d="M54 28c0-6 2-10 6-12 4 2 6 6 6 12" fill="#f2d7b7" stroke="#e3c59e" strokeWidth="1.5" />
      <rect x="53" y="72" width="14" height="5" rx="2" fill="rgba(255,255,255,0.6)" />
      <circle cx="67" cy="60" r="1.8" fill="rgba(255,255,255,0.8)" />
    </SvgWrap>
  );
}

export function BlushIcon({ className }: Props) {
  return (
    <SvgWrap className={className} title="Blush">
      <defs>
        <radialGradient id="bl1" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffc2d3" />
          <stop offset="100%" stopColor="#ef8eab" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="100" rx="34" ry="6" fill="#eadde5" />
      <ellipse cx="60" cy="72" rx="38" ry="20" fill="#f7dbe6" stroke="#eab9cc" strokeWidth="2" />
      <ellipse cx="60" cy="68" rx="30" ry="14" fill="url(#bl1)" />
      <ellipse cx="52" cy="63" rx="8" ry="4" fill="rgba(255,255,255,0.4)" />
      <path d="M28 68c8-10 20-16 32-16s24 6 32 16" fill="none" stroke="#e8a9c2" strokeWidth="1.5" />
      <rect x="82" y="40" width="8" height="36" rx="3" fill="#f0cdb8" stroke="#deb89f" strokeWidth="1" transform="rotate(25 86 58)" />
      <path d="M88 30c4 2 8 8 8 14l-8 2-8-2c0-6 4-12 8-14z" fill="#6b5560" transform="rotate(25 88 38)" />
    </SvgWrap>
  );
}

export function ContornoIcon({ className }: Props) {
  return (
    <SvgWrap className={className} title="Contorno">
      <defs>
        <linearGradient id="ct1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d8a98d" />
          <stop offset="100%" stopColor="#b97a5f" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="100" rx="26" ry="5" fill="#eadde5" />
      <rect x="40" y="26" width="40" height="66" rx="10" fill="#f6ebe6" stroke="#dfc7ba" strokeWidth="2" />
      <rect x="44" y="30" width="14" height="58" rx="6" fill="url(#ct1)" />
      <rect x="62" y="30" width="14" height="58" rx="6" fill="#f3dcc8" />
      <line x1="60" y1="32" x2="60" y2="86" stroke="#e3cec0" strokeWidth="1.5" />
      <rect x="46" y="36" width="6" height="10" rx="2" fill="rgba(255,255,255,0.25)" />
    </SvgWrap>
  );
}

export function IluminadorIcon({ className }: Props) {
  return (
    <SvgWrap className={className} title="Iluminador">
      <defs>
        <radialGradient id="il1" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff7c9" />
          <stop offset="100%" stopColor="#f2d77a" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="100" rx="32" ry="6" fill="#eadde5" />
      <ellipse cx="60" cy="72" rx="36" ry="18" fill="#f8f0dd" stroke="#eadcae" strokeWidth="2" />
      <ellipse cx="60" cy="68" rx="28" ry="12" fill="url(#il1)" />
      <path d="M50 62l2.5 5 5.5 1-4 4 1 5.5-5-2.8-5 2.8 1-5.5-4-4 5.5-1z" fill="rgba(255,255,255,0.75)" />
      <path d="M74 58l1.5 3 3.2.6-2.3 2.3.6 3.2-3-1.6-3 1.6.6-3.2-2.3-2.3 3.2-.6z" fill="rgba(255,255,255,0.7)" />
      <ellipse cx="52" cy="76" rx="7" ry="3" fill="rgba(255,255,255,0.35)" />
    </SvgWrap>
  );
}

export function PoIcon({ className }: Props) {
  return (
    <SvgWrap className={className} title="Pó">
      <defs>
        <radialGradient id="po1" cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#f8ead8" />
          <stop offset="100%" stopColor="#e8d0b3" />
        </radialGradient>
      </defs>
      <ellipse cx="60" cy="100" rx="34" ry="6" fill="#eadde5" />
      <ellipse cx="60" cy="74" rx="38" ry="18" fill="#f3e5d8" stroke="#e2ccb8" strokeWidth="2" />
      <path d="M22 74c0-10 17-18 38-18s38 8 38 18" fill="#f7eee5" stroke="#e2ccb8" strokeWidth="2" />
      <ellipse cx="60" cy="70" rx="28" ry="10" fill="url(#po1)" />
      <ellipse cx="52" cy="66" rx="7" ry="3" fill="rgba(255,255,255,0.45)" />
      <circle cx="60" cy="70" r="10" fill="none" stroke="rgba(210,180,150,0.5)" strokeWidth="1" />
    </SvgWrap>
  );
}

export function SombraIcon({ className }: Props) {
  return (
    <SvgWrap className={className} title="Sombra">
      <ellipse cx="60" cy="100" rx="36" ry="6" fill="#eadde5" />
      <rect x="18" y="46" width="84" height="46" rx="10" fill="#f7eef5" stroke="#e2cddd" strokeWidth="2" />
      <rect x="24" y="52" width="20" height="34" rx="6" fill="#d8b7e8" />
      <rect x="48" y="52" width="20" height="34" rx="6" fill="#f2a8c2" />
      <rect x="72" y="52" width="24" height="16" rx="5" fill="#f5deb0" />
      <rect x="72" y="72" width="24" height="14" rx="5" fill="#b7a0d8" />
      <rect x="28" y="56" width="8" height="4" rx="2" fill="rgba(255,255,255,0.35)" />
      <rect x="52" y="56" width="8" height="4" rx="2" fill="rgba(255,255,255,0.35)" />
    </SvgWrap>
  );
}

export function RimelIcon({ className }: Props) {
  return (
    <SvgWrap className={className} title="Rímel">
      <defs>
        <linearGradient id="ri1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5a4f55" />
          <stop offset="100%" stopColor="#2f2a2d" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="102" rx="18" ry="5" fill="#eadde5" />
      <rect x="44" y="54" width="22" height="44" rx="7" fill="url(#ri1)" stroke="#4a4046" strokeWidth="1.5" />
      <rect x="46" y="28" width="18" height="28" rx="5" fill="#3a3438" stroke="#4a4046" strokeWidth="1.5" />
      <rect x="67" y="34" width="6" height="34" rx="2" fill="#3a3438" transform="rotate(18 70 51)" />
      <path d="M72 20l2 16" stroke="#3a3438" strokeWidth="3" strokeLinecap="round" transform="rotate(18 73 28)" />
      <path d="M78 24c2-5 5-8 8-9M82 30c3-4 7-6 10-6M84 38c4-2 8-2 11-1M76 42c4 1 7 3 9 6" stroke="#3a3438" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="48" y="74" width="14" height="6" rx="2" fill="rgba(255,255,255,0.15)" />
      <text x="55" y="90" textAnchor="middle" fontSize="5.5" fontWeight="800" fontFamily="Nunito, sans-serif" fill="#f2c8da">RÍMEL</text>
    </SvgWrap>
  );
}

export function DelineadorLabiosIcon({ className }: Props) {
  return (
    <SvgWrap className={className} title="Delineador de lábios">
      <ellipse cx="60" cy="102" rx="16" ry="5" fill="#eadde5" />
      <rect x="54" y="44" width="12" height="52" rx="4" fill="#cf6a7f" stroke="#b8576b" strokeWidth="1.5" />
      <rect x="54" y="44" width="12" height="18" rx="4" fill="#3f3538" />
      <path d="M54 44l6-20 6 20" fill="#d46a7f" stroke="#b8576b" strokeWidth="1.5" />
      <path d="M60 24l2.5 10h-5z" fill="#8e3f52" />
      <path d="M79 58c5 2 8 6 8 11 0 8-7 14-15 14-5 0-9-2-12-5" fill="none" stroke="#e39aab" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M74 74c2 2 4 3 7 3 4 0 7-3 7-7 0-2-1-4-2-5" fill="none" stroke="#e39aab" strokeWidth="2.2" strokeLinecap="round" />
    </SvgWrap>
  );
}

export function BatomIcon({ className }: Props) {
  return (
    <SvgWrap className={className} title="Batom">
      <defs>
        <linearGradient id="bt1" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#ff7a95" />
          <stop offset="100%" stopColor="#d94866" />
        </linearGradient>
        <linearGradient id="bt2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a3f44" />
          <stop offset="100%" stopColor="#2f282b" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="100" rx="20" ry="5" fill="#eadde5" />
      <rect x="44" y="50" width="28" height="44" rx="6" fill="url(#bt2)" stroke="#5a4c52" strokeWidth="1.5" />
      <rect x="44" y="58" width="28" height="5" rx="1" fill="#6b5a62" opacity="0.6" />
      <path d="M46 50l0-20c0-6 4-10 10-14 2 1 4 3 6 5 4 4 6 8 6 13v16z" fill="url(#bt1)" stroke="#d45a74" strokeWidth="1.5" />
      <path d="M51 30c2-4 5-7 9-9" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round" />
      <path d="M52 44h16" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
    </SvgWrap>
  );
}

export function GlossIcon({ className }: Props) {
  return (
    <SvgWrap className={className} title="Gloss">
      <defs>
        <linearGradient id="gl1" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#ffd3e3" />
          <stop offset="100%" stopColor="#f28fb2" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="102" rx="18" ry="5" fill="#eadde5" />
      <rect x="48" y="40" width="24" height="52" rx="10" fill="url(#gl1)" stroke="#e9a8c1" strokeWidth="2" />
      <rect x="48" y="40" width="24" height="18" rx="8" fill="rgba(255,255,255,0.25)" />
      <rect x="52" y="18" width="16" height="26" rx="5" fill="#f4ceda" stroke="#e9a8c1" strokeWidth="2" />
      <rect x="56" y="10" width="8" height="10" rx="3" fill="#3f363a" />
      <path d="M54 58c0 10 2 20 6 26 4-6 6-16 6-26" fill="rgba(255,255,255,0.18)" />
      <path d="M53 52c2-2 4-3 7-3" stroke="rgba(255,255,255,0.8)" strokeWidth="2" strokeLinecap="round" />
      <circle cx="66" cy="76" r="2.5" fill="rgba(255,255,255,0.7)" />
      <circle cx="64" cy="84" r="1.5" fill="rgba(255,255,255,0.6)" />
    </SvgWrap>
  );
}

export function SeladorIcon({ className }: Props) {
  return (
    <SvgWrap className={className} title="Selador">
      <defs>
        <linearGradient id="se1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#eef9ff" />
          <stop offset="100%" stopColor="#cfe9f5" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="102" rx="20" ry="5" fill="#eadde5" />
      <rect x="46" y="44" width="28" height="50" rx="8" fill="url(#se1)" stroke="#bfd8e6" strokeWidth="2" />
      <rect x="46" y="36" width="28" height="12" rx="4" fill="#f2b9cc" stroke="#e3a7bc" strokeWidth="1.5" />
      <rect x="52" y="20" width="16" height="18" rx="4" fill="#f7ccda" stroke="#e3a7bc" strokeWidth="1.5" />
      <rect x="56" y="16" width="8" height="6" rx="2" fill="#eaaec3" />
      <rect x="52" y="58" width="16" height="20" rx="4" fill="rgba(255,255,255,0.55)" />
      <text x="60" y="71" textAnchor="middle" fontSize="5.5" fontWeight="800" fontFamily="Nunito, sans-serif" fill="#8ab5c9">FIX</text>
      <path d="M69 52c2 4 2 8 0 12" stroke="rgba(255,255,255,0.8)" strokeWidth="2" strokeLinecap="round" />
      <path d="M34 30l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z" fill="#cfe7f3" />
      <path d="M84 76l1.5 3 3 1-2.5 2.5.7 3.5-2.7-1.7-2.8 1.7.7-3.5-2.4-2.5 3-1z" fill="#d7ebf5" />
    </SvgWrap>
  );
}

export const MAKEUP_ICONS: Record<string, (props: Props) => ReactElement> = {
  primer: PrimerIcon,
  base: BaseIcon,
  corretivo: CorretivoIcon,
  blush: BlushIcon,
  contorno: ContornoIcon,
  iluminador: IluminadorIcon,
  po: PoIcon,
  sombra: SombraIcon,
  rimel: RimelIcon,
  'delineador-de-labios': DelineadorLabiosIcon,
  batom: BatomIcon,
  gloss: GlossIcon,
  selador: SeladorIcon,
};
