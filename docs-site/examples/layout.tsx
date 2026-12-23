import { useState } from 'react';
import { ArrowDown, Bell, Bookmark, Building2, Copy, FileText, House, MoreHorizontal, Pause, Search, Settings, Truck, Trash2, UserRound, Users } from 'lucide-react';
import { Accordion, Avatar, BottomNav, Breadcrumb, Button, Card, CommandSearch, DropdownMenu, Footer, LinkList, Logo, OnThisPage, PageHeader, Pagination, Sidebar, SortControl, Steps, Tabs, Topbar } from '@ubi-cargas/components';

export function CardBasic() {
  return (
    <div className="uc-grid">
      <Card headingLevel={4} title="Contato do frete" subtitle="Visível após o interesse" action={<Button size="xs" variant="ghost">Editar</Button>} footer={<small>Atualizado há 14 min</small>}>
        Marina Souza, (67) 99999-0000
      </Card>
      <Card headingLevel={4} surface="secondary" title="Bloco recuado">Para agrupar dentro de outro cartão.</Card>
      <Card headingLevel={4} surface="attention" title="Pendência">Falta enviar o comprovante de residência.</Card>
    </div>
  );
}

export function PageHeaderBasic() {
  return <PageHeader title="Meus fretes" subtitle="24 ativos, 3 expiram hoje"
    breadcrumb={<Breadcrumb items={[{ label: 'Painel', href: '#/' }, { label: 'Meus fretes' }]} />}
    actions={<><Button variant="outline">Importar planilha</Button><Button>Publicar frete</Button></>} />;
}

export function LogoBasic() {
  return (
    <div className="uc-row" style={{ gap: 24 }}>
      <Logo src="./marca/SVG/principal.svg" srcOnDark="./marca/SVG/branca.svg" />
      <div style={{ background: 'var(--surface-institutional)', padding: 14, borderRadius: 8 }}><Logo src="./marca/SVG/negativa.svg" srcOnDark="./marca/SVG/branca.svg" /></div>
    </div>
  );
}

export function TopbarLight() {
  return <Topbar logo={<Logo src="./marca/SVG/principal.svg" srcOnDark="./marca/SVG/branca.svg" />}
    items={[{ label: 'Painel', href: '#/a', active: true }, { label: 'Fretes', href: '#/b' }, { label: 'Interessados', href: '#/c', badge: 8 }]}
    end={<><Button variant="ghost" iconOnly aria-label="Avisos"><Bell aria-hidden /></Button><Avatar imageOnly name="Marina Souza" /></>} />;
}

export function TopbarInstitutional() {
  return <Topbar tone="institutional" logo={<Logo src="./marca/SVG/negativa.svg" srcOnDark="./marca/SVG/branca.svg" />}
    items={[{ label: 'Visão geral', href: '#/a', active: true }, { label: 'Motoristas', href: '#/b' }]} />;
}

export function SidebarBasic() {
  return (
    <div style={{ maxWidth: 240 }}>
      <Sidebar label="Menu do admin" groups={[
        { label: 'Operação', items: [{ label: 'Visão geral', href: '#/a', icon: <House aria-hidden />, active: true }, { label: 'Fretes', href: '#/b', icon: <Truck aria-hidden /> }, { label: 'Documentos', href: '#/c', icon: <FileText aria-hidden />, badge: 12 }] },
        { label: 'Cadastros', items: [{ label: 'Motoristas', href: '#/d', icon: <Users aria-hidden /> }, { label: 'Transportadoras', href: '#/e', icon: <Building2 aria-hidden /> }] },
      ]} />
    </div>
  );
}

export function BottomNavBasic() {
  return (
    <div style={{ maxWidth: 390 }}>
      <BottomNav items={[
        { label: 'Fretes', href: '#/a', icon: <Search aria-hidden />, active: true }, { label: 'Salvos', href: '#/b', icon: <Bookmark aria-hidden /> },
        { label: 'Avisos', href: '#/c', icon: <Bell aria-hidden />, badge: 3 }, { label: 'Perfil', href: '#/d', icon: <UserRound aria-hidden /> },
      ]} />
    </div>
  );
}

export function FooterBasic() {
  return <Footer logo={<Logo src="./marca/SVG/negativa.svg" srcOnDark="./marca/SVG/branca.svg" height={56} />} legal="UBI Cargas. Todos os direitos reservados."
    groups={[{ title: 'Motorista', links: [{ label: 'Buscar fretes', href: '#/a' }, { label: 'Baixar o app', href: '#/b' }] }, { title: 'Transportadora', links: [{ label: 'Publicar frete', href: '#/c' }, { label: 'Planos', href: '#/d' }] }]} />;
}

