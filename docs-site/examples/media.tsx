import { useState } from 'react';
import { FileText, Truck, Users } from 'lucide-react';
import { Button, Card, Carousel, CategoryCard, NewsList, NoticeBar, PhotoGallery, VideoGallery, VideoPlayer, plural } from '@ubi-cargas/components';

const FOTOS = [
  { id: '1', src: './exemplos/foto-1.svg', alt: 'Bitrem na estrada', title: 'Lateral direita', detail: 'Enviada em 22/12' },
  { id: '2', src: './exemplos/foto-2.svg', alt: 'Carreta LS na estrada', title: 'Lateral esquerda', detail: 'Enviada em 22/12' },
  { id: '3', src: './exemplos/foto-3.svg', alt: 'Truck na estrada', title: 'Frente', detail: 'Enviada em 21/12' },
  { id: '4', src: './exemplos/foto-4.svg', alt: 'Rodotrem na estrada', title: 'Traseira', detail: 'Enviada em 21/12' },
];

export function CarouselImages() {
  return <Carousel label="Fotos do veículo" items={FOTOS.map((f) => ({ id: f.id, content: <img src={f.src} alt={f.alt} style={{ aspectRatio: '16 / 7' }} /> }))} />;
}

export function CarouselCards() {
  return <Carousel perView={3} label="Dicas para o motorista" items={['Complete seu perfil', 'Envie o CRLV-e', 'Ative os avisos', 'Informe suas regiões', 'Peça avaliação'].map((t, i) => ({ id: t, content: <Card headingLevel={3} title={t} subtitle={`Dica ${i + 1} de 5`}>Perfis completos recebem mais propostas.</Card> }))} />;
}

export function CarouselAuto() {
  return <Carousel autoPlay={4000} label="Destaques" items={FOTOS.slice(0, 3).map((f) => ({ id: f.id, content: <img src={f.src} alt={f.alt} style={{ aspectRatio: '16 / 6' }} /> }))} />;
}

export function NoticeBasic() {
  return <NoticeBar items={[
    { id: '1', text: 'Manutenção no domingo, das 2h às 4h', detail: 'O app do motorista continua funcionando' },
    { id: '2', text: 'Novo: ajuste o valor sem republicar o frete', detail: 'Disponível no portal', href: '#/novidade' },
    { id: '3', text: 'CNPJ com letras já é aceito no cadastro' },
  ]} />;
}

export function PhotosBasic() {
  return <PhotoGallery label="Fotos do veículo" items={FOTOS} />;
}

export function PhotosSelect() {
  const [marcadas, setMarcadas] = useState(['2']);
  return <div className="uc-stack"><PhotoGallery label="Fotos para excluir" items={FOTOS} selected={marcadas} onSelectedChange={setMarcadas} /><div><Button variant="danger-outline" size="sm" disabled={!marcadas.length}>Excluir {plural(marcadas.length, 'foto')}</Button></div></div>;
}

export function VideoBasic() {
  return <div style={{ maxWidth: 560 }}><VideoPlayer src="https://www.youtube.com/watch?v=aqz-KE-bpKQ" title="Vídeo de demonstração (Big Buck Bunny, Blender)" poster="./exemplos/foto-1.svg" duration="10:34" /></div>;
}

export function VideosBasic() {
  return <VideoGallery label="Ajuda em vídeo" items={['Como publicar um frete', 'Como enviar documentos', 'Como conectar o WhatsApp'].map((title, i) => ({ id: title, title, src: 'https://youtu.be/aqz-KE-bpKQ', detail: 'Demonstração', duration: ['2:40', '1:55', '3:10'][i], poster: `./exemplos/foto-${i + 4}.svg` }))} />;
}

export function NewsBasic() {
  return <NewsList items={[
    { id: '1', title: 'Safra aumenta a procura por graneleiros em Dourados', summary: 'Fretes para Paranaguá lideram as buscas da semana.', date: '2026-12-21', href: '#/noticia/1', image: './exemplos/foto-1.svg', source: 'UBI Cargas' },
    { id: '2', title: 'Como preparar o caminhão para a viagem de fim de ano', summary: 'Pneus, freios e documentos que valem a conferência.', date: '2026-12-18', href: '#/noticia/2', image: './exemplos/foto-2.svg' },
  ]} />;
}

export function CategoryBasic() {
  return (
    <div className="uc-grid">
      <CategoryCard featured title="Buscar fretes" description="Cargas compatíveis com seu veículo e sua região." href="#/fretes" icon={<Truck />} meta="1.240 abertos" />
      <CategoryCard title="Documentos" description="CNH, CRLV-e e RNTRC, com aviso de vencimento." href="#/documentos" icon={<FileText />} meta="1 a vencer" />
      <CategoryCard title="Transportadoras" description="Empresas verificadas e avaliadas." href="#/empresas" icon={<Users />} meta="86 empresas" />
    </div>
  );
}
