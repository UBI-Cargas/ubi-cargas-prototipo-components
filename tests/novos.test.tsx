import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readFileSync } from 'node:fs';
import { useState } from 'react';
import { expect, test, vi } from 'vitest';
import * as U from '@ubi-cargas/components';
import { BRAND } from '../src/components/brand-paths';

test('logo animada: usa o vetor oficial, avisa o fim e repete em loop', () => {
  const svg = readFileSync('docs-site/public/marca/SVG/principal.svg', 'utf8').replace(/\s/g, '');
  const igual = [BRAND.u, ...BRAND.pista, BRAND.i, ...BRAND.cargas].every((d) => svg.includes(d.replace(/\s/g, '')));
  expect(igual).toBe(true);
  expect(svg).toContain(BRAND.b.replace(/\s/g, ''));
  vi.useFakeTimers();
  const fim = vi.fn();
  render(<U.AnimatedLogo variant="chegada" loop onFinish={fim} />);
  act(() => { vi.advanceTimersByTime(U.LOGO_ANIMATIONS.chegada + 10); });
  expect(fim).toHaveBeenCalledTimes(1);
  act(() => { vi.advanceTimersByTime(1100); });
  act(() => { vi.advanceTimersByTime(U.LOGO_ANIMATIONS.chegada + 10); });
  expect(fim).toHaveBeenCalledTimes(2);
  vi.useRealTimers();
  expect(screen.getByRole('img', { name: 'UBI Cargas' })).toBeTruthy();
});

test('Splash: sai da tela depois de fechar', () => {
  vi.useFakeTimers();
  const { rerender } = render(<U.Splash open progress={40} message="Abrindo" />);
  expect(screen.getByRole('status').textContent).toBe('Abrindo 40%');
  rerender(<U.Splash open={false} />);
  act(() => { vi.advanceTimersByTime(400); });
  vi.useRealTimers();
  expect(screen.queryByRole('status')).toBeNull();
});

test('DatePicker: digita, recusa data inexistente e fora do limite, escolhe pelo teclado', async () => {
  const change = vi.fn();
  render(<U.DatePicker label="Coleta" defaultValue="2026-12-28" min="2026-12-10" onChange={change} />);
  const campo = screen.getByLabelText('Coleta') as HTMLInputElement;
  expect(campo.value).toBe('28/12/2026');
  await userEvent.clear(campo);
  await userEvent.type(campo, '31022027');
  expect(screen.getByText('Essa data não existe')).toBeTruthy();
  await userEvent.clear(campo);
  await userEvent.type(campo, '01122026');
  expect(screen.getByText('A partir de 10/12/2026')).toBeTruthy();
  expect(change).not.toHaveBeenCalledWith('2026-12-01');
  await userEvent.clear(campo);
  await userEvent.type(campo, '30122026');
  expect(change).toHaveBeenLastCalledWith('2026-12-30');
  await userEvent.click(screen.getByRole('button', { name: 'Abrir calendário' }));
  expect(document.activeElement?.textContent).toBe('30');
  await userEvent.keyboard('{ArrowDown}{Enter}');
  expect(change).toHaveBeenLastCalledWith('2027-01-06');
  expect(document.activeElement).toBe(campo);
});

test('DateRangePicker: ordem trocada e atalho', async () => {
  const change = vi.fn();
  render(<U.DateRangePicker label="Período" today="2026-12-23" onChange={change} />);
  await userEvent.click(screen.getByRole('button', { name: /Período/ }));
  await userEvent.click(screen.getByRole('button', { name: /^quinta-feira, 17 de dezembro/ }));
  await userEvent.click(screen.getByRole('button', { name: /^quinta-feira, 10 de dezembro/ }));
  expect(change).toHaveBeenLastCalledWith({ from: '2026-12-10', to: '2026-12-17' });
  await userEvent.click(screen.getByRole('button', { name: /Período/ }));
  await userEvent.click(screen.getByRole('button', { name: 'Este mês' }));
  expect(change).toHaveBeenLastCalledWith({ from: '2026-12-01', to: '2026-12-31' });
});

test('monthWeeks cobre o mês inteiro, de domingo a sábado', () => {
  const w = U.monthWeeks('2026-12-15');
  expect([w[0]?.[0], w.at(-1)?.[6], w.length]).toEqual(['2026-11-29', '2027-01-02', 5]);
  expect(U.monthWeeks('2026-02-10')).toHaveLength(4);
});

