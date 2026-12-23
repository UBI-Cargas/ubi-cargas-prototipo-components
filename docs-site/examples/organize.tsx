import { useState } from 'react';
import { Building2, Folder, Truck, UserRound } from 'lucide-react';
import { BarcodeScanner, Card, ContactList, DataTable, DocumentSigner, KanbanBoard, OrgChart, ReportForm, RichTextEditor, SearchPage, SignaturePad, SortableList, StateBox, TreeView, VariationChart, formatAccessKey, formatMoney, formatWeight, isValidAccessKey, useToast, DatePicker, Input, Pagination, Select, Button } from '@ubi-cargas/components';

export function SortableBasic() {
  const [paradas, setParadas] = useState([{ id: 'a', label: 'Dourados, MS' }, { id: 'b', label: 'Maringá, PR' }, { id: 'c', label: 'Ponta Grossa, PR' }, { id: 'd', label: 'Paranaguá, PR' }]);
  return <div style={{ maxWidth: 420 }}><SortableList label="Paradas da rota" items={paradas} onReorder={(ids) => setParadas(ids.map((id) => paradas.find((p) => p.id === id)!))} /></div>;
}

export function KanbanBasic() {
  const [lugar, setLugar] = useState<Record<string, string>>({ João: 'novos', Ana: 'novos', Carlos: 'conversa', Rita: 'acordo' });
  const colunas = [{ id: 'novos', title: 'Interessados' }, { id: 'conversa', title: 'Em conversa' }, { id: 'acordo', title: 'Acordo' }];
  return <KanbanBoard label="Negociações do frete" onMove={(nome, coluna) => setLugar({ ...lugar, [nome]: coluna })} columns={colunas.map((c) => ({ ...c, items: Object.keys(lugar).filter((n) => lugar[n] === c.id).map((n) => ({ id: n, label: n, content: <><b>{n}</b><small>Bitrem graneleiro</small></> })) }))} />;
}

export function TreeBasic() {
  const [escolhido, setEscolhido] = useState('ms');
  return <div style={{ maxWidth: 380 }}><TreeView label="Regiões de atuação" selected={escolhido} onSelect={setEscolhido} defaultOpen={['co']} nodes={[
    { id: 'co', label: 'Centro-Oeste', icon: <Folder aria-hidden />, meta: '406', children: [{ id: 'ms', label: 'Mato Grosso do Sul', meta: '142' }, { id: 'mt', label: 'Mato Grosso', meta: '188' }, { id: 'go', label: 'Goiás', meta: '76' }] },
    { id: 'sul', label: 'Sul', icon: <Folder aria-hidden />, meta: '189', children: [{ id: 'pr', label: 'Paraná', meta: '97' }, { id: 'rs', label: 'Rio Grande do Sul', meta: '54' }, { id: 'sc', label: 'Santa Catarina', meta: '38' }] },
  ]} /></div>;
}

export function OrgBasic() {
  return <OrgChart label="Equipe da transportadora" root={{ id: '1', name: 'Marina Souza', role: 'Diretora', children: [
    { id: '2', name: 'Paulo Reis', role: 'Operação', children: [{ id: '4', name: 'Bia Nunes', role: 'Publicação' }, { id: '5', name: 'Leo Castro', role: 'Atendimento' }] },
    { id: '3', name: 'Carla Dias', role: 'Financeiro' },
  ] }} />;
}

export function SignatureBasic() {
  const [assinado, setAssinado] = useState(false);
  return <div style={{ maxWidth: 520 }}><SignaturePad label="Assinatura de quem recebeu a carga" onChange={(svg) => setAssinado(!!svg)} /><p role="status">{assinado ? 'Assinatura registrada' : 'Sem assinatura'}</p></div>;
}

export function SignerBasic() {
  const [docs, setDocs] = useState([{ id: '1', name: 'Contrato de frete UBI-4829', detail: 'PDF, 240 KB', href: '#/contrato' }, { id: '2', name: 'Termo de responsabilidade', detail: 'PDF, 90 KB', href: '#/termo' }, { id: '3', name: 'Cadastro do veículo', detail: 'Assinado em 20/12', href: '#/cadastro', signed: true }]);
  return <DocumentSigner documents={docs} onSign={(ids) => setDocs(docs.map((d) => (ids.includes(d.id) ? { ...d, signed: true, detail: 'Assinado agora' } : { ...d, signed: !!d.signed })))} />;
}

export function ScannerBasic() {
  const [chave, setChave] = useState('');
  return <div className="uc-stack" style={{ maxWidth: 560 }}><BarcodeScanner label="Chave do CT-e" onDetect={setChave} validate={(c) => (isValidAccessKey(c) ? undefined : 'A chave tem 44 números e termina com um dígito que confere os outros')} />{chave && <p role="status">Lida: <b className="uc-num">{formatAccessKey(chave)}</b></p>}</div>;
}

export function RichBasic() {
  return <RichTextEditor label="Descrição da vaga" hint="Negrito, listas e links. O resto é removido ao colar." defaultValue="<p>Carga <strong>paletizada</strong>, com:</p><ul><li>Lona obrigatória</li><li>Rastreador ativo</li></ul>" />;
}

