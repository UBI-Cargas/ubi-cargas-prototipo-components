import { ArrowDown, ArrowUp, ArrowUpDown, Download, FileText, Send } from 'lucide-react';
import { useId, useState, type CSSProperties, type ReactNode } from 'react';
import { formatNumber, formatPercent, initials } from '../format';
import { cx, useLink, type Tone } from '../util';
import { Button } from './forms';
import { Skeleton, StateBox } from './feedback';

export interface BadgeProps {
  /** Significado da cor. O texto precisa bastar sozinho. */
  tone?: Tone;
  /** Ícone antes do texto. */
  icon?: ReactNode;
  children: ReactNode;
}

export function Badge({ tone = 'neutral', icon, children }: BadgeProps) {
  return <span className={cx('uc-badge', `uc-tone--${tone}`)}>{icon}{children}</span>;
}

export interface AvatarProps {
  /** Nome da pessoa ou empresa. Gera as iniciais. */
  name: string;
  /** Foto. Sem ela, mostra as iniciais. */
  src?: string;
  /** Segunda linha, como cargo ou empresa. */
  detail?: ReactNode;
  /** Mostra só a imagem, sem o nome ao lado. */
  imageOnly?: boolean;
  /** Cor do quadro das iniciais. */
  tone?: 'solid' | 'soft';
}

export function Avatar({ name, src, detail, imageOnly, tone = 'solid' }: AvatarProps) {
  const [broken, setBroken] = useState(false);
  return (
    <span className={cx('uc-avatar', `uc-avatar--${tone}`)}>
      {src && !broken ? <img src={src} alt={imageOnly ? name : ''} onError={() => setBroken(true)} /> : <i role={imageOnly ? 'img' : undefined} aria-label={imageOnly ? name : undefined} aria-hidden={imageOnly ? undefined : true}>{initials(name)}</i>}
      {!imageOnly && <span><b>{name}</b>{detail && <small>{detail}</small>}</span>}
    </span>
  );
}

export interface Column<T> {
  key: string;
  header: string;
  /** Conteúdo da célula. Sem ela, usa `row[key]`. */
  render?: (row: T) => ReactNode;
  /** Valor para ordenar. Liga a ordenação da coluna. */
  sortValue?: (row: T) => string | number;
  align?: 'left' | 'right';
  /** Não quebra a linha: códigos, datas e valores. */
  nowrap?: boolean;
}

export interface DataTableProps<T> {
  /** Nome da tabela para leitores de tela. */
  caption: string;
  /** Colunas `{ key, header, render, sortValue, align, nowrap }`. */
  columns: readonly Column<T>[];
  /** Linhas. */
  rows: readonly T[];
  /** Identificador único da linha. */
  rowKey: (row: T) => string;
  /** Linhas marcadas. Liga as caixas de seleção. */
  selected?: string[];
  /** Recebe as linhas marcadas. */
  onSelectedChange?: (keys: string[]) => void;
  /** Mostra linhas de espera. */
  loading?: boolean;
  /** Conteúdo quando não há linhas. */
  empty?: ReactNode;
}

