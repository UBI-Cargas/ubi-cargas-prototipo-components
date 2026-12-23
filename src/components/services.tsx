import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ConfirmDialog, Spinner } from './feedback';

export interface ConfirmOptions {
  /** Pergunta com o nome do item: "Encerrar o frete UBI-4829?". */
  title: string;
  /** Consequência da ação. */
  message?: ReactNode;
  /** Verbo da ação. */
  confirmLabel: string;
  /** Ação destrutiva: botão vermelho. */
  danger?: boolean;
}
const ConfirmContext = createContext<((o: ConfirmOptions) => Promise<boolean>) | null>(null);

/** Coloque uma vez na raiz do app. */
export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [ask, setAsk] = useState<ConfirmOptions | null>(null);
  const answer = useRef<(v: boolean) => void>(undefined);
  const confirm = useCallback((o: ConfirmOptions) => new Promise<boolean>((resolve) => { answer.current?.(false); answer.current = resolve; setAsk(o); }), []);
  const close = (v: boolean) => { answer.current?.(v); answer.current = undefined; setAsk(null); };
  return <ConfirmContext.Provider value={confirm}>{children}<ConfirmDialog open={!!ask} title={ask?.title ?? ''} confirmLabel={ask?.confirmLabel ?? ''} danger={ask?.danger} onConfirm={() => close(true)} onClose={() => close(false)}>{ask?.message}</ConfirmDialog></ConfirmContext.Provider>;
}

/** `const confirm = useConfirm(); if (await confirm({ title, confirmLabel })) …` */
export function useConfirm() {
  const c = useContext(ConfirmContext);
  if (!c) throw new Error('useConfirm precisa estar dentro de <ConfirmProvider>.');
  return c;
}

export interface LoadingApi {
  /** Mostra a espera enquanto a promessa não termina e devolve o resultado dela. */
  track: <T>(work: Promise<T>, message?: string) => Promise<T>;
  /** Há algo em andamento. */
  busy: boolean;
}
const LoadingContext = createContext<LoadingApi | null>(null);

/** Espera global. Só aparece se a tarefa passar de 300 ms. */
export function LoadingProvider({ children }: { children: ReactNode }) {
  const [jobs, setJobs] = useState<{ id: number; message: string }[]>([]);
  const [shown, setShown] = useState(false);
  const next = useRef(0);
  const busy = jobs.length > 0;
  useEffect(() => {
    if (!busy) { setShown(false); return; }
    const t = setTimeout(() => setShown(true), 300);
    return () => clearTimeout(t);
  }, [busy]);
  const track = useCallback(<T,>(work: Promise<T>, message = 'Carregando') => {
    const id = next.current++;
    setJobs((j) => [...j, { id, message }]);
    return work.finally(() => setJobs((j) => j.filter((x) => x.id !== id)));
  }, []);
  const api = useMemo(() => ({ track, busy }), [track, busy]);
  return <LoadingContext.Provider value={api}>{children}{shown && busy && <div className="uc-busy"><Spinner label={jobs.at(-1)?.message} /></div>}</LoadingContext.Provider>;
}

export function useLoading(): LoadingApi {
  const c = useContext(LoadingContext);
  if (!c) throw new Error('useLoading precisa estar dentro de <LoadingProvider>.');
  return c;
}

export interface SessionUser {
  id: string;
  name: string;
  /** Perfis: motorista, operador, admin. */
  roles: readonly string[];
  /** Empresa da pessoa. */
  company?: string;
}
export interface SessionApi {
  /** Quem está usando, ou `null`. */
  user: SessionUser | null;
  /** A pessoa tem ao menos um dos perfis. */
  can: (...roles: string[]) => boolean;
  /** Encerra a sessão. */
  signOut: () => void;
}
const SessionContext = createContext<SessionApi | null>(null);