test('EventCalendar: mostra os eventos do dia escolhido', async () => {
  const click = vi.fn();
  render(<U.EventCalendar label="Agenda" defaultDate="2026-12-28" onEventClick={click} events={[{ id: '1', title: 'Coleta A', date: '2026-12-28', time: '13:00' }, { id: '2', title: 'Coleta B', date: '2026-12-30' }]} />);
  await userEvent.click(screen.getByRole('button', { name: 'Coleta A' }));
  expect(click).toHaveBeenCalledWith(expect.objectContaining({ id: '1' }));
  await userEvent.click(screen.getByRole('button', { name: /30 de dezembro de 2026, 1 evento$/ }));
  expect(screen.getByRole('button', { name: 'Coleta B' })).toBeTruthy();
});

test('SortableList: setas mudam a ordem e anunciam', async () => {
  function T() {
    const [l, setL] = useState(['a', 'b', 'c']);
    return <><U.SortableList label="Paradas" items={l.map((i) => ({ id: i, label: i.toUpperCase() }))} onReorder={setL} /><output>{l.join()}</output></>;
  }
  const { container } = render(<T />);
  screen.getByRole('button', { name: /Mover A/ }).focus();
  await userEvent.keyboard('{ArrowDown}');
  expect(container.querySelector('output')?.textContent).toBe('b,a,c');
  expect(screen.getByText('A, posição 2 de 3')).toBeTruthy();
});

test('SortableList: arrasta por vários lugares em um gesto só', () => {
  const rect = vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
    const n = [...(this.parentElement?.children ?? [])].indexOf(this);
    return { top: n * 50, bottom: n * 50 + 50, left: 0, right: 100, width: 100, height: 50, x: 0, y: n * 50 } as DOMRect;
  });
  function T() {
    const [l, setL] = useState(['a', 'b', 'c', 'd']);
    return <><U.SortableList label="Paradas" items={l.map((i) => ({ id: i, label: i }))} onReorder={setL} /><output>{l.join()}</output></>;
  }
  const { container } = render(<T />);
  fireEvent.pointerDown(screen.getByRole('button', { name: /Mover a/ }));
  for (const clientY of [70, 120, 190]) fireEvent.pointerMove(window, { clientY });
  fireEvent.pointerUp(window);
  fireEvent.pointerMove(window, { clientY: 10 });
  rect.mockRestore();
  expect(container.querySelector('output')?.textContent).toBe('b,c,d,a');
});

test('KanbanBoard: move pelo menu', async () => {
  const move = vi.fn();
  render(<U.KanbanBoard label="Quadro" onMove={move} columns={[{ id: 'x', title: 'Novos', items: [{ id: '1', label: 'João' }] }, { id: 'y', title: 'Acordo', items: [] }]} />);
  await userEvent.click(screen.getByRole('button', { name: 'Mover João' }));
  await userEvent.click(screen.getByRole('menuitem', { name: 'Acordo' }));
  expect(move).toHaveBeenCalledWith('1', 'y');
});

test('TreeView: abre, entra e volta pelo teclado', async () => {
  render(<U.TreeView label="Regiões" nodes={[{ id: 'co', label: 'Centro-Oeste', children: [{ id: 'ms', label: 'MS' }] }, { id: 's', label: 'Sul' }]} />);
  screen.getByRole('treeitem', { name: /Centro/ }).focus();
  await userEvent.keyboard('{ArrowRight}{ArrowRight}');
  expect(document.activeElement?.textContent).toBe('MS');
  await userEvent.keyboard('{ArrowLeft}{End}');
  expect(document.activeElement?.textContent).toBe('Sul');
});

