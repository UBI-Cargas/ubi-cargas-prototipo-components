import { ChevronDown, ChevronRight, GripVertical, MoveRight } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '../util';
import { DropdownMenu } from './navigation';

export interface SortableListProps {
  /** Nome da lista para leitores de tela. */
  label: string;
  /** Itens `{ id, label, content }`, na ordem atual. `label` é o nome falado; `content` é o que aparece. */
  items: readonly { id: string; label: string; content?: ReactNode }[];
  /** Recebe os `id` na nova ordem. */
  onReorder: (ids: string[]) => void;
}

export function SortableList({ label, items, onReorder }: SortableListProps) {
  const list = useRef<HTMLOListElement>(null);
  const [drag, setDrag] = useState<string | null>(null);
  const [said, setSaid] = useState('');
  const ids = items.map((i) => i.id);
  const move = (id: string, to: number) => {
    const from = ids.indexOf(id);
    const n = Math.max(0, Math.min(ids.length - 1, to));
    if (from === n) return;
    const next = ids.filter((i) => i !== id);
    next.splice(n, 0, id);
    onReorder(next);
    setSaid(`${items[from]?.label}, posição ${n + 1} de ${ids.length}`);
  };
  // Escuta a janela, e não o botão: quando a lista se reorganiza, o navegador solta o botão no meio do gesto.
  const latest = useRef(move);
  useEffect(() => { latest.current = move; });
  useEffect(() => {
    if (!drag) return;
    const onMove = (e: PointerEvent) => {
      const rows = [...(list.current?.children ?? [])].map((c) => c.getBoundingClientRect());
      const over = rows.findIndex((r) => e.clientY < r.bottom);
      latest.current(drag, over < 0 ? rows.length - 1 : over);
    };
    const end = () => setDrag(null);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    return () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', end); window.removeEventListener('pointercancel', end); };
  }, [drag]);
  return (
    <>
      <ol ref={list} className="uc-sortable" aria-label={label}>{items.map((i, n) => (
        <li key={i.id} className={drag === i.id ? 'is-dragging' : undefined}>
          <button type="button" aria-label={`Mover ${i.label}. Use as setas para cima e para baixo`}
            onKeyDown={(e) => { const d = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (d) { e.preventDefault(); move(i.id, n + d); } }}
            onPointerDown={() => setDrag(i.id)}><GripVertical aria-hidden /></button>
          <span className="uc-num">{n + 1}</span><div>{i.content ?? i.label}</div>
        </li>
      ))}</ol>
      <p className="uc-sr" role="status">{said}</p>
    </>
  );
}

export interface KanbanBoardProps {
  /** Nome do quadro para leitores de tela. */
  label: string;
  /** Colunas `{ id, title, items }`. Cada item tem `{ id, label, content }`. */
  columns: readonly { id: string; title: string; items: readonly { id: string; label: string; content?: ReactNode }[] }[];
  /** Recebe o item movido e a coluna de destino. */
  onMove: (itemId: string, columnId: string) => void;
}

export function KanbanBoard({ label, columns, onMove }: KanbanBoardProps) {
  const [over, setOver] = useState<string | null>(null);
  const [said, setSaid] = useState('');
  const move = (item: string, col: string) => {
    const from = columns.find((c) => c.items.some((i) => i.id === item));
    if (!from || from.id === col) return;
    onMove(item, col);
    setSaid(`${from.items.find((i) => i.id === item)?.label} foi para ${columns.find((c) => c.id === col)?.title}`);
  };
  return (
    <div className="uc-kanban" role="group" aria-label={label}>{columns.map((c) => (
      <section key={c.id} aria-label={c.title} className={over === c.id ? 'is-over' : undefined} onDragOver={(e) => { e.preventDefault(); setOver(c.id); }} onDragLeave={() => setOver(null)}
        onDrop={(e) => { e.preventDefault(); setOver(null); move(e.dataTransfer.getData('text/plain'), c.id); }}>
        <p><b>{c.title}</b><span className="uc-tab-count">{c.items.length}</span></p>
        <ul>{c.items.map((i) => (
          <li key={i.id} draggable onDragStart={(e) => { e.dataTransfer.setData('text/plain', i.id); e.dataTransfer.effectAllowed = 'move'; }}><div>{i.content ?? i.label}</div>
            <DropdownMenu trigger={<MoveRight aria-hidden />} buttonProps={{ variant: 'ghost', size: 'xs', iconOnly: true, 'aria-label': `Mover ${i.label}` }} items={columns.filter((x) => x.id !== c.id).map((x) => ({ label: x.title, onSelect: () => move(i.id, x.id) }))} /></li>
        ))}</ul>
        {!c.items.length && <small>Nenhum item</small>}
      </section>
    ))}<p className="uc-sr" role="status">{said}</p></div>
  );
}

