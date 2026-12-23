import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { expect, test, vi } from 'vitest';
import * as U from '@ubi-cargas/components';

const { Button, ChatComposer, Combobox, DataTable, DropdownMenu, FileUpload, FreightCard, Input, Modal, Price, Tabs, ToastProvider, UbiProvider, documentStateFromExpiry, pageWindow, useToast } = U;
const OPTS = [{ value: 'sp', label: 'São Paulo' }, { value: 'cg', label: 'Campo Grande' }, { value: 'do', label: 'Dourados' }];

test('Button: loading bloqueia, padrão não envia formulário e href usa o link do app', async () => {
  const click = vi.fn();
  render(<UbiProvider link={(p) => <a data-router {...p} />}><Button loading onClick={click}>Salvar</Button><Button>Ação</Button><Button href="/fretes">Fretes</Button></UbiProvider>);
  await userEvent.click(screen.getByRole('button', { name: 'Salvar' }));
  expect(click).not.toHaveBeenCalled();
  expect(screen.getByRole('button', { name: 'Ação' }).getAttribute('type')).toBe('button');
  expect(screen.getByRole('link', { name: 'Fretes' }).hasAttribute('data-router')).toBe(true);
});

test('Input: máscara e erro ligado ao campo', async () => {
  render(<Input label="CNPJ" mask="cnpj" error="Confira o CNPJ" />);
  const i = screen.getByLabelText('CNPJ') as HTMLInputElement;
  await userEvent.type(i, '12abc34501de35');
  expect(i.value).toBe('12.ABC.345/01DE-35');
  expect(document.getElementById(i.getAttribute('aria-describedby')!)?.textContent).toBe('Confira o CNPJ');
});

test('Combobox: busca sem acento, teclado, Backspace e Esc', async () => {
  const change = vi.fn();
  render(<Combobox multiple label="Cidade" options={OPTS} onChange={change} />);
  const c = screen.getByRole('combobox');
  await userEvent.type(c, 'sao{Enter}');
  expect(change).toHaveBeenLastCalledWith(['sp']);
  await userEvent.type(c, '{Backspace}');
  expect(change).toHaveBeenLastCalledWith([]);
  await userEvent.keyboard('{Escape}');
  expect(c.getAttribute('aria-expanded')).toBe('false');
});

test('DropdownMenu: teclado e devolução do foco', async () => {
  const pick = vi.fn();
  render(<DropdownMenu trigger="Ações" items={[{ label: 'Duplicar', onSelect: () => undefined }, { label: 'Pausar', onSelect: pick }]} />);
  const b = screen.getByRole('button', { name: 'Ações' });
  await userEvent.click(b);
  expect(document.activeElement?.textContent).toBe('Duplicar');
  await userEvent.keyboard('{ArrowDown}{Enter}');
  expect(pick).toHaveBeenCalledOnce();
  expect(document.activeElement).toBe(b);
});

test('CommandSearch: abre com foco na busca e escolhe com Enter', async () => {
  const pick = vi.fn();
  render(<U.CommandSearch open onClose={() => undefined} onSelect={pick} items={[{ id: 'a', label: 'Fretes' }, { id: 'b', label: 'Motoristas' }]} />);
  await userEvent.keyboard('moto{Enter}');
  expect(pick).toHaveBeenCalledWith('b');
});

test('Tabs: setas pulam abas desabilitadas', async () => {
  render(<Tabs label="x" tabs={[{ id: 'a', label: 'A', content: 'um' }, { id: 'b', label: 'B', content: 'dois', disabled: true }, { id: 'c', label: 'C', content: 'três' }]} />);
  await userEvent.click(screen.getByRole('tab', { name: 'A' }));
  await userEvent.keyboard('{ArrowRight}');
  expect(screen.getByRole('tabpanel').textContent).toBe('três');
});

