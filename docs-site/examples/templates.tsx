import { useState } from 'react';
import { Bell, Bookmark, FileText, Plus, Search, Truck, UserRound, Users } from 'lucide-react';
import { Accordion, AnimatedLogo, Avatar, Badge, BottomNav, Breadcrumb, Button, Card, CategoryCard, ChatComposer, ChatThread, Checkbox, ChipGroup, DatePicker, DocumentCard, EventCalendar, Footer, FreightCard, FreightStatusBadge, Funnel, Input, KpiCard, KpiGrid, LocationMap, Logo, NewsList, PageHeader, Pagination, Price, RadioGroup, Rating, ReportForm, RouteLine, SearchInput, Select, StateBox, StatusList, Steps, Tabs, Textarea, Timeline, Topbar, VariationChart, VehiclePicker, formatWeight, normalizeText, useToast, type ChatMessage, type Freight } from '@ubi-cargas/components';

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

export function Login() {
  const [erro, setErro] = useState('');
  return (
    <div style={{ display: 'grid', placeItems: 'center', minHeight: 560, padding: 20, background: 'var(--surface-institutional)' }}>
      <div style={{ width: 'min(100%, 400px)' }}>
        <Card>
          <form className="uc-stack" onSubmit={(e) => { e.preventDefault(); setErro('E-mail ou senha não conferem. Tente de novo ou recupere a senha.'); }}>
            <div style={{ display: 'grid', justifyItems: 'center', gap: 14, padding: '8px 0' }}><AnimatedLogo variant="estrada" height={76} /><PageHeader title="Entrar no portal" /></div>
            <Input label="E-mail" type="email" autoComplete="username" required />
            <Input label="Senha" type="password" autoComplete="current-password" required error={erro || undefined} />
            <div className="uc-row-between" style={{ alignItems: 'center' }}><Checkbox label="Continuar conectado" /><Button variant="ghost" size="sm" href="#/recuperar">Esqueci a senha</Button></div>
            <Button type="submit" size="lg" block>Entrar</Button>
            <Button variant="outline" block href="#/cadastro">Cadastrar transportadora</Button>
          </form>
        </Card>
      </div>
    </div>
  );
}

export function DetalheDoFrete() {
  const f = FRETES[0]!;
  return (
    <div className="uc-stack" style={{ padding: 20 }}>
      <PageHeader breadcrumb={<Breadcrumb items={[{ label: 'Fretes', href: '#/fretes' }, { label: f.code }]} />} title={f.cargo} subtitle={`${f.code}, publicado há 14 min por Marina Souza`} actions={<><Button variant="outline">Pausar</Button><Button>Ajustar valor</Button></>} />
      <Card><div className="uc-stack"><div className="uc-row-between" style={{ alignItems: 'center' }}><FreightStatusBadge status="ativa" /><Price size="lg" value={f.price} advance={f.advance} /></div><RouteLine horizontal origin={f.origin} destination={f.destination} /></div></Card>
      <Tabs label="Frete" tabs={[
        { id: 'geral', label: 'Visão geral', content: <div className="uc-stack"><Funnel steps={[{ label: 'Visualizaram', value: 1240 }, { label: 'Abriram', value: 412 }, { label: 'Interessados', value: 96 }]} /><div className="uc-grid"><Card title="Requisitos">{f.specs?.join(', ')}, {formatWeight(f.weightKg)}</Card><Card title="Documentos do motorista"><DocumentCard name="CNH" state="aprovado" expires="2029-08-14" /></Card></div><LocationMap title="Coleta" address="Armazém 4, Dourados, MS" lat={-22.2231} lng={-54.812} /></div> },
        { id: 'interessados', label: 'Interessados', count: 2, content: <StatusList items={[{ id: '1', title: 'João Pereira', description: 'Bitrem graneleiro, Dourados', badge: <Rating value={4.9} count={214} />, action: <Button size="sm" variant="whatsapp">Conversar</Button> }, { id: '2', title: 'Ana Lima', description: 'Rodotrem, Maringá', badge: <Rating value={4.7} count={96} />, action: <Button size="sm" variant="whatsapp">Conversar</Button> }]} /> },
        { id: 'viagem', label: 'Viagem', content: <Timeline items={[{ id: '1', title: 'Publicado', time: 'hoje, 14:20' }, { id: '2', title: 'Negociação', time: 'agora', state: 'current' }, { id: '3', title: 'Coleta', time: '28/12', state: 'pending' }]} /> },
      ]} />
    </div>
  );
}

