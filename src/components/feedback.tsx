import { AlertTriangle, CircleCheck, CircleX, Info, LoaderCircle, RefreshCw, Sparkles, WifiOff, X } from 'lucide-react';
import { cloneElement, createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { cx } from '../util';
import { Button, Toggle } from './forms';

type AlertTone = 'info' | 'success' | 'warning' | 'danger' | 'ai';
const ICONS = { info: Info, success: CircleCheck, warning: AlertTriangle, danger: CircleX, ai: Sparkles };

export interface AlertProps {
  /** Significado: informação, sucesso, atenção, erro ou conteúdo de IA. */
  tone?: AlertTone;
  /** Resumo em uma linha. */
  title?: ReactNode;
  /** Explicação. */
  children?: ReactNode;
  /** Botão ou link para resolver. */
  action?: ReactNode;
  /** Mostra o X e avisa ao fechar. */
  onClose?: () => void;
}

export function Alert({ tone = 'info', title, children, action, onClose }: AlertProps) {
  const Icon = ICONS[tone];
  return (
    <div className={cx('uc-alert', `uc-tone--${tone}`)} role={tone === 'danger' ? 'alert' : 'status'}>
      <Icon aria-hidden />
      <div>{title && <strong>{title}</strong>}{children && <div>{children}</div>}</div>
      {action}
      {onClose && <button type="button" className="uc-x" aria-label="Fechar aviso" onClick={onClose}><X aria-hidden /></button>}
    </div>
  );
}

export interface ToastOptions {
  /** Significado do aviso. */
  tone?: AlertTone;
  /** Tempo na tela em ms. Erros ficam até serem fechados. */
  duration?: number;
  /** Ação curta, como Desfazer. */
  action?: { label: string; onClick: () => void };
}
type ToastFn = (message: string, options?: ToastOptions) => void;
interface ToastItem extends ToastOptions { id: number; message: string }
const ToastContext = createContext<ToastFn | null>(null);

function ToastView({ item, onClose }: { item: ToastItem; onClose: (id: number) => void }) {
  const [hold, setHold] = useState(false);
  const { id, tone = 'success', duration = tone === 'danger' ? 0 : 5000 } = item;
  useEffect(() => {
    if (!duration || hold) return;
    const t = setTimeout(() => onClose(id), duration);
    return () => clearTimeout(t);
  }, [duration, hold, id, onClose]);
  const Icon = ICONS[tone];
  return (
    <div className={cx('uc-toast', `uc-toast--${tone}`)} role={tone === 'danger' ? 'alert' : 'status'} onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <Icon aria-hidden /><span>{item.message}</span>
      {item.action && <button type="button" className="uc-toast-action" onClick={() => { item.action?.onClick(); onClose(id); }}>{item.action.label}</button>}
      <button type="button" className="uc-x" aria-label="Fechar aviso" onClick={() => onClose(id)}><X aria-hidden /></button>
    </div>
  );
}

/** Coloque uma vez na raiz do app. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const next = useRef(0);
  const toast = useCallback<ToastFn>((message, options) => setItems((l) => [...l.slice(-3), { ...options, message, id: next.current++ }]), []);
  const close = useCallback((id: number) => setItems((l) => l.filter((i) => i.id !== id)), []);
  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="uc-toasts" role="region" aria-label="Avisos" aria-live="polite">{items.map((i) => <ToastView key={i.id} item={i} onClose={close} />)}</div>
    </ToastContext.Provider>
  );
}

/** `const toast = useToast(); toast('Frete publicado')` */
export function useToast(): ToastFn {
  const t = useContext(ToastContext);
  if (!t) throw new Error('useToast precisa estar dentro de <ToastProvider>.');
  return t;
}

export interface ModalProps {
  /** Controla a abertura. */
  open: boolean;
  /** Chamado por X, Esc e clique no fundo. */
  onClose: () => void;
  /** Título da janela. */
  title: ReactNode;
  /** Frase de apoio abaixo do título. */
  description?: ReactNode;
  /** Conteúdo com rolagem própria. Marque com `data-autofocus` o campo que recebe o foco. */
  children?: ReactNode;
  /** Ações. A principal fica à direita. */
  footer?: ReactNode;
  /** `modal` no centro, `drawer` na lateral, `sheet` no rodapé (app). */
  variant?: 'modal' | 'drawer' | 'sheet';
  /** Largura máxima do modal. */
  size?: 'sm' | 'md' | 'lg';
}

export function Modal({ open, onClose, title, description, children, footer, variant = 'modal', size = 'md' }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      d.showModal();
      d.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    }
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className={cx('uc-modal', `uc-modal--${variant}`, `uc-modal--${size}`)} aria-labelledby={id} aria-describedby={description ? `${id}-d` : undefined}
      onCancel={(e) => { if (e.target === ref.current) { e.preventDefault(); onClose(); } }}
      onPointerDown={(e) => { if (e.target === ref.current) onClose(); }}>
      {open && (
        <div className="uc-modal-box">
          <div className="uc-modal-head"><div><h2 id={id}>{title}</h2>{description && <p id={`${id}-d`}>{description}</p>}</div>
            <button type="button" className="uc-x" aria-label="Fechar" onClick={onClose}><X aria-hidden /></button></div>
          {children && <div className="uc-modal-body" tabIndex={0} role="group" aria-labelledby={id}>{children}</div>}
          {footer && <div className="uc-modal-foot">{footer}</div>}
        </div>
      )}
    </dialog>
  );
}

