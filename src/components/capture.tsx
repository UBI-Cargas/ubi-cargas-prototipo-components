import { Bold, Eraser, FileCheck2, Italic, Link2, List, ListOrdered, PenLine, RemoveFormatting, ScanBarcode, Underline } from 'lucide-react';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { safeUrl } from '../format';
import { Button, Checkbox, Input } from './forms';
import { Badge } from './data';

export interface SignaturePadProps {
  /** De quem é a assinatura. */
  label: string;
  /** Orientação curta. */
  hint?: ReactNode;
  /** Recebe a assinatura em SVG, ou `null` quando é apagada. */
  onChange?: (svg: string | null) => void;
  /** Mensagem de erro. */
  error?: string;
}

const PAD = { w: 600, h: 200 };

export function SignaturePad({ label, hint = 'Assine com o dedo ou com o mouse', onChange, error }: SignaturePadProps) {
  const id = useId();
  const svg = useRef<SVGSVGElement>(null);
  const [lines, setLines] = useState<string[]>([]);
  const drawing = useRef(false);
  const point = (e: React.PointerEvent) => {
    const r = svg.current!.getBoundingClientRect();
    return `${Math.round(((e.clientX - r.left) / (r.width || 1)) * PAD.w)} ${Math.round(((e.clientY - r.top) / (r.height || 1)) * PAD.h)}`;
  };
  const end = () => {
    if (!drawing.current) return;
    drawing.current = false;
    onChange?.(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PAD.w} ${PAD.h}"><path d="${lines.join('')}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
  };
  return (
    <div className="uc-field uc-sign">
      <span className="uc-label" id={`${id}l`}>{label}</span>
      <svg ref={svg} viewBox={`0 0 ${PAD.w} ${PAD.h}`} preserveAspectRatio="none" role="img" aria-labelledby={`${id}l`} aria-describedby={`${id}h`}
        onPointerDown={(e) => { e.preventDefault(); e.currentTarget.setPointerCapture?.(e.pointerId); drawing.current = true; const p = point(e); setLines((l) => [...l, `M${p}L${p}`]); }}
        onPointerMove={(e) => { if (!drawing.current) return; const p = point(e); setLines((l) => [...l.slice(0, -1), `${l.at(-1)}L${p}`]); }} onPointerUp={end} onPointerCancel={end}>
        <line x1="40" x2={PAD.w - 40} y1="160" y2="160" /><path d={lines.join('')} /></svg>
      <div className="uc-row-between"><p id={`${id}h`} className={error ? 'uc-error' : 'uc-hint'}>{error ?? hint}</p>
        <Button variant="ghost" size="xs" iconLeft={<Eraser aria-hidden />} disabled={!lines.length} onClick={() => { setLines([]); onChange?.(null); }}>Apagar</Button></div>
    </div>
  );
}

export interface DocumentSignerProps {
  /** Documentos `{ id, name, detail, href, signed }`. */
  documents: readonly { id: string; name: string; detail?: string; href?: string; signed?: boolean }[];
  /** Assina os documentos marcados. */
  onSign: (ids: string[]) => void;
  /** Texto do aceite. */
  consent?: string;
  /** Mostra o giro enquanto assina. */
  loading?: boolean;
}

/** Escolhe e confirma. A assinatura com validade jurídica acontece no provedor que você chamar em `onSign`. */
export function DocumentSigner({ documents, onSign, consent = 'Li os documentos e concordo em assinar', loading }: DocumentSignerProps) {
  const open = documents.filter((d) => !d.signed);
  const [sel, setSel] = useState<string[]>([]);
  const [ok, setOk] = useState(false);
  const picked = sel.filter((s) => open.some((d) => d.id === s));
  return (
    <div className="uc-signer">
      <ul>{documents.map((d) => (
        <li key={d.id}>{d.signed ? <FileCheck2 aria-hidden /> : <input type="checkbox" aria-label={`Selecionar ${d.name}`} checked={sel.includes(d.id)} onChange={(e) => setSel(e.target.checked ? [...sel, d.id] : sel.filter((s) => s !== d.id))} />}
          <div>{d.href ? <a href={safeUrl(d.href)}>{d.name}</a> : <b>{d.name}</b>}{d.detail && <small>{d.detail}</small>}</div><Badge tone={d.signed ? 'success' : 'warning'}>{d.signed ? 'Assinado' : 'Falta assinar'}</Badge></li>
      ))}</ul>
      {open.length > 0 && <div className="uc-form-foot"><Checkbox label={consent} checked={ok} onChange={(e) => setOk(e.target.checked)} />
        <Button iconLeft={<PenLine aria-hidden />} loading={loading} disabled={!picked.length || !ok} onClick={() => onSign(picked)}>{picked.length > 1 ? `Assinar ${picked.length} documentos` : 'Assinar documento'}</Button></div>}
    </div>
  );
}

