import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { formatDate } from '../format';
import { cx, useLink } from '../util';
import { Button } from './forms';
import { Modal } from './feedback';

export interface CarouselProps {
  /** Nome do conjunto para leitores de tela. */
  label: string;
  /** Conteúdo de cada quadro. */
  items: readonly { id: string; content: ReactNode }[];
  /** Quadros visíveis por vez no computador. No celular é sempre um. */
  perView?: 1 | 2 | 3 | 4;
  /** Troca sozinho a cada tantos ms. Mostra um botão de pausa. Use com moderação. */
  autoPlay?: number;
}

export function Carousel({ label, items, perView = 1, autoPlay }: CarouselProps) {
  const track = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hold, setHold] = useState(false);
  const last = Math.max(0, items.length - perView);
  const go = (n: number) => {
    const to = n < 0 ? last : n > last ? 0 : n;
    setAt(to);
    const t = track.current;
    const slide = t?.children[to] as HTMLElement | undefined;
    if (t && slide) t.scrollTo?.({ left: slide.offsetLeft - t.offsetLeft, behavior: 'smooth' });
  };
  const next = useRef(() => {});
  useEffect(() => { next.current = () => go(at + 1); });
  useEffect(() => {
    if (!autoPlay || paused || hold) return;
    const t = setInterval(() => next.current(), autoPlay);
    return () => clearInterval(t);
  }, [autoPlay, paused, hold]);
  return (
    <section className="uc-carousel" aria-roledescription="carrossel" aria-label={label} style={{ '--per': perView } as CSSProperties}
      onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <ul ref={track} tabIndex={0} aria-label={`${label}, quadros`} onScroll={(e) => {
        const t = e.currentTarget;
        const w = (t.children[0] as HTMLElement | undefined)?.offsetWidth;
        if (w) setAt(Math.min(last, Math.round(t.scrollLeft / w)));
      }}>{items.map((i, n) => <li key={i.id} aria-label={`${n + 1} de ${items.length}`}>{i.content}</li>)}</ul>
      {last > 0 && <div className="uc-carousel-nav">
        <div aria-hidden>{Array.from({ length: last + 1 }, (_, n) => <i key={n} className={n === at ? 'is-on' : undefined} />)}</div>
        {autoPlay && <Button variant="ghost" size="sm" iconOnly aria-label={paused ? 'Continuar troca automática' : 'Pausar troca automática'} onClick={() => setPaused(!paused)}>{paused ? <Play aria-hidden /> : <Pause aria-hidden />}</Button>}
        <Button variant="outline" size="sm" iconOnly aria-label="Anterior" onClick={() => go(at - 1)}><ChevronLeft aria-hidden /></Button>
        <Button variant="outline" size="sm" iconOnly aria-label="Próximo" onClick={() => go(at + 1)}><ChevronRight aria-hidden /></Button>
      </div>}
    </section>
  );
}

export interface NoticeBarProps {
  /** Nome da faixa para leitores de tela. */
  label?: string;
  /** Avisos `{ id, text, detail, href }`. Um por vez, sem troca automática. */
  items: readonly { id: string; text: string; detail?: string; href?: string }[];
}

export function NoticeBar({ items, label = 'Comunicados' }: NoticeBarProps) {
  const Link = useLink();
  const [at, setAt] = useState(0);
  const cur = items[at] ?? items[0];
  if (!cur) return null;
  const move = (n: number) => setAt((at + n + items.length) % items.length);
  return (
    <section className="uc-notice" aria-label={label}>
      <p aria-live="polite">{cur.href ? <Link href={cur.href}>{cur.text}</Link> : <b>{cur.text}</b>}{cur.detail && <small>{cur.detail}</small>}</p>
      {items.length > 1 && <div><span className="uc-num">{at + 1} de {items.length}</span>
        <button type="button" className="uc-x" aria-label="Aviso anterior" onClick={() => move(-1)}><ChevronLeft aria-hidden /></button>
        <button type="button" className="uc-x" aria-label="Próximo aviso" onClick={() => move(1)}><ChevronRight aria-hidden /></button></div>}
    </section>
  );
}

export interface PhotoGalleryProps {
  /** Nome da galeria para leitores de tela. */
  label: string;
  /** Fotos `{ id, src, alt, title, detail }`. */
  items: readonly { id: string; src: string; alt: string; title?: string; detail?: string }[];
  /** Fotos marcadas. Liga a seleção. */
  selected?: string[];
  /** Recebe as fotos marcadas. */
  onSelectedChange?: (ids: string[]) => void;
}

export function PhotoGallery({ label, items, selected, onSelectedChange }: PhotoGalleryProps) {
  const [open, setOpen] = useState<number | null>(null);
  const cur = open === null ? undefined : items[open];
  const move = (n: number) => setOpen((o) => (o === null ? o : (o + n + items.length) % items.length));
  return (
    <>
      <ul className="uc-gallery" aria-label={label}>{items.map((p, n) => {
        const on = selected?.includes(p.id);
        return (
          <li key={p.id} data-selected={on || undefined}>
            <button type="button" aria-label={`Ampliar ${p.title ?? p.alt}`} onClick={() => setOpen(n)}><img src={p.src} alt="" loading="lazy" /></button>
            {selected && <input type="checkbox" aria-label={`Selecionar ${p.title ?? p.alt}`} checked={on} onChange={(e) => onSelectedChange?.(e.target.checked ? [...selected, p.id] : selected.filter((i) => i !== p.id))} />}
            {p.title && <p><b>{p.title}</b>{p.detail && <small>{p.detail}</small>}</p>}
          </li>
        );
      })}</ul>
      <Modal open={!!cur} onClose={() => setOpen(null)} size="lg" title={cur?.title ?? cur?.alt} description={cur ? `Foto ${(open ?? 0) + 1} de ${items.length}` : undefined}
        footer={items.length > 1 && <><Button variant="outline" iconLeft={<ChevronLeft aria-hidden />} onClick={() => move(-1)}>Anterior</Button><Button variant="outline" iconRight={<ChevronRight aria-hidden />} onClick={() => move(1)}>Próxima</Button></>}>
        {cur && <img className="uc-photo" src={cur.src} alt={cur.alt} />}
      </Modal>
    </>
  );
}