/** Distribui quem está logado. O login em si é do produto, e o servidor confere tudo de novo. */
export function SessionProvider({ user, onSignOut, children }: { user: SessionUser | null; onSignOut: () => void; children: ReactNode }) {
  const api = useMemo(() => ({ user, can: (...roles: string[]) => !!user && roles.some((r) => user.roles.includes(r)), signOut: onSignOut }), [user, onSignOut]);
  return <SessionContext.Provider value={api}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionApi {
  const c = useContext(SessionContext);
  if (!c) throw new Error('useSession precisa estar dentro de <SessionProvider>.');
  return c;
}

/** Título da aba: "Fretes · UBI Cargas". Conta pendências quando passadas: "(8) Interessados · UBI Cargas". */
export function usePageTitle(title: string, count = 0) {
  useEffect(() => {
    const before = document.title;
    document.title = `${count > 0 ? `(${count}) ` : ''}${title} · UBI Cargas`;
    return () => { document.title = before; };
  }, [title, count]);
}

/** Falha de rede ou do servidor, com mensagem pronta para mostrar. */
export class ApiError extends Error {
  constructor(message: string, readonly status: number, readonly body?: unknown) { super(message); this.name = 'ApiError'; }
}
const HTTP: Record<number, string> = {
  0: 'Sem conexão. Confira a internet e tente de novo.', 400: 'Alguma informação não foi aceita. Revise e tente de novo.', 401: 'Sua sessão terminou. Entre de novo.', 403: 'Seu perfil não tem acesso a isto.',
  404: 'Não encontramos esse registro. Ele pode ter sido excluído.', 409: 'Este registro mudou enquanto você editava. Atualize a página.', 413: 'O arquivo é grande demais.', 422: 'Alguma informação não foi aceita. Revise e tente de novo.', 429: 'Muitas tentativas seguidas. Aguarde um minuto.',
};

export interface ApiOptions {
  /** Endereço base, como `/api`. */
  baseUrl: string;
  /** Cabeçalhos de toda chamada. Pode buscar o token na hora. */
  headers?: () => Record<string, string>;
  /** Chamado no 401, para levar ao login. */
  onUnauthorized?: () => void;
  /** Tempo máximo em ms. */
  timeout?: number;
  /** Substitui o `fetch`, em testes. */
  fetch?: typeof fetch;
}

/** Cliente HTTP com JSON, tempo limite e erros em português. */
export function createApi({ baseUrl, headers, onUnauthorized, timeout = 20000, fetch: f }: ApiOptions) {
  async function request<T>(method: string, path: string, body?: unknown, query?: Record<string, string | number | boolean | undefined>): Promise<T> {
    const qs = new URLSearchParams(Object.entries(query ?? {}).flatMap(([k, v]) => (v === undefined || v === '' ? [] : [[k, String(v)]]))).toString();
    const form = typeof FormData !== 'undefined' && body instanceof FormData;
    let res: Response;
    try {
      res = await (f ?? fetch)(`${baseUrl}${path}${qs ? `?${qs}` : ''}`, {
        method, signal: AbortSignal.timeout(timeout), headers: { Accept: 'application/json', ...(body !== undefined && !form ? { 'Content-Type': 'application/json' } : {}), ...headers?.() },
        body: body === undefined ? undefined : form ? body : JSON.stringify(body),
      });
    } catch (e) {
      throw new ApiError((e as Error).name === 'TimeoutError' ? 'O servidor demorou para responder. Tente de novo.' : HTTP[0]!, 0);
    }
    const text = await res.text();
    let data: unknown = text;
    try { data = text ? JSON.parse(text) : undefined; } catch { /* resposta sem JSON */ }
    if (!res.ok) {
      if (res.status === 401) onUnauthorized?.();
      throw new ApiError(HTTP[res.status] ?? (res.status >= 500 ? 'O servidor falhou. Tente de novo em instantes.' : 'Não foi possível concluir.'), res.status, data);
    }
    return data as T;
  }
  return {
    get: <T,>(path: string, query?: Record<string, string | number | boolean | undefined>) => request<T>('GET', path, undefined, query),
    post: <T,>(path: string, body?: unknown) => request<T>('POST', path, body), put: <T,>(path: string, body?: unknown) => request<T>('PUT', path, body),
    patch: <T,>(path: string, body?: unknown) => request<T>('PATCH', path, body), delete: <T,>(path: string) => request<T>('DELETE', path),
  };
}