export function TabsBasic() {
  return <Tabs label="Situação dos fretes" tabs={[
    { id: 'ativos', label: 'Ativos', count: 24, content: 'Fretes visíveis para motoristas.' },
    { id: 'pausados', label: 'Pausados', count: 2, content: 'Fretes fora da busca até você reativar.' },
    { id: 'encerrados', label: 'Encerrados', content: 'Histórico dos últimos 12 meses.' },
  ]} />;
}

export function AccordionBasic() {
  return <Accordion single items={[
    { id: '1', title: 'Quando recebo o adiantamento?', content: 'Depois do carregamento, conforme o combinado no anúncio.', open: true },
    { id: '2', title: 'Quais documentos preciso enviar?', content: 'CNH com EAR, CRLV-e de cada veículo e RNTRC ativo.' },
    { id: '3', title: 'Posso cancelar um acordo?', content: 'Sim. Avise a transportadora pelo app antes da coleta.' },
  ]} />;
}

export function StepsBasic() {
  return <Steps current={1} steps={['Carga', 'Rota', 'Veículo', 'Valor', 'Revisão']} />;
}

export function StepsCompact() {
  return <div style={{ maxWidth: 340 }}><Steps compact current={2} steps={['Dados pessoais', 'CNH', 'Veículo', 'Regiões']} /></div>;
}

export function BreadcrumbBasic() {
  return <Breadcrumb items={[{ label: 'Painel', href: '#/' }, { label: 'Fretes', href: '#/fretes' }, { label: 'UBI-4829' }]} />;
}

export function MenuBasic() {
  return <DropdownMenu trigger={<MoreHorizontal aria-hidden />} buttonProps={{ iconOnly: true, 'aria-label': 'Ações do frete UBI-4829' }} items={[
    { label: 'Duplicar', icon: <Copy aria-hidden />, onSelect: () => undefined }, { label: 'Pausar', icon: <Pause aria-hidden />, onSelect: () => undefined },
    'separator', { label: 'Encerrar', icon: <Trash2 aria-hidden />, danger: true, onSelect: () => undefined },
  ]} />;
}

export function PaginationBasic() {
  const [page, setPage] = useState(6);
  const [size, setSize] = useState(10);
  return <Pagination page={page} pageSize={size} total={248} onPageChange={setPage} pageSizes={[10, 25, 50]} onPageSizeChange={(s) => { setSize(s); setPage(1); }} />;
}

export function SortBasic() {
  const [sort, setSort] = useState({ by: 'valor', asc: false });
  return <SortControl value={sort.by} ascending={sort.asc} onChange={(by, asc) => setSort({ by, asc })} options={[{ value: 'valor', label: 'Valor do frete' }, { value: 'distancia', label: 'Distância' }, { value: 'coleta', label: 'Data de coleta' }]} />;
}

export function LinkListBasic() {
  return <LinkList items={[
    { label: 'Meus veículos', description: '2 cadastrados', href: '#/a', icon: <Truck aria-hidden /> },
    { label: 'Documentos', description: '1 a vencer', href: '#/b', icon: <FileText aria-hidden /> },
    { label: 'Preferências', href: '#/c', icon: <Settings aria-hidden /> },
  ]} />;
}

export function CommandBasic() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState('');
  return (
    <div className="uc-row">
      <Button variant="outline" iconLeft={<Search aria-hidden />} onClick={() => setOpen(true)}>Buscar no painel</Button>{msg}
      <CommandSearch open={open} onClose={() => setOpen(false)} placeholder="Buscar frete, motorista ou página" onSelect={(id) => setMsg(`Abrir: ${id}`)} items={[
        { id: 'UBI-4829', label: 'UBI-4829', description: 'Soja, Dourados a Paranaguá', group: 'Frete' },
        { id: 'motoristas', label: 'Motoristas', group: 'Página' }, { id: 'documentos', label: 'Documentos em análise', group: 'Página', keywords: 'cnh crlv' },
      ]} />
    </div>
  );
}

export function TocBasic() {
  return <div style={{ maxWidth: 220 }}><OnThisPage items={[{ id: 'toc-carga', label: 'Carga' }, { id: 'toc-rota', label: 'Rota' }, { id: 'toc-valor', label: 'Valor' }]} /></div>;
}

export function PageHeaderSimple() {
  return <PageHeader title="Documentos" subtitle="Envie e acompanhe a validade" actions={<Button variant="outline" iconLeft={<ArrowDown aria-hidden />}>Baixar todos</Button>} />;
}
