/** Formatação e validação brasileiras. Sem React: pode ser usado no servidor e no React Native. */

const digits = (v: string) => v.replace(/\D/g, '');
const alnum = (v: string) => v.toUpperCase().replace(/[^A-Z0-9]/g, '');

/** Aplica um molde progressivo: "#" recebe o próximo caractere, o resto é literal. */
function applyMask(value: string, mask: string): string {
  let out = '';
  let i = 0;
  for (const m of mask) {
    if (i >= value.length) break;
    out += m === '#' ? value[i++] : m;
  }
  return out;
}

/** 000.000.000-00 */
export const formatCPF = (v: string) => applyMask(digits(v).slice(0, 11), '###.###.###-##');

/** 00.000.000/0000-00. Aceita também o CNPJ alfanumérico. */
export const formatCNPJ = (v: string) => applyMask(alnum(v).slice(0, 14), '##.###.###/####-##');

/** (00) 00000-0000 ou (00) 0000-0000. Descarta o +55. */
export function formatPhone(v: string): string {
  let d = digits(v);
  if (d.length > 11 && d.startsWith('55')) d = d.slice(2);
  return applyMask(d.slice(0, 11), d.length > 10 ? '(##) #####-####' : '(##) ####-####');
}

/** 00000-000 */
export const formatCEP = (v: string) => applyMask(digits(v).slice(0, 8), '#####-###');

/** ABC-1D23 ou ABC-1234 */
export const formatPlate = (v: string) => applyMask(alnum(v).slice(0, 7), '###-####');

/** Esconde o miolo do CPF: ***.482.910-** */
export function maskCPF(v: string): string {
  const d = digits(v);
  return d.length === 11 ? `***.${d.slice(3, 6)}.${d.slice(6, 9)}-**` : '';
}

export function isValidCPF(v: string): boolean {
  const d = digits(v);
  if (d.length !== 11 || /^(\d)\1+$/.test(d)) return false;
  const dv = (n: number) => {
    let s = 0;
    for (let i = 0; i < n; i++) s += Number(d[i]) * (n + 1 - i);
    return ((s * 10) % 11) % 10;
  };
  return dv(9) === Number(d[9]) && dv(10) === Number(d[10]);
}

/** Valida CNPJ numérico e alfanumérico (letras valem o código ASCII menos 48). */
export function isValidCNPJ(v: string): boolean {
  const c = alnum(v);
  if (!/^[A-Z0-9]{12}\d{2}$/.test(c) || /^(.)\1+$/.test(c)) return false;
  const dv = (n: number) => {
    let s = 0;
    for (let i = 0; i < n; i++) s += (c.charCodeAt(i) - 48) * (((n - 1 - i) % 8) + 2);
    const r = s % 11;
    return r < 2 ? 0 : 11 - r;
  };
  return dv(12) === Number(c[12]) && dv(13) === Number(c[13]);
}

/** Placa Mercosul (ABC1D23) ou antiga (ABC1234). */
export const isValidPlate = (v: string) => /^[A-Z]{3}\d[A-Z0-9]\d{2}$/.test(alnum(v));

const num = (v: number, min = 0, max = min) =>
  v.toLocaleString('pt-BR', { minimumFractionDigits: min, maximumFractionDigits: max });

/** R$ 15.800. Mostra centavos só quando existem ou quando pedidos. */
export function formatMoney(v: number, options: { cents?: boolean } = {}): string {
  const cents = options.cents ?? !Number.isInteger(v);
  return `${v < 0 ? '-' : ''}R$\u00a0${num(Math.abs(v), cents ? 2 : 0)}`;
}

/** Peso em kg vira "37 t" ou "650 kg". */
export const formatWeight = (kg: number) =>
  kg < 1000 ? `${num(kg)}\u00a0kg` : `${num(kg / 1000, 0, 2)}\u00a0t`;

/** 2.145 km */
export const formatDistance = (km: number) => `${num(km)}\u00a0km`;

export const formatNumber = (v: number, decimals = 0) => num(v, decimals);

/** 70% (recebe 0 a 100) */
export const formatPercent = (v: number, decimals = 0) => `${num(v, 0, decimals)}%`;

/** Lê "2026-12-17" como data local, sem o deslize de um dia do fuso. */
export function parseDate(v: Date | string): Date {
  if (v instanceof Date) return v;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : new Date(v);
}

/** 17/12/2026 */
export const formatDate = (v: Date | string) => parseDate(v).toLocaleDateString('pt-BR');

