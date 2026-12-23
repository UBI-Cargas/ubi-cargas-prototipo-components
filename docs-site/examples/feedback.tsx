import { useState } from 'react';
import { Info, RefreshCw } from 'lucide-react';
import { Alert, Button, ConfirmDialog, CookieBanner, Input, Modal, OfflineBar, Skeleton, Spinner, StateBox, Tooltip, VehicleIcon, useToast } from '@ubi-cargas/components';

export function AlertTones() {
  return (
    <div className="uc-stack">
      <Alert tone="info" title="Frete em análise">A publicação leva até 10 minutos.</Alert>
      <Alert tone="success" title="Documento aprovado">Sua CNH vale até 14/08/2029.</Alert>
      <Alert tone="warning" title="CRLV-e vence em 12 dias">Envie o novo documento para não perder fretes.</Alert>
      <Alert tone="danger" title="Não foi possível publicar">Informe a cidade de entrega e tente de novo.</Alert>
      <Alert tone="ai" title="Texto sugerido por IA">Revise antes de publicar.</Alert>
    </div>
  );
}

export function AlertAction() {
  const [open, setOpen] = useState(true);
  return open
    ? <Alert tone="warning" title="3 fretes expiram hoje" action={<Button size="sm" variant="outline">Renovar</Button>} onClose={() => setOpen(false)} />
    : <Button size="sm" variant="ghost" onClick={() => setOpen(true)}>Mostrar aviso de novo</Button>;
}

export function ToastBasic() {
  const toast = useToast();
  return (
    <div className="uc-row">
      <Button variant="outline" onClick={() => toast('Frete UBI-4829 publicado')}>Sucesso</Button>
      <Button variant="outline" onClick={() => toast('Frete pausado', { action: { label: 'Desfazer', onClick: () => toast('Frete ativo de novo') } })}>Com ação</Button>
      <Button variant="outline" onClick={() => toast('Não foi possível salvar. Confira a conexão.', { tone: 'danger' })}>Erro</Button>
    </div>
  );
}

export function ModalBasic() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>Ajustar valor</Button>
      <Modal open={open} onClose={() => setOpen(false)} title="Ajustar valor do frete" description="Os interessados serão avisados."
        footer={<><Button variant="outline" onClick={() => setOpen(false)}>Cancelar</Button><Button onClick={() => setOpen(false)}>Salvar valor</Button></>}>
        <Input label="Novo valor" prefix="R$" defaultValue="15.800" inputMode="numeric" />
      </Modal>
    </>
  );
}

export function ModalVariants() {
  const [variant, setVariant] = useState<'drawer' | 'sheet' | null>(null);
  return (
    <div className="uc-row">
      <Button variant="outline" onClick={() => setVariant('drawer')}>Gaveta lateral (painel)</Button>
      <Button variant="outline" onClick={() => setVariant('sheet')}>Folha inferior (app)</Button>
      <Modal open={variant !== null} variant={variant ?? 'drawer'} onClose={() => setVariant(null)} title="Filtros"
        footer={<Button onClick={() => setVariant(null)}>Ver 24 fretes</Button>}>
        <div className="uc-stack"><Input label="Origem" /><Input label="Destino" /></div>
      </Modal>
    </div>
  );
}

export function ConfirmBasic() {
  const [open, setOpen] = useState(false);
  const toast = useToast();
  return (
    <>
      <Button variant="danger-outline" onClick={() => setOpen(true)}>Encerrar frete</Button>
      <ConfirmDialog danger open={open} title="Encerrar o frete UBI-4829?" confirmLabel="Encerrar frete" onClose={() => setOpen(false)}
        onConfirm={() => { setOpen(false); toast('Frete encerrado'); }}>
        Os 8 motoristas interessados serão avisados. Não dá para reabrir.
      </ConfirmDialog>
    </>
  );
}

export function TooltipBasic() {
  return <Tooltip content="Percentual pago antes da viagem"><Button variant="ghost" iconOnly aria-label="O que é adiantamento"><Info aria-hidden /></Button></Tooltip>;
}

export function SpinnerBasic() {
  return <div className="uc-row"><Spinner label="Buscando fretes" /><Button loading>Publicando</Button></div>;
}

export function SkeletonBasic() {
  return <div className="uc-grid"><Skeleton lines={4} /><Skeleton height={92} /></div>;
}

export function StateEmpty() {
  return (
    <StateBox icon={<VehicleIcon name="Carreta LS" width={120} />} title="Nenhum frete nesta rota" action={<Button variant="outline">Limpar filtros</Button>}>
      Amplie a região ou ative o aviso para receber novas cargas.
    </StateBox>
  );
}

export function StateOthers() {
  return (
    <div className="uc-grid">
      <StateBox kind="error" title="Não foi possível carregar os fretes" action={<Button size="sm" variant="outline" iconLeft={<RefreshCw aria-hidden />}>Tentar de novo</Button>} />
      <StateBox kind="offline" title="Você está sem internet">Os fretes salvos continuam disponíveis.</StateBox>
      <StateBox kind="not-found" title="Página não encontrada" action={<Button size="sm" href="#/">Ir para o início</Button>} />
    </div>
  );
}

export function OfflineBasic() {
  return <OfflineBar updatedAt="14:32" onRetry={() => undefined} />;
}

export function CookieBasic() {
  const [msg, setMsg] = useState('');
  return msg ? <p role="status">{msg}</p> : <CookieBanner policyHref="#/" onDecide={(c) => setMsg(`Medição: ${c.analytics ? 'sim' : 'não'}. Marketing: ${c.marketing ? 'sim' : 'não'}.`)} />;
}
