import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { AnimatedLogo, Button, Card, ChipGroup, LOGO_ANIMATIONS, Logo, Splash, SystemBrand, type LogoAnimation } from '@ubi-cargas/components';

const USO = {
  estrada: ['Estrada', 'A pista sobe pelo U até o horizonte e o nome chega em seguida.', 'Abertura, login'], montagem: ['Montagem', 'Cada letra entra por um lado e CARGAS sobe uma a uma.', 'Abertura, vídeo'],
  chegada: ['Chegada', 'A marca entra em velocidade e freia, como um caminhão no pátio.', 'Frete aceito, topo do site'], revelacao: ['Revelação', 'O U aparece grande no centro, vai para o lugar e revela o nome.', 'Abertura, vídeo'],
  letreiro: ['Letreiro', 'As letras caem uma a uma, com um pequeno quique.', 'Topo do sistema'], foco: ['Foco', 'A marca sai do desfoque enquanto as letras se juntam.', 'Abertura, vídeo'],
  carimbo: ['Carimbo', 'A marca desce e se fixa com um tremor curto.', 'Acordo confirmado, comprovante'], tracado: ['Traçado', 'O contorno é desenhado e depois recebe a cor.', 'Apresentação'],
  onda: ['Onda', 'Uma onda passa pelas letras, sem perder a leitura.', 'Espera longa'], farol: ['Farol', 'Uma luz amarela cruza a marca de tempos em tempos.', 'Carregando dados'],
  carregando: ['Carregando', 'Só o símbolo. A pista corre sem parar dentro do U.', 'No lugar do giro comum'], pulso: ['Pulso', 'O símbolo pulsa e solta duas ondas.', 'Conectando, sincronizando'],
};

export function LogoAnimations() {
  const [rodada, setRodada] = useState(0);
  const [modo, setModo] = useState(['loop']);
  const [fundo, setFundo] = useState(['claro']);
  const escuro = fundo[0] === 'verde';
  return (
    <div className="uc-stack">
      <div className="uc-row">
        <Button size="sm" iconLeft={<RotateCcw aria-hidden />} onClick={() => setRodada(rodada + 1)}>Reproduzir todas</Button>
        <ChipGroup single label="Repetição" value={modo} onChange={setModo} options={[{ value: 'loop', label: 'Em loop' }, { value: 'uma', label: 'Uma vez' }]} />
        <ChipGroup single label="Fundo" value={fundo} onChange={setFundo} options={[{ value: 'claro', label: 'Do tema' }, { value: 'verde', label: 'Verde' }]} />
      </div>
      <div className="uc-grid">
        {(Object.keys(LOGO_ANIMATIONS) as LogoAnimation[]).map((v) => (
          <Card key={v} headingLevel={3} title={USO[v][0]} subtitle={USO[v][1]} footer={<small>{USO[v][2]} · {LOGO_ANIMATIONS[v] ? `${(LOGO_ANIMATIONS[v] / 1000).toLocaleString('pt-BR')} s` : 'contínua'}</small>}>
            <div style={{ display: 'grid', placeItems: 'center', height: 150, borderRadius: 8, overflow: 'hidden', background: escuro ? 'var(--surface-institutional)' : 'var(--surface-secondary)' }}>
              <AnimatedLogo key={`${rodada}-${modo[0]}`} variant={v} tone={escuro ? 'dark' : 'auto'} height={86} loop={modo[0] === 'loop'} />
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function LogoAnimatedOnce() {
  const [fim, setFim] = useState(false);
  return <div className="uc-row" style={{ gap: 24 }}><AnimatedLogo variant="chegada" height={64} onFinish={() => setFim(true)} /><span role="status">{fim ? 'Animação concluída' : 'Animando'}</span></div>;
}

export function LogoAsSpinner() {
  return <div className="uc-row" style={{ gap: 32 }}><AnimatedLogo variant="carregando" height={56} label="Carregando fretes" /><AnimatedLogo variant="pulso" height={56} label="Conectando ao WhatsApp" /><AnimatedLogo variant="carregando" height={24} label="Enviando" /></div>;
}

export function SplashBasic() {
  const [aberto, setAberto] = useState(true);
  const [avanco, setAvanco] = useState(0);
  useEffect(() => {
    if (!aberto) return;
    if (avanco >= 100) { const t = setTimeout(() => setAberto(false), 700); return () => clearTimeout(t); }
    const t = setTimeout(() => setAvanco(avanco + 4), 130);
    return () => clearTimeout(t);
  }, [aberto, avanco]);
  return (
    <div style={{ position: 'relative', height: 340, borderRadius: 10, overflow: 'hidden', display: 'grid', placeItems: 'center', background: 'var(--surface-primary)' }}>
      <Button variant="outline" onClick={() => { setAvanco(0); setAberto(true); }}>Abrir de novo</Button>
      <Splash contained open={aberto} progress={avanco} message="Buscando seus fretes" />
    </div>
  );
}

export function SystemBrands() {
  const logo = <Logo src="./marca/SVG/principal.svg" srcOnDark="./marca/SVG/branca.svg" height={44} />;
  return (
    <div className="uc-row" style={{ gap: 48, alignItems: 'flex-start' }}>
      <SystemBrand logo={logo} name="Admin" description="Cadastros e auditoria" />
      <SystemBrand logo={logo} name="Financeiro" />
      <SystemBrand stacked logo={<AnimatedLogo variant="letreiro" height={84} />} name="Portal da transportadora" description="Entre para publicar fretes" />
    </div>
  );
}
