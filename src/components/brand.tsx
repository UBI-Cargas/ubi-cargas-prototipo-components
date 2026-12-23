import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { cx, useLink } from '../util';
import { BRAND } from './brand-paths';

/** Duração de cada animação em ms. Zero é contínua. */
export const LOGO_ANIMATIONS = {
  estrada: 2600, montagem: 2300, chegada: 1700, revelacao: 2500, letreiro: 1900, foco: 1900, carimbo: 1200, tracado: 3600,
  onda: 0, farol: 0, carregando: 0, pulso: 0,
} as const;
export type LogoAnimation = keyof typeof LOGO_ANIMATIONS;

export interface AnimatedLogoProps {
  /** Animação. `carregando` e `pulso` usam só o símbolo. */
  variant?: LogoAnimation;
  /** Fundo em que a marca está: segue o tema, ou sempre escuro (verde institucional, foto). */
  tone?: 'auto' | 'dark';
  /** Altura em px. */
  height?: number;
  /** Repete sem parar. Fora de telas de espera, prefira uma vez só. */
  loop?: boolean;
  /** Chamado quando a animação termina. Não vale para as contínuas. */
  onFinish?: () => void;
  /** Texto para leitores de tela. */
  label?: string;
}

export function AnimatedLogo({ variant = 'estrada', tone = 'auto', height = 80, loop, onFinish, label = 'UBI Cargas' }: AnimatedLogoProps) {
  const id = useId().replace(/[^\w-]/g, '');
  const [run, setRun] = useState(0);
  const finish = useRef(onFinish);
  useEffect(() => { finish.current = onFinish; });
  const duration = LOGO_ANIMATIONS[variant];
  useEffect(() => {
    if (!duration) return;
    const end = setTimeout(() => finish.current?.(), duration);
    const again = loop ? setTimeout(() => setRun((r) => r + 1), duration + 1100) : undefined;
    return () => { clearTimeout(end); clearTimeout(again); };
  }, [duration, loop, run]);
  const symbol = variant === 'carregando' || variant === 'pulso';
  const road = BRAND.pista.map((d) => <path key={d} d={d} />);
  const letters = (cls: string) => <>
    <path className={cx(cls, 'uc-al-b')} style={{ '--n': 1 } as CSSProperties} d={BRAND.b} fillRule="evenodd" pathLength={1} />
    <path className={cx(cls, 'uc-al-i')} style={{ '--n': 2 } as CSSProperties} d={BRAND.i} pathLength={1} /></>;
  const cargas = (cls: string) => <g transform={BRAND.cargasTransform}>{BRAND.cargas.map((d, n) => <path key={n} className={cx(cls, 'uc-al-c')} style={{ '--n': n + 3, '--c': n } as CSSProperties} d={d} pathLength={1} />)}</g>;
  return (
    <span className={cx('uc-alogo', `uc-alogo--${variant}`, tone === 'dark' && 'uc-alogo--dark')} role="img" aria-label={label}>
      <svg key={`${variant}-${run}`} viewBox={symbol ? '-8 -8 124 120' : '0 0 268 152'} height={height} width={height * (symbol ? 124 / 120 : 268 / 152)} aria-hidden>
        {/* A pista é sempre recortada do U. No fundo claro, a tinta amarela aparece por trás. */}
        <defs>
          <clipPath id={`${id}u`}><path d={BRAND.u} /></clipPath>
          <mask id={`${id}m`} maskUnits="userSpaceOnUse" x="-10" y="-10" width="130" height="130"><rect x="-10" y="-10" width="130" height="130" fill="white" /><g className="uc-al-road" fill="black">{road}</g></mask>
        </defs>
        {variant === 'pulso' && <><circle className="uc-al-ring" cx="54" cy="52" r="50" /><circle className="uc-al-ring" style={{ '--n': 1 } as CSSProperties} cx="54" cy="52" r="50" /></>}
        <g className="uc-al-all">
          <g transform="translate(8 0) skewX(-7)">
            <g className="uc-al-u">
              <g clipPath={`url(#${id}u)`}><g className="uc-al-road uc-al-paint">{road}</g><rect className="uc-al-ink" x="-5" y="-5" width="115" height="125" mask={`url(#${id}m)`} /></g>
              {variant === 'tracado' && <path className="uc-al-line" d={BRAND.u} pathLength={1} />}
            </g>
            {!symbol && letters('uc-al-ink')}
          </g>
          {!symbol && cargas('uc-al-ink')}
        </g>
        {variant === 'farol' && <g className="uc-al-beam"><g transform="translate(8 0) skewX(-7)"><path d={BRAND.u} />{letters('')}</g>{cargas('')}</g>}
      </svg>
    </span>
  );
}

export interface SplashProps {
  /** Mostra a abertura. Passe `false` quando o sistema estiver pronto: ela sai com uma transição. */
  open: boolean;
  /** Avanço de 0 a 100. Sem ele, a barra corre sem medida. */
  progress?: number;
  /** O que está acontecendo. */
  message?: string;
  /** Animação da marca. */
  variant?: LogoAnimation;
  /** Preenche só o elemento pai, em vez da tela toda. */
  contained?: boolean;
}

export function Splash({ open, progress, message = 'Abrindo o UBI Cargas', variant = 'estrada', contained }: SplashProps) {
  const [mounted, setMounted] = useState(open);
  if (open && !mounted) setMounted(true);
  useEffect(() => {
    if (open || !mounted) return;
    const t = setTimeout(() => setMounted(false), 350);
    return () => clearTimeout(t);
  }, [open, mounted]);
  if (!mounted) return null;
  return (
    <div className={cx('uc-splash', !open && 'is-leaving', contained && 'uc-splash--contained')} role="status">
      <AnimatedLogo variant={variant} tone="dark" height={120} />
      <div className={cx('uc-splash-bar', progress === undefined && 'is-running')}><i style={progress === undefined ? undefined : { width: `${Math.min(100, Math.max(0, progress))}%` }} /></div>
      <p>{message}{progress !== undefined && <span className="uc-num"> {Math.round(progress)}%</span>}</p>
    </div>
  );
}

export interface SystemBrandProps {
  /** Marca, com `Logo` ou `AnimatedLogo`. */
  logo: ReactNode;
  /** Nome do sistema: Admin, Portal, Financeiro. */
  name: string;
  /** Frase curta abaixo do nome. */
  description?: string;
  /** Página inicial do sistema. */
  href?: string;
  /** Nome embaixo da marca, para login e abertura. */
  stacked?: boolean;
}

export function SystemBrand({ logo, name, description, href, stacked }: SystemBrandProps) {
  const Link = useLink();
  const body = <>{logo}<span><b>{name}</b>{description && <small>{description}</small>}</span></>;
  const cls = cx('uc-sysbrand', stacked && 'uc-sysbrand--stacked');
  return href ? <Link href={href} className={cls}>{body}</Link> : <div className={cls}>{body}</div>;
}
