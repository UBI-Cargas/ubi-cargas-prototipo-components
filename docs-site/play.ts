import * as U from '@ubi-cargas/components';
import type { Play } from './catalog';

const OPCOES = [{ value: 'a', label: 'Grãos' }, { value: 'b', label: 'Fertilizante' }, { value: 'c', label: 'Refrigerada' }];

/** Ponto de partida da aba Testar. Os controles saem das propriedades do componente. */
export const PLAY: Record<string, Play> = {
  Button: { component: U.Button, props: { children: 'Publicar frete', variant: 'primary', size: 'md', loading: false, block: false, disabled: false }, only: ['children', 'variant', 'size', 'loading', 'block', 'disabled'] },
  Input: { component: U.Input, props: { label: 'CPF', mask: 'cpf', placeholder: '000.000.000-00', hint: 'Só números', error: '', hideLabel: false, disabled: false }, only: ['label', 'mask', 'placeholder', 'hint', 'error', 'hideLabel', 'disabled'] },
  Textarea: { component: U.Textarea, props: { label: 'Observações', hint: 'Exigências do pátio', error: '' } },
  Select: { component: U.Select, props: { label: 'Tipo de carga', options: OPCOES, placeholder: 'Selecione', hint: '', error: '', hideLabel: false } },
  Combobox: { component: U.Combobox, props: { label: 'Tipo de carga', options: OPCOES, multiple: false, placeholder: 'Digite para buscar', hint: '', error: '', disabled: false }, only: ['label', 'multiple', 'placeholder', 'hint', 'error', 'disabled'] },
  Checkbox: { component: U.Checkbox, props: { label: 'Lona', description: 'Obrigatória para grãos', indeterminate: false }, only: ['label', 'description', 'indeterminate'] },
  RadioGroup: { component: U.RadioGroup, props: { label: 'Tipo de carga', options: OPCOES, defaultValue: 'a', cards: false }, only: ['label', 'cards'] },
  Toggle: { component: U.Toggle, props: { label: 'Receber avisos', description: 'No WhatsApp', disabled: false }, only: ['label', 'description', 'disabled'] },
  FileUpload: { component: U.FileUpload, props: { label: 'CRLV-e', hint: 'PDF ou foto', multiple: false, maxSizeMB: 10 }, only: ['label', 'hint', 'multiple', 'maxSizeMB'] },
  DatePicker: { component: U.DatePicker, props: { label: 'Data de coleta', hint: '', error: '', required: false, disabled: false }, only: ['label', 'hint', 'error', 'required', 'disabled'] },
  SignaturePad: { component: U.SignaturePad, props: { label: 'Assinatura', hint: 'Assine com o dedo ou com o mouse', error: '' } },
  Alert: { component: U.Alert, props: { tone: 'warning', title: 'CRLV-e vence em 12 dias', children: 'Envie o novo documento.' }, only: ['tone', 'title', 'children'] },
  Spinner: { component: U.Spinner, props: { label: 'Buscando fretes', block: false } },
  Skeleton: { component: U.Skeleton, props: { lines: 3 }, only: ['lines'] },
  StateBox: { component: U.StateBox, props: { kind: 'empty', title: 'Nenhum frete nesta rota', children: 'Amplie a região.' }, only: ['kind', 'title', 'children'] },
  OfflineBar: { component: U.OfflineBar, props: { updatedAt: '14:32' } },
  Card: { component: U.Card, props: { title: 'Contato do frete', subtitle: 'Visível após o interesse', surface: 'primary', flush: false, children: 'Marina Souza' }, only: ['title', 'subtitle', 'surface', 'flush', 'children'] },
  PageHeader: { component: U.PageHeader, props: { title: 'Meus fretes', subtitle: '24 ativos' } },
  Steps: { component: U.Steps, props: { steps: ['Carga', 'Rota', 'Veículo', 'Valor'], current: 1, compact: false } },
  CategoryCard: { component: U.CategoryCard, props: { title: 'Buscar fretes', description: 'Cargas compatíveis com seu veículo.', href: '#/fretes', meta: '1.240 abertos', featured: false }, only: ['title', 'description', 'meta', 'featured'] },
  Badge: { component: U.Badge, props: { tone: 'success', children: 'Ativa' } },
  Avatar: { component: U.Avatar, props: { name: 'João Pereira', detail: 'Motorista', tone: 'solid', imageOnly: false }, only: ['name', 'detail', 'tone', 'imageOnly'] },
  KpiCard: { component: U.KpiCard, props: { label: 'Fretes fechados', value: '38', detail: '6 a mais que em novembro', hero: true } },
  VariationChart: { component: U.VariationChart, props: { label: 'Fretes fechados', from: { label: 'nov', value: 32 }, to: { label: 'dez', value: 38 }, max: 40, lowerIsBetter: false } },
  RouteLine: { component: U.RouteLine, props: { origin: 'Dourados, MS', destination: 'Paranaguá, PR', originDetail: '1.014 km', destinationDetail: '37 t', horizontal: false } },
  Price: { component: U.Price, props: { value: 15800, advance: 70, size: 'md' } },
  Rating: { component: U.Rating, props: { value: 4.8, count: 214 } },
  Reputation: { component: U.Reputation, props: { score: 4.8, count: 214, verified: true } },
  FreightStatusBadge: { component: U.FreightStatusBadge, props: { status: 'ativa' } },
  DocumentCard: { component: U.DocumentCard, props: { name: 'CNH', state: 'a-vencer', expires: '2027-01-04', reason: '' }, only: ['name', 'state', 'expires', 'reason'] },
  AnimatedLogo: { component: U.AnimatedLogo, props: { variant: 'estrada', tone: 'auto', height: 120, loop: true }, only: ['variant', 'tone', 'height', 'loop'] },
  SystemBrand: { component: U.SystemBrand, props: { logo: null, name: 'Admin', description: 'Cadastros e auditoria', stacked: false }, only: ['name', 'description', 'stacked'] },
  VideoPlayer: { component: U.VideoPlayer, props: { src: 'https://youtu.be/aqz-KE-bpKQ', title: 'Vídeo de demonstração', duration: '10:34' }, only: ['src', 'title', 'duration'] },
};
