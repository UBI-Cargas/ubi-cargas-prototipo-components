import { useState } from 'react';
import { ApiError, Button, ConfirmProvider, Input, LoadingProvider, Select, SessionProvider, createApi, daysUntil, formatAccessKey, formatBoolean, formatCEP, formatCNPJ, formatCPF, formatDate, formatDateTime, formatDistance, formatMoney, formatPhone, formatPlate, formatRelative, formatWeight, isValidAccessKey, isValidCNPJ, isValidCPF, isValidPlate, maskCPF, onlyDigits, onlyLetters, orElse, plural, properName, safeUrl, truncateText, useConfirm, useLoading, usePageTitle, useSession } from '@ubi-cargas/components';

function BotaoEncerrar() {
  const confirm = useConfirm();
  const [msg, setMsg] = useState('');
  return <div className="uc-row"><Button variant="danger-outline" onClick={async () => setMsg((await confirm({ title: 'Encerrar o frete UBI-4829?', message: 'Os interessados serão avisados.', confirmLabel: 'Encerrar frete', danger: true })) ? 'Encerrado' : 'Mantido')}>Encerrar frete</Button><span role="status">{msg}</span></div>;
}

export function ConfirmHook() {
  return <ConfirmProvider><BotaoEncerrar /></ConfirmProvider>;
}

function BotaoSincronizar() {
  const { track, busy } = useLoading();
  return <Button variant="outline" disabled={busy} onClick={() => track(new Promise((r) => setTimeout(r, 2000)), 'Sincronizando fretes')}>{busy ? 'Sincronizando' : 'Sincronizar'}</Button>;
}

export function LoadingHook() {
  return <LoadingProvider><BotaoSincronizar /></LoadingProvider>;
}

function MenuDaConta() {
  const { user, can, signOut } = useSession();
  return user ? <div className="uc-row"><span>{user.name}, {user.company}</span>{can('admin') && <Button size="sm" variant="outline">Gerenciar equipe</Button>}<Button size="sm" variant="ghost" onClick={signOut}>Sair</Button></div> : <span role="status">Sessão encerrada</span>;
}

export function SessionHook() {
  const [dentro, setDentro] = useState(true);
  return <SessionProvider user={dentro ? { id: '1', name: 'Marina Souza', company: 'AgroSul Logística', roles: ['admin'] } : null} onSignOut={() => setDentro(false)}><MenuDaConta /></SessionProvider>;
}

export function ApiClient() {
  const [status, setStatus] = useState('403');
  const [msg, setMsg] = useState('');
  const testar = async () => {
    // Em produção, remova "fetch": aqui ele só simula a resposta do servidor.
    const api = createApi({ baseUrl: '/api', fetch: async () => new Response('{"fretes":24}', { status: Number(status) }) });
    try { setMsg(`Resposta: ${(await api.get<{ fretes: number }>('/resumo')).fretes} fretes`); } catch (e) { setMsg((e as ApiError).message); }
  };
  return <div className="uc-stack" style={{ maxWidth: 420 }}><Select label="O servidor responde" value={status} onChange={(e) => setStatus(e.target.value)} options={[['200', '200, tudo certo'], ['401', '401, sessão vencida'], ['403', '403, sem acesso'], ['404', '404, não existe'], ['409', '409, mudou no meio'], ['500', '500, falha']].map(([value, label]) => ({ value: value!, label: label! }))} /><div className="uc-row"><Button onClick={testar}>Chamar</Button><span role="status">{msg}</span></div></div>;
}

export function TitleHook() {
  const [n, setN] = useState(0);
  usePageTitle('Interessados', n);
  return <div className="uc-row"><Button variant="outline" onClick={() => setN(n + 1)}>Chegou um interessado</Button><span>Veja o título da aba: {n ? `(${n}) ` : ''}Interessados · UBI Cargas</span></div>;
}

export function DocumentFormats() {
  const [v, setV] = useState('52998224725');
  const linhas = [['formatCPF', formatCPF(v), isValidCPF(v)], ['maskCPF', maskCPF(v) || 'precisa de 11 números', null], ['formatCNPJ', formatCNPJ(v), isValidCNPJ(v)], ['formatPlate', formatPlate(v), isValidPlate(v)], ['formatAccessKey', formatAccessKey(v), isValidAccessKey(v)]] as const;
  return <div className="uc-stack"><Input label="Digite um documento" value={v} onChange={(e) => setV(e.target.value)} hint="CPF, CNPJ com ou sem letras, placa ou chave de CT-e" /><ul className="uc-statuslist">{linhas.map(([n, r, ok]) => <li key={n}><div><p><b>{r}</b></p><small>{n}{ok === null ? '' : ok ? ', válido' : ', não é válido'}</small></div></li>)}</ul></div>;
}

export function ValueFormats() {
  const [v, setV] = useState('15800');
  const n = Number(onlyDigits(v)) || 0;
  return <div className="uc-stack"><Input label="Digite um número" value={v} inputMode="numeric" onChange={(e) => setV(e.target.value)} /><ul className="uc-statuslist">{[['formatMoney', formatMoney(n)], ['formatWeight', formatWeight(n)], ['formatDistance', formatDistance(n)], ["plural(n, 'frete')", plural(n, 'frete')], ['formatPhone', formatPhone(v)], ['formatCEP', formatCEP(v)]].map(([f, r]) => <li key={f}><div><p><b>{r}</b></p><small>{f}</small></div></li>)}</ul></div>;
}

export function DateFormats() {
  const agora = new Date(2026, 11, 23, 16, 40);
  return <ul className="uc-statuslist">{[["formatDate('2026-12-28')", formatDate('2026-12-28')], ['formatDateTime(agora)', formatDateTime(agora)], ['formatRelative, 14 minutos antes', formatRelative(new Date(2026, 11, 23, 16, 26), agora)], ['formatRelative, ontem', formatRelative(new Date(2026, 11, 22, 16, 0), agora)], ["daysUntil('2027-01-04')", `${daysUntil('2027-01-04', agora)} dias`]].map(([f, r]) => <li key={f}><div><p><b>{r}</b></p><small>{f}</small></div></li>)}</ul>;
}

export function TextFormats() {
  const [v, setV] = useState('JOÃO DA SILVA 3º, motorista de bitrem graneleiro');
  return <div className="uc-stack"><Input label="Digite um texto" value={v} onChange={(e) => setV(e.target.value)} /><ul className="uc-statuslist">{[['properName', properName(v)], ['truncateText(texto, 24)', truncateText(v, 24)], ['onlyLetters', onlyLetters(v)], ['onlyDigits', onlyDigits(v)], ['orElse', orElse(v)], ['formatBoolean(texto !== "")', formatBoolean(v !== '')], ['safeUrl', safeUrl(v)]].map(([f, r]) => <li key={f}><div><p><b>{r || '(vazio)'}</b></p><small>{f}</small></div></li>)}</ul></div>;
}
