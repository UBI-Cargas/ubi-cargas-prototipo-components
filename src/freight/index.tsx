import { Bookmark, Check, FileCheck2, FileClock, FileWarning, FileX2, Star, Truck } from 'lucide-react';
import { useId, type ReactNode } from 'react';
import { daysUntil, formatDate, formatDistance, formatMoney, formatNumber, formatPercent, formatWeight, plural } from '../format';
import { Badge, Avatar } from '../components/data';
import { cx, useControlled, useLink, type Tone } from '../util';
import { BODYWORKS, VEHICLES, type BodyworkName, type VehicleName } from './vectors';

export { BODYWORKS, VEHICLES, type BodyworkName, type VehicleName };

export type FreightStatus = 'rascunho' | 'ativa' | 'expira-hoje' | 'pausada' | 'acordo' | 'encerrada' | 'expirada';
/** Nome e cor oficiais de cada situação de frete. */
export const FREIGHT_STATUS: Record<FreightStatus, { label: string; tone: Tone }> = {
  rascunho: { label: 'Rascunho', tone: 'neutral' },
  ativa: { label: 'Ativa', tone: 'success' },
  'expira-hoje': { label: 'Expira hoje', tone: 'warning' },
  pausada: { label: 'Pausada', tone: 'warning' },
  acordo: { label: 'Acordo confirmado', tone: 'brand' },
  encerrada: { label: 'Encerrada', tone: 'neutral' },
  expirada: { label: 'Expirada', tone: 'danger' },
};

export interface FreightStatusBadgeProps {
  /** Situação do frete. */
  status: FreightStatus;
}
export function FreightStatusBadge({ status }: FreightStatusBadgeProps) {
  const s = FREIGHT_STATUS[status];
  return <Badge tone={s.tone}>{s.label}</Badge>;
}

export interface RouteLineProps {
  /** Cidade/UF de coleta. */
  origin: string;
  /** Cidade/UF de entrega. */
  destination: string;
  /** Informação à direita da origem, como a distância. */
  originDetail?: ReactNode;
  /** Informação à direita do destino, como o peso. */
  destinationDetail?: ReactNode;
  /** Linha única deitada, para resumos. */
  horizontal?: boolean;
}

export function RouteLine({ origin, destination, originDetail, destinationDetail, horizontal }: RouteLineProps) {
  return (
    <dl className={cx('uc-route', horizontal && 'uc-route--h')}>
      <div><dt className="uc-sr">Coleta</dt><dd>{origin}</dd>{originDetail && <dd>{originDetail}</dd>}</div>
      <div><dt className="uc-sr">Entrega</dt><dd>{destination}</dd>{destinationDetail && <dd>{destinationDetail}</dd>}</div>
    </dl>
  );
}

export interface PriceProps {
  /** Valor em reais. `null` mostra "A combinar". */
  value: number | null;
  /** Percentual de adiantamento, de 0 a 100. */
  advance?: number;
  /** `lg` no rodapé do detalhe. */
  size?: 'md' | 'lg';
}

export function Price({ value, advance, size = 'md' }: PriceProps) {
  return <span className={cx('uc-price', `uc-price--${size}`)}><strong>{value === null ? 'A combinar' : formatMoney(value)}</strong>{advance ? <small>Adiant. {formatPercent(advance)}</small> : null}</span>;
}

export interface RatingProps {
  /** Nota de 0 a 5. */
  value: number;
  /** Total de avaliações. */
  count?: number;
}

export function Rating({ value, count }: RatingProps) {
  return <span className="uc-rating"><Star aria-hidden /><b><span className="uc-sr">Nota </span>{formatNumber(value, 1)}</b>{count !== undefined && <small>({plural(count, 'avaliação', 'avaliações')})</small>}</span>;
}

export interface SaveButtonProps {
  /** Frete salvo. */
  saved: boolean;
  /** Recebe o novo estado. */
  onChange: (saved: boolean) => void;
  /** O que está sendo salvo, para leitores de tela. */
  label: string;
}

export function SaveButton({ saved, onChange, label }: SaveButtonProps) {
  return <button type="button" className="uc-save" aria-pressed={saved} aria-label={`Salvar ${label}`} onClick={() => onChange(!saved)}><Bookmark aria-hidden /></button>;
}

