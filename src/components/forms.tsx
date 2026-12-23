import { Check, ChevronDown, FileText, LoaderCircle, Search, Trash2, Upload, X } from 'lucide-react';
import { useId, useRef, useState, type ButtonHTMLAttributes, type ChangeEvent, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { MASKS, normalizeText, plural, type MaskName } from '../format';
import { cx, useControlled, useDismiss, useLink } from '../util';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** Peso visual. Use um único `primary` por área da tela. */
  variant?: 'primary' | 'outline' | 'ghost' | 'accent' | 'whatsapp' | 'danger' | 'danger-outline';
  /** `md` na web, `lg` (48px) no app do motorista. */
  size?: 'xs' | 'sm' | 'md' | 'lg';
  /** Ícone antes do texto. */
  iconLeft?: ReactNode;
  /** Ícone depois do texto. */
  iconRight?: ReactNode;
  /** Botão quadrado só com ícone. Exige `aria-label`. */
  iconOnly?: boolean;
  /** Mostra o giro e bloqueia novos cliques. */
  loading?: boolean;
  /** Ocupa toda a largura. */
  block?: boolean;
  /** Vira um link com aparência de botão. */
  href?: string;
  /** Tipo nativo. O padrão é `button`, para não enviar formulários sem querer. */
  type?: 'button' | 'submit' | 'reset';
}

export function Button({ variant = 'primary', size = 'md', iconLeft, iconRight, iconOnly, loading, block, href, type = 'button', className, children, disabled, ...rest }: ButtonProps) {
  const Link = useLink();
  const cls = cx('uc-btn', `uc-btn--${variant}`, `uc-btn--${size}`, iconOnly && 'uc-btn--icon', block && 'uc-btn--block', className);
  const inner = (
    <>
      {loading ? <LoaderCircle className="uc-spin" aria-hidden /> : iconLeft}
      {children}
      {iconRight}
    </>
  );
  if (href && !disabled) return <Link href={href} className={cls} aria-label={rest['aria-label']}>{inner}</Link>;
  return <button type={type} className={cls} disabled={disabled || loading} aria-busy={loading || undefined} {...rest}>{inner}</button>;
}

interface FieldBase {
  /** Rótulo visível. Sempre obrigatório. */
  label: string;
  /** Esconde o rótulo só visualmente (continua para leitor de tela). */
  hideLabel?: boolean;
  /** Orientação curta abaixo do campo. */
  hint?: ReactNode;
  /** Mensagem de erro. Diz o que corrigir. */
  error?: string;
}

function FieldShell({ id, label, hideLabel, hint, error, required, children, className }: FieldBase & { id: string; required?: boolean; children: ReactNode; className?: string }) {
  return (
    <div className={cx('uc-field', className)}>
      <label htmlFor={id} className={hideLabel ? 'uc-sr' : 'uc-label'}>
        {label}{required && <span className="uc-req" aria-hidden> *</span>}
      </label>
      {children}
      {error ? <p id={`${id}-msg`} className="uc-error">{error}</p> : hint ? <p id={`${id}-msg`} className="uc-hint">{hint}</p> : null}
    </div>
  );
}
const aria = (id: string, p: FieldBase) => ({
  id, 'aria-invalid': p.error ? true : undefined, 'aria-describedby': p.error || p.hint ? `${id}-msg` : undefined,
});

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  /** Rótulo visível. Sempre obrigatório. */
  label: string;
  /** Esconde o rótulo só visualmente. */
  hideLabel?: boolean;
  /** Orientação curta abaixo do campo. */
  hint?: ReactNode;
  /** Mensagem de erro. Diz o que corrigir. */
  error?: string;
  /** Formata durante a digitação. */
  mask?: MaskName;
  /** Texto ou ícone fixo à esquerda, como `R$`. */
  prefix?: ReactNode;
  /** Texto ou ícone fixo à direita, como `km`. */
  suffix?: ReactNode;
}

export function Input({ label, hideLabel, hint, error, mask, prefix, suffix, className, id, onChange, ...rest }: InputProps) {
  const auto = useId();
  const fid = id ?? auto;
  const change = (e: ChangeEvent<HTMLInputElement>) => {
    if (mask) e.target.value = MASKS[mask](e.target.value);
    onChange?.(e);
  };
  const numeric = mask && mask !== 'placa' && mask !== 'cnpj';
  return (
    <FieldShell {...{ label, hideLabel, hint, error, className }} id={fid} required={rest.required}>
      <div className="uc-control">
        {prefix && <span className="uc-affix">{prefix}</span>}
        <input inputMode={numeric ? 'numeric' : undefined} {...rest} {...aria(fid, { label, hint, error })} onChange={change} />
        {suffix && <span className="uc-affix">{suffix}</span>}
      </div>
    </FieldShell>
  );
}

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Rótulo visível. Sempre obrigatório. */
  label: string;
  /** Orientação curta abaixo do campo. */
  hint?: ReactNode;
  /** Mensagem de erro. Diz o que corrigir. */
  error?: string;
}