export function SitePublico() {
  const marca = <Logo src="./marca/SVG/negativa.svg" srcOnDark="./marca/SVG/branca.svg" height={40} />;
  return (
    <div>
      <Topbar tone="institutional" logo={marca} items={[{ label: 'Motorista', href: '#/s1' }, { label: 'Transportadora', href: '#/s2' }, { label: 'Notícias', href: '#/s3' }]} end={<Button variant="accent" size="sm" href="#/entrar">Entrar</Button>} />
      <div style={{ background: 'var(--surface-institutional)', color: 'var(--on-brand-primary)', padding: '56px 24px', display: 'grid', gap: 18, justifyItems: 'start' }}>
        <p style={{ margin: 0, fontSize: 'clamp(28px, 5vw, 46px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.03em', maxWidth: '16ch' }}>Frete certo para o seu caminhão</p>
        <p style={{ margin: 0, fontSize: 16, maxWidth: '46ch' }}>Veja o valor antes de ligar e negocie direto com a transportadora pelo WhatsApp.</p>
        <Button variant="accent" size="lg">Buscar fretes</Button>
      </div>
      <div className="uc-stack" style={{ padding: 24, gap: 28 }}>
        <div className="uc-grid"><CategoryCard featured headingLevel={2} title="Sou motorista" description="Encontre cargas compatíveis com seu veículo." href="#/motorista" icon={<Truck />} meta="1.240 fretes abertos" /><CategoryCard headingLevel={2} title="Sou transportadora" description="Publique e receba interessados no mesmo dia." href="#/transportadora" icon={<Users />} /><CategoryCard headingLevel={2} title="Documentos" description="Saiba o que enviar e por quanto tempo vale." href="#/ajuda" icon={<FileText />} /></div>
        <div className="uc-grid"><Card title="Notícias"><NewsList headingLevel={3} items={[{ id: '1', title: 'Safra aumenta a procura por graneleiros', date: '2026-12-21', href: '#/noticia/1', image: './exemplos/foto-1.svg' }, { id: '2', title: 'Como preparar o caminhão para o fim de ano', date: '2026-12-18', href: '#/noticia/2', image: './exemplos/foto-2.svg' }]} /></Card>
          <Card title="Dúvidas"><Accordion single items={[{ id: '1', title: 'Quanto custa para o motorista?', content: 'Buscar e negociar fretes é gratuito.', open: true }, { id: '2', title: 'Como sei se a empresa é confiável?', content: 'Veja o selo de verificada e a nota de outros motoristas.' }]} /></Card></div>
      </div>
      <Footer logo={marca} legal="UBI Cargas. Todos os direitos reservados." groups={[{ title: 'Produto', links: [{ label: 'App do motorista', href: '#/app' }, { label: 'Portal', href: '#/portal' }] }, { title: 'Ajuda', links: [{ label: 'Falar com o suporte', href: '#/suporte' }] }]} />
    </div>
  );
}

export function CentralDeConversas() {
  const [quem, setQuem] = useState('João Pereira');
  const [enviadas, setEnviadas] = useState<ChatMessage[]>([]);
  const pessoas = [{ nome: 'João Pereira', frete: 'UBI-4829', aviso: true }, { nome: 'Ana Lima', frete: 'UBI-4829' }, { nome: 'Carlos Souza', frete: 'UBI-4831' }];
  return (
    <div className="uc-grid" style={{ padding: 20, alignItems: 'start' }}>
      <Card title="Conversas" subtitle="Seu WhatsApp"><StatusList items={pessoas.map((p) => ({ id: p.nome, title: p.nome, description: p.frete, badge: p.aviso ? <Badge tone="warning">Aguarda você</Badge> : undefined, action: <Button size="xs" variant={quem === p.nome ? 'primary' : 'outline'} aria-pressed={quem === p.nome} onClick={() => { setQuem(p.nome); setEnviadas([]); }}>Abrir</Button> }))} /></Card>
      <Card flush title={quem} subtitle="Bitrem graneleiro, Dourados, MS">
        <ChatThread label={`Conversa com ${quem}`} messages={[{ id: '1', from: 'in', author: quem, text: 'Boa tarde! O frete ainda está aberto?', time: '16:40' }, { id: '2', from: 'ai', text: 'Está sim. Você tem lona e rastreador?', time: '16:40', status: 'lida' }, { id: '3', from: 'system', text: 'Assistente IA pausada. A conversa aguarda você.' }, ...enviadas]} />
        <ChatComposer suggestions={['Confirmar a coleta às 7h', 'Pedir foto do CRLV-e']} onSend={(text) => setEnviadas([...enviadas, { id: `e${enviadas.length}`, from: 'out', text, time: '16:52', status: 'enviada' }])} />
      </Card>
    </div>
  );
}

export function AgendaERelatorios() {
  const toast = useToast();
  return (
    <div className="uc-stack" style={{ padding: 20 }}>
      <PageHeader title="Agenda e relatórios" subtitle="Dezembro de 2026" />
      <div className="uc-grid"><VariationChart label="Fretes fechados" max={40} from={{ label: 'nov', value: 32 }} to={{ label: 'dez', value: 38 }} /><VariationChart label="Cancelamentos" max={40} lowerIsBetter from={{ label: 'nov', value: 9 }} to={{ label: 'dez', value: 5 }} /></div>
      <EventCalendar label="Coletas" defaultDate="2026-12-28" events={[{ id: '1', title: 'Coleta UBI-4829', date: '2026-12-28', time: '07:00', detail: 'Dourados a Paranaguá' }, { id: '2', title: 'Entrega UBI-4831', date: '2026-12-24', time: '16:00', tone: 'success' }]} />
      <ReportForm title="Fretes do período" description="Valores, rotas e motoristas." onGenerate={(f) => toast(`Relatório em ${f.toUpperCase()} pronto`)}><DatePicker label="De" defaultValue="2026-12-01" /><DatePicker label="Até" defaultValue="2026-12-23" /></ReportForm>
    </div>
  );
}
