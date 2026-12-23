import { ChevronDown, ChevronRight, House, Menu as MenuIcon, X } from 'lucide-react';
import { useId, useState, type ReactNode } from 'react';
import { cx, useControlled, useLink } from '../util';

export interface CardProps {
  /** Título do cartão. */
  title?: ReactNode;
  /** Frase de apoio abaixo do título. */
  subtitle?: ReactNode;
  /** Link ou botão no canto do cabeçalho. */
  action?: ReactNode;
  /** Rodapé separado por linha. */
  footer?: ReactNode;
  /** Sem espaço interno, para tabelas e listas. */
  flush?: boolean;
  /** Superfície: branca, recuada ou de atenção. */
  surface?: 'primary' | 'secondary' | 'attention';
  /** Nível do título na página. */
  headingLevel?: 2 | 3 | 4;
  className?: string;
  children?: ReactNode;
}

export function Card({ title, subtitle, action, footer, flush, surface = 'primary', headingLevel = 2, className, children }: CardProps) {
  const H = `h${headingLevel}` as 'h2';
  return (
    <section className={cx('uc-card', `uc-card--${surface}`, flush && 'uc-card--flush', className)}>
      {(title || action) && <header><div>{title && <H>{title}</H>}{subtitle && <p>{subtitle}</p>}</div>{action}</header>}
      {children && <div className="uc-card-body">{children}</div>}
      {footer && <footer>{footer}</footer>}
    </section>
  );
}

export interface LogoProps {
  /** Arquivo oficial para o fundo do tema claro: `principal` ou, sobre o verde, `negativa`. */
  src: string;
  /** Versão branca, usada no tema escuro. */
  srcOnDark?: string;
  /** Texto alternativo. */
  alt?: string;
  /** Altura em px. */
  height?: number;
}

export function Logo({ src, srcOnDark, alt = 'UBI Cargas', height = 34 }: LogoProps) {
  return <span className="uc-logo"><img src={src} alt={alt} height={height} />{srcOnDark && <img src={srcOnDark} alt={alt} height={height} />}</span>;
}

export interface PageHeaderProps {
  /** Título da página (h1). */
  title: ReactNode;
  /** Contexto em uma frase. */
  subtitle?: ReactNode;
  /** Ações da página. No máximo uma primária. */
  actions?: ReactNode;
  /** Trilha de navegação acima do título. */
  breadcrumb?: ReactNode;
}

export function PageHeader({ title, subtitle, actions, breadcrumb }: PageHeaderProps) {
  return (
    <div className="uc-page-header">{breadcrumb}
      <div><div><h1>{title}</h1>{subtitle && <p>{subtitle}</p>}</div>{actions && <div className="uc-actions">{actions}</div>}</div>
    </div>
  );
}

export interface NavItem {
  label: string;
  href: string;
  icon?: ReactNode;
  /** Contador ao lado do nome. */
  badge?: number;
  /** Página atual. */
  active?: boolean;
}

export interface TopbarProps {
  /** Logo, já dentro de um link para o início. */
  logo: ReactNode;
  /** Itens do menu `{ label, href, badge, active }`. */
  items?: readonly NavItem[];
  /** Área do usuário, à direita. */
  end?: ReactNode;
  /** Verde institucional no lugar do branco. */
  tone?: 'light' | 'institutional';
}

export function Topbar({ logo, items = [], end, tone = 'light' }: TopbarProps) {
  const Link = useLink();
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <header className={cx('uc-topbar', `uc-topbar--${tone}`)}>
      <div>
        {items.length > 0 && <button type="button" className="uc-topbar-toggle" aria-expanded={open} aria-controls={id} aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>{open ? <X aria-hidden /> : <MenuIcon aria-hidden />}</button>}
        {logo}
        {items.length > 0 && <nav id={id} aria-label="Principal" className={open ? 'is-open' : undefined}>
          {items.map((i) => <Link key={i.href} href={i.href} aria-current={i.active ? 'page' : undefined} onClick={() => setOpen(false)}>{i.label}{i.badge ? <span className="uc-count">{i.badge}<span className="uc-sr"> pendentes</span></span> : null}</Link>)}
        </nav>}
        {end && <div className="uc-topbar-end">{end}</div>}
      </div>
    </header>
  );
}

export interface SidebarProps {
  /** Grupos `{ label, items, open }`. Com `collapsible`, `open: false` começa fechado. */
  groups: readonly { label: string; items: readonly NavItem[]; open?: boolean }[];
  /** Nome do menu para leitores de tela. */
  label?: string;
  /** Grupos podem ser recolhidos. */
  collapsible?: boolean;
}

export function Sidebar({ groups, label = 'Seções', collapsible }: SidebarProps) {
  const Link = useLink();
  return (
    <nav className="uc-sidebar" aria-label={label}>
      {groups.map((g) => {
        const list = <ul>{g.items.map((i) => <li key={i.href}><Link href={i.href} aria-current={i.active ? 'page' : undefined}>{i.icon}<span>{i.label}</span>{i.badge ? <span className="uc-count">{i.badge}</span> : null}</Link></li>)}</ul>;
        return collapsible
          ? <details key={g.label} open={g.open ?? true}><summary>{g.label}<ChevronDown aria-hidden /></summary>{list}</details>
          : <div key={g.label}><p>{g.label}</p>{list}</div>;
      })}
    </nav>
  );
}