interface Detector { detect: (v: HTMLVideoElement) => Promise<{ rawValue: string }[]> }
type DetectorClass = new (o: { formats: string[] }) => Detector;

export interface BarcodeScannerProps {
  /** O que ler: "Chave do CT-e", "Etiqueta do volume". */
  label: string;
  /** Recebe o código lido ou digitado. */
  onDetect: (code: string) => void;
  /** Formatos aceitos pela câmera. O CT-e usa `code_128` e `qr_code`. */
  formats?: string[];
  /** Confere o código antes de aceitar. Devolva a mensagem de erro, ou nada. */
  validate?: (code: string) => string | undefined;
}

export function BarcodeScanner({ label, onDetect, formats = ['code_128', 'ean_13', 'qr_code'], validate }: BarcodeScannerProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const [error, setError] = useState('');
  const [text, setText] = useState('');
  const cb = useRef({ onDetect, validate, formats });
  useEffect(() => { cb.current = { onDetect, validate, formats }; });
  const accept = (code: string) => {
    const problem = cb.current.validate?.(code);
    setError(problem ?? '');
    if (!problem) cb.current.onDetect(code);
    return !problem;
  };
  useEffect(() => {
    if (!on) return;
    let stream: MediaStream | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let live = true;
    const Class = (window as unknown as { BarcodeDetector?: DetectorClass }).BarcodeDetector;
    const fail = (m: string) => { if (live) { setError(m); setOn(false); } };
    if (!Class || !navigator.mediaDevices?.getUserMedia) { fail('Este navegador não lê códigos pela câmera. Digite o código abaixo.'); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then(async (s) => {
      stream = s;
      const v = video.current;
      if (!live || !v) { s.getTracks().forEach((t) => t.stop()); return; }
      v.srcObject = s;
      await v.play();
      const detector = new Class({ formats: cb.current.formats });
      const look = async () => {
        if (!live) return;
        const [hit] = await detector.detect(v).catch(() => []);
        if (hit && live && accept(hit.rawValue)) { setText(hit.rawValue); setOn(false); return; }
        timer = setTimeout(look, 250);
      };
      look();
    }).catch(() => fail('Não foi possível abrir a câmera. Libere o acesso no navegador ou digite o código.'));
    return () => { live = false; clearTimeout(timer); stream?.getTracks().forEach((t) => t.stop()); };
  }, [on]);
  return (
    <form className="uc-scanner" onSubmit={(e) => { e.preventDefault(); if (text.trim()) accept(text.trim()); }}>
      {on && <div className="uc-scanner-view"><video ref={video} muted playsInline aria-label="Imagem da câmera" /><i aria-hidden /><p>Aponte para o código</p></div>}
      <Button variant="outline" iconLeft={<ScanBarcode aria-hidden />} onClick={() => { setError(''); setOn(!on); }}>{on ? 'Fechar câmera' : 'Ler com a câmera'}</Button>
      <div><Input label={label} value={text} error={error || undefined} inputMode="numeric" autoComplete="off" onChange={(e) => { setText(e.target.value); setError(''); }} /><Button type="submit" disabled={!text.trim()}>Confirmar</Button></div>
    </form>
  );
}

const ALLOWED = new Set(['P', 'BR', 'STRONG', 'EM', 'U', 'UL', 'OL', 'LI', 'A']);
const RENAME: Record<string, string> = { B: 'STRONG', I: 'EM', DIV: 'P' };

/** Deixa só texto, negrito, itálico, sublinhado, listas e links seguros. Repita a limpeza no servidor. */
export function sanitizeHtml(html: string): string {
  if (typeof DOMParser === 'undefined') return '';
  const doc = new DOMParser().parseFromString(html, 'text/html');
  const clean = (from: Node, to: Node) => from.childNodes.forEach((n) => {
    if (n.nodeType === 3) to.appendChild(doc.createTextNode(n.textContent ?? ''));
    if (n.nodeType !== 1) return;
    const tag = RENAME[n.nodeName] ?? n.nodeName;
    if (/^(SCRIPT|STYLE|IFRAME|OBJECT|TEMPLATE|SVG|MATH)$/i.test(tag)) return;
    if (!ALLOWED.has(tag)) return clean(n, to);
    const el = doc.createElement(tag);
    if (tag === 'A') { el.setAttribute('href', safeUrl((n as Element).getAttribute('href') ?? '')); el.setAttribute('rel', 'noreferrer'); }
    clean(n, el);
    to.appendChild(el);
  });
  const out = doc.createElement('div');
  clean(doc.body, out);
  return out.textContent?.trim() ? out.innerHTML : '';
}

export interface RichTextEditorProps {
  /** Rótulo visível. Sempre obrigatório. */
  label: string;
  /** Texto inicial em HTML. */
  defaultValue?: string;
  /** Recebe o HTML já limpo. */
  onChange?: (html: string) => void;
  /** Orientação curta abaixo do campo. */
  hint?: ReactNode;
  /** Mensagem de erro. */
  error?: string;
}

export function RichTextEditor({ label, defaultValue = '', onChange, hint, error }: RichTextEditorProps) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const [link, setLink] = useState<string | null>(null);
  const range = useRef<Range | null>(null);
  const [initial] = useState(defaultValue);
  useEffect(() => { if (box.current) box.current.innerHTML = sanitizeHtml(initial); }, [initial]);
  const emit = () => onChange?.(sanitizeHtml(box.current?.innerHTML ?? ''));
  const run = (command: string, value?: string) => { box.current?.focus(); document.execCommand?.(command, false, value); emit(); };
  const tools: [string, string, ReactNode][] = [['bold', 'Negrito', <Bold key="b" aria-hidden />], ['italic', 'Itálico', <Italic key="i" aria-hidden />], ['underline', 'Sublinhado', <Underline key="u" aria-hidden />], ['insertUnorderedList', 'Lista', <List key="l" aria-hidden />], ['insertOrderedList', 'Lista numerada', <ListOrdered key="o" aria-hidden />]];
  return (
    <div className="uc-field">
      <span className="uc-label" id={`${id}l`}>{label}</span>
      <div className="uc-rich" data-invalid={error ? true : undefined}>
        <div role="toolbar" aria-label={`Formatação de ${label.toLowerCase()}`}>
          {tools.map(([c, n, icon]) => <Button key={c} variant="ghost" size="sm" iconOnly aria-label={n} title={n} onPointerDown={(e) => e.preventDefault()} onClick={() => run(c)}>{icon}</Button>)}
          <Button variant="ghost" size="sm" iconOnly aria-label="Link" title="Link" aria-expanded={link !== null} onPointerDown={(e) => e.preventDefault()} onClick={() => { const s = getSelection(); range.current = s?.rangeCount ? s.getRangeAt(0).cloneRange() : null; setLink(link === null ? '' : null); }}><Link2 aria-hidden /></Button>
          <Button variant="ghost" size="sm" iconOnly aria-label="Limpar formatação" title="Limpar formatação" onPointerDown={(e) => e.preventDefault()} onClick={() => run('removeFormat')}><RemoveFormatting aria-hidden /></Button>
        </div>
        {link !== null && <div className="uc-rich-link"><Input label="Endereço do link" hideLabel placeholder="https://" value={link} onChange={(e) => setLink(e.target.value)} />
          <Button size="sm" disabled={safeUrl(link) === '#'} onClick={() => { const s = getSelection(); if (range.current && s) { box.current?.focus(); s.removeAllRanges(); s.addRange(range.current); } run('createLink', safeUrl(link)); setLink(null); }}>Aplicar</Button></div>}
        <div ref={box} contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-labelledby={`${id}l`} aria-describedby={error || hint ? `${id}m` : undefined} aria-invalid={error ? true : undefined} onInput={emit}
          onPaste={(e) => { e.preventDefault(); document.execCommand?.('insertText', false, e.clipboardData.getData('text/plain')); }} />
      </div>
      {(error ?? hint) && <p id={`${id}m`} className={error ? 'uc-error' : 'uc-hint'}>{error ?? hint}</p>}
    </div>
  );
}