export function DataTable<T>({ caption, columns, rows, rowKey, selected, onSelectedChange, loading, empty }: DataTableProps<T>) {
  const [sort, setSort] = useState<{ key: string; asc: boolean } | null>(null);
  const by = columns.find((c) => c.key === sort?.key)?.sortValue;
  const sorted = by ? [...rows].sort((a, b) => {
    const x = by(a), y = by(b);
    return (typeof x === 'string' ? x.localeCompare(String(y), 'pt-BR', { numeric: true }) : x - Number(y)) * (sort?.asc ? 1 : -1);
  }) : rows;
  const keys = rows.map(rowKey);
  const marked = selected?.filter((k) => keys.includes(k)).length ?? 0;
  if (loading) return <Skeleton lines={5} />;
  if (!rows.length) return <>{empty ?? <StateBox title="Nenhum registro">Ajuste os filtros para ver mais resultados.</StateBox>}</>;
  return (
    <div className="uc-table" tabIndex={0} role="region" aria-label={caption}>
      <table>
        <caption className="uc-sr">{caption}</caption>
        <thead><tr>
          {selected && <th className="uc-cell-check"><input type="checkbox" aria-label="Selecionar todos" checked={marked === keys.length} ref={(el) => { if (el) el.indeterminate = marked > 0 && marked < keys.length; }} onChange={(e) => onSelectedChange?.(e.target.checked ? keys : [])} /></th>}
          {columns.map((c) => {
            const on = sort?.key === c.key;
            return <th key={c.key} scope="col" data-align={c.align} aria-sort={on ? (sort.asc ? 'ascending' : 'descending') : undefined}>
              {c.sortValue ? <button type="button" onClick={() => setSort({ key: c.key, asc: on ? !sort.asc : true })}>{c.header}{on ? (sort.asc ? <ArrowUp aria-hidden /> : <ArrowDown aria-hidden />) : <ArrowUpDown aria-hidden />}</button> : c.header}</th>;
          })}
        </tr></thead>
        <tbody>{sorted.map((r) => {
          const k = rowKey(r);
          const on = selected?.includes(k);
          return <tr key={k} data-selected={on || undefined}>
            {selected && <td className="uc-cell-check"><input type="checkbox" aria-label={`Selecionar ${k}`} checked={on} onChange={(e) => onSelectedChange?.(e.target.checked ? [...selected, k] : selected.filter((x) => x !== k))} /></td>}
            {columns.map((c) => <td key={c.key} data-label={c.header} data-align={c.align} data-nowrap={c.nowrap || undefined}>{c.render ? c.render(r) : String((r as Record<string, unknown>)[c.key] ?? '')}</td>)}
          </tr>;
        })}</tbody>
      </table>
    </div>
  );
}

export interface KpiCardProps {
  /** O que é medido. */
  label: string;
  /** Número já formatado. */
  value: ReactNode;
  /** Contexto: período, meta ou comparação. */
  detail?: ReactNode;
  /** Ícone ou etiqueta no canto. */
  aside?: ReactNode;
  /** Indicador mais importante da tela. Só um por grupo. */
  hero?: boolean;
}

export function KpiCard({ label, value, detail, aside, hero }: KpiCardProps) {
  return <div className={cx('uc-kpi', hero && 'uc-kpi--hero')}><p>{label}{aside}</p><strong>{value}</strong>{detail && <small>{detail}</small>}</div>;
}

/** Grade responsiva para indicadores. */
export const KpiGrid = ({ children }: { children: ReactNode }) => <div className="uc-kpis">{children}</div>;

export interface FunnelProps {
  /** Etapas em ordem `{ label, value }`. */
  steps: readonly { label: string; value: number }[];
}

export function Funnel({ steps }: FunnelProps) {
  return (
    <ol className="uc-funnel">{steps.map((s, i) => {
      const prev = steps[i - 1]?.value;
      return <li key={s.label}><span>{s.label}</span><strong>{formatNumber(s.value)}</strong><small>{prev ? `${formatPercent((s.value / prev) * 100)} da etapa anterior` : 'Início'}</small></li>;
    })}</ol>
  );
}

export interface StatusListProps {
  /** Itens `{ id, title, description, badge, action }`. */
  items: readonly { id: string; title: ReactNode; description?: ReactNode; badge?: ReactNode; action?: ReactNode }[];
}

export function StatusList({ items }: StatusListProps) {
  return <ul className="uc-statuslist">{items.map((i) => <li key={i.id}><div><p><b>{i.title}</b>{i.badge}</p>{i.description && <small>{i.description}</small>}</div>{i.action}</li>)}</ul>;
}

export interface TimelineProps {
  /** Eventos em ordem `{ id, title, time, description, state }`. */
  items: readonly { id: string; title: ReactNode; time?: ReactNode; description?: ReactNode; state?: 'done' | 'current' | 'pending' }[];
}

export function Timeline({ items }: TimelineProps) {
  return <ol className="uc-timeline">{items.map((i) => <li key={i.id} className={`is-${i.state ?? 'done'}`} aria-current={i.state === 'current' ? 'step' : undefined}><p><b>{i.title}</b>{i.time && <time>{i.time}</time>}</p>{i.description && <small>{i.description}</small>}</li>)}</ol>;
}

export interface DownloadListProps {
  /** Arquivos `{ name, href, detail }`. */
  items: readonly { name: string; href: string; detail?: string }[];
}

