import { useState } from 'react';
import { ArrowRight, MessageCircle, Pencil, Plus, Trash2 } from 'lucide-react';
import { Button, Checkbox, ChipGroup, Combobox, FileUpload, Input, RadioGroup, SearchInput, Select, Textarea, Toggle, isValidCNPJ } from '@ubi-cargas/components';

export function ButtonVariants() {
  return (
    <div className="uc-row">
      <Button>Publicar frete</Button>
      <Button variant="outline">Salvar rascunho</Button>
      <Button variant="ghost">Cancelar</Button>
      <Button variant="accent">Destacar frete</Button>
      <Button variant="whatsapp" iconLeft={<MessageCircle aria-hidden />}>Chamar no WhatsApp</Button>
      <Button variant="danger-outline">Encerrar</Button>
      <Button variant="danger">Encerrar frete</Button>
    </div>
  );
}

export function ButtonSizes() {
  return (
    <div className="uc-row">
      <Button size="xs">Extra pequeno</Button>
      <Button size="sm">Pequeno</Button>
      <Button>Médio</Button>
      <Button size="lg">Grande (app)</Button>
    </div>
  );
}

export function ButtonStates() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="uc-row">
      <Button iconLeft={<Plus aria-hidden />}>Novo frete</Button>
      <Button variant="outline" iconRight={<ArrowRight aria-hidden />}>Continuar</Button>
      <Button variant="outline" iconOnly aria-label="Editar frete"><Pencil aria-hidden /></Button>
      <Button loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1800); }}>Salvar</Button>
      <Button disabled>Indisponível</Button>
    </div>
  );
}

export function InputBasic() {
  return (
    <div className="uc-grid">
      <Input label="Cidade de coleta" placeholder="Campo Grande, MS" required />
      <Input label="Valor do frete" prefix="R$" inputMode="numeric" hint="Deixe vazio para “A combinar”" />
      <Input label="Distância" suffix="km" inputMode="numeric" defaultValue="1.014" />
      <Input label="Data de coleta" type="date" />
    </div>
  );
}

export function InputMasks() {
  const [cnpj, setCnpj] = useState('12.ABC.345/01DE-35');
  return (
    <div className="uc-grid">
      <Input label="CNPJ" mask="cnpj" value={cnpj} onChange={(e) => setCnpj(e.target.value)}
        error={cnpj && !isValidCNPJ(cnpj) ? 'Confira o CNPJ: os dígitos finais não batem' : undefined}
        hint="Aceita o formato com letras" />
      <Input label="CPF" mask="cpf" placeholder="000.000.000-00" />
      <Input label="WhatsApp" mask="telefone" placeholder="(67) 00000-0000" />
      <Input label="CEP" mask="cep" placeholder="00000-000" />
      <Input label="Placa" mask="placa" placeholder="ABC-1D23" />
    </div>
  );
}

export function InputError() {
  return (
    <div className="uc-grid">
      <Input label="E-mail" type="email" defaultValue="contato@" error="Complete o e-mail, como nome@empresa.com.br" />
      <Input label="Código do frete" value="UBI-4829" disabled hint="Gerado na publicação" />
    </div>
  );
}

export function TextareaBasic() {
  return <Textarea label="Observações da carga" maxLength={280} hint="Horário de carregamento, exigências do pátio" defaultValue="Carregamento das 7h às 16h. Apresentar CNH e CRLV na portaria." />;
}

export function SelectBasic() {
  return (
    <div className="uc-grid">
      <Select label="Tipo de carga" placeholder="Selecione" options={[
        { value: 'graos', label: 'Grãos' }, { value: 'fertilizante', label: 'Fertilizante' }, { value: 'refrigerada', label: 'Refrigerada' },
      ]} />
      <Select label="Forma de pagamento" placeholder="Selecione" required error="Escolha como o motorista será pago" options={[
        { value: 'pix', label: 'Pix' }, { value: 'conta', label: 'Depósito em conta' },
      ]} />
    </div>
  );
}

const CIDADES = [
  { value: 'cgr', label: 'Campo Grande, MS' }, { value: 'dou', label: 'Dourados, MS' }, { value: 'tls', label: 'Três Lagoas, MS' },
  { value: 'ron', label: 'Rondonópolis, MT' }, { value: 'sts', label: 'Santos, SP' }, { value: 'png', label: 'Paranaguá, PR' },
];

export function ComboboxSingle() {
  return <Combobox label="Cidade de entrega" options={CIDADES} placeholder="Digite a cidade" hint="A busca ignora acentos" />;
}

export function ComboboxMultiple() {
  const [regioes, setRegioes] = useState(['cgr', 'dou']);
  return <Combobox multiple label="Cidades de interesse" options={CIDADES} value={regioes} onChange={setRegioes} />;
}

export function CheckboxBasic() {
  const [sel, setSel] = useState(['lona']);
  const itens = [{ id: 'lona', nome: 'Lona' }, { id: 'rastreador', nome: 'Rastreador' }, { id: 'cintas', nome: 'Cintas' }];
  return (
    <div>
      <Checkbox label="Todas as exigências" checked={sel.length === itens.length} indeterminate={sel.length > 0 && sel.length < itens.length}
        onChange={(e) => setSel(e.target.checked ? itens.map((i) => i.id) : [])} />
      {itens.map((i) => (
        <Checkbox key={i.id} label={i.nome} checked={sel.includes(i.id)}
          onChange={(e) => setSel(e.target.checked ? [...sel, i.id] : sel.filter((s) => s !== i.id))} />
      ))}
    </div>
  );
}

export function RadioBasic() {
  return <RadioGroup label="Quem paga o pedágio?" defaultValue="empresa" options={[
    { value: 'empresa', label: 'Transportadora' }, { value: 'motorista', label: 'Motorista', description: 'Informe no anúncio' },
  ]} />;
}

export function RadioCards() {
  return <RadioGroup cards label="Tipo de carga" defaultValue="completa" options={[
    { value: 'completa', label: 'Carga completa', description: 'Ocupa o veículo inteiro' },
    { value: 'complemento', label: 'Complemento', description: 'Divide espaço com outra carga' },
  ]} />;
}

export function ToggleBasic() {
  const [on, setOn] = useState(true);
  return (
    <div>
      <Toggle label="Receber fretes no WhatsApp" description="Só cargas compatíveis com seu veículo" checked={on} onChange={setOn} />
      <Toggle label="Mostrar meu telefone" description="Liberado depois do acordo" disabled />
    </div>
  );
}

export function SearchBasic() {
  const [busca, setBusca] = useState('soja');
  return <SearchInput label="Buscar por carga, rota ou código" value={busca} onChange={setBusca} />;
}

export function ChipsBasic() {
  return <ChipGroup label="Filtrar fretes" defaultValue={['compativel']} options={[
    { value: 'compativel', label: 'Compatíveis' }, { value: 'perto', label: 'Perto de mim' }, { value: 'adiantamento', label: 'Com adiantamento' }, { value: 'hoje', label: 'Coleta hoje' },
  ]} />;
}

export function UploadBasic() {
  return <FileUpload label="CRLV-e do cavalo" accept=".pdf,image/*" hint="PDF ou foto, até 10 MB" />;
}

export function UploadMultiple() {
  return <FileUpload multiple label="Fotos do veículo" accept="image/*" maxSizeMB={5} hint="Frente, laterais e traseira, até 5 MB cada" />;
}

export function ButtonDestructive() {
  return <Button variant="danger-outline" size="sm" iconLeft={<Trash2 aria-hidden />}>Excluir rascunho</Button>;
}
