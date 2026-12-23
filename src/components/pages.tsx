import { MessageCircle, Phone, Printer, SlidersHorizontal } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { formatPhone, normalizeText, onlyDigits, plural } from '../format';
import { Avatar } from './data';
import { StateBox } from './feedback';
import { Button, RadioGroup, SearchInput } from './forms';
import { PageHeader } from './layout';

export interface SearchPageProps {
  /** Título da página (h1). */
  title: string;
  /** Contexto em uma frase. */
  subtitle?: string;
  /** Ações da página, como Publicar e Exportar. */
  actions?: ReactNode;
  /** Filtros sempre visíveis. */
  filters: ReactNode;
  /** Filtros extras, atrás de "Mais filtros". */
  moreFilters?: ReactNode;
  /** Aplica os filtros. */
  onFilter: () => void;
  /** Limpa os filtros. */
  onClear?: () => void;
  /** Total encontrado. */
  total?: number;
  /** Nome do que é listado, no singular: "frete". */
  itemName?: string;
  /** Resultados: tabela ou cartões, com a paginação. */
  children: ReactNode;
}

export function SearchPage({ title, subtitle, actions, filters, moreFilters, onFilter, onClear, total, itemName = 'resultado', children }: SearchPageProps) {
  const [more, setMore] = useState(false);
  return (
    <div className="uc-searchpage">
      <PageHeader title={title} subtitle={subtitle} actions={actions} />
      <form role="search" aria-label={`Filtrar ${title.toLowerCase()}`} onSubmit={(e) => { e.preventDefault(); onFilter(); }}>
        <div className="uc-grid">{filters}</div>
        {more && <div className="uc-grid">{moreFilters}</div>}
        <div className="uc-form-foot">{moreFilters && <Button variant="ghost" size="sm" iconLeft={<SlidersHorizontal aria-hidden />} aria-expanded={more} onClick={() => setMore(!more)}>{more ? 'Menos filtros' : 'Mais filtros'}</Button>}
          <span>{onClear && <Button variant="outline" size="sm" onClick={onClear}>Limpar</Button>}<Button type="submit" size="sm">Filtrar</Button></span></div>
      </form>
      {total !== undefined && <p role="status">{total ? `${plural(total, itemName)} ${total === 1 ? 'encontrado' : 'encontrados'}` : 'Nada encontrado com esses filtros'}</p>}
      {children}
    </div>
  );
}

export type ReportFormat = 'pdf' | 'xlsx' | 'csv';

export interface ReportFormProps {
  /** Nome do relatório. */
  title: string;
  /** O que ele traz. */
  description?: string;
  /** Filtros do relatório. */
  children?: ReactNode;
  /** Formatos oferecidos. */
  formats?: readonly ReportFormat[];
  /** Gera o arquivo no formato escolhido. */
  onGenerate: (format: ReportFormat) => void;
  /** Mostra o giro enquanto gera. */
  loading?: boolean;
}

const FORMATS: Record<ReportFormat, { label: string; description: string }> = {
  pdf: { label: 'PDF', description: 'Para imprimir ou enviar' }, xlsx: { label: 'Excel', description: 'Para filtrar e somar' }, csv: { label: 'CSV', description: 'Para importar em outro sistema' },
};

export function ReportForm({ title, description, children, formats = ['pdf', 'xlsx', 'csv'], onGenerate, loading }: ReportFormProps) {
  const [format, setFormat] = useState<ReportFormat>(formats[0] ?? 'pdf');
  return (
    <form className="uc-report" aria-label={title} onSubmit={(e) => { e.preventDefault(); onGenerate(format); }}>
      <div><h2>{title}</h2>{description && <p>{description}</p>}</div>
      {children && <div className="uc-grid">{children}</div>}
      {formats.length > 1 && <RadioGroup cards label="Formato" value={format} onChange={(v) => setFormat(v as ReportFormat)} options={formats.map((f) => ({ value: f, ...FORMATS[f] }))} />}
      <div className="uc-form-foot"><Button type="submit" loading={loading} iconLeft={<Printer aria-hidden />}>Gerar relatório</Button></div>
    </form>
  );
}

export interface ContactListProps {
  /** Contatos `{ id, name, role, group, phone, whatsapp }`. */
  contacts: readonly { id: string; name: string; role?: string; group: string; phone: string; whatsapp?: boolean }[];
  /** Nome da lista. */
  label: string;
}

export function ContactList({ contacts, label }: ContactListProps) {
  const [q, setQ] = useState('');
  const n = normalizeText(q);
  const found = contacts.filter((c) => normalizeText(`${c.name} ${c.role ?? ''} ${c.group}`).includes(n) || (onlyDigits(q) !== '' && onlyDigits(c.phone).includes(onlyDigits(q))));
  return (
    <section className="uc-contacts" aria-label={label}>
      <SearchInput label="Buscar por nome, setor ou telefone" value={q} onChange={setQ} />
      {[...new Set(found.map((c) => c.group))].map((g) => <div key={g}><p>{g}</p><ul>{found.filter((c) => c.group === g).map((c) => {
        const d = onlyDigits(c.phone);
        return <li key={c.id}><Avatar tone="soft" name={c.name} detail={c.role} /><span><a href={`tel:+55${d}`} aria-label={`Ligar para ${c.name}, ${formatPhone(d)}`}><Phone aria-hidden /><span className="uc-num">{formatPhone(d)}</span></a>
          {c.whatsapp && <a className="is-wpp" href={`https://wa.me/55${d}`} target="_blank" rel="noreferrer" aria-label={`Abrir WhatsApp de ${c.name}`}><MessageCircle aria-hidden /></a>}</span></li>;
      })}</ul></div>)}
      {!found.length && <StateBox title="Ninguém encontrado">Confira a grafia ou busque pelo setor.</StateBox>}
    </section>
  );
}