export interface TreeNode {
  id: string;
  label: string;
  icon?: ReactNode;
  /** Informação curta à direita. */
  meta?: string;
  children?: readonly TreeNode[];
}

export interface TreeViewProps {
  /** Nome da árvore para leitores de tela. */
  label: string;
  /** Itens `{ id, label, icon, meta, children }`. */
  nodes: readonly TreeNode[];
  /** Ramos abertos no início. */
  defaultOpen?: string[];
  /** Item escolhido. */
  selected?: string;
  /** Recebe o `id` do item escolhido. */
  onSelect?: (id: string) => void;
}

export function TreeView({ label, nodes, defaultOpen = [], selected, onSelect }: TreeViewProps) {
  const root = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(defaultOpen);
  const [focus, setFocus] = useState(selected ?? nodes[0]?.id);
  const moved = useRef(false);
  useEffect(() => { if (moved.current) { moved.current = false; root.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus(); } }, [focus]);
  const flat: { node: TreeNode; parent?: string }[] = [];
  const walk = (l: readonly TreeNode[], parent?: string) => l.forEach((node) => { flat.push({ node, parent }); if (node.children && open.includes(node.id)) walk(node.children, node.id); });
  walk(nodes);
  const go = (id?: string) => { if (id) { moved.current = true; setFocus(id); } };
  const toggle = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  const render = (l: readonly TreeNode[], level: number): ReactNode => l.map((n) => {
    const kids = !!n.children?.length;
    const isOpen = open.includes(n.id);
    return (
      <li key={n.id} role="treeitem" aria-level={level} aria-expanded={kids ? isOpen : undefined} aria-selected={n.id === selected} tabIndex={n.id === focus ? 0 : -1}
        onClick={(e) => { e.stopPropagation(); setFocus(n.id); if (kids) toggle(n.id); onSelect?.(n.id); }}
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          const at = flat.findIndex((f) => f.node.id === n.id);
          const act: Record<string, () => void> = {
            ArrowDown: () => go(flat[at + 1]?.node.id), ArrowUp: () => go(flat[at - 1]?.node.id), Home: () => go(flat[0]?.node.id), End: () => go(flat.at(-1)?.node.id),
            ArrowRight: () => (kids && !isOpen ? toggle(n.id) : kids ? go(n.children?.[0]?.id) : undefined), ArrowLeft: () => (kids && isOpen ? toggle(n.id) : go(flat[at]?.parent)),
            Enter: () => { if (kids) toggle(n.id); onSelect?.(n.id); },
          };
          act[' '] = act.Enter!;
          const run = act[e.key];
          if (run) { e.preventDefault(); run(); }
        }}>
        <div className={n.id === selected ? 'is-on' : undefined}>{kids ? (isOpen ? <ChevronDown aria-hidden /> : <ChevronRight aria-hidden />) : <i aria-hidden />}{n.icon}<span>{n.label}</span>{n.meta && <small>{n.meta}</small>}</div>
        {kids && isOpen && <ul role="group">{render(n.children!, level + 1)}</ul>}
      </li>
    );
  });
  return <ul ref={root} className="uc-tree" role="tree" aria-label={label}>{render(nodes, 1)}</ul>;
}

export interface OrgNode {
  id: string;
  /** Nome da pessoa ou do setor. */
  name: string;
  /** Cargo ou função. */
  role?: string;
  /** Quem responde a esta pessoa. */
  children?: readonly OrgNode[];
}

export interface OrgChartProps {
  /** Nome do organograma para leitores de tela. */
  label: string;
  /** Topo da estrutura `{ id, name, role, children }`. */
  root: OrgNode;
}

export function OrgChart({ label, root }: OrgChartProps) {
  const render = (n: OrgNode, top?: boolean): ReactNode => <li key={n.id}><div className={cx(top && 'is-top')}><b>{n.name}</b>{n.role && <small>{n.role}</small>}</div>{!!n.children?.length && <ul>{n.children.map((c) => render(c))}</ul>}</li>;
  return <div className="uc-org" role="region" aria-label={label} tabIndex={0}><ul>{render(root, true)}</ul></div>;
}
