import { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { Avatar, Badge, Button, Card, ChatComposer, ChatThread, ColumnChart, DataTable, DownloadList, FreightStatusBadge, Funnel, KpiCard, KpiGrid, LineChart, ProportionBar, RankingChart, StatusList, Timeline, formatDate, formatMoney, type ChatMessage, type FreightStatus } from '@ubi-cargas/components';

export function BadgeTones() {
  return (
    <div className="uc-row">
      <Badge>Rascunho</Badge><Badge tone="brand">Acordo confirmado</Badge><Badge tone="accent">Destaque</Badge><Badge tone="success">Ativa</Badge>
      <Badge tone="warning">A vencer</Badge><Badge tone="danger">Vencido</Badge><Badge tone="info">Em análise</Badge><Badge tone="whatsapp">WhatsApp</Badge><Badge tone="ai">Gerado por IA</Badge>
    </div>
  );
}

export function AvatarBasic() {
  return <div className="uc-row" style={{ gap: 24 }}><Avatar name="João Pereira" detail="Motorista, Dourados" /><Avatar tone="soft" name="AgroSul Logística" /><Avatar imageOnly name="Marina Souza" /></div>;
}

const FRETES: { codigo: string; carga: string; rota: string; coleta: string; valor: number; situacao: FreightStatus }[] = [
  { codigo: 'UBI-4829', carga: 'Soja a granel', rota: 'Dourados, MS a Paranaguá, PR', coleta: '2026-12-28', valor: 15800, situacao: 'ativa' },
  { codigo: 'UBI-4831', carga: 'Fertilizante', rota: 'Paranaguá, PR a Rondonópolis, MT', coleta: '2026-12-23', valor: 18200, situacao: 'expira-hoje' },
  { codigo: 'UBI-4836', carga: 'Celulose', rota: 'Três Lagoas, MS a Santos, SP', coleta: '2027-01-04', valor: 9400, situacao: 'acordo' },
];

export function TableBasic() {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <Card flush>
      <DataTable caption="Fretes publicados" rows={FRETES} rowKey={(f) => f.codigo} selected={selected} onSelectedChange={setSelected} columns={[
        { key: 'codigo', header: 'Código', nowrap: true, sortValue: (f) => f.codigo },
        { key: 'carga', header: 'Carga', sortValue: (f) => f.carga },
        { key: 'rota', header: 'Rota' },
        { key: 'coleta', header: 'Coleta', sortValue: (f) => f.coleta, render: (f) => formatDate(f.coleta) },
        { key: 'situacao', header: 'Situação', render: (f) => <FreightStatusBadge status={f.situacao} /> },
        { key: 'valor', header: 'Valor', align: 'right', nowrap: true, sortValue: (f) => f.valor, render: (f) => formatMoney(f.valor) },
      ]} />
    </Card>
  );
}

export function TableStates() {
  return (
    <div className="uc-stack">
      <DataTable caption="Carregando" loading rows={[]} columns={[]} rowKey={() => ''} />
      <DataTable caption="Sem fretes" rows={[]} columns={[]} rowKey={() => ''} />
    </div>
  );
}

export function KpiBasic() {
  return (
    <KpiGrid>
      <KpiCard hero label="Fretes fechados no mês" value="38" detail="6 a mais que em novembro" />
      <KpiCard label="Ativos" value="24" detail="3 expiram hoje" />
      <KpiCard label="Tempo até o primeiro interesse" value="42 min" detail="Média de 30 dias" aside={<TrendingUp aria-hidden />} />
    </KpiGrid>
  );
}

export function FunnelBasic() {
  return <Funnel steps={[{ label: 'Visualizaram', value: 1240 }, { label: 'Abriram', value: 412 }, { label: 'Interessados', value: 96 }, { label: 'Acordos', value: 38 }]} />;
}

export function StatusListBasic() {
  return <StatusList items={[
    { id: '1', title: 'João Pereira', description: 'CNH enviada há 2 h', badge: <Badge tone="info">Em análise</Badge>, action: <Button size="sm" variant="outline">Analisar</Button> },
    { id: '2', title: 'Transportes Aurora', description: 'RNTRC conferido', badge: <Badge tone="success">Aprovado</Badge> },
  ]} />;
}

export function TimelineBasic() {
  return <Timeline items={[
    { id: '1', title: 'Acordo confirmado', time: '22/12, 09:10', description: 'AgroSul Logística e João Pereira' },
    { id: '2', title: 'Carregamento concluído', time: '23/12, 14:25' },
    { id: '3', title: 'Em viagem', time: 'agora', description: 'Perto de Londrina, PR', state: 'current' },
    { id: '4', title: 'Entrega em Paranaguá', time: 'previsão 25/12', state: 'pending' },
  ]} />;
}

export function DownloadBasic() {
  return <DownloadList items={[{ name: 'Contrato de frete UBI-4829', detail: 'PDF, 240 KB', href: '#/contrato' }, { name: 'Comprovante de entrega', detail: 'PDF, 1,1 MB', href: '#/comprovante' }]} />;
}

export function ColumnsBasic() {
  return <ColumnChart label="Fretes fechados por mês" series={['Fretes']} data={[{ label: 'jul', values: [22] }, { label: 'ago', values: [27] }, { label: 'set', values: [25] }, { label: 'out', values: [31] }, { label: 'nov', values: [32] }, { label: 'dez', values: [38] }]} />;
}

export function ColumnsStacked() {
  return <ColumnChart label="Fretes por canal" series={['App', 'WhatsApp', 'Web']} data={[{ label: 'set', values: [12, 9, 4] }, { label: 'out', values: [15, 10, 6] }, { label: 'nov', values: [17, 9, 6] }, { label: 'dez', values: [21, 11, 6] }]} />;
}

export function RankingBasic() {
  return <RankingChart label="Rotas com mais fretes" data={[{ label: 'Dourados a Paranaguá', value: 142 }, { label: 'Três Lagoas a Santos', value: 97 }, { label: 'Campo Grande a São Paulo', value: 88 }, { label: 'Rondonópolis a Santos', value: 61 }]} />;
}

export function ProportionBasic() {
  return <ProportionBar label="Origem dos interessados" parts={[{ label: 'App', value: 55 }, { label: 'WhatsApp', value: 29 }, { label: 'Web', value: 16 }]} />;
}

export function LineBasic() {
  return <LineChart label="Valor médio por frete" format={(v) => formatMoney(v)} data={[{ label: 'jul', value: 11200 }, { label: 'ago', value: 11900 }, { label: 'set', value: 11500 }, { label: 'out', value: 12800 }, { label: 'nov', value: 13100 }, { label: 'dez', value: 14300 }]} />;
}

export function ChatBasic() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', from: 'system', text: 'Conversa sobre o frete UBI-4829' },
    { id: '2', from: 'in', author: 'João Pereira', text: 'Boa tarde! Ainda precisa de graneleiro para segunda?', time: '14:02' },
    { id: '3', from: 'ai', text: 'Precisa sim. O carregamento é das 7h às 16h. Você já tem lona?', time: '14:02', status: 'lida' },
  ]);
  return (
    <Card flush>
      <ChatThread label="Conversa com João Pereira" messages={messages} />
      <ChatComposer suggestions={['Confirmar horário de carregamento', 'Pedir foto do CRLV-e']}
        onSend={(text) => setMessages([...messages, { id: String(messages.length + 1), from: 'out', text, time: '14:05', status: 'enviada' }])} />
    </Card>
  );
}
