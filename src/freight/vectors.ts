// Silhuetas autorais do UBI Cargas (15 veículos e 18 carrocerias), com cores ligadas aos tokens --vehicle-*.
export const VEHICLES = [
  {
    "nome": "Furgão (até 650 kg)",
    "grupo": "Leves",
    "eixos": 2,
    "capKg": 650,
    "svg": "<path d=\"M22 17h36l12 6 4 2v7H22V17Z\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M54 19h5l8 4H54v-4Z\" fill=\"var(--vehicle-glass)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.1\"/><line x1=\"50\" y1=\"17\" x2=\"50\" y2=\"32\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.1\"/><rect x=\"71\" y=\"27.5\" width=\"2.5\" height=\"2\" rx=\"0.5\" fill=\"var(--vehicle-accent)\"/><circle cx=\"34\" cy=\"33\" r=\"3.3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"34\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"62\" cy=\"33\" r=\"3.3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"62\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Picape aberta",
    "grupo": "Leves",
    "eixos": 2,
    "capKg": 1750,
    "svg": "<path d=\"M18 22h28v10H18V22Z\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M46 15h14l8 7h8v10H46V15Z\" fill=\"var(--vehicle-body-2)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M49 17.5h9.5l5.5 4.5H49v-4.5Z\" fill=\"var(--vehicle-glass)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.1\"/><rect x=\"73\" y=\"27\" width=\"2.5\" height=\"2\" rx=\"0.5\" fill=\"var(--vehicle-accent)\"/><circle cx=\"31\" cy=\"33\" r=\"3.3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"31\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"64\" cy=\"33\" r=\"3.3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"64\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "VUC",
    "grupo": "Leves",
    "eixos": 2,
    "capKg": 3000,
    "svg": "<rect x=\"18\" y=\"12\" width=\"40\" height=\"20\" rx=\"1.5\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><path d=\"M58 16h12l6 7v9H58V16Z\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M62 18.5h7l4 4.5H62v-4.5Z\" fill=\"var(--vehicle-glass)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.1\"/><rect x=\"75\" y=\"27\" width=\"2.5\" height=\"2\" rx=\"0.6\" fill=\"var(--vehicle-accent)\"/><circle cx=\"32\" cy=\"33\" r=\"3.3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"32\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"68\" cy=\"33\" r=\"3.3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"68\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Van",
    "grupo": "Leves",
    "eixos": 2,
    "capKg": 4000,
    "svg": "<path d=\"M16 12h48l10 8 4 3v9H16V12Z\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M56 14.5h6.5l7.5 6H56v-6Z\" fill=\"var(--vehicle-glass)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.1\"/><line x1=\"52\" y1=\"12\" x2=\"52\" y2=\"32\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.1\"/><rect x=\"75\" y=\"27\" width=\"2.5\" height=\"2\" rx=\"0.5\" fill=\"var(--vehicle-accent)\"/><circle cx=\"30\" cy=\"33\" r=\"3.3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"30\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"65\" cy=\"33\" r=\"3.3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"65\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "3/4",
    "grupo": "Leves",
    "eixos": 2,
    "capKg": 4500,
    "svg": "<rect x=\"14\" y=\"11\" width=\"46\" height=\"21\" rx=\"1.5\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><line x1=\"28\" y1=\"11\" x2=\"28\" y2=\"32\" stroke=\"var(--vehicle-body-2)\" stroke-width=\"1\"/><line x1=\"44\" y1=\"11\" x2=\"44\" y2=\"32\" stroke=\"var(--vehicle-body-2)\" stroke-width=\"1\"/><path d=\"M60 16h12l6 7v9H60V16Z\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M64 18.5h7l4 4.5H64v-4.5Z\" fill=\"var(--vehicle-glass)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.1\"/><rect x=\"77\" y=\"27\" width=\"2.5\" height=\"2\" rx=\"0.6\" fill=\"var(--vehicle-accent)\"/><circle cx=\"28\" cy=\"33\" r=\"3.3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"28\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"70\" cy=\"33\" r=\"3.3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"70\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Toco",
    "grupo": "Leves",
    "eixos": 2,
    "capKg": 10500,
    "svg": "<rect x=\"10\" y=\"10\" width=\"53\" height=\"22\" rx=\"1.5\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><line x1=\"10\" y1=\"25\" x2=\"63\" y2=\"25\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.1\"/><path d=\"M63 16h12l6 7v9H63V16Z\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M67 18.5h7l4 4.5H67v-4.5Z\" fill=\"var(--vehicle-glass)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.1\"/><rect x=\"80\" y=\"27\" width=\"2.5\" height=\"2\" rx=\"0.6\" fill=\"var(--vehicle-accent)\"/><circle cx=\"26\" cy=\"33\" r=\"3.4\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"26\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"73\" cy=\"33\" r=\"3.4\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"73\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Truck",
    "grupo": "Médios",
    "eixos": 3,
    "capKg": 15000,
    "svg": "<rect x=\"8\" y=\"10\" width=\"57\" height=\"22\" rx=\"1.5\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><line x1=\"8\" y1=\"25\" x2=\"65\" y2=\"25\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.1\"/><path d=\"M65 16h12l6 7v9H65V16Z\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M69 18.5h7l4 4.5H69v-4.5Z\" fill=\"var(--vehicle-glass)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.1\"/><rect x=\"82\" y=\"27\" width=\"2.5\" height=\"2\" rx=\"0.6\" fill=\"var(--vehicle-accent)\"/><circle cx=\"20\" cy=\"33\" r=\"3.3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"20\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"28\" cy=\"33\" r=\"3.3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"28\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"75\" cy=\"33\" r=\"3.3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"75\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Bitruck",
    "grupo": "Médios",
    "eixos": 4,
    "capKg": 22000,
    "svg": "<rect x=\"8\" y=\"10\" width=\"57\" height=\"22\" rx=\"1.5\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><line x1=\"8\" y1=\"25\" x2=\"65\" y2=\"25\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.1\"/><path d=\"M65 16h12l6 7v9H65V16Z\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><path d=\"M69 18.5h7l4 4.5H69v-4.5Z\" fill=\"var(--vehicle-glass)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.1\"/><rect x=\"82\" y=\"27\" width=\"2.5\" height=\"2\" rx=\"0.6\" fill=\"var(--vehicle-accent)\"/><circle cx=\"19\" cy=\"33\" r=\"3.2\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"19\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"27\" cy=\"33\" r=\"3.2\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"27\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"68\" cy=\"33\" r=\"3.2\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"68\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"76\" cy=\"33\" r=\"3.2\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"76\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Carreta",
    "grupo": "Pesados",
    "eixos": 5,
    "capKg": 26500,
    "svg": "<rect x=\"6\" y=\"10\" width=\"64\" height=\"20\" rx=\"1.5\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><line x1=\"6\" y1=\"30\" x2=\"88\" y2=\"30\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\"/><path d=\"M72 11h11l5 7v14H72V11Z\" fill=\"var(--vehicle-line)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M75.5 14h6.5l3.8 5.2H75.5V14Z\" fill=\"var(--vehicle-glass)\"/><rect x=\"85.8\" y=\"26.5\" width=\"2.4\" height=\"2.2\" rx=\"0.6\" fill=\"var(--vehicle-accent)\"/><circle cx=\"14\" cy=\"33.5\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"14\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"21\" cy=\"33.5\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"21\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"28\" cy=\"33.5\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"28\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"71\" cy=\"33.5\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"71\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"82\" cy=\"33.5\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"82\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Carreta LS",
    "grupo": "Pesados",
    "eixos": 6,
    "capKg": 33000,
    "svg": "<rect x=\"5\" y=\"10\" width=\"66\" height=\"20\" rx=\"1.5\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><line x1=\"5\" y1=\"30\" x2=\"89\" y2=\"30\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\"/><path d=\"M73 11h11l5 7v14H73V11Z\" fill=\"var(--vehicle-line)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M76.5 14h6.5l3.8 5.2H76.5V14Z\" fill=\"var(--vehicle-glass)\"/><rect x=\"86.8\" y=\"26.5\" width=\"2.4\" height=\"2.2\" rx=\"0.6\" fill=\"var(--vehicle-accent)\"/><circle cx=\"13\" cy=\"33.5\" r=\"2.9\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"13\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"20\" cy=\"33.5\" r=\"2.9\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"20\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"27\" cy=\"33.5\" r=\"2.9\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"27\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"66\" cy=\"33.5\" r=\"2.9\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"66\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"73\" cy=\"33.5\" r=\"2.9\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"73\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"83\" cy=\"33.5\" r=\"2.9\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"83\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Vanderléia",
    "grupo": "Pesados",
    "eixos": 6,
    "capKg": 37000,
    "svg": "<rect x=\"5\" y=\"10\" width=\"66\" height=\"20\" rx=\"1.5\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><line x1=\"5\" y1=\"30\" x2=\"89\" y2=\"30\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\"/><path d=\"M73 11h11l5 7v14H73V11Z\" fill=\"var(--vehicle-line)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M76.5 14h6.5l3.8 5.2H76.5V14Z\" fill=\"var(--vehicle-glass)\"/><rect x=\"86.8\" y=\"26.5\" width=\"2.4\" height=\"2.2\" rx=\"0.6\" fill=\"var(--vehicle-accent)\"/><circle cx=\"12\" cy=\"33.5\" r=\"2.9\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"12\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"23\" cy=\"33.5\" r=\"2.9\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"23\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"34\" cy=\"33.5\" r=\"2.9\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"34\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"66\" cy=\"33.5\" r=\"2.9\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"66\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"73\" cy=\"33.5\" r=\"2.9\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"73\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"83\" cy=\"33.5\" r=\"2.9\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"83\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Bitrem",
    "grupo": "Pesados",
    "eixos": 7,
    "capKg": 40000,
    "svg": "<rect x=\"4\" y=\"11\" width=\"32\" height=\"19\" rx=\"1.2\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"11\" width=\"33\" height=\"19\" rx=\"1.2\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\"/><line x1=\"4\" y1=\"30\" x2=\"90\" y2=\"30\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\"/><path d=\"M74 11h11l5 7v14H74V11Z\" fill=\"var(--vehicle-line)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M77.5 14h6.5l3.8 5.2H77.5V14Z\" fill=\"var(--vehicle-glass)\"/><rect x=\"87.8\" y=\"26.5\" width=\"2.4\" height=\"2.2\" rx=\"0.6\" fill=\"var(--vehicle-accent)\"/><circle cx=\"11\" cy=\"33.5\" r=\"2.75\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"11\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"18\" cy=\"33.5\" r=\"2.75\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"18\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"43\" cy=\"33.5\" r=\"2.75\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"43\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"50\" cy=\"33.5\" r=\"2.75\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"50\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"67\" cy=\"33.5\" r=\"2.75\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"67\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"74\" cy=\"33.5\" r=\"2.75\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"74\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"84\" cy=\"33.5\" r=\"2.75\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"84\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Carreta 4º eixo",
    "grupo": "Pesados",
    "eixos": 7,
    "capKg": 41000,
    "svg": "<rect x=\"5\" y=\"10\" width=\"67\" height=\"20\" rx=\"1.5\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><line x1=\"5\" y1=\"30\" x2=\"90\" y2=\"30\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\"/><path d=\"M74 11h11l5 7v14H74V11Z\" fill=\"var(--vehicle-line)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M77.5 14h6.5l3.8 5.2H77.5V14Z\" fill=\"var(--vehicle-glass)\"/><rect x=\"87.8\" y=\"26.5\" width=\"2.4\" height=\"2.2\" rx=\"0.6\" fill=\"var(--vehicle-accent)\"/><circle cx=\"11\" cy=\"33.5\" r=\"2.75\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"11\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"18\" cy=\"33.5\" r=\"2.75\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"18\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"25\" cy=\"33.5\" r=\"2.75\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"25\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"34\" cy=\"33.5\" r=\"2.75\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"34\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"67\" cy=\"33.5\" r=\"2.75\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"67\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"74\" cy=\"33.5\" r=\"2.75\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"74\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"84\" cy=\"33.5\" r=\"2.75\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"84\" cy=\"33.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Bitrenzão",
    "grupo": "Pesados",
    "eixos": 9,
    "capKg": 50000,
    "svg": "<rect x=\"3\" y=\"11\" width=\"33\" height=\"19\" rx=\"1.2\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\"/><rect x=\"38\" y=\"11\" width=\"34\" height=\"19\" rx=\"1.2\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\"/><line x1=\"3\" y1=\"30\" x2=\"91\" y2=\"30\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\"/><path d=\"M75 11h11l5 7v14H75V11Z\" fill=\"var(--vehicle-line)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M78.5 14h6.5l3.8 5.2H78.5V14Z\" fill=\"var(--vehicle-glass)\"/><rect x=\"88.8\" y=\"26.5\" width=\"2.4\" height=\"2.2\" rx=\"0.6\" fill=\"var(--vehicle-accent)\"/><circle cx=\"9\" cy=\"33.8\" r=\"2.5\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"9\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"15\" cy=\"33.8\" r=\"2.5\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"15\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"21\" cy=\"33.8\" r=\"2.5\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"21\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"43\" cy=\"33.8\" r=\"2.5\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"43\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"49\" cy=\"33.8\" r=\"2.5\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"49\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"55\" cy=\"33.8\" r=\"2.5\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"55\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"68\" cy=\"33.8\" r=\"2.5\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"68\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"74\" cy=\"33.8\" r=\"2.5\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"74\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"85\" cy=\"33.8\" r=\"2.5\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"85\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Rodotrem",
    "grupo": "Pesados",
    "eixos": 9,
    "capKg": 50000,
    "svg": "<rect x=\"3\" y=\"11\" width=\"31\" height=\"19\" rx=\"1.2\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\"/><line x1=\"34\" y1=\"26\" x2=\"40\" y2=\"26\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><rect x=\"40\" y=\"11\" width=\"32\" height=\"19\" rx=\"1.2\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\"/><line x1=\"3\" y1=\"30\" x2=\"91\" y2=\"30\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\"/><path d=\"M75 11h11l5 7v14H75V11Z\" fill=\"var(--vehicle-line)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"M78.5 14h6.5l3.8 5.2H78.5V14Z\" fill=\"var(--vehicle-glass)\"/><rect x=\"88.8\" y=\"26.5\" width=\"2.4\" height=\"2.2\" rx=\"0.6\" fill=\"var(--vehicle-accent)\"/><circle cx=\"9\" cy=\"33.8\" r=\"2.45\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"9\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"15\" cy=\"33.8\" r=\"2.45\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"15\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"29\" cy=\"33.8\" r=\"2.45\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"29\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"36\" cy=\"33.8\" r=\"2.45\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"36\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"46\" cy=\"33.8\" r=\"2.45\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"46\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"52\" cy=\"33.8\" r=\"2.45\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"52\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"68\" cy=\"33.8\" r=\"2.45\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"68\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"74\" cy=\"33.8\" r=\"2.45\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"74\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"85\" cy=\"33.8\" r=\"2.45\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"85\" cy=\"33.8\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  }
] as const;

export const BODYWORKS = [
  {
    "nome": "Caçamba",
    "grupo": "Abertas",
    "svg": "<path d=\"M10 11h54l8 16H14L10 11Z\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"25\" y1=\"11\" x2=\"27\" y2=\"27\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.2\"/><line x1=\"42\" y1=\"11\" x2=\"44\" y2=\"27\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"11\" x2=\"60\" y2=\"27\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.2\"/><line x1=\"12\" y1=\"28.5\" x2=\"76\" y2=\"28.5\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><circle cx=\"24\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"24\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"34\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"34\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"66\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"66\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Grade Baixa",
    "grupo": "Abertas",
    "svg": "<rect x=\"10\" y=\"20\" width=\"64\" height=\"8\" rx=\"1\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><line x1=\"26\" y1=\"20\" x2=\"26\" y2=\"28\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.2\"/><line x1=\"42\" y1=\"20\" x2=\"42\" y2=\"28\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"20\" x2=\"58\" y2=\"28\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.2\"/><path d=\"M10 20V14h3v6\" fill=\"var(--vehicle-line)\"/><circle cx=\"22\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"22\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"31\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"31\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"66\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"66\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Graneleiro",
    "grupo": "Abertas",
    "svg": "<rect x=\"10\" y=\"12\" width=\"64\" height=\"16\" rx=\"1.2\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><line x1=\"10\" y1=\"20\" x2=\"74\" y2=\"20\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.2\"/><line x1=\"26\" y1=\"12\" x2=\"26\" y2=\"28\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.2\"/><line x1=\"42\" y1=\"12\" x2=\"42\" y2=\"28\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.2\"/><line x1=\"58\" y1=\"12\" x2=\"58\" y2=\"28\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.2\"/><circle cx=\"22\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"22\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"31\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"31\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"66\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"66\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Plataforma",
    "grupo": "Abertas",
    "svg": "<rect x=\"10\" y=\"24\" width=\"66\" height=\"4.5\" rx=\"1\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><line x1=\"10\" y1=\"13\" x2=\"10\" y2=\"25\" stroke=\"var(--vehicle-line)\" stroke-width=\"2.2\"/><circle cx=\"22\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"22\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"31\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"31\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"66\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"66\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Prancha",
    "grupo": "Abertas",
    "svg": "<path d=\"M8 27h48l6-7h16v4H63l-6 7H8v-4Z\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><circle cx=\"18\" cy=\"33\" r=\"2.8\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"18\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"26\" cy=\"33\" r=\"2.8\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"26\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"34\" cy=\"33\" r=\"2.8\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"34\" cy=\"33\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Baú",
    "grupo": "Fechadas",
    "svg": "<rect x=\"10\" y=\"9\" width=\"64\" height=\"19\" rx=\"1.5\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><line x1=\"15\" y1=\"14\" x2=\"69\" y2=\"14\" stroke=\"var(--vehicle-body-2)\" stroke-width=\"1\"/><line x1=\"15\" y1=\"23\" x2=\"69\" y2=\"23\" stroke=\"var(--vehicle-body-2)\" stroke-width=\"1\"/><circle cx=\"22\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"22\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"31\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"31\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"66\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"66\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Baú Frigorífico",
    "grupo": "Fechadas",
    "svg": "<rect x=\"12\" y=\"9\" width=\"62\" height=\"19\" rx=\"1.5\" fill=\"var(--info-bg)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><rect x=\"7\" y=\"11\" width=\"5\" height=\"9\" rx=\"1\" fill=\"var(--vehicle-line)\"/><path d=\"M43 13v10M38 18h10M39.5 14.5l7 7M46.5 14.5l-7 7\" stroke=\"var(--info-solid)\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><circle cx=\"23\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"23\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"32\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"32\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"66\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"66\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Baú Refrigerado",
    "grupo": "Fechadas",
    "svg": "<rect x=\"12\" y=\"9\" width=\"62\" height=\"19\" rx=\"1.5\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><rect x=\"7\" y=\"11\" width=\"5\" height=\"8\" rx=\"1\" fill=\"var(--vehicle-detail)\"/><circle cx=\"43\" cy=\"18.5\" r=\"4.2\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.3\"/><path d=\"M43 15.5v6M40 18.5h6\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.2\"/><circle cx=\"23\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"23\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"32\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"32\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"66\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"66\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Sider",
    "grupo": "Fechadas",
    "svg": "<rect x=\"10\" y=\"9\" width=\"64\" height=\"19\" rx=\"1.5\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><path d=\"M18 11v15M28 11v15M38 11v15M48 11v15M58 11v15M66 11v15\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.1\" stroke-dasharray=\"2 1.5\"/><circle cx=\"22\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"22\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"31\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"31\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"66\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"66\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Apenas Cavalo",
    "grupo": "Especiais",
    "svg": "<line x1=\"18\" y1=\"27\" x2=\"54\" y2=\"27\" stroke=\"var(--vehicle-line)\" stroke-width=\"2.2\"/><path d=\"M26 24h12v3H26v-3Z\" fill=\"var(--vehicle-detail)\"/><path d=\"M50 11h14l6 8v9H50V11Z\" fill=\"var(--vehicle-line)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\" stroke-linejoin=\"round\"/><path d=\"M54 14h8l4.5 5.5H54V14Z\" fill=\"var(--vehicle-glass)\"/><rect x=\"66.5\" y=\"23\" width=\"2.8\" height=\"2\" rx=\"0.5\" fill=\"var(--vehicle-accent)\"/><circle cx=\"26\" cy=\"31.5\" r=\"3.2\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"26\" cy=\"31.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"36\" cy=\"31.5\" r=\"3.2\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"36\" cy=\"31.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"62\" cy=\"31.5\" r=\"3.2\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"62\" cy=\"31.5\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Bug Porta Container",
    "grupo": "Especiais",
    "svg": "<rect x=\"12\" y=\"10\" width=\"60\" height=\"15\" rx=\"1\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\" stroke-dasharray=\"3 2\"/><rect x=\"10\" y=\"25\" width=\"66\" height=\"3.5\" rx=\"0.8\" fill=\"var(--vehicle-line)\"/><circle cx=\"22\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"22\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"30\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"30\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"66\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"66\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Cavaqueira",
    "grupo": "Especiais",
    "svg": "<path d=\"M10 10h64v18H10V10Z\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><path d=\"M10 15h64M10 21h64M22 10v18M34 10v18M46 10v18M58 10v18\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1\"/><circle cx=\"22\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"22\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"31\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"31\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"66\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"66\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Cegonheiro",
    "grupo": "Especiais",
    "svg": "<line x1=\"10\" y1=\"27\" x2=\"74\" y2=\"27\" stroke=\"var(--vehicle-line)\" stroke-width=\"2\"/><line x1=\"12\" y1=\"16\" x2=\"72\" y2=\"16\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><line x1=\"14\" y1=\"16\" x2=\"14\" y2=\"27\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\"/><line x1=\"42\" y1=\"16\" x2=\"42\" y2=\"27\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\"/><line x1=\"70\" y1=\"16\" x2=\"70\" y2=\"27\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\"/><rect x=\"18\" y=\"10\" width=\"16\" height=\"5\" rx=\"2\" fill=\"var(--vehicle-accent)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1\"/><rect x=\"48\" y=\"10\" width=\"16\" height=\"5\" rx=\"2\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1\"/><rect x=\"20\" y=\"20\" width=\"16\" height=\"5\" rx=\"2\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1\"/><circle cx=\"24\" cy=\"32\" r=\"2.8\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"24\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"33\" cy=\"32\" r=\"2.8\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"33\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"64\" cy=\"32\" r=\"2.8\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"64\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Gaiola",
    "grupo": "Especiais",
    "svg": "<rect x=\"10\" y=\"10\" width=\"64\" height=\"18\" rx=\"1.2\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><path d=\"M18 10v18M26 10v18M34 10v18M42 10v18M50 10v18M58 10v18M66 10v18M10 19h64\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.1\"/><circle cx=\"22\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"22\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"31\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"31\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"66\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"66\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Hopper",
    "grupo": "Especiais",
    "svg": "<path d=\"M10 10h64v10l-12 8h-12l-8-6-8 6H22l-12-8V10Z\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><line x1=\"42\" y1=\"10\" x2=\"42\" y2=\"22\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.2\"/><circle cx=\"22\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"22\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"31\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"31\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"66\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"66\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Munck",
    "grupo": "Especiais",
    "svg": "<rect x=\"10\" y=\"22\" width=\"46\" height=\"6\" rx=\"1\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><path d=\"M58 27V16l10-7 8 5\" stroke=\"var(--vehicle-line)\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><line x1=\"76\" y1=\"14\" x2=\"76\" y2=\"20\" stroke=\"var(--vehicle-accent)\" stroke-width=\"1.8\"/><circle cx=\"22\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"22\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"31\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"31\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"64\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"64\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Silo",
    "grupo": "Especiais",
    "svg": "<path d=\"M12 13c0-3 4-4 8-4h44c4 0 8 1 8 4v6c0 3-4 4-8 4l-6 5H26l-6-5c-4 0-8-1-8-4v-6Z\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><line x1=\"30\" y1=\"9\" x2=\"30\" y2=\"26\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.1\"/><line x1=\"54\" y1=\"9\" x2=\"54\" y2=\"26\" stroke=\"var(--vehicle-detail)\" stroke-width=\"1.1\"/><circle cx=\"22\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"22\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"31\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"31\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"66\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"66\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  },
  {
    "nome": "Tanque",
    "grupo": "Especiais",
    "svg": "<rect x=\"10\" y=\"11\" width=\"64\" height=\"15\" rx=\"7.5\" fill=\"var(--vehicle-body)\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.6\"/><rect x=\"30\" y=\"8.5\" width=\"6\" height=\"2.5\" rx=\"0.6\" fill=\"var(--vehicle-line)\"/><rect x=\"48\" y=\"8.5\" width=\"6\" height=\"2.5\" rx=\"0.6\" fill=\"var(--vehicle-line)\"/><line x1=\"14\" y1=\"27.5\" x2=\"70\" y2=\"27.5\" stroke=\"var(--vehicle-line)\" stroke-width=\"1.5\"/><circle cx=\"22\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"22\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"31\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"31\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/><circle cx=\"66\" cy=\"32\" r=\"3\" fill=\"var(--vehicle-wheel)\"/><circle cx=\"66\" cy=\"32\" r=\"1.2\" fill=\"var(--vehicle-hub)\"/>"
  }
] as const;

export type VehicleName = (typeof VEHICLES)[number]['nome'];
export type BodyworkName = (typeof BODYWORKS)[number]['nome'];