export function DownloadList({ items }: DownloadListProps) {
  const Link = useLink();
  return <ul className="uc-linklist">{items.map((i) => <li key={i.href}><Link href={i.href} download><FileText aria-hidden /><span>{i.name}{i.detail && <small>{i.detail}</small>}</span><Download aria-hidden /></Link></li>)}</ul>;
}

const tint = (n: number) => ({ '--c': `var(--chart-${(n % 4) + 1})` }) as CSSProperties;
const Legend = ({ names }: { names: readonly string[] }) => <ul className="uc-legend">{names.map((n, i) => <li key={n} style={tint(i)}>{n}</li>)}</ul>;

export interface ColumnChartProps {
  /** Título lido por leitores de tela. */
  label: string;
  /** Nomes das séries, na ordem dos valores. */
  series: readonly string[];
  /** Colunas `{ label, values }`. Várias séries são empilhadas. */
  data: readonly { label: string; values: readonly number[] }[];
  /** Coluna em destaque quando há uma série. O padrão é a última. */
  highlight?: number;
  /** Formata os números. */
  format?: (v: number) => string;
}

export function ColumnChart({ label, series, data, highlight = data.length - 1, format = (v) => formatNumber(v) }: ColumnChartProps) {
  const sum = (v: readonly number[]) => v.reduce((a, b) => a + b, 0);
  const max = Math.max(1, ...data.map((d) => sum(d.values)));
  const one = series.length === 1;
  return (
    <figure className="uc-chart">
      <table className="uc-columns" aria-label={label}>
        <thead className="uc-sr"><tr><th scope="col">Período</th>{series.map((s) => <th key={s} scope="col">{s}</th>)}</tr></thead>
        <tbody>{data.map((d, i) => (
          <tr key={d.label} className={one && i !== highlight ? 'is-rest' : undefined}>
            <th scope="row">{d.label}</th>
            {d.values.map((v, s) => <td key={s} style={{ ...tint(s), height: `calc((100% - 48px) * ${v / max})` }}><span className={one ? undefined : 'uc-sr'}>{format(v)}</span></td>)}
            {!one && <td className="uc-columns-total" aria-hidden>{format(sum(d.values))}</td>}
          </tr>
        ))}</tbody>
      </table>
      {!one && <Legend names={series} />}
    </figure>
  );
}

export interface RankingChartProps {
  /** Título lido por leitores de tela. */
  label: string;
  /** Itens `{ label, value }`. São ordenados do maior para o menor. */
  data: readonly { label: string; value: number }[];
  /** Quantos mostrar. */
  limit?: number;
  /** Formata os números. */
  format?: (v: number) => string;
}

export function RankingChart({ label, data, limit = 8, format = (v) => formatNumber(v) }: RankingChartProps) {
  const top = [...data].sort((a, b) => b.value - a.value).slice(0, limit);
  const max = Math.max(1, top[0]?.value ?? 1);
  return <ol className="uc-ranking" aria-label={label}>{top.map((d) => <li key={d.label}><span>{d.label}</span><i aria-hidden><b style={{ width: `${(d.value / max) * 100}%` }} /></i><strong>{format(d.value)}</strong></li>)}</ol>;
}

export interface ProportionBarProps {
  /** Título lido por leitores de tela. */
  label: string;
  /** Partes `{ label, value }`. De 2 a 4. */
  parts: readonly { label: string; value: number }[];
}

export function ProportionBar({ label, parts }: ProportionBarProps) {
  const total = parts.reduce((a, p) => a + p.value, 0) || 1;
  const pct = (v: number) => formatPercent((v / total) * 100);
  return (
    <figure className="uc-chart">
      <div className="uc-proportion" role="img" aria-label={`${label}: ${parts.map((p) => `${p.label} ${pct(p.value)}`).join(', ')}`}>{parts.map((p, i) => <i key={p.label} style={{ ...tint(i), flexGrow: p.value }} />)}</div>
      <ul className="uc-legend" aria-hidden>{parts.map((p, i) => <li key={p.label} style={tint(i)}>{p.label} <b>{pct(p.value)}</b></li>)}</ul>
    </figure>
  );
}