test('DataTable: linhas em árvore e escolha de colunas', async () => {
  type L = { id: string; v: number; f?: L[] };
  render(<U.DataTable<L> columnPicker caption="t" rows={[{ id: 'pai', v: 2, f: [{ id: 'filho', v: 1 }] }]} rowKey={(l) => l.id} getChildren={(l) => l.f} columns={[{ key: 'id', header: 'Nome' }, { key: 'v', header: 'Valor' }]} />);
  expect(screen.queryByText('filho')).toBeNull();
  await userEvent.click(screen.getByRole('button', { name: 'Itens de pai' }));
  expect(screen.getByText('filho')).toBeTruthy();
  await userEvent.click(screen.getByRole('button', { name: 'Colunas' }));
  await userEvent.click(screen.getByRole('checkbox', { name: 'Valor' }));
  expect(screen.queryByRole('columnheader', { name: 'Valor' })).toBeNull();
  expect((screen.getByRole('checkbox', { name: 'Nome' }) as HTMLInputElement).disabled).toBe(true);
});

test('sanitizeHtml: tira script, evento, estilo e link perigoso', () => {
  expect(U.sanitizeHtml('<p onclick="x()">Oi <b>João</b><script>alert(1)</script></p>')).toBe('<p>Oi <strong>João</strong></p>');
  expect(U.sanitizeHtml('<a href="javascript:alert(1)">x</a>')).toBe('<a href="#" rel="noreferrer">x</a>');
  expect(U.sanitizeHtml('<a href=" java\nscript:alert(1)">x</a><img src=x onerror=alert(1)><iframe src=x></iframe>')).toBe('<a href="#" rel="noreferrer">x</a>');
  expect(U.sanitizeHtml('<div><span style="color:red">a</span></div>')).toBe('<p>a</p>');
  expect(U.sanitizeHtml('<p><br></p>')).toBe('');
});

test('videoSource reconhece os serviços e o VideoPlayer só carrega no clique', async () => {
  expect(U.videoSource('https://www.youtube.com/watch?t=3&v=aqz-KE-bpKQ').src).toContain('youtube-nocookie.com/embed/aqz-KE-bpKQ');
  expect(U.videoSource('https://vimeo.com/123456').src).toContain('player.vimeo.com/video/123456');
  expect(U.videoSource('https://drive.google.com/file/d/1AbC_x/view').src).toBe('https://drive.google.com/file/d/1AbC_x/preview');
  expect(U.videoSource('/a.mp4').kind).toBe('file');
  const { container } = render(<U.VideoPlayer src="https://youtu.be/aqz-KE-bpKQ" title="Ajuda" />);
  expect(container.querySelector('iframe')).toBeNull();
  await userEvent.click(screen.getByRole('button', { name: 'Assistir: Ajuda' }));
  expect(container.querySelector('iframe')?.title).toBe('Ajuda');
});

test('BarcodeScanner: sem câmera, aceita digitação e valida', async () => {
  const got = vi.fn();
  render(<U.BarcodeScanner label="Código" onDetect={got} validate={(c) => (c.length < 4 ? 'Curto demais' : undefined)} />);
  await userEvent.click(screen.getByRole('button', { name: 'Ler com a câmera' }));
  expect(screen.getByText(/não lê códigos pela câmera/)).toBeTruthy();
  await userEvent.type(screen.getByLabelText('Código'), '12{Enter}');
  expect(screen.getByText('Curto demais')).toBeTruthy();
  await userEvent.type(screen.getByLabelText('Código'), '34{Enter}');
  expect(got.mock.calls).toEqual([['1234']]);
});