/** Descobre como tocar um endereço de vídeo: YouTube, Vimeo, Google Drive ou arquivo. */
export function videoSource(url: string): { kind: 'embed' | 'file'; src: string } {
  const id = (re: RegExp) => re.exec(url)?.[1];
  const yt = id(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) return { kind: 'embed', src: `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0` };
  const vimeo = id(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return { kind: 'embed', src: `https://player.vimeo.com/video/${vimeo}?autoplay=1&dnt=1` };
  const drive = id(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (drive) return { kind: 'embed', src: `https://drive.google.com/file/d/${drive}/preview` };
  return { kind: 'file', src: url };
}

export interface VideoPlayerProps {
  /** Endereço do YouTube, Vimeo, Google Drive ou de um arquivo MP4. */
  src: string;
  /** Título do vídeo. */
  title: string;
  /** Imagem de capa. */
  poster?: string;
  /** Legendas em arquivo VTT, para vídeos próprios. */
  captions?: string;
  /** Duração, como "2:40". */
  duration?: string;
}

/** Só carrega o player depois do clique: a página abre mais rápido e nada é enviado a terceiros antes disso. */
export function VideoPlayer({ src, title, poster, captions, duration }: VideoPlayerProps) {
  const [on, setOn] = useState(false);
  const v = videoSource(src);
  return (
    <div className="uc-video">
      {!on ? <button type="button" onClick={() => setOn(true)} aria-label={`Assistir: ${title}`}>{poster && <img src={poster} alt="" />}<span aria-hidden><Play /></span><b aria-hidden>{title}{duration && <small className="uc-num">{duration}</small>}</b></button>
        : v.kind === 'embed' ? <iframe src={v.src} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        : <video src={v.src} controls autoPlay aria-label={title}>{captions && <track kind="captions" src={captions} srcLang="pt-BR" label="Português" default />}</video>}
    </div>
  );
}

export interface VideoGalleryProps {
  /** Nome da galeria para leitores de tela. */
  label: string;
  /** Vídeos `{ id, src, title, detail, poster, duration }`. */
  items: readonly { id: string; src: string; title: string; detail?: string; poster?: string; duration?: string }[];
}

export function VideoGallery({ label, items }: VideoGalleryProps) {
  const [cur, setCur] = useState<string | null>(null);
  const v = items.find((i) => i.id === cur);
  return (
    <>
      <ul className="uc-gallery uc-gallery--video" aria-label={label}>{items.map((i) => (
        <li key={i.id}><button type="button" aria-label={`Assistir: ${i.title}`} onClick={() => setCur(i.id)}>{i.poster && <img src={i.poster} alt="" loading="lazy" />}<span aria-hidden><Play /></span>{i.duration && <em className="uc-num">{i.duration}</em>}</button><p><b>{i.title}</b>{i.detail && <small>{i.detail}</small>}</p></li>
      ))}</ul>
      <Modal open={!!v} onClose={() => setCur(null)} size="lg" title={v?.title} description={v?.detail}>{v && <VideoPlayer key={v.id} src={v.src} title={v.title} poster={v.poster} />}</Modal>
    </>
  );
}

export interface NewsListProps {
  /** Notícias `{ id, title, summary, date, href, image, source }`. */
  items: readonly { id: string; title: string; summary?: string; date: string; href: string; image?: string; source?: string }[];
  /** Nível do título na página. */
  headingLevel?: 2 | 3 | 4;
}

export function NewsList({ items, headingLevel = 3 }: NewsListProps) {
  const Link = useLink();
  const H = `h${headingLevel}` as 'h3';
  return <ul className="uc-news">{items.map((n) => (
    <li key={n.id}>{n.image && <img src={n.image} alt="" loading="lazy" />}<div><small><time dateTime={n.date}>{formatDate(n.date)}</time>{n.source && `, ${n.source}`}</small><H><Link href={n.href}>{n.title}</Link></H>{n.summary && <p>{n.summary}</p>}</div></li>
  ))}</ul>;
}

export interface CategoryCardProps {
  /** Nome da seção. */
  title: string;
  /** O que a pessoa encontra ali. */
  description: string;
  /** Destino. O cartão inteiro é clicável. */
  href: string;
  /** Ícone da seção. */
  icon?: ReactNode;
  /** Informação curta no rodapé, como "24 fretes". */
  meta?: string;
  /** Destaque em verde institucional. Um por grupo. */
  featured?: boolean;
  /** Nível do título na página. */
  headingLevel?: 2 | 3 | 4;
}

export function CategoryCard({ title, description, href, icon, meta, featured, headingLevel = 3 }: CategoryCardProps) {
  const Link = useLink();
  const id = useId();
  const H = `h${headingLevel}` as 'h3';
  return <article className={cx('uc-category', featured && 'uc-category--featured')} aria-labelledby={id}>{icon && <span aria-hidden>{icon}</span>}<H id={id}><Link href={href}>{title}</Link></H><p>{description}</p><footer>{meta && <small>{meta}</small>}<ArrowRight aria-hidden /></footer></article>;
}