export interface LineChartProps {
  /** Título lido por leitores de tela. */
  label: string;
  /** Pontos em ordem `{ label, value }`. */
  data: readonly { label: string; value: number }[];
  /** Formata os números. */
  format?: (v: number) => string;
}

export function LineChart({ label, data, format = (v) => formatNumber(v) }: LineChartProps) {
  const [at, setAt] = useState(data.length - 1);
  const vals = data.map((d) => d.value);
  const max = Math.max(1, ...vals) * 1.08;
  const x = (i: number) => (data.length > 1 ? (i / (data.length - 1)) * 100 : 50);
  const y = (v: number) => 100 - (v / max) * 100;
  const line = data.map((d, i) => `${x(i)},${y(d.value)}`).join(' ');
  const cur = data[at];
  return (
    <figure className="uc-chart uc-line">
      {cur && <p><strong>{format(cur.value)}</strong> {cur.label}</p>}
      <div aria-hidden onPointerLeave={() => setAt(data.length - 1)} onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setAt(Math.max(0, Math.min(data.length - 1, Math.round(((e.clientX - r.left) / r.width) * (data.length - 1)))));
      }}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none"><polygon points={`0,100 ${line} 100,100`} /><polyline points={line} vectorEffect="non-scaling-stroke" /></svg>
        {cur && <i style={{ left: `${x(at)}%`, top: `${y(cur.value)}%` }} />}
      </div>
      <figcaption aria-hidden><span>{data[0]?.label}</span><span>{data.at(-1)?.label}</span></figcaption>
      <table className="uc-sr"><caption>{label}</caption><tbody>{data.map((d) => <tr key={d.label}><th scope="row">{d.label}</th><td>{format(d.value)}</td></tr>)}</tbody></table>
    </figure>
  );
}

export interface ChatMessage {
  id: string;
  /** Recebida, enviada por pessoa, enviada pela IA ou aviso do sistema. */
  from: 'in' | 'out' | 'ai' | 'system';
  text: ReactNode;
  author?: string;
  time?: string;
  /** Situação do envio. */
  status?: 'enviada' | 'entregue' | 'lida' | 'falhou';
}

export interface ChatThreadProps {
  /** Mensagens em ordem `{ id, from, text, author, time, status }`. */
  messages: readonly ChatMessage[];
  /** Nome da conversa para leitores de tela. */
  label: string;
}

export function ChatThread({ messages, label }: ChatThreadProps) {
  return (
    <div className="uc-chat" role="log" aria-label={label} tabIndex={0}>{messages.map((m) => m.from === 'system' ? <p key={m.id} className="uc-chat-system">{m.text}</p> : (
      <div key={m.id} className={cx('uc-bubble', `uc-bubble--${m.from}`)}>
        {(m.author || m.from === 'ai') && <b>{m.author ?? 'Assistente IA'}</b>}
        <div>{m.text}</div>
        {(m.time || m.status) && <small className={m.status === 'falhou' ? 'is-failed' : undefined}>{[m.time, m.status].filter(Boolean).join(' · ')}</small>}
      </div>
    ))}</div>
  );
}

export interface ChatComposerProps {
  /** Envia o texto. */
  onSend: (text: string) => void;
  /** Respostas sugeridas pela IA. Preenchem o campo e a pessoa revisa. */
  suggestions?: readonly string[];
  disabled?: boolean;
}

export function ChatComposer({ onSend, suggestions = [], disabled }: ChatComposerProps) {
  const [text, setText] = useState('');
  const id = useId();
  return (
    <form className="uc-composer" onSubmit={(e) => { e.preventDefault(); const t = text.trim(); if (t) { onSend(t); setText(''); } }}>
      {suggestions.length > 0 && <div role="group" aria-label="Sugestões da IA">{suggestions.map((s) => <button key={s} type="button" disabled={disabled} onClick={() => { setText(s); document.getElementById(id)?.focus(); }}>{s}</button>)}</div>}
      <div><textarea id={id} rows={1} className="uc-control uc-textarea" aria-label="Mensagem" placeholder="Escreva uma mensagem" value={text} disabled={disabled} onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); e.currentTarget.form?.requestSubmit(); } }} />
        <Button type="submit" variant="whatsapp" disabled={disabled || !text.trim()} iconLeft={<Send aria-hidden />}>Enviar</Button></div>
    </form>
  );
}
