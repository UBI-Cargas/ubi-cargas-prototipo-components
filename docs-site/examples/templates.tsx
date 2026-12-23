import { useState } from 'react';
import { Bell, Bookmark, Plus, Search, UserRound } from 'lucide-react';
import { Avatar, BottomNav, Button, Card, ChipGroup, FreightCard, Input, KpiCard, KpiGrid, Logo, PageHeader, Pagination, RadioGroup, SearchInput, Select, StateBox, Steps, Textarea, Topbar, VehiclePicker, normalizeText, type Freight } from '@ubi-cargas/components';

const FRETES: Freight[] = [
  { code: 'UBI-4829', cargo: 'Soja a granel', origin: 'Dourados, MS', destination: 'Paranaguá, PR', distanceKm: 1014, weightKg: 37000, price: 15800, advance: 70, specs: ['Bitrem', 'Graneleiro'], status: 'ativa', pickupDate: '2026-12-28', company: { name: 'AgroSul Logística', rating: 4.8 } },
  { code: 'UBI-4831', cargo: 'Fertilizante ensacado', origin: 'Paranaguá, PR', destination: 'Rondonópolis, MT', distanceKm: 1690, weightKg: 32000, price: 18200, advance: 60, specs: ['Carreta LS', 'Grade baixa'], status: 'expira-hoje', pickupDate: '2026-12-24', company: { name: 'Nutrisafra', rating: 4.5 } },
  { code: 'UBI-4836', cargo: 'Celulose em fardos', origin: 'Três Lagoas, MS', destination: 'Santos, SP', distanceKm: 690, weightKg: 28000, price: null, specs: ['Carreta LS', 'Sider'], status: 'pausada', pickupDate: '2027-01-04', company: { name: 'Transportes Aurora', rating: 4.6 } },
];

export function ListaDeFretes() {
  const [busca, setBusca] = useState('');
  const [situacao, setSituacao] = useState(['todas']);
  const lista = FRETES.filter((f) => normalizeText(`${f.code} ${f.cargo} ${f.origin} ${f.destination}`).includes(normalizeText(busca)) && (situacao[0] === 'todas' || f.status === situacao[0]));
  return (
    <div>
      <Topbar logo={<Logo src="./marca/SVG/principal.svg" srcOnDark="./marca/SVG/branca.svg" />} end={<Avatar name="Marina Souza" detail="AgroSul Logística" />}
        items={[{ label: 'Painel', href: '#/p1' }, { label: 'Fretes', href: '#/p2', active: true }, { label: 'Interessados', href: '#/p3', badge: 8 }]} />
      <div className="uc-stack" style={{ padding: 20 }}>
        <PageHeader title="Meus fretes" subtitle="24 ativos, 3 expiram hoje" actions={<Button iconLeft={<Plus aria-hidden />}>Publicar frete</Button>} />
        <KpiGrid>
          <KpiCard hero label="Fechados no mês" value="38" detail="6 a mais que em novembro" />
          <KpiCard label="Interessados sem resposta" value="8" detail="O mais antigo há 2 h" />
          <KpiCard label="Expiram hoje" value="3" detail="Renove até as 18h" />
        </KpiGrid>
        <div className="uc-row">
          <div style={{ flex: '1 1 260px' }}><SearchInput label="Buscar por carga, rota ou código" value={busca} onChange={setBusca} /></div>
          <ChipGroup single label="Situação" value={situacao} onChange={setSituacao} options={[{ value: 'todas', label: 'Todas' }, { value: 'ativa', label: 'Ativas' }, { value: 'pausada', label: 'Pausadas' }]} />
        </div>
        {lista.length ? <div className="uc-grid">{lista.map((f) => <FreightCard key={f.code} view="company" freight={f} href={`#/frete/${f.code}`} headingLevel={2} footer={<><Avatar tone="soft" name="Marina Souza" /><Button size="xs" variant="outline">Interessados</Button></>} />)}</div>
          : <StateBox title="Nenhum frete encontrado" action={<Button variant="outline" onClick={() => { setBusca(''); setSituacao(['todas']); }}>Limpar filtros</Button>} />}
        <Pagination page={1} pageSize={3} total={24} onPageChange={() => undefined} />
      </div>
    </div>
  );
}

export function PublicarFrete() {
  const [etapa, setEtapa] = useState(0);
  const etapas = ['Carga', 'Rota', 'Veículo'];
  return (
    <div className="uc-stack" style={{ padding: 20, maxWidth: 780, margin: '0 auto' }}>
      <PageHeader title="Publicar frete" />
      <Steps steps={etapas} current={etapa} />
      <Card title={etapas[etapa]} footer={
        <div className="uc-row-between">
          <Button variant="outline" disabled={!etapa} onClick={() => setEtapa(etapa - 1)}>Voltar</Button>
          <Button onClick={() => setEtapa((etapa + 1) % etapas.length)}>{etapa === 2 ? 'Publicar frete' : 'Continuar'}</Button>
        </div>}>
        {etapa === 0 && <div className="uc-stack">
          <div className="uc-grid"><Input label="O que será transportado" required defaultValue="Soja a granel" /><Input label="Peso" suffix="t" inputMode="decimal" defaultValue="37" /></div>
          <RadioGroup cards label="Tipo de carga" defaultValue="completa" options={[{ value: 'completa', label: 'Carga completa' }, { value: 'complemento', label: 'Complemento' }]} />
          <Textarea label="Observações" maxLength={280} />
        </div>}
        {etapa === 1 && <div className="uc-grid"><Input label="Cidade de coleta" required /><Input label="Cidade de entrega" required /><Input label="Data de coleta" type="date" /><Select label="Pagamento" placeholder="Selecione" options={[{ value: 'pix', label: 'Pix' }, { value: 'conta', label: 'Depósito em conta' }]} /></div>}
        {etapa === 2 && <VehiclePicker defaultValue={['Bitrem']} />}
      </Card>
    </div>
  );
}

export function AppDoMotorista() {
  const [salvos, setSalvos] = useState(['UBI-4829']);
  return (
    <div style={{ maxWidth: 390, margin: '20px auto', border: '1px solid var(--border-default)', borderRadius: 16, overflow: 'hidden', background: 'var(--surface-canvas)' }}>
      <Topbar tone="institutional" logo={<Logo src="./marca/SVG/negativa.svg" srcOnDark="./marca/SVG/branca.svg" />} />
      <div className="uc-stack" style={{ padding: 14 }}>
        <PageHeader title="Fretes para você" subtitle="Bitrem graneleiro, a partir de Dourados" />
        <ChipGroup label="Filtros" defaultValue={['compativel']} options={[{ value: 'compativel', label: 'Compatíveis' }, { value: 'perto', label: 'Perto de mim' }]} />
        {FRETES.slice(0, 2).map((f, i) => <FreightCard key={f.code} freight={f} href={`#/frete/${f.code}`} headingLevel={2} postedAt={i ? 'há 2 h' : 'há 14 min'} saved={salvos.includes(f.code)}
          onSavedChange={(on) => setSalvos(on ? [...salvos, f.code] : salvos.filter((s) => s !== f.code))} />)}
      </div>
      <BottomNav items={[{ label: 'Fretes', href: '#/m1', icon: <Search aria-hidden />, active: true }, { label: 'Salvos', href: '#/m2', icon: <Bookmark aria-hidden /> }, { label: 'Avisos', href: '#/m3', icon: <Bell aria-hidden />, badge: 3 }, { label: 'Perfil', href: '#/m4', icon: <UserRound aria-hidden /> }]} />
    </div>
  );
}
