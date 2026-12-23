// @vitest-environment node
import { expect, test } from 'vitest';
import * as f from '../src/format';

const nb = (s: string) => s.replace(/\u00a0/g, ' ');

test('máscaras progressivas', () => {
  expect(f.formatCPF('5299822')).toBe('529.982.2');
  expect(f.formatCNPJ('12abc34501de35')).toBe('12.ABC.345/01DE-35');
  expect(f.formatPhone('5567999990000')).toBe('(67) 99999-0000');
  expect(f.formatPhone('6733330000')).toBe('(67) 3333-0000');
  expect(f.formatPlate('abc1d23')).toBe('ABC-1D23');
  expect(f.formatCEP('79002000')).toBe('79002-000');
  expect(f.maskCPF('52998224725')).toBe('***.982.247-**');
});

test('validação de documentos', () => {
  expect(f.isValidCNPJ('12.ABC.345/01DE-35')).toBe(true);
  expect(f.isValidCNPJ('11.222.333/0001-81')).toBe(true);
  expect(f.isValidCNPJ('11.222.333/0001-80')).toBe(false);
  expect(f.isValidCNPJ('00.000.000/0000-00')).toBe(false);
  expect(f.isValidCPF('529.982.247-25')).toBe(true);
  expect(f.isValidCPF('529.982.247-24')).toBe(false);
  expect(f.isValidCPF('111.111.111-11')).toBe(false);
  expect(f.isValidPlate('ABC1D23') && f.isValidPlate('ABC-1234')).toBe(true);
  expect(f.isValidPlate('AB12345')).toBe(false);
});

test('valores e medidas', () => {
  expect(nb(f.formatMoney(15800))).toBe('R$ 15.800');
  expect(nb(f.formatMoney(9450.5))).toBe('R$ 9.450,50');
  expect(nb(f.formatMoney(-20))).toBe('-R$ 20');
  expect(nb(f.formatWeight(650))).toBe('650 kg');
  expect(nb(f.formatWeight(37500))).toBe('37,5 t');
  expect(f.plural(1, 'avaliação', 'avaliações')).toBe('1 avaliação');
  expect(f.initials('Transportes da Aurora')).toBe('TA');
});

test('datas sem deslize de fuso', () => {
  expect(f.formatDate('2026-12-17')).toBe('17/12/2026');
  const now = new Date(2026, 11, 23, 23, 30);
  expect(f.daysUntil('2026-12-24', now)).toBe(1);
  expect(f.daysUntil('2026-12-22', now)).toBe(-1);
  expect(f.formatRelative(new Date(2026, 11, 23, 23, 16), now)).toBe('há 14 min');
  expect(f.formatRelative(new Date(2026, 11, 22, 23, 0), now)).toBe('há 1 dia');
  expect(f.formatRelative(new Date(2026, 11, 1), now)).toBe('01/12/2026');
});

test('datas digitadas, textos e links', () => {
  expect([f.parseBRDate('28/12/2026'), f.parseBRDate('31/02/2027'), f.parseBRDate('1/1/2027')]).toEqual(['2026-12-28', '', '']);
  expect(f.properName('JOÃO DA SILVA E SOUZA')).toBe('João da Silva e Souza');
  expect(f.truncateText('Soja a granel safra 2026', 14)).toBe('Soja a granel…');
  expect(f.onlyLetters('José 3º!')).toBe('José º');
  expect([f.formatBoolean(true), f.formatBoolean(null), f.orElse(''), f.orElse(0)]).toEqual(['Sim', 'Não informado', 'Não informado', '0']);
  expect(['https://a.b', '/x', '#y', 'javascript:alert(1)', '//evil.com', '/\\evil.com', 'data:text/html,x'].map(f.safeUrl)).toEqual(['https://a.b', '/x', '#y', '#', '#', '#', '#']);
});

test('chave de acesso de CT-e e NF-e', () => {
  const base = '5026120123456700018857001000004829100048291';
  const dv = Array.from({ length: 10 }, (_, d) => `${base}${d}`).filter(f.isValidAccessKey);
  expect(base).toHaveLength(43);
  expect(dv).toHaveLength(1);
  expect(f.isValidAccessKey('43171207364617000135550000000120141000120146')).toBe(true);
  expect(f.isValidAccessKey('43171207364617000135550000000120141000120145')).toBe(false);
  expect(f.formatAccessKey('4317120736')).toBe('4317 1207 36');
});
