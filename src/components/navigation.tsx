import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { formatNumber, normalizeText } from '../format';
import { cx, useDismiss, useLink } from '../util';
import { Button, Select, type ButtonProps } from './forms';
import { Modal } from './feedback';

export interface DropdownMenuProps {
  /** Conteúdo do botão que abre o menu. */
  trigger: ReactNode;
  /** Ações `{ label, icon, onSelect, danger }`. `'separator'` cria uma divisória. */
  items: readonly ({ label: string; icon?: ReactNode; onSelect: () => void; danger?: boolean; disabled?: boolean } | 'separator')[];
  /** Propriedades do botão, como `variant` e `aria-label`. */
  buttonProps?: ButtonProps;
}

export function DropdownMenu({ trigger, items, buttonProps }: DropdownMenuProps) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const btn = () => box.current?.querySelector<HTMLElement>('[aria-haspopup]');
  const close = (refocus = true) => { setOpen(false); if (refocus) btn()?.focus(); };
  useDismiss(box, open, () => close(!!box.current?.contains(document.activeElement)));
  const entries = () => [...(box.current?.querySelectorAll<HTMLElement>('[role=menuitem]:not(:disabled)') ?? [])];
  const pop = useRef<HTMLDivElement>(null);
  // Abre para o lado que tem espaço na janela.
  useLayoutEffect(() => {
    const b = btn()?.getBoundingClientRect();
    const p = pop.current;
    if (!open || !b || !p) return;
    p.classList.toggle('is-end', b.left + p.offsetWidth > window.innerWidth - 8);
    p.classList.toggle('is-up', b.bottom + p.offsetHeight > window.innerHeight - 8 && b.top > p.offsetHeight);
    entries()[0]?.focus();
  }, [open]);
  return (
    <div ref={box} className="uc-menu" onKeyDown={(e) => {
      if (!open) { if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); } return; }
      const l = entries();
      const at = l.indexOf(document.activeElement as HTMLElement);
      const to = { ArrowDown: (at + 1) % l.length, ArrowUp: (at - 1 + l.length) % l.length, Home: 0, End: l.length - 1 }[e.key];
      if (to !== undefined) { e.preventDefault(); l[to]?.focus(); }
      if (e.key === 'Tab') setOpen(false);
    }}>
      <Button variant="outline" {...buttonProps} aria-haspopup="menu" aria-expanded={open} aria-controls={open ? id : undefined} onClick={() => setOpen(!open)}>{trigger}</Button>
      {open && <div ref={pop} id={id} role="menu" className="uc-pop">
        {items.map((i, n) => i === 'separator' ? <hr key={n} /> : (
          <button key={n} type="button" role="menuitem" tabIndex={-1} disabled={i.disabled} className={cx('uc-option', i.danger && 'is-danger')} onClick={() => { close(); i.onSelect(); }}>{i.icon}{i.label}</button>
        ))}
      </div>}
    </div>
  );
}

export interface PaginationProps {
  /** Página atual, começando em 1. */
  page: number;
  /** Itens por página. */
  pageSize: number;
  /** Total de itens. */
  total: number;
  /** Recebe a nova página. */
  onPageChange: (page: number) => void;
  /** Opções de itens por página. */
  pageSizes?: readonly number[];
  /** Recebe o novo tamanho. Volte para a página 1. */
  onPageSizeChange?: (size: number) => void;
}

/** Páginas visíveis, com `0` no lugar das reticências. */
export function pageWindow(page: number, pages: number): number[] {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const from = Math.max(2, Math.min(page - 1, pages - 4));
  const to = Math.min(pages - 1, Math.max(page + 1, 5));
  const mid = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  return [1, ...(from > 2 ? [0] : []), ...mid, ...(to < pages - 1 ? [0] : []), pages];
}

export function Pagination({ page, pageSize, total, onPageChange, pageSizes, onPageSizeChange }: PaginationProps) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  return (
    <div className="uc-pagination">
      <p>{total ? `${formatNumber((page - 1) * pageSize + 1)} a ${formatNumber(Math.min(page * pageSize, total))} de ${formatNumber(total)}` : 'Nenhum resultado'}</p>
      {pageSizes && onPageSizeChange && <Select label="Itens por página" hideLabel value={String(pageSize)} options={pageSizes.map((s) => ({ value: String(s), label: `${s} por página` }))} onChange={(e) => onPageSizeChange(Number(e.target.value))} />}
      <nav aria-label="Paginação">
        <Button variant="outline" size="sm" iconOnly aria-label="Página anterior" disabled={page <= 1} onClick={() => onPageChange(page - 1)}><ChevronLeft aria-hidden /></Button>
        {pageWindow(page, pages).map((p, i) => p ? <Button key={i} size="sm" variant={p === page ? 'primary' : 'ghost'} aria-label={`Página ${p}`} aria-current={p === page ? 'page' : undefined} onClick={() => onPageChange(p)}>{p}</Button> : <span key={i} aria-hidden>…</span>)}
        <Button variant="outline" size="sm" iconOnly aria-label="Próxima página" disabled={page >= pages} onClick={() => onPageChange(page + 1)}><ChevronRight aria-hidden /></Button>
      </nav>
    </div>
  );
}