export function VariationBasic() {
  return <div className="uc-grid"><VariationChart label="Fretes fechados" max={40} from={{ label: 'nov', value: 32 }} to={{ label: 'dez', value: 38 }} /><VariationChart label="Cancelamentos" max={40} lowerIsBetter from={{ label: 'nov', value: 9 }} to={{ label: 'dez', value: 5 }} /><VariationChart label="Publicados" max={40} from={{ label: 'nov', value: 36 }} to={{ label: 'dez', value: 31 }} /></div>;
}

export function TableTree() {
  type Linha = { nome: string; peso: number; valor: number; itens?: Linha[] };
  const linhas: Linha[] = [
    { nome: 'AgroSul Logística', peso: 111000, valor: 47400, itens: [{ nome: 'UBI-4829', peso: 37000, valor: 15800 }, { nome: 'UBI-4840', peso: 74000, valor: 31600 }] },
    { nome: 'Transportes Aurora', peso: 28000, valor: 9400, itens: [{ nome: 'UBI-4836', peso: 28000, valor: 9400 }] },
  ];
  return <Card flush><DataTable caption="Fretes por transportadora" rows={linhas} rowKey={(l) => l.nome} getChildren={(l) => l.itens} columns={[{ key: 'nome', header: 'Transportadora', sortValue: (l) => l.nome }, { key: 'peso', header: 'Peso', align: 'right', sortValue: (l) => l.peso, render: (l) => formatWeight(l.peso) }, { key: 'valor', header: 'Valor', align: 'right', sortValue: (l) => l.valor, render: (l) => formatMoney(l.valor) }]} /></Card>;
}

export function TableColumns() {
  return <DataTable columnPicker caption="Motoristas" rowKey={(m) => m.nome} rows={[{ nome: 'João Pereira', veiculo: 'Bitrem', cidade: 'Dourados, MS', nota: '4,9' }, { nome: 'Ana Lima', veiculo: 'Carreta LS', cidade: 'Maringá, PR', nota: '4,7' }]} columns={[{ key: 'nome', header: 'Nome' }, { key: 'veiculo', header: 'Veículo' }, { key: 'cidade', header: 'Cidade' }, { key: 'nota', header: 'Nota', align: 'right' }]} />;
}

export function SearchPageBasic() {
  const [busca, setBusca] = useState('');
  const [filtro, setFiltro] = useState('');
  const todos = [{ nome: 'João Pereira', cidade: 'Dourados, MS' }, { nome: 'Ana Lima', cidade: 'Maringá, PR' }, { nome: 'Carlos Souza', cidade: 'Campo Grande, MS' }];
  const linhas = todos.filter((t) => t.nome.toLowerCase().includes(filtro.toLowerCase()));
  return (
    <SearchPage title="Motoristas" subtitle="Cadastros da sua região" total={linhas.length} itemName="motorista" actions={<Button variant="outline">Exportar</Button>}
      filters={<><Input label="Nome" value={busca} onChange={(e) => setBusca(e.target.value)} /><Select label="Situação" placeholder="Todas" options={[{ value: 'ok', label: 'Aprovado' }, { value: 'an', label: 'Em análise' }]} /></>}
      moreFilters={<><Input label="Cidade" /><DatePicker label="Cadastrado desde" /></>} onFilter={() => setFiltro(busca)} onClear={() => { setBusca(''); setFiltro(''); }}>
      {linhas.length ? <Card flush><DataTable caption="Motoristas" rows={linhas} rowKey={(l) => l.nome} columns={[{ key: 'nome', header: 'Nome' }, { key: 'cidade', header: 'Cidade' }]} /></Card> : <StateBox title="Nenhum motorista com esse nome" />}
      <Pagination page={1} pageSize={10} total={linhas.length} onPageChange={() => undefined} />
    </SearchPage>
  );
}

export function ReportBasic() {
  const toast = useToast();
  const [gerando, setGerando] = useState(false);
  return <ReportForm title="Fretes fechados" description="Valores, rotas e motoristas do período." loading={gerando} onGenerate={(formato) => { setGerando(true); setTimeout(() => { setGerando(false); toast(`Relatório em ${formato.toUpperCase()} pronto`); }, 1200); }}><DatePicker label="De" defaultValue="2026-12-01" /><DatePicker label="Até" defaultValue="2026-12-23" /></ReportForm>;
}

export function ContactsBasic() {
  return <ContactList label="Contatos da operação" contacts={[
    { id: '1', name: 'Bia Nunes', role: 'Publicação de fretes', group: 'Operação', phone: '6733330001' }, { id: '2', name: 'Leo Castro', role: 'Atendimento', group: 'Operação', phone: '67999990002', whatsapp: true }, { id: '3', name: 'Carla Dias', role: 'Pagamentos', group: 'Financeiro', phone: '6733330003' },
  ]} />;
}

export function TreeIcons() {
  return <div style={{ maxWidth: 380 }}><TreeView label="Cadastros" defaultOpen={['e']} nodes={[{ id: 'e', label: 'AgroSul Logística', icon: <Building2 aria-hidden />, children: [{ id: 'm', label: 'João Pereira', icon: <UserRound aria-hidden />, children: [{ id: 'v', label: 'Bitrem ABC-1D23', icon: <Truck aria-hidden /> }] }] }]} /></div>;
}