/** 17/12/2026 às 16:40 */
export function formatDateTime(v: Date | string): string {
  const d = parseDate(v);
  return `${d.toLocaleDateString('pt-BR')} às ${d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;
}

/** agora, há 14 min, há 3 h, há 2 dias; depois de 7 dias mostra a data. */
export function formatRelative(v: Date | string, now: Date = new Date()): string {
  const min = Math.floor((now.getTime() - parseDate(v).getTime()) / 60000);
  if (min < 1) return 'agora';
  if (min < 60) return `há ${min} min`;
  if (min < 1440) return `há ${Math.floor(min / 60)} h`;
  const days = Math.floor(min / 1440);
  return days <= 7 ? `há ${days} ${days === 1 ? 'dia' : 'dias'}` : formatDate(v);
}

/** Dias até a data (negativo quando já passou), contando dias de calendário. */
export function daysUntil(v: Date | string, now: Date = new Date()): number {
  const d = parseDate(v);
  return Math.round(
    (Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000,
  );
}

/** plural(3, 'frete') → "3 fretes" */
export const plural = (n: number, one: string, many = `${one}s`) => `${num(n)} ${n === 1 ? one : many}`;

/** Iniciais para avatar: "AgroSul Logística" → "AL" */
export function initials(name: string): string {
  const w = name.trim().split(/\s+/).filter((p) => !/^(d[aeo]s?|e)$/i.test(p));
  return ((w[0]?.[0] ?? '') + (w.length > 1 ? (w[w.length - 1]?.[0] ?? '') : '')).toUpperCase();
}

/** Texto sem acento e em minúsculas, para busca. */
export const normalizeText = (v: string) => v.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

export type MaskName = 'cpf' | 'cnpj' | 'telefone' | 'cep' | 'placa';
export const MASKS: Record<MaskName, (v: string) => string> = {
  cpf: formatCPF, cnpj: formatCNPJ, telefone: formatPhone, cep: formatCEP, placa: formatPlate,
};

/** Data local em AAAA-MM-DD, o formato que os campos de data usam. */
export function toISODate(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** Lê 28/12/2026. Devolve AAAA-MM-DD, ou vazio se a data não existir. */
export function parseBRDate(v: string): string {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v.trim());
  if (!m) return '';
  const d = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
  return d.getDate() === Number(m[1]) && d.getMonth() === Number(m[2]) - 1 ? toISODate(d) : '';
}

/** Sim ou Não. Sem valor, "Não informado". */
export const formatBoolean = (v: boolean | null | undefined, yes = 'Sim', no = 'Não') => (v == null ? 'Não informado' : v ? yes : no);

/** Só os números: "(67) 9999" → "679999" */
export const onlyDigits = digits;

/** Só letras e espaços, com acento: "José 3º" → "José " */
export const onlyLetters = (v: string) => v.replace(/[^\p{L}\s]/gu, '');

/** Corta no limite, sem quebrar palavra, e põe reticências. */
export function truncateText(v: string, max: number): string {
  if (v.length <= max) return v;
  const cut = v.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).trimEnd()}…`;
}

/** Texto para valor ausente: nulo, indefinido ou vazio. */
export const orElse = (v: string | number | null | undefined, fallback = 'Não informado') => (v == null || v === '' ? fallback : String(v));

/** Nome próprio: "JOÃO DA SILVA" → "João da Silva" */
export const properName = (v: string) =>
  v.toLocaleLowerCase('pt-BR').replace(/\S+/g, (w, i: number) => (i > 0 && /^(d[aeo]s?|e)$/.test(w) ? w : w.charAt(0).toLocaleUpperCase('pt-BR') + w.slice(1)));

/** Endereço que pode ir para um link: http, https, mailto, tel ou caminho do próprio site. O resto vira "#". */
export function safeUrl(v: string): string {
  const u = v.trim();
  if (/^(https?:|mailto:|tel:)/i.test(u)) return u;
  return /^(\/(?![/\\])|#|\.{1,2}\/|\?)/.test(u) ? u : '#';
}

/** Chave de acesso de NF-e ou CT-e em grupos de 4. */
export const formatAccessKey = (v: string) => digits(v).slice(0, 44).replace(/(\d{4})(?=\d)/g, '$1 ');

/** Confere os 44 dígitos e o verificador da chave de NF-e ou CT-e. */
export function isValidAccessKey(v: string): boolean {
  const d = digits(v);
  if (d.length !== 44) return false;
  let s = 0;
  for (let i = 0; i < 43; i++) s += Number(d[42 - i]) * ((i % 8) + 2);
  const r = s % 11;
  return Number(d[43]) === (r < 2 ? 0 : 11 - r);
}