export interface SortControlProps {
  /** Critérios `{ value, label }`. */
  options: readonly { value: string; label: string }[];
  /** Critério ativo. */
  value: string;
  /** Do menor para o maior. */
  ascending: boolean;
  /** Recebe o critério e a direção. */
  onChange: (value: string, ascending: boolean) => void;
}

export function SortControl({ options, value, ascending, onChange }: SortControlProps) {
  return (
    <div className="uc-sort"><Select label="Ordenar por" hideLabel options={options} value={value} onChange={(e) => onChange(e.target.value, ascending)} />
      <Button variant="outline" iconOnly aria-label={ascending ? 'Ordem crescente. Inverter' : 'Ordem decrescente. Inverter'} onClick={() => onChange(value, !ascending)}>{ascending ? <ArrowUp aria-hidden /> : <ArrowDown aria-hidden />}</Button></div>
  );
}

export interface LinkListProps {
  /** Links `{ label, href, description, icon }`. */
  items: readonly { label: string; href: string; description?: string; icon?: ReactNode }[];
}

export function LinkList({ items }: LinkListProps) {
  const Link = useLink();
  return <ul className="uc-linklist">{items.map((i) => <li key={i.href}><Link href={i.href}>{i.icon}<span>{i.label}{i.description && <small>{i.description}</small>}</span><ChevronRight aria-hidden /></Link></li>)}</ul>;
}

export interface CommandSearchProps {
  /** Controla a abertura. */
  open: boolean;
  /** Fecha a busca. */
  onClose: () => void;
  /** Itens pesquisáveis `{ id, label, group, keywords }`. */
  items: readonly { id: string; label: string; group?: string; description?: string; keywords?: string }[];
  /** Recebe o `id` escolhido. */
  onSelect: (id: string) => void;
  /** Texto do campo. */
  placeholder?: string;
}

/** Abre a busca com Ctrl+K (ou Cmd+K). */
export function useCommandShortcut(onOpen: () => void) {
  const cb = useRef(onOpen);
  useEffect(() => { cb.current = onOpen; });
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); cb.current(); } };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, []);
}

function CommandList({ items, onSelect, onClose, placeholder }: Omit<CommandSearchProps, 'open'>) {
  const id = useId();
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const q = normalizeText(query);
  const found = items.filter((i) => normalizeText(`${i.label} ${i.group ?? ''} ${i.description ?? ''} ${i.keywords ?? ''}`).includes(q))
    .sort((a, b) => Number(normalizeText(b.label).startsWith(q)) - Number(normalizeText(a.label).startsWith(q))).slice(0, 12);
  const pick = (i: number) => { const f = found[i]; if (f) { onClose(); onSelect(f.id); } };
  return (
    <>
      <div className="uc-control uc-search"><Search aria-hidden />
        <input data-autofocus role="combobox" aria-label={placeholder} placeholder={placeholder} aria-expanded aria-controls={id} aria-activedescendant={found[active] ? `${id}-${active}` : undefined} value={query}
          onChange={(e) => { setQuery(e.target.value); setActive(0); }}
          onKeyDown={(e) => {
            const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
            if (step && found.length) { e.preventDefault(); setActive((active + step + found.length) % found.length); }
            if (e.key === 'Enter') { e.preventDefault(); pick(active); }
          }} /></div>
      <ul id={id} role="listbox" aria-label="Resultados">{found.map((f, i) => (
        <li key={f.id} id={`${id}-${i}`} role="option" aria-selected={i === active} className={cx('uc-option', i === active && 'is-active')} onPointerMove={() => setActive(i)} onClick={() => pick(i)}
          ref={i === active ? (el) => { el?.scrollIntoView?.({ block: 'nearest' }); } : undefined}><span>{f.label}{f.description && <small>{f.description}</small>}</span>{f.group && <em>{f.group}</em>}</li>
      ))}</ul>
      {!found.length && <p role="status">Nada encontrado para “{query}”</p>}
    </>
  );
}

export function CommandSearch({ open, onClose, items, onSelect, placeholder = 'Buscar' }: CommandSearchProps) {
  return <Modal open={open} onClose={onClose} title={placeholder}><div className="uc-command"><CommandList {...{ items, onSelect, onClose, placeholder }} /></div></Modal>;
}

export interface OnThisPageProps {
  /** Seções `{ id, label }`. O `id` é o do elemento na página. */
  items: readonly { id: string; label: string }[];
}

export function OnThisPage({ items }: OnThisPageProps) {
  const [active, setActive] = useState(items[0]?.id);
  const key = items.map((i) => i.id).join();
  useEffect(() => {
    const scroll = () => {
      const ids = key.split(',');
      const end = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && window.scrollY > 0;
      setActive(end ? ids.at(-1) : ids.filter((i) => (document.getElementById(i)?.getBoundingClientRect().top ?? Infinity) < 140).at(-1) ?? ids[0]);
    };
    scroll();
    window.addEventListener('scroll', scroll, { passive: true });
    return () => window.removeEventListener('scroll', scroll);
  }, [key]);
  return (
    <nav className="uc-toc" aria-label="Nesta página"><p>Nesta página</p><ul>{items.map((i) => (
      <li key={i.id}><button type="button" aria-current={active === i.id ? 'location' : undefined} onClick={() => document.getElementById(i.id)?.scrollIntoView({ block: 'start' })}>{i.label}</button></li>
    ))}</ul></nav>
  );
}
