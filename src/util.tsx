import { createContext, useContext, useEffect, useRef, useState, type AnchorHTMLAttributes, type ComponentType, type ReactNode, type RefObject } from 'react';

export type Tone = 'neutral' | 'brand' | 'accent' | 'success' | 'warning' | 'danger' | 'info' | 'whatsapp' | 'ai';

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

type LinkLike = ComponentType<AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }> | 'a';
const LinkContext = createContext<LinkLike>('a');

/** Liga os links da biblioteca ao roteador do app: <UbiProvider link={Link}> no Next.js. */
export function UbiProvider({ link = 'a', children }: { link?: LinkLike; children: ReactNode }) {
  return <LinkContext.Provider value={link}>{children}</LinkContext.Provider>;
}
export const useLink = () => useContext(LinkContext);

/** Chama o callback em clique fora do elemento ou na tecla Esc. */
export function useDismiss(ref: RefObject<HTMLElement | null>, active: boolean, onDismiss: () => void) {
  const cb = useRef(onDismiss);
  useEffect(() => { cb.current = onDismiss; });
  useEffect(() => {
    if (!active) return;
    const down = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) cb.current(); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cb.current(); } };
    document.addEventListener('pointerdown', down);
    document.addEventListener('keydown', key, true);
    return () => { document.removeEventListener('pointerdown', down); document.removeEventListener('keydown', key, true); };
  }, [active, ref]);
}

/** Estado que pode ser controlado por prop ou interno. */
export function useControlled<T>(value: T | undefined, initial: T, onChange?: (v: T) => void) {
  const [inner, setInner] = useState(initial);
  const set = (v: T) => { if (value === undefined) setInner(v); onChange?.(v); };
  return [value === undefined ? inner : value, set] as const;
}

export interface RoleGateProps {
  /** Perfil ou perfis da pessoa. */
  role: string | readonly string[];
  /** Perfis que podem ver. */
  allow: readonly string[];
  /** O que mostrar para os demais. */
  fallback?: ReactNode;
  children: ReactNode;
}

/** Mostra o conteúdo só para os perfis permitidos. Não substitui a checagem no servidor. */
export function RoleGate({ role, allow, fallback = null, children }: RoleGateProps) {
  const roles = typeof role === 'string' ? [role] : role;
  return <>{roles.some((r) => allow.includes(r)) ? children : fallback}</>;
}