test('DataTable: ordena números e seleciona todos', async () => {
  function T() {
    const [sel, setSel] = useState<string[]>([]);
    return <><DataTable caption="t" rows={[{ id: 'a', v: 9400 }, { id: 'b', v: 18200 }, { id: 'c', v: 500 }]} rowKey={(r) => r.id} selected={sel} onSelectedChange={setSel} columns={[{ key: 'v', header: 'Valor', sortValue: (r) => r.v }]} /><output>{sel.join()}</output></>;
  }
  render(<T />);
  const values = () => screen.getAllByRole('row').slice(1).map((r) => within(r).getAllByRole('cell')[1]?.textContent);
  await userEvent.click(screen.getByRole('button', { name: 'Valor' }));
  expect(values()).toEqual(['500', '9400', '18200']);
  await userEvent.click(screen.getByRole('button', { name: 'Valor' }));
  expect(values()).toEqual(['18200', '9400', '500']);
  await userEvent.click(screen.getByLabelText('Selecionar todos'));
  expect(screen.getByRole('status').textContent).toBe('a,b,c');
});

test('FileUpload: recusa tipo e tamanho com mensagem', () => {
  const change = vi.fn();
  render(<FileUpload multiple label="CNH" accept=".pdf" maxSizeMB={1} onChange={change} />);
  const big = new File(['x'], 'grande.pdf'); Object.defineProperty(big, 'size', { value: 2 * 1048576 });
  const ok = new File(['x'], 'cnh.pdf');
  fireEvent.change(document.querySelector('input')!, { target: { files: [new File(['x'], 'nota.exe'), big, ok] } });
  expect(change).toHaveBeenCalledWith([ok]);
  expect(screen.getByRole('alert').textContent).toMatch(/nota\.exe, grande\.pdf/);
});

test('Modal: Esc e X fecham', async () => {
  const close = vi.fn();
  render(<Modal open onClose={close} title="Ajustar valor">oi</Modal>);
  fireEvent(screen.getByRole('dialog', { name: 'Ajustar valor' }), new Event('cancel', { cancelable: true }));
  await userEvent.click(screen.getByRole('button', { name: 'Fechar' }));
  expect(close).toHaveBeenCalledTimes(2);
});

test('Toast: sucesso some, erro fica', () => {
  vi.useFakeTimers();
  function T() { const t = useToast(); return <button onClick={() => { t('Salvo'); t('Falhou', { tone: 'danger' }); }}>ir</button>; }
  render(<ToastProvider><T /></ToastProvider>);
  fireEvent.click(screen.getByText('ir'));
  act(() => { vi.advanceTimersByTime(6000); });
  vi.useRealTimers();
  expect(screen.queryByText('Salvo')).toBeNull();
  expect(screen.getByText('Falhou')).toBeTruthy();
});

test('FreightCard e Price: sem valor é "A combinar"', () => {
  render(<><FreightCard href="/f/1" freight={{ code: 'UBI-1', cargo: 'Soja', origin: 'A, MS', destination: 'B, PR', distanceKm: 10, weightKg: 1000, price: null }} /><Price value={0} /></>);
  expect(screen.getByText('A combinar')).toBeTruthy();
  expect(screen.getByRole('link', { name: 'Soja' }).getAttribute('href')).toBe('/f/1');
});

test('ChatComposer: Enter envia, Shift+Enter quebra linha, sugestão não envia', async () => {
  const send = vi.fn();
  render(<ChatComposer onSend={send} suggestions={['Pedir CRLV']} />);
  await userEvent.click(screen.getByRole('button', { name: 'Pedir CRLV' }));
  expect(send).not.toHaveBeenCalled();
  await userEvent.type(screen.getByLabelText('Mensagem'), '{Shift>}{Enter}{/Shift}ok{Enter}');
  expect(send).toHaveBeenCalledWith('Pedir CRLV\nok');
});

test('documentos e paginação', () => {
  const now = new Date(2026, 11, 23);
  expect(['2026-12-22', '2026-12-23', '2027-01-22', '2027-01-23'].map((d) => documentStateFromExpiry(d, now))).toEqual(['vencido', 'a-vencer', 'a-vencer', 'aprovado']);
  expect(pageWindow(1, 25)).toEqual([1, 2, 3, 4, 5, 0, 25]);
  expect(pageWindow(6, 25)).toEqual([1, 0, 5, 6, 7, 0, 25]);
  expect(pageWindow(25, 25)).toEqual([1, 0, 21, 22, 23, 24, 25]);
});
