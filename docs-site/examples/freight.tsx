import { useState } from 'react';
import { Avatar, Button, DocumentCard, FREIGHT_STATUS, FreightCard, FreightStatusBadge, Price, PriceBar, Rating, Reputation, RoleGate, RouteLine, SaveButton, VEHICLES, VehicleIcon, VehiclePicker, documentStateFromExpiry, type Freight, type FreightStatus } from '@ubi-cargas/components';

const SOJA: Freight = {
  code: 'UBI-4829', cargo: 'Soja a granel', origin: 'Dourados, MS', destination: 'Paranaguá, PR', distanceKm: 1014, weightKg: 37000,
  price: 15800, advance: 70, specs: ['Bitrem', 'Graneleiro', 'Lona'], status: 'ativa', pickupDate: '2026-12-28', company: { name: 'AgroSul Logística', rating: 4.8 },
};

export function FreightDriver() {
  const [saved, setSaved] = useState(true);
  return (
    <div className="uc-grid">
      <FreightCard freight={SOJA} href="#/frete/UBI-4829" postedAt="há 14 min" saved={saved} onSavedChange={setSaved} headingLevel={4} />
      <FreightCard freight={{ ...SOJA, code: 'UBI-4836', cargo: 'Celulose em fardos', origin: 'Três Lagoas, MS', destination: 'Santos, SP', distanceKm: 690, price: null, advance: undefined, specs: ['Carreta LS', 'Sider'], company: { name: 'Transportes Aurora', rating: 4.6 } }} href="#/frete/UBI-4836" postedAt="há 2 h" headingLevel={4} />
    </div>
  );
}

export function FreightCompany() {
  return <div className="uc-grid"><FreightCard view="company" freight={SOJA} href="#/frete/UBI-4829" headingLevel={4} footer={<><Avatar tone="soft" name="Marina Souza" /><Button size="xs" variant="outline">8 interessados</Button></>} /></div>;
}

export function StatusAll() {
  return <div className="uc-row">{(Object.keys(FREIGHT_STATUS) as FreightStatus[]).map((s) => <FreightStatusBadge key={s} status={s} />)}</div>;
}

export function RouteVertical() {
  return <RouteLine origin="Dourados, MS" destination="Paranaguá, PR" originDetail="1.014 km" destinationDetail="Coleta 28/12/2026" />;
}

export function RouteHorizontal() {
  return <RouteLine horizontal origin="Dourados, MS" destination="Paranaguá, PR" />;
}

export function PriceBasic() {
  return <div className="uc-row" style={{ gap: 28 }}><Price value={15800} advance={70} /><Price value={null} /><Price size="lg" value={9450.5} /></div>;
}

export function RatingBasic() {
  return <div className="uc-row" style={{ gap: 28 }}><Rating value={4.8} count={214} /><Rating value={5} count={1} /></div>;
}

export function SaveBasic() {
  const [saved, setSaved] = useState(false);
  return <SaveButton saved={saved} onChange={setSaved} label="Soja, Dourados a Paranaguá" />;
}

export function VehicleIcons() {
  return <div className="uc-row" style={{ gap: 22 }}>{VEHICLES.slice(3, 11).map((v) => <figure key={v.nome} style={{ textAlign: 'center' }}><VehicleIcon name={v.nome} /><figcaption>{v.nome}</figcaption></figure>)}</div>;
}

export function PickerVehicle() {
  const [veiculos, setVeiculos] = useState(['Bitrem']);
  return <VehiclePicker value={veiculos} onChange={setVeiculos} />;
}

export function PickerBodywork() {
  return <VehiclePicker kind="bodywork" defaultValue={['Graneleiro']} />;
}

export function DocumentsAll() {
  return (
    <div className="uc-grid">
      <DocumentCard name="CNH" state="aprovado" expires="2029-08-14" />
      <DocumentCard name="CRLV-e" state={documentStateFromExpiry('2027-01-04', new Date(2026, 11, 23))} expires="2027-01-04" now={new Date(2026, 11, 23)} action={<Button size="sm" variant="outline">Atualizar</Button>} />
      <DocumentCard name="RNTRC" state="em-analise" />
      <DocumentCard name="Comprovante de residência" state="recusado" reason="Foto cortada. Envie a página inteira." action={<Button size="sm" variant="outline">Reenviar</Button>} />
    </div>
  );
}

export function ReputationBasic() {
  return <div style={{ maxWidth: 420 }}><Reputation score={4.8} count={214} verified /></div>;
}

export function PriceBarBasic() {
  return <div style={{ maxWidth: 390 }}><PriceBar price={15800} advance={70} action={<Button size="lg" block variant="whatsapp">Tenho interesse</Button>} /></div>;
}

export function RoleBasic() {
  const [perfil, setPerfil] = useState('operador');
  return (
    <div className="uc-row">
      <Button variant="outline" onClick={() => setPerfil(perfil === 'admin' ? 'operador' : 'admin')}>Perfil: {perfil}</Button>
      <RoleGate role={perfil} allow={['admin']} fallback="Sem acesso à exclusão"><Button variant="danger-outline">Excluir transportadora</Button></RoleGate>
    </div>
  );
}