export function Textarea({ label, hint, error, className, id, maxLength, onChange, rows = 4, ...rest }: TextareaProps) {
  const auto = useId();
  const fid = id ?? auto;
  const [count, setCount] = useState(String(rest.value ?? rest.defaultValue ?? '').length);
  return (
    <FieldShell {...{ label, error, className }} id={fid} required={rest.required}
      hint={maxLength ? <span className="uc-row-between"><span>{hint}</span><span className="uc-num">{count}/{maxLength}</span></span> : hint}>
      <textarea className="uc-control uc-textarea" rows={rows} maxLength={maxLength} {...rest} {...aria(fid, { label, hint: hint ?? maxLength, error })}
        onChange={(e) => { setCount(e.target.value.length); onChange?.(e); }} />
    </FieldShell>
  );
}

export interface Option {
  value: string;
  label: string;
  /** Texto de apoio. */
  description?: string;
  disabled?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  /** Rótulo visível. Sempre obrigatório. */
  label: string;
  /** Lista de opções `{ value, label }`. */
  options: readonly Option[];
  /** Primeira opção vazia, como "Selecione". */
  placeholder?: string;
  /** Esconde o rótulo só visualmente. */
  hideLabel?: boolean;
  /** Orientação curta abaixo do campo. */
  hint?: ReactNode;
  /** Mensagem de erro. Diz o que corrigir. */
  error?: string;
}

export function Select({ label, options, placeholder, hideLabel, hint, error, className, id, ...rest }: SelectProps) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <FieldShell {...{ label, hideLabel, hint, error, className }} id={fid} required={rest.required}>
      <div className="uc-control uc-select">
        <select {...rest} {...aria(fid, { label, hint, error })}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>)}
        </select>
        <ChevronDown aria-hidden />
      </div>
    </FieldShell>
  );
}

export interface ComboboxProps {
  /** Rótulo visível. Sempre obrigatório. */
  label: string;
  /** Opções pesquisáveis. A busca ignora acentos. */
  options: readonly Option[];
  /** Valor selecionado; lista quando `multiple`. */
  value?: string[];
  /** Seleção inicial, sem controle externo. */
  defaultValue?: string[];
  /** Recebe a lista de valores selecionados. */
  onChange?: (value: string[]) => void;
  /** Permite várias escolhas, mostradas como etiquetas. */
  multiple?: boolean;
  /** Texto do campo vazio. */
  placeholder?: string;
  /** Orientação curta abaixo do campo. */
  hint?: ReactNode;
  /** Mensagem de erro. Diz o que corrigir. */
  error?: string;
  /** Busca remota: avisa a cada digitação. */
  onSearch?: (query: string) => void;
  /** Mostra que as opções estão carregando. */
  loading?: boolean;
  disabled?: boolean;
}

