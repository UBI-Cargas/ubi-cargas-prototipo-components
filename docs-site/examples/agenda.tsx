import { useState } from 'react';
import { Badge, BrazilMap, DatePicker, DateRangePicker, DayList, EventCalendar, LocationMap, plural, type DateRange, type Uf } from '@ubi-cargas/components';

export function DateBasic() {
  const [coleta, setColeta] = useState('2026-12-28');
  return <div className="uc-grid"><DatePicker required label="Data de coleta" value={coleta} onChange={setColeta} hint="Digite ou escolha no calendário" /><DatePicker label="Entrega até" min={coleta} hint="Não aceita data antes da coleta" /></div>;
}

export function RangeBasic() {
  const [periodo, setPeriodo] = useState<DateRange>({ from: '2026-12-01', to: '2026-12-23' });
  return <div style={{ maxWidth: 320 }}><DateRangePicker label="Período do relatório" value={periodo} onChange={setPeriodo} /></div>;
}

export function EventsBasic() {
  const [aberto, setAberto] = useState('');
  return (
    <div className="uc-stack">
      <EventCalendar label="Agenda de coletas" defaultDate="2026-12-28" onEventClick={(e) => setAberto(e.title)} events={[
        { id: '1', title: 'Coleta UBI-4829', date: '2026-12-28', time: '07:00', detail: 'Soja, Dourados a Paranaguá' },
        { id: '2', title: 'Coleta UBI-4840', date: '2026-12-28', time: '13:30', detail: 'Milho, Maracaju a Santos' },
        { id: '3', title: 'CNH de João vence', date: '2026-12-30', tone: 'warning' },
        { id: '4', title: 'Entrega UBI-4831', date: '2026-12-24', time: '16:00', tone: 'success' },
        { id: '5', title: 'Coleta cancelada', date: '2026-12-10', time: '08:00', tone: 'danger' },
      ]} />
      {aberto && <p role="status">Aberto: {aberto}</p>}
    </div>
  );
}

export function DaysBasic() {
  return <DayList label="Documentos a vencer" items={[
    { id: '1', date: '2026-12-30', title: 'João Pereira', detail: 'CNH', aside: <Badge tone="warning">7 dias</Badge> }, { id: '2', date: '2026-12-30', title: 'Bitrem ABC-1D23', detail: 'CRLV-e', aside: <Badge tone="warning">7 dias</Badge> },
    { id: '3', date: '2027-01-08', title: 'Ana Lima', detail: 'RNTRC' }, { id: '4', date: '2027-01-21', title: 'Carlos Souza', detail: 'CNH' },
  ]} />;
}

export function MapStates() {
  const [uf, setUf] = useState<Uf | ''>('MS');
  return <BrazilMap label="Fretes por estado de coleta" value={uf} onChange={setUf} format={(v) => plural(v, 'frete')} values={{ MS: 142, MT: 188, PR: 97, SP: 121, GO: 76, RS: 54, SC: 38, MG: 61, BA: 33, TO: 18, MA: 12 }} />;
}

export function LocationBasic() {
  return <div style={{ maxWidth: 520 }}><LocationMap title="Porto de Paranaguá" address="Paranaguá, PR" lat={-25.5025} lng={-48.5158} /></div>;
}