export interface ConfirmDialogProps {
  /** Controla a abertura. */
  open: boolean;
  /** Pergunta com o nome do item: "Encerrar o frete UBI-4829?". */
  title: string;
  /** Consequência da ação. */
  children?: ReactNode;
  /** Verbo da ação, igual ao do botão que abriu. */
  confirmLabel: string;
  /** Ação destrutiva: botão vermelho. */
  danger?: boolean;
  /** Mostra o giro enquanto processa. */
  loading?: boolean;
  /** Confirma. */
  onConfirm: () => void;
  /** Desiste. */
  onClose: () => void;
}

export function ConfirmDialog({ open, title, children, confirmLabel, danger, loading, onConfirm, onClose }: ConfirmDialogProps) {
  return (
    <Modal open={open} onClose={onClose} title={title} size="sm"
      footer={<><Button variant="outline" onClick={onClose}>Voltar</Button><Button variant={danger ? 'danger' : 'primary'} loading={loading} onClick={onConfirm}>{confirmLabel}</Button></>}>
      {children}
    </Modal>
  );
}

export interface TooltipProps {
  /** Texto curto. Nada essencial, porque no toque ele não aparece. */
  content: string;
  /** Um único elemento focável. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
}

export function Tooltip({ content, children }: TooltipProps) {
  const id = useId();
  const [off, setOff] = useState(false);
  return (
    <span className={cx('uc-tip', off && 'is-off')} onKeyDown={(e) => { if (e.key === 'Escape') setOff(true); }} onPointerEnter={() => setOff(false)} onBlur={() => setOff(false)}>
      {cloneElement(children, { 'aria-describedby': id })}
      <span role="tooltip" id={id}>{content}</span>
    </span>
  );
}

export interface SpinnerProps {
  /** O que está carregando. */
  label?: string;
  /** Ocupa a área toda, centralizado. */
  block?: boolean;
}

export function Spinner({ label = 'Carregando', block }: SpinnerProps) {
  return <span className={cx('uc-spinner', block && 'uc-spinner--block')} role="status"><LoaderCircle className="uc-spin" aria-hidden />{label}</span>;
}

export interface SkeletonProps {
  /** Quantidade de linhas de texto. */
  lines?: number;
  /** Altura fixa em px, para blocos. */
  height?: number;
}

export function Skeleton({ lines = 3, height }: SkeletonProps) {
  return (
    <div className="uc-skeleton" role="status" aria-label="Carregando">
      {height ? <i style={{ height }} /> : Array.from({ length: lines }, (_, i) => <i key={i} style={{ width: i === lines - 1 ? '60%' : '100%' }} />)}
    </div>
  );
}

export interface StateBoxProps {
  /** Situação da área: sem dados, erro, sem internet ou página inexistente. */
  kind?: 'empty' | 'error' | 'offline' | 'not-found';
  /** O que aconteceu. */
  title: string;
  /** O que a pessoa pode fazer. */
  children?: ReactNode;
  /** Botão que resolve. */
  action?: ReactNode;
  /** Ícone ou ilustração, no lugar do padrão. */
  icon?: ReactNode;
}

export function StateBox({ kind = 'empty', title, children, action, icon }: StateBoxProps) {
  const fallback = { empty: null, error: <CircleX aria-hidden />, offline: <WifiOff aria-hidden />, 'not-found': <span className="uc-state-code">404</span> }[kind];
  return (
    <div className={cx('uc-state', `uc-state--${kind}`)} role={kind === 'error' ? 'alert' : undefined}>
      {icon ?? fallback}<strong>{title}</strong>{children && <p>{children}</p>}{action}
    </div>
  );
}

export interface OfflineBarProps {
  /** Hora dos dados exibidos. */
  updatedAt?: string;
  /** Tenta conectar de novo. */
  onRetry?: () => void;
}

export function OfflineBar({ updatedAt, onRetry }: OfflineBarProps) {
  return (
    <div className="uc-offline" role="status"><WifiOff aria-hidden /><span>Sem conexão{updatedAt && `. Dados de ${updatedAt}`}</span>
      {onRetry && <button type="button" onClick={onRetry}><RefreshCw aria-hidden />Tentar de novo</button>}</div>
  );
}

export interface CookieBannerProps {
  /** Endereço da política de privacidade. */
  policyHref: string;
  /** Recebe a escolha. Guarde-a e não carregue scripts opcionais antes disso. */
  onDecide: (choice: { analytics: boolean; marketing: boolean }) => void;
}

export function CookieBanner({ policyHref, onDecide }: CookieBannerProps) {
  const [custom, setCustom] = useState(false);
  const [choice, setChoice] = useState({ analytics: false, marketing: false });
  const title = useId();
  const all = useMemo(() => ({ analytics: true, marketing: true }), []);
  return (
    <section className="uc-cookies" aria-labelledby={title}>
      <h2 id={title}>Cookies no UBI Cargas</h2>
      <p>Usamos cookies necessários para manter sua sessão. Os demais só com sua autorização. <a href={policyHref}>Política de privacidade</a></p>
      {custom && <div>
        <Toggle label="Necessários" description="Sessão e segurança" checked disabled />
        <Toggle label="Medição de uso" checked={choice.analytics} onChange={(analytics) => setChoice({ ...choice, analytics })} />
        <Toggle label="Marketing" checked={choice.marketing} onChange={(marketing) => setChoice({ ...choice, marketing })} />
      </div>}
      <footer>
        {custom ? <Button size="sm" onClick={() => onDecide(choice)}>Salvar escolhas</Button> : <>
          <Button size="sm" variant="outline" onClick={() => onDecide(all)}>Aceitar todos</Button>
          <Button size="sm" variant="outline" onClick={() => onDecide({ analytics: false, marketing: false })}>Recusar opcionais</Button>
          <Button size="sm" variant="ghost" onClick={() => setCustom(true)}>Escolher</Button></>}
      </footer>
    </section>
  );
}