export function Combobox({ label, options, value, defaultValue = [], onChange, multiple, placeholder = 'Digite para buscar', hint, error, onSearch, loading, disabled }: ComboboxProps) {
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [selected, setSelected] = useControlled(value, defaultValue, onChange);
  const [query, setQuery] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const close = () => { setOpen(false); setQuery(null); };
  useDismiss(box, open, close);

  const labelOf = (v: string) => options.find((o) => o.value === v)?.label ?? v;
  const q = normalizeText(query ?? '');
  const list = onSearch ? options : options.filter((o) => normalizeText(`${o.label} ${o.description ?? ''}`).includes(q));
  const pick = (o: Option | undefined) => {
    if (!o || o.disabled) return;
    if (multiple) {
      setSelected(selected.includes(o.value) ? selected.filter((v) => v !== o.value) : [...selected, o.value]);
      setQuery('');
    } else { setSelected([o.value]); close(); }
    input.current?.focus();
  };
  return (
    <FieldShell {...{ label, hint, error }} id={id}>
      <div ref={box} className="uc-combo" onBlur={(e) => { if (!box.current?.contains(e.relatedTarget)) close(); }}>
        <div className="uc-control uc-combo-control" onClick={() => { if (!disabled) input.current?.focus(); }}>
          {multiple && selected.map((v) => (
            <span key={v} className="uc-tag">{labelOf(v)}
              <button type="button" disabled={disabled} aria-label={`Remover ${labelOf(v)}`} onClick={(e) => { e.stopPropagation(); setSelected(selected.filter((x) => x !== v)); }}><X aria-hidden /></button>
            </span>
          ))}
          <input ref={input} {...aria(id, { label, hint, error })} role="combobox" aria-autocomplete="list" aria-expanded={open} aria-controls={`${id}-list`}
            aria-activedescendant={open && list[active] ? `${id}-${active}` : undefined} autoComplete="off" disabled={disabled}
            placeholder={multiple && selected.length ? undefined : placeholder}
            value={query ?? (!multiple && selected[0] ? labelOf(selected[0]) : '')}
            onClick={() => setOpen(true)}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(0); onSearch?.(e.target.value); }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                if (!open) return setOpen(true);
                const n = list.length || 1;
                setActive((active + (e.key === 'ArrowDown' ? 1 : n - 1)) % n);
              } else if (e.key === 'Enter' && open) { e.preventDefault(); pick(list[active]); }
              else if (e.key === 'Backspace' && multiple && !query && selected.length) setSelected(selected.slice(0, -1));
            }} />
          <ChevronDown aria-hidden />
        </div>
        <ul id={`${id}-list`} role="listbox" aria-label={label} aria-multiselectable={multiple || undefined} className="uc-pop uc-listbox" hidden={!open}>
          {open && list.map((o, i) => (
            <li key={o.value} id={`${id}-${i}`} role="option" aria-selected={selected.includes(o.value)} aria-disabled={o.disabled || undefined}
              className={cx('uc-option', i === active && 'is-active')} onPointerMove={() => setActive(i)}
              ref={i === active ? (el) => { el?.scrollIntoView?.({ block: 'nearest' }); } : undefined}
              onPointerDown={(e) => e.preventDefault()} onClick={() => pick(o)}>
              <span>{o.label}{o.description && <small>{o.description}</small>}</span>
              {selected.includes(o.value) && <Check aria-hidden />}
            </li>
          ))}
        </ul>
        {open && !list.length && <p className="uc-pop uc-combo-empty" role="status">{loading ? 'Buscando…' : 'Nenhuma opção encontrada'}</p>}
      </div>
    </FieldShell>
  );
}

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  /** Texto clicável ao lado da caixa. */
  label: ReactNode;
  /** Explicação abaixo do texto. */
  description?: ReactNode;
  /** Estado parcial, para "selecionar todos". */
  indeterminate?: boolean;
}

export function Checkbox({ label, description, indeterminate, className, ...rest }: CheckboxProps) {
  return (
    <label className={cx('uc-check', className)}>
      <input type="checkbox" {...rest} ref={(el) => { if (el) el.indeterminate = !!indeterminate; }} />
      <span>{label}{description && <small>{description}</small>}</span>
    </label>
  );
}

export interface RadioGroupProps {
  /** Pergunta ou título do grupo. */
  label: string;
  /** Alternativas `{ value, label, description }`. */
  options: readonly Option[];
  /** Valor selecionado. */
  value?: string;
  /** Seleção inicial, sem controle externo. */
  defaultValue?: string;
  /** Recebe o valor escolhido. */
  onChange?: (value: string) => void;
  /** Cada alternativa vira um cartão clicável. */
  cards?: boolean;
  /** Nome enviado no formulário. */
  name?: string;
}

