import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { formatDate, parseBRDate, parseDate, toISODate } from '../format';
import { cx, useControlled, useDismiss, type Tone } from '../util';
import { Button, ChipGroup, Input } from './forms';

const WEEK = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const WEEK_FULL = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
const addDays = (iso: string, n: number) => { const d = parseDate(iso); return toISODate(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)); };
const addMonths = (iso: string, n: number) => {
  const d = parseDate(iso);
  const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return toISODate(new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last)));
};
const longDate = (iso: string) => parseDate(iso).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const monthName = (iso: string) => { const s = parseDate(iso).toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' }); return s.charAt(0).toUpperCase() + s.slice(1); };

const still = () => () => {};
/** Hoje, só depois de chegar ao navegador: a página gerada no servidor pode ter dias de idade. */
const useToday = () => useSyncExternalStore(still, () => toISODate(new Date()), () => '');

/** Semanas que cobrem o mês da data, começando no domingo. */
export function monthWeeks(iso: string): string[][] {
  const d = parseDate(iso);
  const first = new Date(d.getFullYear(), d.getMonth(), 1);
  const start = toISODate(new Date(d.getFullYear(), d.getMonth(), 1 - first.getDay()));
  const days = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate() + first.getDay();
  return Array.from({ length: Math.ceil(days / 7) }, (_, w) => Array.from({ length: 7 }, (_, i) => addDays(start, w * 7 + i)));
}

interface CalendarProps { value?: string; from?: string; to?: string; min?: string; max?: string; today: string; onPick: (iso: string) => void; autoFocus?: boolean }

function Calendar({ value, from, to, min, max, today, onPick, autoFocus }: CalendarProps) {
  const [cursor, setCursor] = useState(value || from || today);
  const grid = useRef<HTMLTableElement>(null);
  const moved = useRef(!!autoFocus);
  useEffect(() => { if (moved.current) grid.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus(); }, [cursor]);
  const month = cursor.slice(0, 7);
  const blocked = (d: string) => (min !== undefined && d < min) || (max !== undefined && d > max);
  const turn = (n: number) => { moved.current = false; setCursor(addMonths(cursor, n)); };
  return (
    <div className="uc-cal">
      <div><Button variant="ghost" size="sm" iconOnly aria-label="Mês anterior" onClick={() => turn(-1)}><ChevronLeft aria-hidden /></Button><b aria-live="polite">{monthName(cursor)}</b><Button variant="ghost" size="sm" iconOnly aria-label="Próximo mês" onClick={() => turn(1)}><ChevronRight aria-hidden /></Button></div>
      <table ref={grid} role="grid" aria-label={monthName(cursor)} onKeyDown={(e) => {
        const go = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
        const wd = parseDate(cursor).getDay();
        const to = go ? addDays(cursor, go) : e.key === 'PageUp' ? addMonths(cursor, -1) : e.key === 'PageDown' ? addMonths(cursor, 1) : e.key === 'Home' ? addDays(cursor, -wd) : e.key === 'End' ? addDays(cursor, 6 - wd) : null;
        if (to) { e.preventDefault(); moved.current = true; setCursor(to); }
      }}>
        <thead><tr>{WEEK.map((w, i) => <th key={w} scope="col" abbr={WEEK_FULL[i]}>{w}</th>)}</tr></thead>
        <tbody>{monthWeeks(cursor).map((w) => <tr key={w[0]}>{w.map((d) => {
          const on = d === value || d === from || d === to;
          return <td key={d} role="gridcell" aria-selected={on || undefined} data-between={(from && to && d > from && d < to) || undefined}>
            <button type="button" tabIndex={d === cursor ? 0 : -1} disabled={blocked(d)} aria-label={longDate(d)} aria-current={d === today ? 'date' : undefined} className={cx(on && 'is-on', d.slice(0, 7) !== month && 'is-out')} onClick={() => onPick(d)}>{Number(d.slice(8))}</button></td>;
        })}</tr>)}</tbody>
      </table>
    </div>
  );
}

const maskDate = (v: string) => { const d = v.replace(/\D/g, '').slice(0, 8); return [d.slice(0, 2), d.slice(2, 4), d.slice(4)].filter(Boolean).join('/'); };

export interface DatePickerProps {
  /** Rótulo visível. Sempre obrigatório. */
  label: string;
  /** Data em AAAA-MM-DD. Vazio quando não há data. */
  value?: string;
  /** Data inicial, sem controle externo. */
  defaultValue?: string;
  /** Recebe a data em AAAA-MM-DD, ou vazio. */
  onChange?: (value: string) => void;
  /** Primeira data permitida. */
  min?: string;
  /** Última data permitida. */
  max?: string;
  /** Orientação curta abaixo do campo. */
  hint?: ReactNode;
  /** Mensagem de erro. */
  error?: string;
  /** Campo obrigatório. */
  required?: boolean;
  disabled?: boolean;
}

export function DatePicker({ label, value, defaultValue = '', onChange, min, max, hint, error, required, disabled }: DatePickerProps) {
  const [date, setDate] = useControlled(value, defaultValue, onChange);
  const [draft, setDraft] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useDismiss(box, open, () => setOpen(false));
  const own = draft?.length === 10 ? (!parseBRDate(draft) ? 'Essa data não existe' : min && parseBRDate(draft) < min ? `A partir de ${formatDate(min)}` : max && parseBRDate(draft) > max ? `Até ${formatDate(max)}` : undefined) : undefined;
  return (
    <div ref={box} className="uc-date">
      <Input label={label} required={required} disabled={disabled} hint={hint} error={error ?? own} inputMode="numeric" placeholder="dd/mm/aaaa" autoComplete="off" value={draft ?? (date ? formatDate(date) : '')}
        onChange={(e) => { const t = maskDate(e.target.value); setDraft(t); const iso = parseBRDate(t); if (!t) setDate(''); else if (iso && !(min && iso < min) && !(max && iso > max)) setDate(iso); }} onBlur={() => { if (!own) setDraft(null); }}
        suffix={<button type="button" className="uc-x" disabled={disabled} aria-label="Abrir calendário" aria-expanded={open} onClick={() => setOpen(!open)}><CalendarIcon aria-hidden /></button>} />
      {open && <div className="uc-pop uc-date-pop" role="dialog" aria-label={`Escolher ${label.toLowerCase()}`}><Calendar autoFocus value={date} min={min} max={max} today={toISODate(new Date())} onPick={(d) => { setDraft(null); setDate(d); setOpen(false); box.current?.querySelector('input')?.focus(); }} /></div>}
    </div>
  );
}

export interface DateRange { from: string; to: string }

export interface DateRangePickerProps {
  /** Rótulo visível. Sempre obrigatório. */
  label: string;
  /** Período `{ from, to }` em AAAA-MM-DD. */
  value?: DateRange;
  /** Período inicial, sem controle externo. */
  defaultValue?: DateRange;
  /** Recebe o período completo. */
  onChange?: (value: DateRange) => void;
  /** Primeira data permitida. */
  min?: string;
  /** Última data permitida. */
  max?: string;
  /** Data de referência dos atalhos, para testes. O padrão é hoje. */
  today?: string;
}

export function DateRangePicker({ label, value, defaultValue = { from: '', to: '' }, onChange, min, max, today = toISODate(new Date()) }: DateRangePickerProps) {
  const id = useId();
  const [range, setRange] = useControlled(value, defaultValue, onChange);
  const [start, setStart] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const close = () => { setOpen(false); setStart(null); };
  useDismiss(box, open, close);
  const done = (r: DateRange) => { setRange(r); close(); box.current?.querySelector('button')?.focus(); };
  const presets: [string, DateRange][] = [['Hoje', { from: today, to: today }], ['Últimos 7 dias', { from: addDays(today, -6), to: today }], ['Últimos 30 dias', { from: addDays(today, -29), to: today }], ['Este mês', { from: `${today.slice(0, 8)}01`, to: addDays(addMonths(`${today.slice(0, 8)}01`, 1), -1) }]];
  return (
    <div ref={box} className="uc-date uc-field">
      <span className="uc-label" id={`${id}l`}>{label}</span>
      <button type="button" className="uc-control uc-date-range" aria-haspopup="dialog" aria-expanded={open} aria-labelledby={`${id}l ${id}v`} onClick={() => (open ? close() : setOpen(true))}><span id={`${id}v`} className="uc-num">{range.from ? `${formatDate(range.from)} a ${formatDate(range.to)}` : 'Escolher período'}</span><CalendarIcon aria-hidden /></button>
      {open && <div className="uc-pop uc-date-pop" role="dialog" aria-label={label}>
        <div className="uc-chips">{presets.map(([n, r]) => <button key={n} type="button" className="uc-chip" onClick={() => done(r)}>{n}</button>)}</div>
        <p role="status">{start ? `Início em ${formatDate(start)}. Escolha o fim.` : 'Escolha o início.'}</p>
        <Calendar autoFocus from={start ?? range.from} to={start ? undefined : range.to} min={min} max={max} today={today} onPick={(d) => { if (!start) setStart(d); else done(d < start ? { from: d, to: start } : { from: start, to: d }); }} />
      </div>}
    </div>
  );
}

export interface CalendarEvent {
  id: string;
  title: string;
  /** AAAA-MM-DD */
  date: string;
  /** 08:30 */
  time?: string;
  tone?: Tone;
  detail?: string;
}

export interface EventCalendarProps {
  /** Nome da agenda para leitores de tela. */
  label: string;
  /** Eventos `{ id, title, date, time, tone, detail }`. */
  events: readonly CalendarEvent[];
  /** Dia aberto no início, em AAAA-MM-DD. O padrão é hoje. */
  defaultDate?: string;
  /** Visão inicial. */
  defaultView?: 'month' | 'week';
  /** Recebe o evento clicado. */
  onEventClick?: (event: CalendarEvent) => void;
}

export function EventCalendar({ label, events, defaultDate, defaultView = 'month', onEventClick }: EventCalendarProps) {
  const today = useToday();
  const [picked, setDay] = useState(defaultDate ?? '');
  const day = picked || today || '2000-01-01';
  const [view, setView] = useState<string>(defaultView);
  const of = (d: string) => events.filter((e) => e.date === d).sort((a, b) => (a.time ?? '').localeCompare(b.time ?? ''));
  const weeks = view === 'month' ? monthWeeks(day) : [Array.from({ length: 7 }, (_, i) => addDays(day, i - parseDate(day).getDay()))];
  const move = (n: number) => setDay(view === 'month' ? addMonths(day, n) : addDays(day, n * 7));
  const list = of(day);
  return (
    <section className="uc-events" aria-label={label}>
      <header><b aria-live="polite">{monthName(day)}</b><div>
        <Button variant="outline" size="sm" onClick={() => setDay(today)}>Hoje</Button>
        <Button variant="outline" size="sm" iconOnly aria-label="Anterior" onClick={() => move(-1)}><ChevronLeft aria-hidden /></Button>
        <Button variant="outline" size="sm" iconOnly aria-label="Próximo" onClick={() => move(1)}><ChevronRight aria-hidden /></Button></div>
        <ChipGroup single label="Visão" value={[view]} onChange={(v) => setView(v[0] ?? 'month')} options={[{ value: 'month', label: 'Mês' }, { value: 'week', label: 'Semana' }]} /></header>
      <table className={view === 'week' ? 'is-week' : undefined}><thead><tr>{WEEK.map((w, i) => <th key={w} scope="col" abbr={WEEK_FULL[i]}>{w}</th>)}</tr></thead>
        <tbody>{weeks.map((w) => <tr key={w[0]}>{w.map((d) => {
          const l = of(d);
          return <td key={d} className={cx(d === day && 'is-on', view === 'month' && d.slice(0, 7) !== day.slice(0, 7) && 'is-out')}>
            <button type="button" aria-pressed={d === day} aria-current={d === today ? 'date' : undefined} aria-label={`${longDate(d)}, ${l.length ? `${l.length} ${l.length === 1 ? 'evento' : 'eventos'}` : 'sem eventos'}`} onClick={() => setDay(d)}>{Number(d.slice(8))}</button>
            {l.length > 0 && <ul aria-hidden>{l.slice(0, view === 'month' ? 2 : 6).map((e) => <li key={e.id} className={`uc-tone--${e.tone ?? 'brand'}`}>{e.time && <span className="uc-num">{e.time} </span>}{e.title}</li>)}{view === 'month' && l.length > 2 && <li className="is-more">mais {l.length - 2}</li>}</ul>}
          </td>;
        })}</tr>)}</tbody></table>
      <div className="uc-events-day"><p><b>{longDate(day)}</b></p>{list.length ? <ul>{list.map((e) => <li key={e.id} className={`uc-tone--${e.tone ?? 'brand'}`}><span className="uc-num">{e.time ?? 'Dia todo'}</span><div>{onEventClick ? <button type="button" onClick={() => onEventClick(e)}>{e.title}</button> : <b>{e.title}</b>}{e.detail && <small>{e.detail}</small>}</div></li>)}</ul> : <small>Nada marcado neste dia.</small>}</div>
    </section>
  );
}

export interface DayListProps {
  /** Itens `{ id, date, title, detail, aside }`. São agrupados por mês e dia. */
  items: readonly { id: string; date: string; title: string; detail?: string; aside?: ReactNode }[];
  /** Nome da lista para leitores de tela. */
  label: string;
}

export function DayList({ items, label }: DayListProps) {
  const sorted = [...items].sort((a, b) => a.date.localeCompare(b.date));
  const months = [...new Set(sorted.map((i) => i.date.slice(0, 7)))];
  return (
    <div className="uc-daylist" role="group" aria-label={label}>{months.map((m) => {
      const inMonth = sorted.filter((i) => i.date.startsWith(m));
      return <section key={m}><p>{monthName(`${m}-01`)}</p><ul>{[...new Set(inMonth.map((i) => i.date))].map((d) => (
        <li key={d}><time dateTime={d}><b>{d.slice(8)}</b>{WEEK[parseDate(d).getDay()]}</time><ul>{inMonth.filter((i) => i.date === d).map((i) => <li key={i.id}><div><b>{i.title}</b>{i.detail && <small>{i.detail}</small>}</div>{i.aside}</li>)}</ul></li>
      ))}</ul></section>;
    })}</div>
  );
}