export interface Freight {
  code: string;
  cargo: string;
  origin: string;
  destination: string;
  distanceKm: number;
  /** Peso anunciado, em kg. */
  weightKg: number;
  /** `null` = a combinar. */
  price: number | null;
  /** Adiantamento, de 0 a 100. */
  advance?: number;
  /** Exigências: veículo, carroceria, rastreador, lona. */
  specs?: readonly string[];
  status?: FreightStatus;
  pickupDate?: string;
  company?: { name: string; rating?: number };
}

export interface FreightCardProps {
  /** Dados do frete. */
  freight: Freight;
  /** `driver` abre pelo preço; `company` abre pelo código e situação. */
  view?: 'driver' | 'company';
  /** Página do detalhe. O cartão inteiro vira clicável. */
  href?: string;
  /** Tempo de publicação, como "há 14 min". */
  postedAt?: string;
  /** Frete salvo pelo motorista. */
  saved?: boolean;
  /** Liga o botão de salvar. */
  onSavedChange?: (saved: boolean) => void;
  /** Rodapé: interessados, responsável, menu. */
  footer?: ReactNode;
  /** Nível do título na página. */
  headingLevel?: 2 | 3 | 4;
}

export function FreightCard({ freight: f, view = 'driver', href, postedAt, saved, onSavedChange, footer, headingLevel = 3 }: FreightCardProps) {
  const Link = useLink();
  const H = `h${headingLevel}` as 'h3';
  const title = <H>{href ? <Link href={href}>{f.cargo}</Link> : f.cargo}</H>;
  const driver = view === 'driver';
  return (
    <article className={cx('uc-freight', `uc-freight--${view}`)}>
      <header>
        {driver ? <Price value={f.price} advance={f.advance} /> : <div><p><b className="uc-freight-code">{f.code}</b>{f.status && <FreightStatusBadge status={f.status} />}</p>{title}</div>}
        {driver ? <div className="uc-freight-meta">{postedAt && <small>{postedAt}</small>}{onSavedChange && <SaveButton saved={!!saved} onChange={onSavedChange} label={`${f.cargo}, ${f.origin} a ${f.destination}`} />}</div>
          : <div className="uc-freight-value"><Price value={f.price} /><small>{formatWeight(f.weightKg)}</small></div>}
      </header>
      <RouteLine origin={f.origin} destination={f.destination} originDetail={formatDistance(f.distanceKm)}
        destinationDetail={driver ? <b>{formatWeight(f.weightKg)}</b> : f.pickupDate && `Coleta ${formatDate(f.pickupDate)}`} />
      {driver && title}
      {!!f.specs?.length && <p className="uc-freight-specs"><Truck aria-hidden />{f.specs.join(' · ')}</p>}
      {(footer || (driver && f.company)) && <footer>{footer ?? (f.company && <><Avatar tone="soft" name={f.company.name} />{f.company.rating !== undefined && <Rating value={f.company.rating} />}</>)}</footer>}
    </article>
  );
}

export interface VehicleIconProps {
  /** Um dos 15 veículos ou das 18 carrocerias oficiais. */
  name: VehicleName | BodyworkName;
  /** Largura em px. */
  width?: number;
}

const DRAWINGS = new Map<string, { svg: string; box: string }>([
  ...VEHICLES.map((v) => [v.nome, { svg: v.svg, box: '0 0 96 42' }] as const),
  ...BODYWORKS.map((b) => [b.nome, { svg: b.svg, box: '0 0 88 40' }] as const),
]);

export function VehicleIcon({ name, width = 84 }: VehicleIconProps) {
  const d = DRAWINGS.get(name);
  // O SVG é constante do pacote (vectors.ts), nunca texto do usuário.
  return d ? <svg className="uc-vehicle" width={width} viewBox={d.box} fill="none" aria-hidden dangerouslySetInnerHTML={{ __html: d.svg }} /> : null;
}

export interface VehiclePickerProps {
  /** Lista de veículos ou de carrocerias. */
  kind?: 'vehicle' | 'bodywork';
  /** Nomes selecionados. */
  value?: string[];
  /** Seleção inicial, sem controle externo. */
  defaultValue?: string[];
  /** Recebe os nomes selecionados. */
  onChange?: (names: string[]) => void;
}