export function RadioGroup({ label, options, value, defaultValue = '', onChange, cards, name }: RadioGroupProps) {
  const id = useId();
  const [sel, setSel] = useControlled(value, defaultValue, onChange);
  return (
    <fieldset className={cx('uc-fieldset', cards && 'uc-fieldset--cards')}>
      <legend className="uc-label">{label}</legend>
      <div>
        {options.map((o) => (
          <label key={o.value} className="uc-check">
            <input type="radio" name={name ?? id} value={o.value} checked={sel === o.value} disabled={o.disabled} onChange={() => setSel(o.value)} />
            <span>{o.label}{o.description && <small>{o.description}</small>}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export interface ToggleProps {
  /** O que o interruptor liga ou desliga. */
  label: ReactNode;
  /** Explicação do efeito. */
  description?: ReactNode;
  /** Estado ligado. */
  checked?: boolean;
  /** Estado inicial, sem controle externo. */
  defaultChecked?: boolean;
  /** Recebe o novo estado. O efeito é imediato, sem botão Salvar. */
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
}

export function Toggle({ label, description, checked, defaultChecked = false, onChange, disabled }: ToggleProps) {
  const [on, setOn] = useControlled(checked, defaultChecked, onChange);
  return (
    <label className="uc-toggle">
      <span>{label}{description && <small>{description}</small>}</span>
      <input type="checkbox" role="switch" checked={on} disabled={disabled} onChange={(e) => setOn(e.target.checked)} />
    </label>
  );
}

export interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value' | 'type'> {
  /** Nome da busca para leitores de tela. */
  label: string;
  /** Texto da busca. */
  value?: string;
  /** Recebe o texto a cada digitação. */
  onChange?: (value: string) => void;
}

export function SearchInput({ label, value, onChange, className, ...rest }: SearchInputProps) {
  const [v, setV] = useControlled(value, '', onChange);
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div className={cx('uc-control uc-search', className)}>
      <Search aria-hidden />
      <input ref={ref} type="search" aria-label={label} placeholder={label} {...rest} value={v} onChange={(e) => setV(e.target.value)} />
      {v && <button type="button" aria-label="Limpar busca" onClick={() => { setV(''); ref.current?.focus(); }}><X aria-hidden /></button>}
    </div>
  );
}

export interface ChipGroupProps {
  /** Nome do conjunto de filtros. */
  label: string;
  /** Filtros `{ value, label }`. */
  options: readonly Option[];
  /** Filtros ativos. */
  value?: string[];
  /** Filtros ativos no início, sem controle externo. */
  defaultValue?: string[];
  /** Recebe os filtros ativos. */
  onChange?: (value: string[]) => void;
  /** Só um filtro por vez. */
  single?: boolean;
}

export function ChipGroup({ label, options, value, defaultValue = [], onChange, single }: ChipGroupProps) {
  const [sel, setSel] = useControlled(value, defaultValue, onChange);
  return (
    <div className="uc-chips" role="group" aria-label={label}>
      {options.map((o) => {
        const on = sel.includes(o.value);
        return (
          <button key={o.value} type="button" className="uc-chip" aria-pressed={on} disabled={o.disabled}
            onClick={() => setSel(single ? [o.value] : on ? sel.filter((v) => v !== o.value) : [...sel, o.value])}>{o.label}</button>
        );
      })}
    </div>
  );
}

export interface FileUploadProps {
  /** Documento pedido. */
  label: string;
  /** Tipos aceitos, como `.pdf,image/*`. */
  accept?: string;
  /** Tamanho máximo por arquivo, em MB. */
  maxSizeMB?: number;
  /** Aceita vários arquivos. */
  multiple?: boolean;
  /** Arquivos já escolhidos. */
  files?: File[];
  /** Recebe a lista válida após cada mudança. */
  onChange?: (files: File[]) => void;
  /** Orientação, como "Frente e verso, sem reflexo". */
  hint?: ReactNode;
}

function accepts(file: File, accept?: string) {
  if (!accept) return true;
  return accept.split(',').map((a) => a.trim().toLowerCase()).some((a) =>
    a.startsWith('.') ? file.name.toLowerCase().endsWith(a) : a.endsWith('/*') ? file.type.startsWith(a.slice(0, -1)) : file.type === a);
}

export function FileUpload({ label, accept, maxSizeMB = 10, multiple, files, onChange, hint }: FileUploadProps) {
  const id = useId();
  const [list, setList] = useControlled<File[]>(files, [], onChange);
  const [error, setError] = useState('');
  const [over, setOver] = useState(false);
  const add = (incoming: File[]) => {
    const bad = incoming.filter((f) => !accepts(f, accept) || f.size > maxSizeMB * 1048576);
    const ok = incoming.filter((f) => !bad.includes(f));
    setError(bad.length ? `${bad.map((f) => f.name).join(', ')}: envie arquivos ${accept ? `do tipo ${accept} ` : ''}de até ${maxSizeMB} MB.` : '');
    if (ok.length) setList(multiple ? [...list, ...ok] : ok.slice(0, 1));
  };
  return (
    <div className="uc-field">
      <span className="uc-label" id={`${id}-l`}>{label}</span>
      <label className={cx('uc-drop', over && 'is-over')} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); add([...e.dataTransfer.files]); }}>
        <Upload aria-hidden />
        <span><b>Escolher {multiple ? 'arquivos' : 'arquivo'}</b> ou arrastar para cá<small id={`${id}-h`}>{hint ?? `Até ${maxSizeMB} MB`}</small></span>
        <input className="uc-sr" type="file" accept={accept} multiple={multiple} aria-labelledby={`${id}-l`} aria-describedby={`${id}-h`}
          onChange={(e) => { add([...(e.target.files ?? [])]); e.target.value = ''; }} />
      </label>
      <p className="uc-error" role="alert">{error}</p>
      {list.length > 0 && (
        <ul className="uc-files" aria-label={plural(list.length, 'arquivo escolhido', 'arquivos escolhidos')}>
          {list.map((f, i) => (
            <li key={`${f.name}-${i}`}><FileText aria-hidden /><span>{f.name}<small>{(f.size / 1048576).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} MB</small></span>
              <Button variant="ghost" size="xs" iconOnly aria-label={`Remover ${f.name}`} onClick={() => setList(list.filter((_, x) => x !== i))}><Trash2 aria-hidden /></Button></li>
          ))}
        </ul>
      )}
    </div>
  );
}