test('SignaturePad: devolve SVG e apaga', () => {
  const change = vi.fn();
  render(<U.SignaturePad label="Assinatura" onChange={change} />);
  const pad = screen.getByRole('img', { name: 'Assinatura' });
  fireEvent.pointerDown(pad, { clientX: 1, clientY: 1 });
  fireEvent.pointerMove(pad, { clientX: 2, clientY: 2 });
  fireEvent.pointerUp(pad);
  expect(change.mock.calls[0]?.[0]).toMatch(/^<svg .*<path d="M/);
  fireEvent.click(screen.getByRole('button', { name: 'Apagar' }));
  expect(change).toHaveBeenLastCalledWith(null);
});

test('DocumentSigner: exige escolha e aceite', async () => {
  const sign = vi.fn();
  render(<U.DocumentSigner onSign={sign} documents={[{ id: '1', name: 'Contrato' }, { id: '2', name: 'Termo', signed: true }]} />);
  const b = screen.getByRole('button', { name: 'Assinar documento' }) as HTMLButtonElement;
  await userEvent.click(screen.getByLabelText('Selecionar Contrato'));
  expect(b.disabled).toBe(true);
  await userEvent.click(screen.getByLabelText(/Li os documentos/));
  await userEvent.click(b);
  expect(sign).toHaveBeenCalledWith(['1']);
});

test('BrazilMap: campo e clique escolhem o estado', async () => {
  const change = vi.fn();
  const { container } = render(<U.BrazilMap label="Fretes" values={{ MS: 10 }} onChange={change} />);
  expect(container.querySelectorAll('.uc-map > svg path')).toHaveLength(27);
  await userEvent.selectOptions(screen.getByLabelText('Estado'), 'MS');
  expect(change).toHaveBeenLastCalledWith('MS');
  expect(container.querySelector('figcaption')?.textContent).toBe('Mato Grosso do Sul 10');
});

test('useConfirm: responde sim e não; useLoading: só aparece depois de 300 ms', async () => {
  const log: boolean[] = [];
  function A() { const c = U.useConfirm(); return <button onClick={async () => log.push(await c({ title: 'Encerrar?', confirmLabel: 'Encerrar' }))}>ir</button>; }
  render(<U.ConfirmProvider><A /></U.ConfirmProvider>);
  await userEvent.click(screen.getByText('ir'));
  await userEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Encerrar' }));
  await userEvent.click(screen.getByText('ir'));
  await userEvent.click(screen.getByRole('button', { name: 'Voltar' }));
  expect(log).toEqual([true, false]);
  vi.useFakeTimers();
  let done = () => {};
  function B() { const l = U.useLoading(); return <button onClick={() => l.track(new Promise<void>((r) => { done = r; }), 'Sincronizando')}>sync</button>; }
  render(<U.LoadingProvider><B /></U.LoadingProvider>);
  fireEvent.click(screen.getByText('sync'));
  act(() => { vi.advanceTimersByTime(200); });
  expect(screen.queryByText('Sincronizando')).toBeNull();
  act(() => { vi.advanceTimersByTime(200); });
  expect(screen.getByText('Sincronizando')).toBeTruthy();
  await act(async () => { done(); await Promise.resolve(); await Promise.resolve(); });
  vi.useRealTimers();
  expect(screen.queryByText('Sincronizando')).toBeNull();
});

test('createApi: monta a consulta, avisa o 401 e traduz falhas', async () => {
  const calls: [string, RequestInit][] = [];
  const reply = (status: number, body = '') => (async (u: string, i: RequestInit) => { calls.push([u, i]); return new Response(body, { status }); }) as unknown as typeof fetch;
  const ok = U.createApi({ baseUrl: '/api', headers: () => ({ Authorization: 'Bearer x' }), fetch: reply(200, '{"n":1}') });
  expect(await ok.get('/fretes', { q: 'soja', pagina: 2, uf: undefined })).toEqual({ n: 1 });
  expect(calls[0]?.[0]).toBe('/api/fretes?q=soja&pagina=2');
  expect(await ok.post('/fretes', { a: 1 })).toEqual({ n: 1 });
  expect(calls[1]?.[1].body).toBe('{"a":1}');
  const saiu = vi.fn();
  await expect(U.createApi({ baseUrl: '', onUnauthorized: saiu, fetch: reply(401) }).get('/x')).rejects.toMatchObject({ status: 401, message: 'Sua sessão terminou. Entre de novo.' });
  expect(saiu).toHaveBeenCalledOnce();
  await expect(U.createApi({ baseUrl: '', fetch: (async () => { throw new TypeError('x'); }) as typeof fetch }).get('/x')).rejects.toMatchObject({ status: 0 });
});

test('NoticeBar, Carousel e PhotoGallery', async () => {
  render(<><U.NoticeBar items={[{ id: '1', text: 'Um' }, { id: '2', text: 'Dois' }]} /><U.PhotoGallery label="Fotos" items={[{ id: '1', src: 'a', alt: 'Frente' }, { id: '2', src: 'b', alt: 'Lado' }]} /></>);
  await userEvent.click(screen.getByRole('button', { name: 'Aviso anterior' }));
  expect(screen.getByText('Dois')).toBeTruthy();
  await userEvent.click(screen.getByRole('button', { name: 'Ampliar Frente' }));
  await userEvent.click(screen.getByRole('button', { name: 'Próxima' }));
  expect(screen.getByRole('dialog', { name: 'Lado' })).toBeTruthy();
});