export interface BottomNavProps {
  /** De 3 a 5 destinos `{ label, href, icon, badge, active }`. */
  items: readonly NavItem[];
}

export function BottomNav({ items }: BottomNavProps) {
  const Link = useLink();
  return <nav className="uc-bottomnav" aria-label="Principal">{items.map((i) => <Link key={i.href} href={i.href} aria-current={i.active ? 'page' : undefined}><span>{i.icon}{i.badge ? <span className="uc-count">{i.badge}</span> : null}</span>{i.label}</Link>)}</nav>;
}

export interface FooterProps {
  /** Logo na versão clara. */
  logo: ReactNode;
  /** Colunas de links `{ title, links }`. */
  groups?: readonly { title: string; links: readonly { label: string; href: string }[] }[];
  /** Razão social, CNPJ e direitos. */
  legal: ReactNode;
}

export function Footer({ logo, groups = [], legal }: FooterProps) {
  const Link = useLink();
  return (
    <footer className="uc-footer"><div>{logo}{groups.map((g) => <div key={g.title}><strong>{g.title}</strong><ul>{g.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul></div>)}</div><p>{legal}</p></footer>
  );
}

export interface TabsProps {
  /** Abas `{ id, label, content, count }`. */
  tabs: readonly { id: string; label: ReactNode; content: ReactNode; count?: number; disabled?: boolean }[];
  /** Nome do conjunto para leitores de tela. */
  label: string;
  /** Aba aberta. */
  value?: string;
  /** Recebe o `id` da aba escolhida. */
  onChange?: (id: string) => void;
}

export function Tabs({ tabs, label, value, onChange }: TabsProps) {
  const id = useId();
  const [sel, setSel] = useControlled(value, tabs[0]?.id ?? '', onChange);
  const current = tabs.find((t) => t.id === sel) ?? tabs[0];
  return (
    <div className="uc-tabs">
      <div role="tablist" aria-label={label} onKeyDown={(e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        const on = tabs.filter((t) => !t.disabled);
        const at = on.findIndex((t) => t.id === current?.id);
        const to = step ? on[(at + step + on.length) % on.length] : e.key === 'Home' ? on[0] : e.key === 'End' ? on.at(-1) : undefined;
        if (!to) return;
        e.preventDefault();
        setSel(to.id);
        document.getElementById(`${id}-t-${to.id}`)?.focus();
      }}>
        {tabs.map((t) => (
          <button key={t.id} type="button" role="tab" id={`${id}-t-${t.id}`} aria-selected={t.id === current?.id} aria-controls={`${id}-p`} tabIndex={t.id === current?.id ? 0 : -1} disabled={t.disabled} onClick={() => setSel(t.id)}>
            {t.label}{t.count !== undefined && <span className="uc-tab-count">{t.count}</span>}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-p`} aria-labelledby={`${id}-t-${current?.id}`} tabIndex={0}>{current?.content}</div>
    </div>
  );
}

export interface AccordionProps {
  /** Itens `{ id, title, content }`. */
  items: readonly { id: string; title: ReactNode; content: ReactNode; open?: boolean }[];
  /** Abrir um fecha os outros. */
  single?: boolean;
}

export function Accordion({ items, single }: AccordionProps) {
  const name = useId();
  return <div className="uc-accordion">{items.map((i) => <details key={i.id} name={single ? name : undefined} open={i.open}><summary>{i.title}<ChevronDown aria-hidden /></summary><div>{i.content}</div></details>)}</div>;
}

export interface StepsProps {
  /** Nomes das etapas, em ordem. */
  steps: readonly string[];
  /** Etapa atual, começando em 0. */
  current: number;
  /** Uma linha com barra, para o app. */
  compact?: boolean;
}

export function Steps({ steps, current, compact }: StepsProps) {
  if (compact) return (
    <div className="uc-steps-compact"><p>Etapa {current + 1} de {steps.length}</p><strong>{steps[current]}</strong>
      <div role="progressbar" aria-label="Progresso do cadastro" aria-valuemin={1} aria-valuemax={steps.length} aria-valuenow={current + 1}><i style={{ width: `${((current + 1) / steps.length) * 100}%` }} /></div></div>
  );
  return (
    <ol className="uc-steps">{steps.map((s, i) => (
      <li key={s} className={i < current ? 'is-done' : undefined} aria-current={i === current ? 'step' : undefined}><span aria-hidden>{i + 1}</span><span>{s}</span>{i < current && <span className="uc-sr"> (concluída)</span>}</li>
    ))}</ol>
  );
}

export interface BreadcrumbProps {
  /** Caminho até a página. O último item é a página atual. */
  items: readonly { label: string; href?: string }[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  const Link = useLink();
  return (
    <nav className="uc-breadcrumb" aria-label="Você está em"><ol>{items.map((i, n) => (
      <li key={n}>{n === 0 ? <House aria-hidden /> : <ChevronRight aria-hidden />}{i.href && n < items.length - 1 ? <Link href={i.href}>{i.label}</Link> : <span aria-current="page">{i.label}</span>}</li>
    ))}</ol></nav>
  );
}