export function VehiclePicker({ kind = 'vehicle', value, defaultValue = [], onChange }: VehiclePickerProps) {
  const id = useId();
  const [sel, setSel] = useControlled(value, defaultValue, onChange);
  const items: readonly { nome: string; grupo: string; eixos?: number; capKg?: number }[] = kind === 'vehicle' ? VEHICLES : BODYWORKS;
  const groups = [...new Set(items.map((i) => i.grupo))];
  return (
    <div className="uc-picker">{groups.map((g) => (
      <fieldset key={g}><legend className="uc-label">{g}</legend><div>
        {items.filter((i) => i.grupo === g).map((i) => (
          <label key={i.nome}>
            <input type="checkbox" name={id} checked={sel.includes(i.nome)} onChange={(e) => setSel(e.target.checked ? [...sel, i.nome] : sel.filter((s) => s !== i.nome))} />
            <span className="uc-picker-check" aria-hidden><Check /></span>
            <VehicleIcon name={i.nome as VehicleName} width={78} />
            <b>{i.nome.replace(' (até 650 kg)', '')}</b>
            {i.eixos && i.capKg && <small>{i.eixos} eixos · {formatWeight(i.capKg)}</small>}
          </label>
        ))}
      </div></fieldset>
    ))}</div>
  );
}

export type DocumentState = 'pendente' | 'em-analise' | 'aprovado' | 'recusado' | 'a-vencer' | 'vencido';
/** Situação do documento pela validade. Avisa 30 dias antes. */
export function documentStateFromExpiry(expires: string, now?: Date, warnDays = 30): DocumentState {
  const d = daysUntil(expires, now);
  return d < 0 ? 'vencido' : d <= warnDays ? 'a-vencer' : 'aprovado';
}

export interface DocumentCardProps {
  /** Nome do documento: CNH, CRLV-e, RNTRC. */
  name: string;
  /** Situação. */
  state: DocumentState;
  /** Validade (AAAA-MM-DD). */
  expires?: string;
  /** Motivo da recusa ou orientação. */
  reason?: ReactNode;
  /** Botão para enviar ou atualizar. */
  action?: ReactNode;
  /** Data de referência, para testes. O padrão é hoje. */
  now?: Date;
}

const DOC = {
  pendente: { label: 'Falta enviar', tone: 'neutral', Icon: FileClock },
  'em-analise': { label: 'Em análise', tone: 'info', Icon: FileClock },
  aprovado: { label: 'Aprovado', tone: 'success', Icon: FileCheck2 },
  recusado: { label: 'Recusado', tone: 'danger', Icon: FileX2 },
  'a-vencer': { label: 'A vencer', tone: 'warning', Icon: FileWarning },
  vencido: { label: 'Vencido', tone: 'danger', Icon: FileX2 },
} as const;

export function DocumentCard({ name, state, expires, reason, action, now }: DocumentCardProps) {
  const { label, tone, Icon } = DOC[state];
  const days = expires ? daysUntil(expires, now) : null;
  const validity = days === null || !expires ? null
    : days < 0 ? `Venceu em ${formatDate(expires)}` : days === 0 ? 'Vence hoje' : state === 'a-vencer' ? `Vence em ${plural(days, 'dia')} (${formatDate(expires)})` : `Válido até ${formatDate(expires)}`;
  return (
    <div className={cx('uc-doc', `uc-tone--${tone}`)}><Icon aria-hidden /><div><p><b>{name}</b><Badge tone={tone}>{label}</Badge></p>{validity && <small>{validity}</small>}{reason && <small>{reason}</small>}</div>{action}</div>
  );
}

export interface ReputationProps {
  /** Nota média, de 0 a 5. */
  score: number;
  /** Total de avaliações. */
  count: number;
  /** Cadastro verificado. */
  verified?: boolean;
}

export function Reputation({ score, count, verified }: ReputationProps) {
  return (
    <div className="uc-reputation"><div><strong>{formatNumber(score, 1)}</strong>
      <span className="uc-stars" role="img" aria-label={`Nota ${formatNumber(score, 1)} de 5`}><i style={{ width: `${(score / 5) * 100}%` }} /></span>
      <small>{plural(count, 'avaliação', 'avaliações')}</small></div>{verified && <span className="uc-verified"><Check aria-hidden />Verificado</span>}</div>
  );
}

export interface PriceBarProps {
  /** Valor em reais. `null` mostra "A combinar". */
  price: number | null;
  /** Percentual de adiantamento. */
  advance?: number;
  /** Botão principal, em tamanho `lg`. */
  action: ReactNode;
}

export function PriceBar({ price, advance, action }: PriceBarProps) {
  return <div className="uc-pricebar"><div><span>Valor do frete</span><Price value={price} advance={advance} size="lg" /></div>{action}</div>;
}
