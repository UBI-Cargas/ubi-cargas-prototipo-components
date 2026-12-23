import { ExternalLink, MapPin } from 'lucide-react';
import { useState, type CSSProperties } from 'react';
import { formatNumber } from '../format';
import { cx, useControlled } from '../util';
import { BRAZIL_VIEWBOX, STATES, type Uf } from './brazil';
import { Button, Select } from './forms';

export { STATES as BRAZIL_STATES, type Uf };

export interface BrazilMapProps {
  /** Nome do mapa para leitores de tela. */
  label: string;
  /** Valor por estado, como `{ MS: 142, PR: 97 }`. Quanto maior, mais escuro. */
  values?: Partial<Record<Uf, number>>;
  /** Formata o valor. */
  format?: (v: number) => string;
  /** Estado escolhido. Vazio quando não há. */
  value?: Uf | '';
  /** Estado escolhido no início, sem controle externo. */
  defaultValue?: Uf | '';
  /** Recebe a sigla do estado, ou vazio. */
  onChange?: (uf: Uf | '') => void;
  /** Esconde o campo de escolha. Só faça isso se houver outro jeito de escolher pelo teclado. */
  hideSelect?: boolean;
}

export function BrazilMap({ label, values = {}, format = (v) => formatNumber(v), value, defaultValue = '', onChange, hideSelect }: BrazilMapProps) {
  const [uf, setUf] = useControlled<Uf | ''>(value, defaultValue, onChange);
  const max = Math.max(1, ...Object.values(values));
  const cur = STATES.find((s) => s.uf === uf);
  const text = (s: Uf) => (values[s] === undefined ? 'sem dados' : format(values[s]));
  return (
    <figure className="uc-map">
      {!hideSelect && <Select label="Estado" value={uf} placeholder="Todos os estados" onChange={(e) => setUf(e.target.value as Uf | '')} options={STATES.map((s) => ({ value: s.uf, label: s.nome }))} />}
      <svg viewBox={BRAZIL_VIEWBOX} role="img" aria-label={`${label}. ${STATES.filter((s) => values[s.uf] !== undefined).map((s) => `${s.nome}: ${text(s.uf)}`).join(', ') || 'Sem dados'}`}>
        {STATES.map((s) => <path key={s.uf} d={s.d} className={cx(values[s.uf] !== undefined && 'has-value', s.uf === uf && 'is-on')} style={values[s.uf] === undefined ? undefined : { '--v': 0.22 + 0.78 * ((values[s.uf] ?? 0) / max) } as CSSProperties} onClick={() => setUf(s.uf === uf ? '' : s.uf)}><title>{`${s.nome}: ${text(s.uf)}`}</title></path>)}
        {cur && <path className="is-outline" d={cur.d} />}
      </svg>
      <figcaption aria-live="polite">{cur ? <><b>{cur.nome}</b> {text(cur.uf)}</> : 'Escolha um estado no campo ou clique no mapa'}</figcaption>
    </figure>
  );
}

export interface LocationMapProps {
  /** Nome do lugar. */
  title: string;
  /** Endereço por extenso. */
  address: string;
  /** Latitude. */
  lat: number;
  /** Longitude. */
  lng: number;
  /** Aproximação, de 1 (mundo) a 18 (rua). */
  zoom?: number;
}

/** O mapa (OpenStreetMap) só carrega depois do clique. Antes disso, nada é enviado a terceiros. */
export function LocationMap({ title, address, lat, lng, zoom = 14 }: LocationMapProps) {
  const [on, setOn] = useState(false);
  const d = 180 / 2 ** zoom;
  const box = [lng - d, lat - d / 2, lng + d, lat + d / 2].map((n) => n.toFixed(5)).join('%2C');
  return (
    <div className="uc-location">
      {on ? <iframe title={`Mapa de ${title}`} src={`https://www.openstreetmap.org/export/embed.html?bbox=${box}&layer=mapnik&marker=${lat}%2C${lng}`} loading="lazy" />
        : <div className="uc-location-cover"><MapPin aria-hidden /><Button variant="outline" size="sm" onClick={() => setOn(true)}>Mostrar mapa</Button></div>}
      <div><p><b>{title}</b><small>{address}</small></p><a href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`} target="_blank" rel="noreferrer">Traçar rota<ExternalLink aria-hidden /><span className="uc-sr"> (abre em nova aba)</span></a></div>
    </div>
  );
}
