/* ==========================================================================
   UBI CARGAS — INTERACTIVE APPLICATION CONTROLLER (4 ENVIRONMENTS · LIVE STATE)
   Sincroniza em tempo real:
   - Portal Empresarial Web
   - Aplicativo do Motorista (Mobile)
   - Aplicativo Empresarial Independente (Mobile)
   - Painel Administrativo
   ========================================================================== */

(function () {
  const { Icons, Data, WebView, MobileView, CompanyMobileView, AdminView } = window.UBI;
  const STORAGE_KEY = 'ubi_cargas_demo_state_v13';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function nowTime() {
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  }

  function blankPubForm(profileId = 'embarcadora') {
    const profile = Data.companyProfiles[profileId] || Data.companyProfiles.embarcadora;
    return {
      editingId: null,
      sourceTemplateName: null,
      localizacaoTipo: 'cep',
      origemCep: '',
      origemLocal: '',
      origemCoords: '',
      origemCidade: '',
      origemUf: '',
      destinoCidade: '',
      destinoUf: '',
      coletaData: '',
      entregaData: '',
      titulo: '',
      descricao: '',
      pesoKg: '',
      valor: '',
      adiantamentoPct: '',
      pagamentoCondicao: '',
      veiculos: [],
      carrocerias: [],
      rastreador: false,
      lona: false,
      refrigeracao: false,
      aceitaParcial: false,
      anttEixos: '',
      anttCategoria: 'Carga geral',
      donoCarga: (profile.empresasRepresentadas && profile.empresasRepresentadas[0]) ? profile.empresasRepresentadas[0].razao : '',
      responsavel: profile.responsavel,
      saveAsModel: false,
      modelName: ''
    };
  }

  function defaultPubForm(profileId = 'embarcadora') {
    const profile = Data.companyProfiles[profileId] || Data.companyProfiles.embarcadora;
    return {
      editingId: null,
      sourceTemplateName: null,
      localizacaoTipo: 'cep',
      origemCep: '78890-000',
      origemLocal: 'Fazenda Santa Helena — BR-163, km 748',
      origemCoords: '-12.5425, -55.7211',
      origemCidade: 'Sorriso',
      origemUf: 'MT',
      destinoCidade: 'Paranaguá',
      destinoUf: 'PR',
      coletaData: '18/12/2026',
      entregaData: '21/12/2026',
      titulo: 'Milho em grãos — Segunda safra',
      descricao: 'Carregamento com balança rodoviária no pátio das 07h às 17h. Aceita negociação parcial.',
      pesoKg: '37000',
      valor: '16200',
      adiantamentoPct: 70,
      pagamentoCondicao: 'Adiantamento 70% na emissão · Saldo na descarga',
      veiculos: ['Bitrem', 'Bitrenzão', 'Rodotrem'],
      carrocerias: ['Graneleiro'],
      rastreador: true,
      lona: true,
      refrigeracao: false,
      anttEixos: '7',
      anttCategoria: 'Granel sólido',
      donoCarga: (profile.empresasRepresentadas && profile.empresasRepresentadas[0]) ? profile.empresasRepresentadas[0].razao : '',
      responsavel: profile.responsavel,
      saveAsModel: false,
      modelName: ''
    };
  }

  function defaultDriverSignup() {
    return {
      step: 1,
      driverType: 'autonomo',
      cpf: '384.910.228-40',
      cpfLookupStatus: 'ok',
      nome: 'Roberto Carlos Nogueira',
      celular: '(44) 99812-3090',
      email: 'roberto.nogueira@email.com',
      acceptedTerms: true,
      selfieOk: false,
      rntrcNumero: '58210493',
      rntrcTitular: 'Próprio (TAC)',
      cnh: {
        status: 'waiting',
        attempts: 0,
        fileName: '',
        fileSource: '',
        fileSize: '',
        editing: false,
        data: {
          nome: 'Roberto Carlos Nogueira',
          cpf: '384.910.228-40',
          registro: '05918274630',
          categoria: 'AE',
          validade: '15/08/2029',
          ear: 'Exerce Atividade Remunerada (EAR)'
        }
      },
      crlv: {
        status: 'waiting',
        attempts: 0,
        titularTerceiro: false,
        fileName: '',
        fileSource: '',
        fileSize: '',
        editing: false,
        data: {
          placa: 'QRT-8F41',
          renavam: '01284930211',
          marca: 'Volvo',
          modelo: 'FH 540 6x4T',
          ano: '2023',
          cor: 'Branca'
        }
      }
    };
  }

  function defaultWebReg(tipo = 'embarcadora') {
    const presets = {
      embarcadora: {
        cnpj: '18.429.710/0001-84',
        razaoSocial: 'AgroSul Alimentos e Logística Ltda',
        abertura: '12/03/2018',
        cnae: '10.61-9-01 · Beneficiamento industrial',
        endereco: 'Av. JK de Oliveira, 4200 — CIC, Curitiba/PR',
        rntrc: '',
        respNome: 'Guilherme Andrade',
        respCpf: '109.442.810-22',
        email: 'guilherme@agrosul.com.br',
        celular: '(41) 99844-1200'
      },
      transportadora: {
        cnpj: '09.512.880/0001-30',
        razaoSocial: 'TransVale Rodoviário S/A',
        abertura: '04/07/2015',
        cnae: '49.30-2-02 · Transporte rodoviário de carga',
        endereco: 'Rod. BR-101, km 44 — Joinville/SC',
        rntrc: '04829173',
        respNome: 'Eduardo Vasconcelos',
        respCpf: '218.504.770-19',
        email: 'trafego@transvalecargas.com.br',
        celular: '(47) 99640-2219'
      },
      agenciador: {
        cnpj: '32.771.904/0001-55',
        razaoSocial: 'NorteSul Agenciamento de Cargas Ltda',
        abertura: '21/05/2021',
        cnae: '52.50-8-04 · Agenciamento de cargas PJ',
        endereco: 'Av. Pres. Vargas, 980 — Rio Verde/GO',
        rntrc: '',
        respNome: 'Ricardo Almeida',
        respCpf: '312.880.194-05',
        email: 'contato@nortesulcargas.com.br',
        celular: '(62) 99104-8820'
      }
    };
    const p = presets[tipo] || presets.embarcadora;
    return { tipo, cnpjConsultado: true, cnpjStatus: 'ok', ...p };
  }

  function createFreshState() {
    return {
      env: 'web', // web | mobile | company-mobile | admin
      companyProfile: 'embarcadora', // embarcadora | transportadora | agenciador
      currentUserId: 'u-eduarda', // u-eduarda (Admin) | u-joao (Agenciador) | u-maria (Agenciadora)

      // Shared live collections
      freights: clone(Data.freights),
      freightTemplates: clone(Data.freightTemplates),
      whatsappNumbers: clone(Data.whatsappNumbers),
      aiConfig: clone(Data.aiConfig),
      conversations: clone(Data.conversations),
      negotiations: clone(Data.negotiations),
      companyUsers: clone(Data.companyUsers),
      driverProfile: clone(Data.driverProfile),
      driverNotifications: clone(Data.driverNotifications),
      adminAccounts: clone(Data.adminAccounts),
      asaasReconciliation: clone(Data.asaasReconciliation),
      moderationCases: clone(Data.moderationCases),
      supportTickets: clone(Data.supportTickets),
      adminUsers: clone(Data.adminUsers),
      adminAuditLog: clone(Data.adminAuditLog),
      commercialMetrics: {
        acordos: 18,
        acordosParciais: 5,
        conclusoes: 14,
        desistencias: 4,
        naoComparecimentos: 2
      },

      // Web state
      webScreen: 'dashboard',
      webAuthTab: 'login',
      webReg: defaultWebReg('embarcadora'),
      webDashPeriod: '30d',
      webDashUser: 'Todos',
      webFreteTab: 'Ativa',
      webFreteScope: 'todos',
      webFreteView: 'cards',
      webFreteSort: 'recentes',
      webFreteQuery: '',
      webFreteResp: 'Todos',
      webCreatePopover: null,
      webOpenFreightMenu: null,
      webFreightDrawerId: null,
      webFreightDrawerTab: 'interessados',
      webFreightDetailId: 'UBI-4829',
      webFreightDetailTab: 'visao-geral',
      webFreightsScrollY: 0,
      webDetailAnttOpen: false,
      wppAiSuggestOpen: true,
      wppExpandedSignals: {},
      tplPickerQuery: '',
      pubExtraOpen: false,
      pubDirty: false,
      interestedFilter: 'Todos',
      pubVeicTab: 'Pesados',
      pubCarrTab: 'Abertas',
      pubForm: blankPubForm('embarcadora'),
      wppFilter: 'todas',
      wppNumberFilter: 'todos',
      wppQuery: '',
      activeConvId: 'conv-1',
      wppDraftText: '',
      wppMobilePane: 'chat',

      // Driver Mobile state
      mobileScreen: 'home',
      mobileAlt: '2', // Alternativa 2 aprovada pela gestão
      mobileCompare: false,
      mobileSort: 'recent', // recent | price | distance
      mobileDetailCoordsOpen: false,
      mobileDetailAnttOpen: false,
      mobileFilterSubpage: null, // null | 'veiculos'
      mobileEvalTab: 'recebidas', // recebidas | pendentes
      mobileProfileSubpage: '', // '' | dados | docs | veiculos | suporte | seguranca
      mobileExpandedDoc: '',
      mobileOpenVehMenu: null,
      mobileAuthTab: 'login',
      mobileProfileTab: 'resumo',
      driverSignup: defaultDriverSignup(),
      mobileViewport: '390',
      mobileSunlight: false,
      mobileOffline: false,
      mobileUiState: 'normal',
      mobileLastSync: 'Atualizado agora',
      mobileSearch: '',
      mobileOrigem: '',
      mobileDestino: '',
      mobileRadius: 0,
      mobileVehicles: [],
      mobileBodyworks: [],
      mobileTrackerFilter: 'todos',
      mobileLonaFilter: 'todos',
      mobileRefrigFilter: 'todos',
      mobileAgenciadorFilter: 'todos',
      mobileMinValor: '',
      mobileMaxPesoKg: '',
      mobileFilterSheetOpen: false,
      mobileVeicTab: 'Pesados',
      mobileCarrTab: 'Abertas',
      mobileFavorites: ['UBI-4829', 'UBI-4821', 'UBI-4795'],
      selectedFreightId: 'UBI-4829',

      // Company Mobile App state
      cmScreen: 'dashboard',
      cmAuthTab: 'login',
      cmRegStep: 1,
      cmFreteTab: 'Ativa',
      cmSelectedFreightId: 'UBI-4829',
      cmDetailTab: 'visao-geral',

      // Admin state
      adminScreen: 'dashboard',
      adminTab: 'Todos',
      adminQuery: '',
      adminStatusFilter: 'Todos',
      activeSupportId: 'SUP-2026-0118',
      auditCategory: 'Todas',
      auditQuery: '',

      // Modal & capture
      modal: null,
      qrExpired: false,
      qrGuidedFallback: false,
      envToolsOpen: false,
      cleanMode: false
    };
  }

  function loadState() {
    let fresh = createFreshState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        Object.assign(fresh, saved);
        if (!fresh.pubForm) fresh.pubForm = defaultPubForm(fresh.companyProfile);
        if (!fresh.driverSignup) fresh.driverSignup = defaultDriverSignup();
        if (!fresh.webReg) fresh.webReg = defaultWebReg(fresh.companyProfile);
        if (!fresh.aiConfig) fresh.aiConfig = clone(Data.aiConfig);
        if (!fresh.commercialMetrics) fresh.commercialMetrics = createFreshState().commercialMetrics;
      }
    } catch (_) {
      // Ignore storage errors
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get('reset') === '1') {
      localStorage.removeItem(STORAGE_KEY);
      fresh = createFreshState();
    }

    const env = params.get('env');
    if (['web', 'mobile', 'company-mobile', 'admin'].includes(env)) fresh.env = env;

    const screen = params.get('screen');
    if (screen) {
      if (fresh.env === 'mobile') fresh.mobileScreen = screen;
      else if (fresh.env === 'company-mobile') fresh.cmScreen = screen;
      else if (fresh.env === 'admin') fresh.adminScreen = screen;
      else fresh.webScreen = screen;
    }

    const profile = params.get('profile');
    if (profile && Data.companyProfiles[profile]) {
      fresh.companyProfile = profile;
      fresh.currentUserId = Data.companyProfiles[profile].defaultUserId || 'u-eduarda';
      const firstConv = (fresh.conversations || []).find((c) => c.ownerUserId === fresh.currentUserId);
      fresh.activeConvId = firstConv ? firstConv.id : null;
    }

    const userParam = params.get('user');
    if (userParam && (fresh.companyUsers || []).some((u) => u.id === userParam)) {
      fresh.currentUserId = userParam;
      const myFirstConv = (fresh.conversations || []).find((c) => c.ownerUserId === userParam);
      if (myFirstConv) fresh.activeConvId = myFirstConv.id;
    }

    const vp = params.get('vp');
    if (['320', '360', '375', '390', '412', '430'].includes(vp)) fresh.mobileViewport = vp;

    const alt = params.get('alt');
    if (['1', '2', '3', 'v6'].includes(alt)) fresh.mobileAlt = alt;

    const cmp = params.get('compare');
    if (cmp === '1') {
      fresh.mobileCompare = true;
      fresh.env = 'mobile';
      if (!vp) fresh.mobileViewport = '360';
    } else if (cmp === '0' || alt) {
      fresh.mobileCompare = false;
    }

    const sort = params.get('sort');
    if (['recent', 'price', 'distance'].includes(sort)) fresh.mobileSort = sort;

    const elig = params.get('elig');
    if (['regular', 'em_analise', 'vencido'].includes(elig)) fresh.driverProfile.eligibilityState = elig;

    const ui = params.get('ui');
    if (['normal', 'loading', 'error', 'empty'].includes(ui)) fresh.mobileUiState = ui;

    if (params.get('offline') === '1') fresh.mobileOffline = true;
    if (params.get('sun') === '1') fresh.mobileSunlight = true;

    const auth = params.get('auth');
    if (auth === 'login' || auth === 'cadastro') {
      fresh.mobileAuthTab = auth;
      fresh.webAuthTab = auth;
      fresh.cmAuthTab = auth;
    }

    const step = Number(params.get('step'));
    if ([1, 2, 3].includes(step)) fresh.driverSignup.step = step;

    const ocr = params.get('ocr');
    if (['waiting', 'processing', 'success', 'partial', 'unreadable', 'error', 'manual'].includes(ocr)) {
      const targetDoc = fresh.driverSignup.step === 3 ? 'crlv' : 'cnh';
      fresh.driverSignup[targetDoc].status = ocr;
      if (ocr !== 'waiting') {
        fresh.driverSignup[targetDoc].attempts = ocr === 'unreadable' ? 2 : 1;
        fresh.driverSignup[targetDoc].fileName = targetDoc === 'cnh' ? 'CNH_Digital_Roberto.pdf' : 'CRLV_QRT8F41.pdf';
        fresh.driverSignup[targetDoc].fileSource = 'PDF Digital';
        fresh.driverSignup[targetDoc].fileSize = '412 KB';
      }
    }

    const modalParam = params.get('modal');
    if (modalParam === 'wpp') {
      fresh.modal = { type: 'wpp-preview', freightId: fresh.selectedFreightId || 'UBI-4829' };
    } else if (modalParam === 'share') {
      fresh.modal = { type: 'share-freight', freightId: fresh.selectedFreightId || 'UBI-4829' };
    } else if (modalParam === 'invite-user') {
      fresh.modal = { type: 'invite-company-user' };
    } else if (modalParam === 'connect-qr') {
      fresh.modal = { type: 'connect-whatsapp-qr' };
    } else if (modalParam === 'register-outcome') {
      fresh.modal = { type: 'register-outcome', convId: fresh.activeConvId || 'conv-1' };
    } else if (modalParam === 'admin-review') {
      fresh.modal = { type: 'admin-review', accountId: params.get('acc') || 'ADM-3195' };
    } else if (modalParam === 'template-picker') {
      fresh.modal = { type: 'template-picker' };
    } else if (modalParam === 'create-choice') {
      fresh.modal = { type: 'create-choice' };
    } else if (params.get('filters') === '1') {
      fresh.mobileFilterSheetOpen = true;
      if (params.get('fsub') === 'veiculos') fresh.mobileFilterSubpage = 'veiculos';
    }

    const pop = params.get('popover');
    if (pop) fresh.webCreatePopover = pop;

    const drawer = params.get('drawer');
    if (drawer) {
      fresh.webFreightDetailId = drawer;
      fresh.webFreightDetailTab = params.get('dtab') === 'detalhes' ? 'visao-geral' : (params.get('dtab') || 'interessados');
      fresh.webScreen = 'frete-detalhe';
    }
    const fdetail = params.get('fdetail');
    if (fdetail) {
      fresh.webFreightDetailId = fdetail;
      fresh.webFreightDetailTab = params.get('ftab') || 'visao-geral';
      fresh.webScreen = 'frete-detalhe';
    }

    if (params.get('blank') === '1') {
      fresh.pubForm = blankPubForm(fresh.companyProfile);
    } else if (params.get('fromtpl')) {
      const tpl = (fresh.freightTemplates || []).find((x) => x.id === params.get('fromtpl')) || (fresh.freightTemplates || [])[0];
      if (tpl) {
        fresh.pubForm = {
          ...blankPubForm(fresh.companyProfile),
          sourceTemplateName: tpl.nome,
          localizacaoTipo: tpl.localizacaoTipo || 'cep',
          origemCidade: tpl.origemCidade,
          origemUf: tpl.origemUf,
          origemCep: tpl.origemCep || '',
          origemCoords: tpl.origemCoords || '',
          destinoCidade: tpl.destinoCidade,
          destinoUf: tpl.destinoUf,
          titulo: tpl.titulo,
          descricao: tpl.descricao,
          pesoKg: String(tpl.pesoKg),
          valor: String(tpl.valorTotal),
          pagamentoCondicao: tpl.pagamentoCondicao,
          adiantamentoPct: tpl.adiantamentoPct,
          veiculos: clone(tpl.veiculos || []),
          carrocerias: clone(tpl.carrocerias || []),
          lona: Boolean(tpl.lona),
          rastreador: Boolean(tpl.rastreador),
          refrigeracao: Boolean(tpl.refrigeracao)
        };
      }
    }
    if (params.get('savemodel') === '1') {
      fresh.pubForm.saveAsModel = true;
      fresh.pubForm.modelName = fresh.pubForm.modelName || 'Corredor Sorriso — Paranaguá';
    }

    const psub = params.get('psub') || params.get('sub');
    if (['dados', 'docs', 'veiculos', 'suporte', 'seguranca'].includes(psub)) {
      fresh.mobileProfileSubpage = psub;
      if (params.get('doc')) fresh.mobileExpandedDoc = params.get('doc');
    }

    const etab = params.get('etab');
    if (['recebidas', 'pendentes'].includes(etab)) fresh.mobileEvalTab = etab;

    if (params.get('coords') === '1') fresh.mobileDetailCoordsOpen = true;

    fresh.cleanMode = params.get('clean') === '1';
    return fresh;
  }

  let state = loadState();

  function saveState() {
    try {
      const copy = {
        ...state,
        modal: null,
        cleanMode: false,
        webCreatePopover: null,
        webOpenFreightMenu: null
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(copy));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function syncDocumentAttrs() {
    document.documentElement.setAttribute('data-theme', 'ubi-oficial');
    document.body.classList.toggle('clean-mode', state.cleanMode);
    document.body.classList.toggle('clean-mobile', state.cleanMode && (state.env === 'mobile' || state.env === 'company-mobile'));
    document.body.classList.toggle('modal-open', Boolean(state.modal && state.env !== 'mobile' && state.env !== 'company-mobile'));
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    container.innerHTML = '';
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span style="color:#f2bd38">${Icons.check(15)}</span><span>${message}</span>`;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 3400);
  }

  function pushAudit(categoria, acao, ator = 'Rafael Mendes (Analista)') {
    const num = 9046 + state.adminAuditLog.length;
    state.adminAuditLog.unshift({
      horario: nowTime(),
      ator,
      categoria,
      acao,
      protocolo: `AUD-${num}`
    });
  }

  // ---- MULTI-USER & PERMISSION GUARDS (v10) ----
  function getActiveProfile() {
    return Data.companyProfiles[state.companyProfile] || Data.companyProfiles.embarcadora;
  }

  function getActiveUser() {
    const profile = getActiveProfile();
    const list = (state.companyUsers || []).filter((u) => u.empresaId === profile.empresaId);
    return list.find((u) => u.id === state.currentUserId)
      || list.find((u) => u.id === profile.defaultUserId)
      || list[0]
      || { id: 'u-eduarda', empresaId: profile.empresaId, nome: profile.responsavel, papel: 'Administradora', isAdmin: true, whatsappVinculado: profile.whatsappNumero };
  }

  function getActiveUserWhatsApp() {
    const user = getActiveUser();
    const profile = getActiveProfile();
    return (state.whatsappNumbers || []).find((n) => n.usuarioId === user.id)
      || { id: `wn-${user.id}`, empresaId: profile.empresaId, empresa: profile.fantasia, usuarioId: user.id, usuarioNome: user.nome, numero: user.whatsappVinculado || profile.whatsappNumero, status: 'Conectado' };
  }

  function canViewCompanyFreight(f) {
    if (!f || f.excluidoEm) return false;
    const profile = getActiveProfile();
    return f.empresaId === profile.empresaId;
  }

  function canEditFreight(f) {
    if (!canViewCompanyFreight(f)) return false;
    const user = getActiveUser();
    return f.responsavelId === user.id;
  }

  function canDeleteFreight(f) {
    if (!canViewCompanyFreight(f)) return false;
    const user = getActiveUser();
    return Boolean(user.isAdmin) || f.responsavelId === user.id;
  }

  function canAccessConversation(c) {
    if (!c) return false;
    const user = getActiveUser();
    const profile = getActiveProfile();
    return c.ownerUserId === user.id && (!c.empresaId || c.empresaId === profile.empresaId);
  }

  function deleteFreightById(fid) {
    const f = state.freights.find((x) => x.id === fid);
    const user = getActiveUser();
    if (!f || f.excluidoEm) return { ok: false, reason: 'Anúncio não encontrado.' };
    if (!canViewCompanyFreight(f)) return { ok: false, reason: 'Acesso negado: anúncio pertence a outra empresa.' };
    if (!canDeleteFreight(f)) return { ok: false, reason: `Permissão negada: apenas ${f.responsavelNome} ou um administrador da empresa podem excluir este anúncio.` };
    f.excluidoEm = `16/12/2026 ${nowTime()}`;
    f.excluidoPor = `${user.nome} (${user.papel})`;
    f.statusAnterior = f.status;
    f.status = 'Excluída';
    f.expiraEm = `Excluída por ${user.nome}`;
    pushAudit('Fretes', `Exclusão lógica do frete ${f.id} (publicador: ${f.responsavelNome}; histórico preservado)`, `${user.nome} (${user.papel})`);
    state.webOpenFreightMenu = null;
    state.modal = null;
    if (state.webScreen === 'frete-detalhe' && state.webFreightDetailId === fid) {
      state.webScreen = 'fretes';
    }
    if (state.cmScreen === 'frete-detalhe' && state.cmSelectedFreightId === fid) {
      state.cmScreen = 'fretes';
    }
    saveState();
    render();
    return { ok: true, freight: f };
  }

  function openConversationById(convId) {
    const c = state.conversations.find((x) => x.id === convId);
    if (!c || !canAccessConversation(c)) {
      return { ok: false, reason: 'Acesso negado: cada usuário acessa exclusivamente as conversas do próprio WhatsApp.' };
    }
    state.activeConvId = c.id;
    c.unread = 0;
    state.wppDraftText = '';
    state.wppMobilePane = 'chat';
    state.webScreen = 'whatsapp';
    saveState();
    render();
    return { ok: true, conversation: c };
  }

  // TestAPI para validação automatizada de permissões por ID direto no protótipo
  window.UBI.TestAPI = {
    getState: () => state,
    getActiveUser,
    setCompanyProfile: (profileKey) => {
      if (!Data.companyProfiles[profileKey]) return false;
      state.companyProfile = profileKey;
      state.currentUserId = Data.companyProfiles[profileKey].defaultUserId || 'u-eduarda';
      const firstConv = state.conversations.find((c) => canAccessConversation(c));
      state.activeConvId = firstConv ? firstConv.id : null;
      saveState();
      render();
      return true;
    },
    setUser: (userId) => {
      const profile = getActiveProfile();
      const target = state.companyUsers.find((u) => u.id === userId && u.empresaId === profile.empresaId);
      if (!target) return false;
      state.currentUserId = target.id;
      const firstConv = state.conversations.find((c) => canAccessConversation(c));
      state.activeConvId = firstConv ? firstConv.id : null;
      saveState();
      render();
      return true;
    },
    deleteFreightById,
    canEditFreightById: (fid) => canEditFreight(state.freights.find((x) => x.id === fid)),
    canDeleteFreightById: (fid) => canDeleteFreight(state.freights.find((x) => x.id === fid)),
    canViewCompanyFreightById: (fid) => canViewCompanyFreight(state.freights.find((x) => x.id === fid)),
    canAccessConversationById: (cid) => canAccessConversation(state.conversations.find((x) => x.id === cid)),
    openConversationById,
    openFreightDetailById: (fid) => {
      const f = state.freights.find((x) => x.id === fid);
      if (!canViewCompanyFreight(f)) return { ok: false, reason: 'Acesso negado: anúncio de outra empresa ou excluído.' };
      state.webFreightDetailId = f.id;
      state.webScreen = 'frete-detalhe';
      render();
      return { ok: true };
    }
  };

  function renderEnvBar() {
    const activeProfile = Data.companyProfiles[state.companyProfile] || Data.companyProfiles.embarcadora;
    const companyActiveUsers = (state.companyUsers || []).filter((u) => u.empresaId === activeProfile.empresaId && u.status === 'Ativo');
    const activeUser = companyActiveUsers.find((u) => u.id === state.currentUserId) || companyActiveUsers[0];

    return `
      <div class="env-switcher-bar" role="region" aria-label="Alternar ambiente da demonstração">
        <div class="env-switcher-inner">
          <div class="env-switcher-toprow">
            <div class="env-switcher-group env-switcher-envs">
              <span class="env-homolog-badge" title="Ambiente de homologação com dados fictícios isolados no seu navegador"><span class="env-homolog-dot"></span>Homologação</span>
              <button type="button" class="env-pill ${state.env === 'web' ? 'is-active' : ''}" data-go-env="web">${Icons.building(13)} Portal Web</button>
              <button type="button" class="env-pill ${state.env === 'mobile' ? 'is-active' : ''}" data-go-env="mobile">${Icons.truck(13)} App Motorista</button>
              <button type="button" class="env-pill ${state.env === 'company-mobile' ? 'is-active' : ''}" data-go-env="company-mobile">${Icons.smartphone(13)} App Empresarial</button>
              <button type="button" class="env-pill ${state.env === 'admin' ? 'is-active' : ''}" data-go-env="admin">${Icons.shield(13)} Administrativo</button>
            </div>
            <button type="button" class="env-pill env-tools-toggle ${state.envToolsOpen ? 'is-active' : ''}" data-toggle-env-tools="1" aria-expanded="${state.envToolsOpen ? 'true' : 'false'}" title="Mais opções de demonstração">${Icons.sliders(13)} Opções</button>
          </div>

          <div class="env-switcher-group env-switcher-tools ${state.envToolsOpen ? 'is-open' : ''}">
            <select class="env-select" data-set-company-profile="1" aria-label="Tipo de empresa">
              <option value="embarcadora" ${state.companyProfile === 'embarcadora' ? 'selected' : ''}>Empresa: AgroSul (Embarcadora)</option>
              <option value="transportadora" ${state.companyProfile === 'transportadora' ? 'selected' : ''}>Empresa: TransVale (Transportadora)</option>
              <option value="agenciador" ${state.companyProfile === 'agenciador' ? 'selected' : ''}>Empresa: NorteSul (Agenciador PJ)</option>
            </select>
            ${companyActiveUsers.length > 1 ? `
              <select class="env-select" data-set-active-user="1" aria-label="Usuário autenticado">
                ${companyActiveUsers.map((u) => `
                  <option value="${u.id}" ${activeUser && u.id === activeUser.id ? 'selected' : ''}>Usuário: ${u.nome.split(' ')[0]} (${u.papel})</option>
                `).join('')}
              </select>
            ` : ''}
            ${state.env === 'mobile' ? `
              <button type="button" class="env-pill" data-go-driver-signup="1" title="Abrir fluxo simulado de cadastro e leitura OCR">${Icons.fileText(13)} Cadastro / OCR</button>
            ` : ''}
            <a href="design-system.html" target="_blank" rel="noopener" class="env-pill" style="text-decoration:none" title="Abrir Design System e documentação técnica">${Icons.grid(13)} Design System</a>
            <button type="button" class="env-pill" data-reset-demo="1" title="Restaurar dados iniciais">${Icons.refresh(13)} Restaurar</button>
          </div>
        </div>
      </div>
    `;
  }

  // MODAIS DESKTOP OPACOS (Portal Empresarial Web & Painel Administrativo)
  function renderDesktopModal() {
    const m = state.modal;
    if (!m || state.env === 'mobile' || state.env === 'company-mobile') return '';

    if (m.type === 'register-outcome') {
      const conv = state.conversations.find((c) => c.id === m.convId) || state.conversations[0];
      const f = state.freights.find((x) => x.id === conv.freightId);
      const disp = f ? (f.pesoDisponivelKg ?? f.pesoKg) : 0;
      return `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal modal-card" role="dialog" aria-modal="true" aria-label="Registrar resultado comercial">
            <div class="modal-head">
              <span class="fw-600">Registrar Acordo ou Resultado Comercial</span>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <form data-submit-outcome="${conv.id}">
              <div class="modal-body stack-sm">
                <div class="text-xs text-secondary">
                  Motorista: <strong>${conv.motoristaNome}</strong> · Frete: <strong>${f ? `${f.id} (${Number(f.pesoKg).toLocaleString('pt-BR')} kg anunciados)` : 'Sem frete'}</strong>
                </div>
                <div class="field">
                  <label class="field-label">Tipo de confirmação *</label>
                  <select name="resultado" class="select">
                    <option value="acordo_parcial">Acordo Parcial (controle interno da empresa)</option>
                    <option value="acordo_total">Acordo Total</option>
                    <option value="conclusao">Conclusão da negociação (libera avaliação)</option>
                    <option value="desistencia">Desistência do motorista</option>
                    <option value="nao_comparecimento">Não comparecimento (libera avaliação)</option>
                  </select>
                </div>
                <div class="field">
                  <label class="field-label">Peso acordado em kg (para acordo parcial/total)</label>
                  <input name="pesoKg" type="number" class="input font-mono" value="${Math.min(15000, disp || 15000)}" min="1" max="${f ? f.pesoKg : 50000}" />
                  <span class="field-helper">Registro interno da empresa — o peso anunciado no aplicativo só muda se você editar o frete.</span>
                </div>
              </div>
              <div class="modal-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
                <button type="submit" class="btn btn-primary btn-sm">Confirmar registro</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (m.type === 'connect-whatsapp-qr') {
      const user = getActiveUser();
      const target = (state.whatsappNumbers || []).find((n) => n.usuarioId === user.id) || null;
      return `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal modal-card" role="dialog" aria-modal="true" aria-label="Conectar meu WhatsApp">
            <div class="modal-head">
              <span class="fw-600">${target && target.status !== 'Desconectado' ? 'Reconectar meu WhatsApp' : 'Conectar meu WhatsApp'}</span>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1" aria-label="Fechar">${Icons.close(16)}</button>
            </div>
            <form data-submit-connect-wa="${target ? target.id : 'new'}">
              <div class="modal-body stack-md">
                <div class="field">
                  <label class="field-label">Seu número de WhatsApp</label>
                  <input name="numero" class="input font-mono" value="${target ? target.numero : (user.whatsappVinculado || '+55 (41) 99540-8812')}" required />
                  <span class="field-helper">Vinculado exclusivamente à sua conta (${user.nome}).</span>
                </div>

                <div class="ubi-wpp-step-list">
                  <div class="ubi-wpp-step-row">
                    <span class="ubi-wpp-step-num">1</span>
                    <div class="text-xs"><strong style="color:#222b26">Confirme seu número</strong><div class="text-secondary" style="margin-top:2px">Os motoristas interessados nos seus fretes serão direcionados para este WhatsApp.</div></div>
                  </div>
                  <div class="ubi-wpp-step-row">
                    <span class="ubi-wpp-step-num">2</span>
                    <div class="text-xs"><strong style="color:#222b26">Autorize a conexão integrada</strong><div class="text-secondary" style="margin-top:2px">Sem configurações técnicas — basta confirmar o vínculo com sua conta do WhatsApp.</div></div>
                  </div>
                  <div class="ubi-wpp-step-row">
                    <span class="ubi-wpp-step-num">3</span>
                    <div class="text-xs"><strong style="color:#222b26">Pronto para atender</strong><div class="text-secondary" style="margin-top:2px">Suas conversas ficam privadas e acessíveis somente por você na Central WhatsApp.</div></div>
                  </div>
                </div>
              </div>
              <div class="modal-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
                <button type="submit" class="btn btn-whatsapp btn-sm">${Icons.whatsapp(14)} Conectar agora</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (m.type === 'delete-freight') {
      const f = state.freights.find((x) => x.id === m.freightId);
      if (!f) return '';
      const user = getActiveUser();
      const isOwn = f.responsavelId === user.id;
      return `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal modal-card" style="max-width:460px" role="dialog" aria-modal="true" aria-label="Excluir anúncio">
            <div class="modal-head">
              <span class="fw-600">Excluir anúncio ${f.id}</span>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1" aria-label="Fechar">${Icons.close(16)}</button>
            </div>
            <div class="modal-body stack-sm">
              <p class="text-sm text-secondary" style="line-height:1.5">
                Tem certeza que deseja excluir o frete <strong>${f.origemCidade}/${f.origemUf} → ${f.destinoCidade}/${f.destinoUf}</strong>${!isOwn ? ` publicado por <strong>${f.responsavelNome}</strong>` : ''}?
              </p>
              <div class="text-xs text-muted">
                O anúncio será removido da listagem ativa e deixará de aparecer para motoristas, preservando o histórico comercial e de auditoria.
              </div>
            </div>
            <div class="modal-foot">
              <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
              <button type="button" class="btn btn-danger-outline btn-sm" data-confirm-delete-freight="${f.id}">${Icons.trash(14)} Confirmar exclusão</button>
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === 'admin-review') {
      const acc = state.adminAccounts.find((a) => a.id === m.accountId);
      if (!acc) return '';
      const missingEvidence = (acc.docsLista || []).some((d) => d.possuiArquivo === false);
      const isHistorical = acc.tipo === 'Histórico';

      return `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal modal-card" style="max-width:720px" role="dialog" aria-modal="true" aria-label="Análise cadastral e documental">
            <div class="modal-head">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <span class="fw-600">${acc.nome}</span>
                <span class="badge ${acc.status === 'Aprovado' ? 'badge-success' : acc.status === 'Em análise' ? 'badge-warning' : 'badge-danger'}">${acc.status}</span>
              </div>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <div class="modal-body stack-md" style="max-height:70vh;overflow-y:auto">
              <!-- Comparativo lado a lado (#96) -->
              <div class="adm-compare-grid">
                <div class="adm-compare-box">
                  <div class="text-xs fw-600 text-muted" style="margin-bottom:4px">1. DADOS DECLARADOS</div>
                  <div>${acc.comparativo ? acc.comparativo.declarado : acc.documento}</div>
                </div>
                <div class="adm-compare-box">
                  <div class="text-xs fw-600 text-muted" style="margin-bottom:4px">2. EXTRAÇÃO OCR / ANEXOS</div>
                  <div>${acc.comparativo ? acc.comparativo.extraido : acc.docsStatus}</div>
                </div>
                <div class="adm-compare-box">
                  <div class="text-xs fw-600 text-muted" style="margin-bottom:4px">3. CONSULTA EXTERNA / BIOMETRIA</div>
                  <div>${acc.comparativo ? acc.comparativo.consulta : acc.validacaoFonte}</div>
                </div>
              </div>

              ${acc.tentativas || acc.biometria ? `
                <div class="row-wrap text-xs" style="gap:10px">
                  ${acc.tentativas ? `<span class="badge badge-neutral">Tentativas OCR: ${acc.tentativas}</span>` : ''}
                  ${acc.biometria ? `<span class="badge badge-brand">Biometria: ${acc.biometria}</span>` : ''}
                </div>
              ` : ''}

              ${(acc.docsLista || []).length ? `
                <div class="stack-xs">
                  <div class="text-xs fw-600 text-muted">Documentos e CRLVs (analisados individualmente)</div>
                  ${acc.docsLista.map((d) => `
                    <div class="row-between" style="padding:9px 11px;background:#f7f9f5;border:1px solid #e2e8e0;border-radius:8px;gap:8px">
                      <div>
                        <div class="text-xs fw-600">${d.nome}</div>
                        <div class="text-xs text-muted">Validade: ${d.validade}${d.terceiro ? ' · Titular terceiro/compartilhado (permitido)' : ''}${!d.possuiArquivo ? ' · <strong style="color:#a52222">Sem arquivo vigente anexado</strong>' : ''}</div>
                      </div>
                      <span class="badge ${d.status === 'Aprovado' || d.status === 'Verificado' || d.status === 'Regular' ? 'badge-success' : d.status === 'Vencido' ? 'badge-danger' : 'badge-warning'}">${d.status}</span>
                    </div>
                  `).join('')}
                </div>
              ` : ''}

              ${missingEvidence ? `
                <div class="alert alert-danger" style="font-size:12px;padding:9px 11px">
                  <span>${Icons.alert(15)}</span>
                  <span><strong>Aprovação bloqueada:</strong> não é permitido aprovar documento sem evidência documental vigente anexada.</span>
                </div>
              ` : ''}

              ${(acc.historicoDecisoes || []).length ? `
                <div class="stack-xs">
                  <div class="text-xs fw-600 text-muted">Histórico de decisões (imutável)</div>
                  ${acc.historicoDecisoes.map((h) => `
                    <div class="text-xs text-secondary" style="padding:6px 10px;background:#f9faf8;border-radius:6px">${h.data} · <strong>${h.ator}</strong>: ${h.decisao} — ${h.motivo}</div>
                  `).join('')}
                </div>
              ` : ''}

              ${!isHistorical ? `
                <div class="field">
                  <label class="field-label">Parecer / Motivo da decisão (obrigatório para auditoria)</label>
                  <input id="admin-review-motivo" class="input" placeholder="Ex.: Evidências conferidas e consistentes / Solicitar foto nítida do verso" value="Evidências documentais conferidas" />
                </div>
              ` : ''}
            </div>
            <div class="modal-foot">
              <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Fechar</button>
              ${!isHistorical ? `
                <button type="button" class="btn btn-danger-outline btn-sm" data-admin-decide="Pendência documental" data-acc-id="${acc.id}">Solicitar correção</button>
                <button type="button" class="btn btn-primary btn-sm" data-admin-decide="Aprovado" data-acc-id="${acc.id}" ${missingEvidence ? 'disabled' : ''}>Aprovar cadastro</button>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === 'invite-company-user') {
      return `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal modal-card" role="dialog" aria-modal="true" aria-label="Convidar usuário interno">
            <div class="modal-head">
              <span class="fw-600">Convidar usuário interno</span>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <form data-submit-invite-user="1">
              <div class="modal-body stack-sm">
                <p class="text-xs text-secondary">O convite expira em 48 horas e gera credenciais individuais vinculadas à empresa.</p>
                <div class="field"><label class="field-label">Nome completo *</label><input name="nome" class="input" value="Bruno Henrique Alves" required /></div>
                <div class="grid-2" style="gap:10px">
                  <div class="field"><label class="field-label">E-mail corporativo *</label><input name="email" type="email" class="input" value="bruno.alves@agrosullogistica.com.br" required /></div>
                  <div class="field"><label class="field-label">Celular / WhatsApp</label><input name="celular" class="input font-mono" value="(41) 99702-4418" /></div>
                </div>
                <div class="field">
                  <label class="field-label">Papel / Permissão *</label>
                  <select name="papel" class="select">
                    <option value="Agenciador">Agenciador (Publica fretes e atende no próprio WhatsApp)</option>
                    <option value="Administrador">Administrador (Gestão da empresa, equipe e exclusão de anúncios)</option>
                  </select>
                </div>
              </div>
              <div class="modal-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
                <button type="submit" class="btn btn-primary btn-sm">Enviar convite</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (m.type === 'add-represented-company') {
      return `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal modal-card" role="dialog" aria-modal="true" aria-label="Adicionar empresa representada">
            <div class="modal-head">
              <span class="fw-600">Adicionar Empresa Representada (1:N)</span>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <form data-submit-represented="1">
              <div class="modal-body stack-sm">
                <div class="field"><label class="field-label">Razão Social *</label><input name="razao" class="input" value="Cooperativa Grãos do Sul Ltda" required /></div>
                <div class="grid-2" style="gap:10px">
                  <div class="field"><label class="field-label">CNPJ *</label><input name="cnpj" class="input font-mono" value="44.210.890/0001-17" required /></div>
                  <div class="field"><label class="field-label">Cidade/UF *</label><input name="cidadeUf" class="input" value="Passo Fundo/RS" required /></div>
                </div>
              </div>
              <div class="modal-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
                <button type="submit" class="btn btn-primary btn-sm">Vincular empresa</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (m.type === 'rate-driver-web') {
      const neg = state.negotiations.find((n) => n.id === m.negId);
      if (!neg) return '';
      return `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal modal-card" role="dialog" aria-modal="true" aria-label="Avaliar motorista">
            <div class="modal-head">
              <span class="fw-600">Avaliar ${neg.motoristaNome}</span>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <form data-submit-company-rating="${neg.id}">
              <div class="modal-body stack-sm">
                <div class="text-xs text-secondary">${neg.freightId} · ${neg.rota} · Desfecho: <strong>${neg.desfecho}</strong></div>
                <div class="field">
                  <label class="field-label">Nota (1 a 5 estrelas) *</label>
                  <select name="nota" class="select">
                    <option value="5">★★★★★ — 5 (Excelente)</option>
                    <option value="4">★★★★☆ — 4 (Boa)</option>
                    <option value="3">★★★☆☆ — 3 (Regular)</option>
                    <option value="2">★★☆☆☆ — 2 (Ruim)</option>
                    <option value="1">★☆☆☆☆ — 1 (Não compareceu / grave)</option>
                  </select>
                </div>
                <div class="field">
                  <label class="field-label">Comentário opcional (até 500 chars)</label>
                  <textarea name="comentario" maxlength="500" rows="3" class="textarea" placeholder="Registre sua experiência objetiva nesta negociação..."></textarea>
                </div>
              </div>
              <div class="modal-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Avaliar depois</button>
                <button type="submit" class="btn btn-primary btn-sm">Registrar avaliação</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (m.type === 'close-freight') {
      const f = state.freights.find((x) => x.id === m.freightId);
      if (!f) return '';
      return `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal modal-card" role="dialog" aria-modal="true" aria-label="Encerrar publicação">
            <div class="modal-head">
              <span class="fw-600">Encerrar publicação ${f.id}</span>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <form data-confirm-close-freight="${f.id}">
              <div class="modal-body stack-sm">
                <div class="text-xs text-secondary">${f.origemCidade}/${f.origemUf} → ${f.destinoCidade}/${f.destinoUf} · ${f.valorLabel}</div>
                <div class="field">
                  <label class="field-label">Motivo obrigatório do encerramento *</label>
                  <select name="motivo" class="select">
                    <option value="Negociado">Negociado (confirmação humana)</option>
                    <option value="Cancelado">Cancelado pela empresa</option>
                    <option value="Expirado">Expirado</option>
                  </select>
                </div>
              </div>
              <div class="modal-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
                <button type="submit" class="btn btn-primary btn-sm">Confirmar encerramento</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (m.type === 'link-freight') {
      const activeConv = state.conversations.find((c) => c.id === state.activeConvId);
      return `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal modal-card" role="dialog" aria-modal="true" aria-label="Associar frete à conversa">
            <div class="modal-head">
              <span class="fw-600">Associar frete à conversa</span>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <form data-submit-link-freight="1">
              <div class="modal-body stack-sm">
                <div class="text-xs text-secondary">Conversa com <strong>${activeConv ? activeConv.motoristaNome : ''}</strong>. Alterações ficam registradas em auditoria.</div>
                <div class="field">
                  <label class="field-label">Selecione o frete</label>
                  <select name="freightId" class="select">
                    ${state.freights.map((f) => `<option value="${f.id}" ${activeConv && activeConv.freightId === f.id ? 'selected' : ''}>${f.id} · ${f.origemCidade}/${f.origemUf} → ${f.destinoCidade}/${f.destinoUf} (${f.status})</option>`).join('')}
                  </select>
                </div>
              </div>
              <div class="modal-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
                <button type="submit" class="btn btn-primary btn-sm">Associar</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (m.type === 'freight-detail') {
      const f = state.freights.find((x) => x.id === m.freightId);
      if (!f) return '';
      return `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal modal-card" role="dialog" aria-modal="true" aria-label="Detalhes do frete">
            <div class="modal-head">
              <span class="fw-600">${f.id} · ${f.titulo}</span>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <div class="modal-body stack-sm text-xs">
              <div class="row-between"><strong>${f.origemCidade}/${f.origemUf} → ${f.destinoCidade}/${f.destinoUf}</strong><strong style="color:#164b35;font-size:15px">${f.valorLabel}</strong></div>
              <div>Peso total: <strong>${Number(f.pesoKg).toLocaleString('pt-BR')} kg</strong> · Disponível: <strong style="color:#164b35">${Number(f.pesoDisponivelKg ?? f.pesoKg).toLocaleString('pt-BR')} kg</strong></div>
              <div>${f.descricao}</div>
              <div>Responsável: <strong>${f.responsavelNome}</strong> (${f.responsavelWhatsApp})</div>
              ${(f.acordos || []).length ? `
                <div style="border-top:1px solid #e6ece4;padding-top:8px" class="stack-xs">
                  <strong>Acordos registrados (${f.acordos.length}):</strong>
                  ${f.acordos.map((a) => `<div>• ${a.motorista} — ${a.pesoKg.toLocaleString('pt-BR')} kg (${a.tipo}) · ${a.resultado}</div>`).join('')}
                </div>
              ` : ''}
            </div>
            <div class="modal-foot">
              <button type="button" class="btn btn-outline btn-sm" data-toast="Link https://ubi.cargas/f/${f.id} copiado!">${Icons.share(14)} Copiar link</button>
              <button type="button" class="btn btn-primary btn-sm" data-close-modal="1">Fechar</button>
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === 'forgot-password') {
      return `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal modal-card" role="dialog" aria-modal="true" aria-label="Recuperar senha">
            <div class="modal-head">
              <span class="fw-600">Recuperar acesso</span>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <form data-submit-forgot="1">
              <div class="modal-body stack-sm">
                <div class="text-xs text-secondary">Se o e-mail informado estiver cadastrado, enviaremos um link seguro de redefinição.</div>
                <div class="field"><label class="field-label">E-mail *</label><input type="email" class="input" required placeholder="seu@empresa.com.br" /></div>
              </div>
              <div class="modal-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
                <button type="submit" class="btn btn-primary btn-sm">Enviar link</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (m.type === 'template-picker') {
      const q = (state.tplPickerQuery || '').trim().toLowerCase();
      const allTpls = state.freightTemplates || [];
      const list = allTpls.filter((t) => !q || `${t.nome} ${t.origemCidade} ${t.destinoCidade} ${t.titulo}`.toLowerCase().includes(q));
      return `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal modal-card" style="max-width:560px" role="dialog" aria-modal="true" aria-label="Criar frete a partir de modelo">
            <div class="modal-head">
              <div>
                <div class="fw-600" style="font-size:15.5px">Criar a partir de modelo</div>
                <div class="text-xs text-muted">Modelos compartilhados da empresa · não copiam datas nem histórico</div>
              </div>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1" aria-label="Fechar">${Icons.close(16)}</button>
            </div>
            <div class="modal-body stack-sm">
              ${allTpls.length > 0 ? `
                <input class="input" style="min-height:38px;font-size:13px" placeholder="Buscar modelo por nome, origem ou destino..." value="${state.tplPickerQuery || ''}" data-tpl-picker-search="1" />
                ${list.length ? `
                  <div class="ubi-tpl-list">
                    ${list.map((tpl) => `
                      <button type="button" class="ubi-tpl-row" data-apply-pub-template="${tpl.id}">
                        <div style="min-width:0;flex:1">
                          <div class="fw-600 text-sm" style="color:#222b26">${tpl.nome}</div>
                          <div class="text-xs text-secondary" style="margin-top:2px">
                            ${tpl.origemCidade}/${tpl.origemUf} → ${tpl.destinoCidade}/${tpl.destinoUf} · ${(Number(tpl.pesoKg) / 1000).toLocaleString('pt-BR')} t · <strong style="color:#164b35">R$ ${Number(tpl.valorTotal).toLocaleString('pt-BR')}</strong>
                          </div>
                        </div>
                        <span class="text-xs fw-600" style="color:#164b35;flex-shrink:0">Usar →</span>
                      </button>
                    `).join('')}
                  </div>
                ` : `
                  <div style="padding:20px;text-align:center" class="text-xs text-muted">Nenhum modelo encontrado para "${state.tplPickerQuery}".</div>
                `}
              ` : `
                <div style="padding:24px 12px;text-align:center" class="stack-sm">
                  <div class="fw-600 text-sm">Nenhum modelo disponível ainda</div>
                  <p class="text-xs text-secondary">Você pode iniciar um novo frete e marcar "Salvar também como modelo" ao publicar.</p>
                  <button type="button" class="btn btn-primary btn-sm" style="margin:0 auto" data-start-blank-freight="1">Criar novo frete</button>
                </div>
              `}
            </div>
            <div class="modal-foot">
              <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Fechar</button>
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === 'confirm-discard-pub') {
      return `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal modal-card" style="max-width:420px" role="dialog" aria-modal="true" aria-label="Descartar alterações">
            <div class="modal-head">
              <span class="fw-600">Descartar alterações?</span>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <div class="modal-body text-sm text-secondary">
              Você possui alterações não salvas neste anúncio. Deseja descartar ou continuar editando?
            </div>
            <div class="modal-foot">
              <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Continuar editando</button>
              <button type="button" class="btn btn-danger-outline btn-sm" data-confirm-discard-pub="1">Descartar</button>
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === 'report-driver') {
      return `
        <div class="modal-backdrop" data-close-modal="1">
          <div class="modal modal-card" role="dialog" aria-modal="true" aria-label="Registrar denúncia">
            <div class="modal-head">
              <span class="fw-600">Registrar Denúncia com Evidências</span>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <form data-submit-report="report-driver">
              <div class="modal-body stack-sm">
                <div class="text-xs text-secondary">Sem bloqueio automático. A denúncia entra na fila de moderação do Admin com identidade do denunciante protegida.</div>
                <div class="field">
                  <label class="field-label">Motivo *</label>
                  <select name="motivo" class="select">
                    <option>Comissão acordada em aberto</option>
                    <option>Não comparecimento reiterado</option>
                    <option>Divergência grave nas informações</option>
                    <option>Conduta inadequada na negociação</option>
                  </select>
                </div>
                <div class="field"><label class="field-label">Descrição *</label><textarea name="detalhes" class="textarea" rows="3" required placeholder="Descreva os fatos e evidências..."></textarea></div>
                <label class="btn btn-outline btn-xs" style="align-self:flex-start;cursor:pointer">${Icons.paperclip(13)} Anexar prints / comprovante<input type="file" style="display:none" /></label>
              </div>
              <div class="modal-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
                <button type="submit" class="btn btn-primary btn-sm">Enviar denúncia</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    return '';
  }

  function render() {
    syncDocumentAttrs();
    const root = document.getElementById('app');
    if (!root) return;

    let body = '';
    if (state.env === 'mobile') body = MobileView.render(state);
    else if (state.env === 'company-mobile') body = CompanyMobileView.render(state);
    else if (state.env === 'admin') body = AdminView.render(state);
    else body = WebView.render(state);

    root.innerHTML = `${renderEnvBar()}${body}${renderDesktopModal()}`;

    const wppScroll = document.getElementById('wpp-messages-scroll');
    if (wppScroll) wppScroll.scrollTop = wppScroll.scrollHeight;
  }

  // Helper: publicar ou salvar rascunho + opcionalmente salvar modelo na mesma operação
  function publishOrSaveFreight(status) {
    const f = state.pubForm;
    const profile = getActiveProfile();
    const user = getActiveUser();
    const myWa = getActiveUserWhatsApp();

    if (f.editingId) {
      const existing = state.freights.find((x) => x.id === f.editingId);
      if (!canEditFreight(existing)) {
        showToast('Permissão negada: apenas o publicador do anúncio pode editar seu conteúdo.');
        return;
      }
    }

    const valorNum = Number(String(f.valor || '').replace(/[^\d]/g, '')) || 0;
    const pesoNum = Number(String(f.pesoKg || '').replace(/[^\d]/g, '')) || 0;
    if (status === 'Ativa' && (!f.origemCidade || !f.destinoCidade || !f.titulo || valorNum <= 0 || pesoNum <= 0)) {
      showToast('Preencha origem, destino, título, peso e valor anunciado.');
      return;
    }

    const id = f.editingId || `UBI-${4835 + state.freights.length}`;
    const origStr = `${f.origemCidade || 'Sorriso'}/${f.origemUf || 'MT'}`;
    const destStr = `${f.destinoCidade || 'Paranaguá'}/${f.destinoUf || 'PR'}`;
    let dist = 1120;
    const lowO = origStr.toLowerCase();
    const lowD = destStr.toLowerCase();
    if (lowO.includes('sorriso') && lowD.includes('paranagu')) dist = 2145;
    else if (lowO.includes('ribeir') && lowD.includes('guaru')) dist = 412;
    else if (lowO.includes('crici') && lowD.includes('curitiba')) dist = 492;
    else if (lowO.includes('rio verde') && lowD.includes('são paulo')) dist = 938;

    const newItem = {
      id,
      empresaId: profile.empresaId,
      status,
      origemCidade: f.origemCidade || 'Sorriso',
      origemUf: f.origemUf || 'MT',
      origemCep: f.origemCep || '',
      origemLocal: f.localizacaoTipo === 'rural' ? `Ponto rural (${f.origemCoords || 'coordenadas'})` : (f.origemLocal || origStr),
      origemCoords: f.origemCoords || '',
      localizacaoTipo: f.localizacaoTipo || 'cep',
      destinoCidade: f.destinoCidade || 'Paranaguá',
      destinoUf: f.destinoUf || 'PR',
      destinoLocal: destStr,
      distanciaKm: dist,
      titulo: f.titulo || 'Carga rodoviária',
      descricao: f.descricao || f.titulo || 'Carga rodoviária',
      pesoKg: pesoNum,
      pesoDisponivelKg: pesoNum,
      aceitaParcial: Boolean(f.aceitaParcial),
      veiculos: clone(f.veiculos || []),
      carrocerias: clone(f.carrocerias || []),
      lona: Boolean(f.lona),
      rastreador: Boolean(f.rastreador),
      refrigeracao: Boolean(f.refrigeracao),
      valorTotal: valorNum,
      valorLabel: `R$ ${valorNum.toLocaleString('pt-BR')}`,
      pagamentoCondicao: (() => {
        const comp = String(f.pagamentoCondicao || '').trim();
        const adv = Number(f.adiantamentoPct || 0);
        if (adv > 0 && comp && !/^adiantamento/i.test(comp)) return `Adiantamento ${adv}% · ${comp}`;
        if (comp) return comp;
        if (adv > 0) return `Adiantamento ${adv}% na emissão · Saldo na descarga`;
        return 'Pagamento direto';
      })(),
      adiantamentoPct: Number(f.adiantamentoPct || 0),
      anttPiso: f.anttEixos ? Math.round(dist * (Number(f.anttEixos) >= 7 ? 6.8 : 5.1)) : null,
      anttEixos: f.anttEixos ? Number(f.anttEixos) : null,
      anttCategoria: f.anttCategoria || 'Carga geral',
      anttTabela: 'Resolução ANTT nº 6.034/2024 (v2026.2)',
      publicadorTipo: profile.badgePublicador,
      publicadorNome: profile.fantasia,
      publicadorReputacao: profile.reputacaoMedia,
      donoCarga: profile.id === 'agenciador' ? (f.donoCarga || 'Empresa representada') : null,
      responsavelId: user.id,
      responsavelNome: user.nome,
      responsavelWhatsApp: myWa.numero,
      coletaData: f.coletaData || '',
      entregaData: f.entregaData || '',
      publicadoHa: 'agora mesmo',
      expiraEm: status === 'Ativa' ? 'Expira em 3 dias' : 'Rascunho',
      expiraAlerta: false,
      cliques: 0,
      contatosEfetivos: 0,
      duvidasIA: 0,
      acordos: []
    };

    if (f.editingId) {
      const idx = state.freights.findIndex((x) => x.id === f.editingId);
      if (idx >= 0) {
        newItem.cliques = state.freights[idx].cliques;
        newItem.contatosEfetivos = state.freights[idx].contatosEfetivos;
        newItem.acordos = state.freights[idx].acordos || [];
        newItem.pesoDisponivelKg = Math.min(pesoNum, state.freights[idx].pesoDisponivelKg ?? pesoNum);
        state.freights[idx] = newItem;
      }
    } else {
      state.freights.unshift(newItem);
    }

    let savedModelName = '';
    if (status === 'Ativa' && f.saveAsModel && !f.editingId) {
      savedModelName = (f.modelName || '').trim() || `${newItem.origemCidade} — ${newItem.destinoCidade} (${newItem.titulo.slice(0, 20)})`;
      state.freightTemplates.unshift({
        id: `tpl-${Date.now()}`,
        nome: savedModelName,
        criadoPor: user.nome,
        atualizadoEm: 'Hoje',
        compartilhado: true,
        localizacaoTipo: f.localizacaoTipo || 'cep',
        origemCidade: newItem.origemCidade,
        origemUf: newItem.origemUf,
        origemCep: newItem.origemCep,
        origemCoords: newItem.origemCoords,
        destinoCidade: newItem.destinoCidade,
        destinoUf: newItem.destinoUf,
        titulo: newItem.titulo,
        descricao: newItem.descricao,
        pesoKg: newItem.pesoKg,
        valorTotal: newItem.valorTotal,
        pagamentoCondicao: newItem.pagamentoCondicao,
        adiantamentoPct: newItem.adiantamentoPct,
        veiculos: clone(newItem.veiculos),
        carrocerias: clone(newItem.carrocerias),
        lona: newItem.lona,
        rastreador: newItem.rastreador,
        refrigeracao: newItem.refrigeracao
      });
    }

    state.pubForm = blankPubForm(state.companyProfile);
    state.pubDirty = false;
    state.pubExtraOpen = false;
    if (state.env === 'company-mobile') {
      state.cmScreen = 'fretes';
      state.cmFreteTab = status;
    } else {
      state.webScreen = 'fretes';
      state.webFreteTab = status;
    }
    saveState();
    render();
    if (savedModelName) {
      showToast(`Frete ${id} publicado por ${user.nome} e modelo "${savedModelName}" salvo.`);
    } else {
      showToast(status === 'Ativa' ? `Frete ${id} publicado em nome de ${user.nome} (${myWa.numero})!` : `Rascunho ${id} salvo.`);
    }
  }

  function applyTemplate(tplId, targetEnv = 'web') {
    const tpl = (state.freightTemplates || []).find((t) => t.id === tplId);
    if (!tpl) return;
    const base = blankPubForm(state.companyProfile);
    state.pubForm = {
      ...base,
      editingId: null,
      sourceTemplateName: tpl.nome,
      localizacaoTipo: tpl.localizacaoTipo || 'cep',
      origemCidade: tpl.origemCidade,
      origemUf: tpl.origemUf,
      origemCep: tpl.origemCep || '',
      origemCoords: tpl.origemCoords || '',
      destinoCidade: tpl.destinoCidade,
      destinoUf: tpl.destinoUf,
      coletaData: '',
      entregaData: '',
      titulo: tpl.titulo,
      descricao: tpl.descricao,
      pesoKg: String(tpl.pesoKg),
      valor: String(tpl.valorTotal),
      pagamentoCondicao: tpl.pagamentoCondicao,
      adiantamentoPct: tpl.adiantamentoPct,
      veiculos: clone(tpl.veiculos || []),
      carrocerias: clone(tpl.carrocerias || []),
      lona: Boolean(tpl.lona),
      rastreador: Boolean(tpl.rastreador),
      refrigeracao: Boolean(tpl.refrigeracao)
    };
    state.modal = null;
    state.webCreatePopover = null;
    state.pubDirty = false;
    state.pubExtraOpen = true;
    if (targetEnv === 'company-mobile') state.cmScreen = 'publicar';
    else state.webScreen = 'publicar';
    saveState();
    render();
    showToast(`Modelo "${tpl.nome}" carregado — revise as datas antes de publicar.`);
  }

  function duplicateFreight(fid, targetEnv = 'web') {
    const src = state.freights.find((f) => f.id === fid);
    if (!canViewCompanyFreight(src)) {
      showToast('Acesso negado: anúncio não pertence à sua empresa.');
      return;
    }
    const user = getActiveUser();
    const base = blankPubForm(state.companyProfile);
    state.pubForm = {
      ...base,
      editingId: null,
      localizacaoTipo: src.localizacaoTipo || 'cep',
      origemCidade: src.origemCidade,
      origemUf: src.origemUf,
      origemCep: src.origemCep || '',
      origemCoords: src.origemCoords || '',
      destinoCidade: src.destinoCidade,
      destinoUf: src.destinoUf,
      coletaData: '',
      entregaData: '',
      titulo: src.titulo,
      descricao: src.descricao,
      pesoKg: String(src.pesoKg),
      valor: String(src.valorTotal),
      pagamentoCondicao: src.pagamentoCondicao,
      adiantamentoPct: src.adiantamentoPct,
      aceitaParcial: Boolean(src.aceitaParcial),
      veiculos: clone(src.veiculos || []),
      carrocerias: clone(src.carrocerias || []),
      lona: Boolean(src.lona),
      rastreador: Boolean(src.rastreador),
      refrigeracao: Boolean(src.refrigeracao),
      donoCarga: src.donoCarga || base.donoCarga,
      responsavel: user.nome
    };
    state.webOpenFreightMenu = null;
    state.webFreightDrawerId = null;
    state.pubDirty = false;
    state.pubExtraOpen = true;
    if (targetEnv === 'company-mobile') state.cmScreen = 'publicar';
    else state.webScreen = 'publicar';
    saveState();
    render();
    showToast(`Anúncio ${fid} duplicado para publicação em nome de ${user.nome} (datas e histórico zerados).`);
  }

  // EVENT DELEGATION — CLICKS
  document.addEventListener('click', (e) => {
    // Fecha popover Criar anúncio ou menu contextual (⋯) ao clicar fora
    if (state.webCreatePopover && !e.target.closest('.ubi-create-wrap')) {
      state.webCreatePopover = null;
      render();
      return;
    }
    if (state.webOpenFreightMenu && !e.target.closest('.ubi-menu-wrap')) {
      state.webOpenFreightMenu = null;
      render();
      return;
    }
    if (state.mobileOpenVehMenu && !e.target.closest('.m-v12-veh-menu-wrap')) {
      state.mobileOpenVehMenu = null;
      if (!e.target.closest('button, a, input, select, label')) {
        render();
        return;
      }
    }

    const t = e.target.closest('[data-go-env],[data-toggle-env-tools],[data-go-driver-signup],[data-reset-demo],[data-toggle-create-popover],[data-start-blank-freight],[data-open-template-picker],[data-toggle-freight-menu],[data-open-freight-drawer],[data-close-freight-drawer],[data-set-drawer-tab],[data-back-to-freights],[data-set-detail-tab],[data-toggle-web-antt],[data-toggle-detail-antt],[data-toggle-wpp-suggestions],[data-toggle-signal-detail],[data-open-driver-notif],[data-notif-action],[data-mark-all-notifs],[data-toggle-pub-extra],[data-toggle-pub-save-model],[data-cancel-pub],[data-confirm-discard-pub],[data-web-screen],[data-web-new-freight],[data-web-auth-tab],[data-web-reg-type],[data-web-reg-cnpj-lookup],[data-web-reg-cnpj-fallback],[data-web-frete-tab],[data-web-frete-scope],[data-clear-frete-resp],[data-web-frete-view],[data-open-freight-detail],[data-open-interested],[data-edit-freight],[data-duplicate-freight],[data-toggle-pause],[data-open-close-freight],[data-open-delete-freight],[data-confirm-delete-freight],[data-apply-pub-template],[data-delete-template],[data-save-as-template],[data-pub-loc-type],[data-sim-viacep],[data-pub-vtab],[data-pub-ctab],[data-pub-toggle-arr],[data-pub-toggle-cat],[data-pub-submit],[data-wpp-filter],[data-wpp-mobile-pane],[data-select-conv],[data-toggle-conv-ai],[data-use-ai-suggestion],[data-wpp-attach-sample],[data-send-wpp-template],[data-ai-event-action],[data-web-open-conv],[data-toggle-company-ai],[data-toggle-company-user],[data-toggle-wa-number],[data-sim-wa-error],[data-open-modal],[data-close-modal],[data-toggle-qr-expired],[data-toggle-qr-fallback],[data-set-mobile-alt],[data-toggle-mobile-compare],[data-open-alt-single],[data-cycle-mobile-sort],[data-set-mobile-sort],[data-toggle-detail-coords],[data-mobile-filter-sub],[data-swap-mobile-route],[data-set-mobile-agenciador],[data-clear-mobile-vc],[data-set-mobile-eval-tab],[data-mobile-profile-sub],[data-toggle-doc-detail],[data-toggle-veh-menu],[data-confirm-remove-vehicle],[data-mobile-screen],[data-mobile-auth-tab],[data-mobile-profile-tab],[data-mobile-vp],[data-toggle-sunlight],[data-toggle-offline],[data-mobile-ui-state],[data-mobile-refresh],[data-set-driver-elig],[data-open-mobile-freight],[data-toggle-fav],[data-toggle-mobile-filters],[data-cycle-mobile-radius],[data-set-mobile-radius],[data-toggle-qfilter],[data-clear-mobile-filters],[data-clear-mobile-search],[data-mobile-vtab],[data-mobile-ctab],[data-toggle-mobile-veh],[data-toggle-mobile-carr],[data-open-mobile-modal],[data-regularize-driver-doc],[data-driver-reg-step],[data-driver-type],[data-driver-cpf-lookup],[data-ocr-upload],[data-ocr-replace],[data-ocr-retry],[data-ocr-set-state],[data-ocr-toggle-edit],[data-driver-capture-selfie],[data-driver-complete-signup],[data-cm-screen],[data-cm-open-freight],[data-cm-detail-tab],[data-cm-edit-freight],[data-cm-auth-tab],[data-cm-reg-step],[data-cm-reg-back],[data-cm-new-freight],[data-cm-frete-tab],[data-cm-duplicate-freight],[data-cm-close-freight],[data-cm-apply-template],[data-cm-pub-draft],[data-open-cm-modal],[data-admin-screen],[data-admin-tab],[data-open-admin-review],[data-admin-decide],[data-admin-reconcile-asaas],[data-admin-grace],[data-resolve-mod],[data-select-support],[data-resolve-support],[data-toast],[data-toast-msg]');
    if (!t) return;

    // Close backdrop only if clicked directly on backdrop or explicit close button
    if (t.hasAttribute('data-close-modal')) {
      if (t.classList.contains('modal-backdrop') || t.classList.contains('m-light-sheet-overlay')) {
        if (e.target !== t) return;
      }
      state.modal = null;
      render();
      return;
    }

    if (t.hasAttribute('data-toggle-mobile-filters')) {
      if (t.classList.contains('m-light-sheet-overlay') && e.target !== t) return;
      state.mobileFilterSheetOpen = !state.mobileFilterSheetOpen;
      state.mobileFilterSubpage = null;
      render();
      return;
    }

    if (t.hasAttribute('data-toggle-env-tools')) {
      state.envToolsOpen = !state.envToolsOpen;
      render();
      return;
    }

    if (t.hasAttribute('data-go-env')) {
      state.env = t.dataset.goEnv;
      if (t.dataset.goWebScreen) state.webScreen = t.dataset.goWebScreen;
      state.envToolsOpen = false;
      state.modal = null;
      saveState();
      render();
      return;
    }

    if (t.hasAttribute('data-go-driver-signup')) {
      state.env = 'mobile';
      state.mobileScreen = 'login';
      state.mobileAuthTab = 'cadastro';
      state.mobileProfileSubpage = '';
      state.driverSignup.step = 1;
      state.modal = null;
      render();
      return;
    }

    if (t.hasAttribute('data-reset-demo')) {
      const prevEnv = state.env;
      localStorage.removeItem(STORAGE_KEY);
      state = createFreshState();
      state.env = prevEnv;
      saveState();
      render();
      showToast('Dados da demonstração restaurados.');
      return;
    }

    if (t.hasAttribute('data-toast') || t.hasAttribute('data-toast-msg')) {
      showToast(t.dataset.toast || t.dataset.toastMsg);
      return;
    }

    // WEB ACTIONS — POPOVER CRIAR ANÚNCIO, DRAWER CONTEXTUAL E FORMULÁRIO ÚNICO
    if (t.hasAttribute('data-toggle-create-popover')) {
      const id = t.dataset.toggleCreatePopover;
      state.webCreatePopover = state.webCreatePopover === id ? null : id;
      state.webOpenFreightMenu = null;
      render();
      return;
    }
    if (t.hasAttribute('data-start-blank-freight')) {
      state.pubForm = blankPubForm(state.companyProfile);
      state.webCreatePopover = null;
      state.modal = null;
      state.pubDirty = false;
      state.pubExtraOpen = false;
      state.webScreen = 'publicar';
      render();
      return;
    }
    if (t.hasAttribute('data-open-template-picker')) {
      state.webCreatePopover = null;
      state.tplPickerQuery = '';
      state.modal = { type: 'template-picker' };
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-freight-menu')) {
      const id = t.dataset.toggleFreightMenu;
      state.webOpenFreightMenu = state.webOpenFreightMenu === id ? null : id;
      state.webCreatePopover = null;
      render();
      return;
    }
    if (t.hasAttribute('data-open-freight-drawer')) {
      const targetFreight = state.freights.find((x) => x.id === t.dataset.openFreightDrawer);
      if (!canViewCompanyFreight(targetFreight)) {
        showToast('Acesso negado: anúncio não pertence à sua empresa.');
        return;
      }
      state.webFreightsScrollY = window.scrollY || 0;
      state.webFreightDetailId = t.dataset.openFreightDrawer;
      const reqTab = t.dataset.drawerTab || 'interessados';
      state.webFreightDetailTab = reqTab === 'detalhes' ? 'visao-geral' : reqTab;
      state.webDetailAnttOpen = false;
      state.webOpenFreightMenu = null;
      state.webCreatePopover = null;
      state.webScreen = 'frete-detalhe';
      saveState();
      render();
      window.scrollTo(0, 0);
      return;
    }
    if (t.hasAttribute('data-back-to-freights')) {
      state.webScreen = 'fretes';
      saveState();
      render();
      window.scrollTo(0, state.webFreightsScrollY || 0);
      return;
    }
    if (t.hasAttribute('data-set-detail-tab')) {
      state.webFreightDetailTab = t.dataset.setDetailTab;
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-web-antt')) {
      state.webDetailAnttOpen = !state.webDetailAnttOpen;
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-detail-antt')) {
      state.mobileDetailAnttOpen = !state.mobileDetailAnttOpen;
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-wpp-suggestions')) {
      state.wppAiSuggestOpen = state.wppAiSuggestOpen === false;
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-signal-detail')) {
      const id = t.dataset.toggleSignalDetail;
      state.wppExpandedSignals = state.wppExpandedSignals || {};
      state.wppExpandedSignals[id] = !state.wppExpandedSignals[id];
      render();
      return;
    }
    if (t.hasAttribute('data-open-driver-notif')) {
      const id = t.dataset.openDriverNotif;
      const item = (state.driverNotifications || []).find((n) => n.id === id);
      if (item) {
        item.lida = true;
        state.modal = { type: 'notification-detail', notifId: id };
        saveState();
        render();
      }
      return;
    }
    if (t.hasAttribute('data-notif-action')) {
      const id = t.dataset.notifAction;
      const item = (state.driverNotifications || []).find((n) => n.id === id);
      state.modal = null;
      if (item) {
        if (item.actionType === 'docs') {
          state.mobileScreen = 'perfil';
          state.mobileProfileSubpage = 'docs';
        } else if (item.actionType === 'veiculos') {
          state.mobileScreen = 'perfil';
          state.mobileProfileSubpage = 'veiculos';
        } else if (item.actionType === 'avaliacoes') {
          state.mobileScreen = 'avaliacoes';
        } else if (item.actionType === 'freight' && item.freightId) {
          state.selectedFreightId = item.freightId;
          state.mobileScreen = 'detalhe';
        }
      }
      saveState();
      render();
      return;
    }
    if (t.hasAttribute('data-mark-all-notifs')) {
      (state.driverNotifications || []).forEach((n) => { n.lida = true; });
      saveState();
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-pub-extra')) {
      state.pubExtraOpen = !state.pubExtraOpen;
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-pub-save-model')) {
      state.pubForm.saveAsModel = t.checked;
      state.pubDirty = true;
      render();
      return;
    }
    if (t.hasAttribute('data-cancel-pub')) {
      if (state.pubDirty) {
        state.modal = { type: 'confirm-discard-pub' };
        render();
      } else {
        state.webScreen = 'fretes';
        render();
      }
      return;
    }
    if (t.hasAttribute('data-confirm-discard-pub')) {
      state.pubForm = blankPubForm(state.companyProfile);
      state.pubDirty = false;
      state.modal = null;
      state.webScreen = 'fretes';
      render();
      return;
    }
    if (t.hasAttribute('data-web-screen')) {
      state.webScreen = t.dataset.webScreen;
      state.webCreatePopover = null;
      state.webOpenFreightMenu = null;
      state.webFreightDrawerId = null;
      saveState();
      render();
      return;
    }
    if (t.hasAttribute('data-web-new-freight')) {
      state.pubForm = blankPubForm(state.companyProfile);
      state.pubDirty = false;
      state.webScreen = 'publicar';
      render();
      return;
    }
    if (t.hasAttribute('data-web-auth-tab')) {
      state.webAuthTab = t.dataset.webAuthTab;
      render();
      return;
    }
    if (t.hasAttribute('data-web-reg-type')) {
      state.webReg = defaultWebReg(t.dataset.webRegType);
      render();
      return;
    }
    if (t.hasAttribute('data-web-reg-cnpj-lookup')) {
      state.webReg.cnpjConsultado = true;
      state.webReg.cnpjStatus = 'ok';
      render();
      showToast('CNPJ consultado via API (SERPRO) com sucesso.');
      return;
    }
    if (t.hasAttribute('data-web-reg-cnpj-fallback')) {
      state.webReg.cnpjStatus = 'unavailable';
      render();
      showToast('Indisponibilidade simulada: cadastro liberado para preenchimento manual e revisão.');
      return;
    }
    if (t.hasAttribute('data-web-frete-tab')) {
      state.webFreteTab = t.dataset.webFreteTab;
      render();
      return;
    }
    if (t.hasAttribute('data-web-frete-scope')) {
      state.webFreteScope = t.dataset.webFreteScope;
      state.webFreteResp = 'Todos';
      render();
      return;
    }
    if (t.hasAttribute('data-clear-frete-resp')) {
      state.webFreteResp = 'Todos';
      render();
      return;
    }
    if (t.hasAttribute('data-web-frete-view')) {
      state.webFreteView = t.dataset.webFreteView;
      render();
      return;
    }
    if (t.hasAttribute('data-open-freight-detail')) {
      state.webFreightDrawerId = t.dataset.openFreightDetail;
      state.webFreightDrawerTab = 'detalhes';
      state.webOpenFreightMenu = null;
      render();
      return;
    }
    if (t.hasAttribute('data-open-interested')) {
      state.webFreightDrawerId = t.dataset.openInterested;
      state.webFreightDrawerTab = 'interessados';
      state.webOpenFreightMenu = null;
      render();
      return;
    }
    if (t.hasAttribute('data-edit-freight')) {
      const f = state.freights.find((x) => x.id === t.dataset.editFreight);
      if (!canEditFreight(f)) {
        state.webOpenFreightMenu = null;
        render();
        showToast('Permissão negada: apenas o publicador do anúncio pode editar seu conteúdo.');
        return;
      }
      if (f) {
        state.pubForm = {
          ...blankPubForm(state.companyProfile),
          editingId: f.id,
          localizacaoTipo: f.localizacaoTipo || 'cep',
          origemCep: f.origemCep || '',
          origemCoords: f.origemCoords || '',
          origemCidade: f.origemCidade,
          origemUf: f.origemUf,
          destinoCidade: f.destinoCidade,
          destinoUf: f.destinoUf,
          coletaData: f.coletaData || '',
          entregaData: f.entregaData || '',
          titulo: f.titulo,
          descricao: f.descricao,
          pesoKg: String(f.pesoKg),
          valor: String(f.valorTotal),
          pagamentoCondicao: f.pagamentoCondicao,
          adiantamentoPct: f.adiantamentoPct,
          aceitaParcial: Boolean(f.aceitaParcial),
          veiculos: clone(f.veiculos || []),
          carrocerias: clone(f.carrocerias || []),
          rastreador: Boolean(f.rastreador),
          lona: Boolean(f.lona),
          refrigeracao: Boolean(f.refrigeracao),
          anttEixos: f.anttEixos ? String(f.anttEixos) : '',
          anttCategoria: f.anttCategoria || 'Carga geral',
          donoCarga: f.donoCarga || '',
          responsavel: f.responsavelNome
        };
        state.webScreen = 'publicar';
        state.webFreightDrawerId = null;
        state.webOpenFreightMenu = null;
        state.pubDirty = false;
        state.pubExtraOpen = true;
        render();
      }
      return;
    }
    if (t.hasAttribute('data-duplicate-freight')) {
      duplicateFreight(t.dataset.duplicateFreight, 'web');
      return;
    }
    if (t.hasAttribute('data-toggle-pause')) {
      if (state.env === 'company-mobile' && state.mobileOffline) {
        showToast('Sem conexão. Reconecte-se para alterar o status do anúncio.');
        return;
      }
      const f = state.freights.find((x) => x.id === t.dataset.togglePause);
      if (!canEditFreight(f)) {
        state.webOpenFreightMenu = null;
        render();
        showToast('Permissão negada: apenas o publicador do anúncio pode pausar ou retomar.');
        return;
      }
      if (f) {
        f.status = f.status === 'Ativa' ? 'Pausada' : 'Ativa';
        f.expiraEm = f.status === 'Ativa' ? 'Expira em 3 dias' : 'Pausada pelo responsável';
        state.webOpenFreightMenu = null;
        saveState();
        render();
        showToast(f.status === 'Pausada' ? `Frete ${f.id} pausado (oculto na busca do App Motorista).` : `Frete ${f.id} reativado e visível no App Motorista.`);
      }
      return;
    }
    if (t.hasAttribute('data-open-close-freight')) {
      const f = state.freights.find((x) => x.id === t.dataset.openCloseFreight);
      if (!canEditFreight(f)) {
        state.webOpenFreightMenu = null;
        render();
        showToast('Permissão negada: apenas o publicador do anúncio pode encerrá-lo.');
        return;
      }
      state.webOpenFreightMenu = null;
      state.webFreightDrawerId = null;
      state.modal = { type: 'close-freight', freightId: t.dataset.openCloseFreight };
      render();
      return;
    }
    if (t.hasAttribute('data-open-delete-freight')) {
      const f = state.freights.find((x) => x.id === t.dataset.openDeleteFreight);
      if (!canDeleteFreight(f)) {
        state.webOpenFreightMenu = null;
        render();
        showToast('Permissão negada: apenas o publicador ou o administrador da empresa podem excluir este anúncio.');
        return;
      }
      state.webOpenFreightMenu = null;
      state.modal = { type: 'delete-freight', freightId: f.id };
      render();
      return;
    }
    if (t.hasAttribute('data-confirm-delete-freight')) {
      const res = deleteFreightById(t.dataset.confirmDeleteFreight);
      if (res.ok) showToast(`Frete ${res.freight.id} excluído da listagem ativa (histórico e auditoria preservados).`);
      else showToast(res.reason);
      return;
    }
    if (t.hasAttribute('data-apply-pub-template')) {
      applyTemplate(t.dataset.applyPubTemplate, 'web');
      return;
    }
    if (t.hasAttribute('data-delete-template')) {
      state.freightTemplates = state.freightTemplates.filter((x) => x.id !== t.dataset.deleteTemplate);
      saveState();
      render();
      showToast('Modelo compartilhado excluído.');
      return;
    }
    if (t.hasAttribute('data-save-as-template')) {
      const f = state.pubForm;
      const profile = Data.companyProfiles[state.companyProfile] || Data.companyProfiles.embarcadora;
      const newTpl = {
        id: `tpl-${Date.now()}`,
        nome: `${f.origemCidade || 'Origem'} → ${f.destinoCidade || 'Destino'} (${f.titulo.slice(0, 18)})`,
        criadoPor: profile.responsavel,
        atualizadoEm: 'Hoje',
        compartilhado: true,
        localizacaoTipo: f.localizacaoTipo,
        origemCidade: f.origemCidade,
        origemUf: f.origemUf,
        origemCep: f.origemCep,
        origemCoords: f.origemCoords,
        destinoCidade: f.destinoCidade,
        destinoUf: f.destinoUf,
        titulo: f.titulo,
        descricao: f.descricao,
        pesoKg: Number(f.pesoKg) || 30000,
        valorTotal: Number(f.valor) || 5000,
        pagamentoCondicao: f.pagamentoCondicao,
        adiantamentoPct: f.adiantamentoPct,
        veiculos: clone(f.veiculos || []),
        carrocerias: clone(f.carrocerias || []),
        lona: Boolean(f.lona),
        rastreador: Boolean(f.rastreador),
        refrigeracao: Boolean(f.refrigeracao)
      };
      state.freightTemplates.unshift(newTpl);
      saveState();
      render();
      showToast('Modelo compartilhado salvo para toda a empresa (Web e App Empresarial)!');
      return;
    }
    if (t.hasAttribute('data-pub-loc-type')) {
      state.pubForm.localizacaoTipo = t.dataset.pubLocType;
      render();
      return;
    }
    if (t.hasAttribute('data-sim-viacep')) {
      state.pubForm.origemCidade = 'Sorriso';
      state.pubForm.origemUf = 'MT';
      render();
      showToast('CEP consultado com preenchimento editável.');
      return;
    }
    if (t.hasAttribute('data-pub-vtab')) {
      state.pubVeicTab = t.dataset.pubVtab;
      render();
      return;
    }
    if (t.hasAttribute('data-pub-ctab')) {
      state.pubCarrTab = t.dataset.pubCtab;
      render();
      return;
    }
    if (t.hasAttribute('data-pub-toggle-arr')) {
      const key = t.dataset.pubToggleArr;
      const val = t.dataset.pubVal;
      const arr = state.pubForm[key] || [];
      state.pubForm[key] = arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];
      state.pubDirty = true;
      render();
      return;
    }
    if (t.hasAttribute('data-pub-toggle-cat')) {
      const key = t.dataset.pubToggleCat; // veiculos | carrocerias
      const cat = t.dataset.pubCat;
      const catItems = (Data.taxonomy[key] && Data.taxonomy[key][cat]) || [];
      const cur = state.pubForm[key] || [];
      const allSel = catItems.length > 0 && catItems.every((x) => cur.includes(x));
      if (allSel) {
        state.pubForm[key] = cur.filter((x) => !catItems.includes(x));
      } else {
        const merged = [...cur];
        catItems.forEach((x) => { if (!merged.includes(x)) merged.push(x); });
        state.pubForm[key] = merged;
      }
      state.pubDirty = true;
      render();
      return;
    }
    if (t.hasAttribute('data-pub-submit')) {
      publishOrSaveFreight(t.dataset.pubSubmit);
      return;
    }

    // WHATSAPP ACTIONS (INDIVIDUAL POR USUÁRIO)
    if (t.hasAttribute('data-wpp-filter')) {
      state.wppFilter = t.dataset.wppFilter;
      render();
      return;
    }
    if (t.hasAttribute('data-wpp-mobile-pane')) {
      state.wppMobilePane = t.dataset.wppMobilePane;
      render();
      return;
    }
    if (t.hasAttribute('data-select-conv')) {
      const c = state.conversations.find((x) => x.id === t.dataset.selectConv);
      if (!canAccessConversation(c)) {
        showToast('Acesso negado: esta conversa pertence ao WhatsApp individual de outro usuário.');
        return;
      }
      state.activeConvId = c.id;
      c.unread = 0;
      state.wppDraftText = '';
      state.wppMobilePane = 'chat';
      saveState();
      render();
      return;
    }
    if (t.hasAttribute('data-web-open-conv')) {
      const res = openConversationById(t.dataset.webOpenConv);
      if (!res.ok) showToast(res.reason);
      return;
    }
    if (t.hasAttribute('data-toggle-conv-ai')) {
      const c = state.conversations.find((x) => x.id === t.dataset.toggleConvAi);
      if (c && canAccessConversation(c)) {
        c.aiPaused = !c.aiPaused;
        if (!c.aiPaused) c.needsAttention = false;
        saveState();
        render();
        showToast(c.aiPaused ? 'Atendimento humano assumido — IA pausada nesta conversa.' : 'Assistente IA retomado para dúvidas factuais.');
      }
      return;
    }
    if (t.hasAttribute('data-use-ai-suggestion')) {
      const c = state.conversations.find((x) => x.id === state.activeConvId);
      const idx = Number(t.dataset.useAiSuggestion);
      if (c && canAccessConversation(c) && c.aiSuggestions && c.aiSuggestions[idx]) {
        state.wppDraftText = c.aiSuggestions[idx].text;
        render();
        const inp = document.getElementById('wpp-composer-input');
        if (inp) inp.focus();
      }
      return;
    }
    if (t.hasAttribute('data-wpp-attach-sample')) {
      const c = state.conversations.find((x) => x.id === state.activeConvId);
      const user = getActiveUser();
      if (c && canAccessConversation(c)) {
        c.messages.push({
          id: `m-${Date.now()}`,
          sender: 'out',
          author: user.nome,
          text: 'Segue o mapa de acesso e instruções da doca de carregamento.',
          attachment: 'Instrucoes_Coleta_UBI.pdf',
          time: nowTime(),
          delivery: 'Entregue'
        });
        c.preview = 'Anexo: Instrucoes_Coleta_UBI.pdf';
        c.lastTime = nowTime();
        saveState();
        render();
        showToast('Anexo PDF enviado na conversa.');
      }
      return;
    }
    if (t.hasAttribute('data-send-wpp-template')) {
      const tpl = Data.whatsappTemplates.find((x) => x.id === t.dataset.sendWppTemplate);
      const c = state.conversations.find((x) => x.id === state.activeConvId);
      if (tpl && c && canAccessConversation(c)) {
        c.messages.push({
          id: `m-${Date.now()}`,
          sender: 'out',
          author: getActiveUser().nome,
          text: tpl.body.replace('{{1}}', c.motoristaNome.split(' ')[0]).replace('{{2}}', c.freightId || 'UBI').replace('{{3}}', 'Rota ativa'),
          time: nowTime(),
          delivery: 'Enviada'
        });
        c.window24hOpen = true;
        c.windowInfo = 'Template enviado · aguardando retorno';
        saveState();
        render();
        showToast('Template aprovado enviado fora da janela de 24h.');
      }
      return;
    }
    if (t.hasAttribute('data-ai-event-action')) {
      const c = state.conversations.find((x) => x.id === state.activeConvId);
      const user = getActiveUser();
      if (c && canAccessConversation(c)) {
        const ev = c.aiEvents.find((x) => x.id === t.dataset.aiEventId);
        if (ev) {
          ev.status = t.dataset.aiEventAction;
          pushAudit('IA', `Atendente marcou sinal "${ev.tipo}" como ${ev.status} na conversa com ${c.motoristaNome}`, `${user.nome} (${user.papel})`);
          saveState();
          render();
          showToast(`Evento da IA marcado como ${ev.status} (auditado).`);
        }
      }
      return;
    }
    if (t.hasAttribute('data-toggle-company-ai')) {
      const user = getActiveUser();
      state.aiConfig.enabled = !state.aiConfig.enabled;
      pushAudit('IA', `Assistente IA ${state.aiConfig.enabled ? 'ativado' : 'desligado'} no atendimento`, `${user.nome} (${user.papel})`);
      saveState();
      render();
      showToast(state.aiConfig.enabled ? 'Assistente de IA ativado.' : 'Assistente de IA desligado imediatamente.');
      return;
    }
    if (t.hasAttribute('data-toggle-company-user')) {
      const activeUser = getActiveUser();
      if (!activeUser.isAdmin) {
        showToast('Apenas administradores da empresa podem gerenciar usuários.');
        return;
      }
      const u = state.companyUsers.find((x) => x.id === t.dataset.toggleCompanyUser);
      if (u) {
        if (u.status === 'Convidado') {
          showToast(`Convite reenviado para ${u.email} (válido por 48h).`);
          return;
        }
        u.status = u.status === 'Ativo' ? 'Desativado' : 'Ativo';
        pushAudit('Usuários', `${u.status === 'Desativado' ? 'Desativou' : 'Reativou'} usuário ${u.nome} (histórico preservado)`, `${activeUser.nome} (${activeUser.papel})`);
        saveState();
        render();
        showToast(`Usuário ${u.nome}: ${u.status}.`);
      }
      return;
    }
    if (t.hasAttribute('data-toggle-wa-number')) {
      const user = getActiveUser();
      const n = state.whatsappNumbers.find((x) => x.id === t.dataset.toggleWaNumber && x.usuarioId === user.id);
      if (n) {
        n.status = 'Desconectado';
        n.conectadoDesde = `Desconectado às ${nowTime()}`;
        pushAudit('WhatsApp', `Desconectou número pessoal ${n.numero}; histórico preservado`, `${user.nome} (${user.papel})`);
        saveState();
        render();
        showToast(`Seu WhatsApp (${n.numero}) foi desconectado. Histórico preservado.`);
      }
      return;
    }
    if (t.hasAttribute('data-sim-wa-error')) {
      const user = getActiveUser();
      const n = state.whatsappNumbers.find((x) => x.id === t.dataset.simWaError && x.usuarioId === user.id);
      if (n) {
        n.status = 'Falha de conexão';
        n.conectadoDesde = `Sessão expirada às ${nowTime()}`;
        saveState();
        render();
        showToast('Falha de conexão simulada — utilize "Reconectar WhatsApp" para restaurar.');
      }
      return;
    }
    if (t.hasAttribute('data-open-modal')) {
      state.qrExpired = false;
      state.qrGuidedFallback = false;
      state.modal = {
        type: t.dataset.openModal,
        convId: t.dataset.convId,
        waId: t.dataset.waId,
        negId: t.dataset.negId,
        freightId: t.dataset.freightId
      };
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-qr-expired')) {
      state.qrExpired = t.dataset.toggleQrExpired === '1';
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-qr-fallback')) {
      state.qrGuidedFallback = t.dataset.toggleQrFallback === '1';
      render();
      return;
    }

    // DRIVER MOBILE ACTIONS
    if (t.hasAttribute('data-set-mobile-alt')) {
      state.mobileAlt = t.dataset.setMobileAlt;
      state.mobileCompare = false;
      state.mobileScreen = 'home';
      saveState();
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-mobile-compare')) {
      state.mobileCompare = t.dataset.toggleMobileCompare === '1';
      state.mobileScreen = 'home';
      if (state.mobileCompare && !['360', '390', '412'].includes(state.mobileViewport)) {
        state.mobileViewport = '360';
      }
      saveState();
      render();
      return;
    }
    if (t.hasAttribute('data-open-alt-single')) {
      state.mobileAlt = t.dataset.openAltSingle;
      state.mobileCompare = false;
      state.mobileScreen = 'home';
      saveState();
      render();
      return;
    }
    if (t.hasAttribute('data-cycle-mobile-sort')) {
      const seq = ['recent', 'price', 'distance'];
      state.mobileSort = seq[(seq.indexOf(state.mobileSort || 'recent') + 1) % seq.length];
      render();
      return;
    }
    if (t.hasAttribute('data-set-mobile-sort')) {
      state.mobileSort = t.dataset.setMobileSort;
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-detail-coords')) {
      state.mobileDetailCoordsOpen = !state.mobileDetailCoordsOpen;
      render();
      return;
    }
    if (t.hasAttribute('data-mobile-filter-sub')) {
      state.mobileFilterSubpage = t.dataset.mobileFilterSub || null;
      render();
      return;
    }
    if (t.hasAttribute('data-swap-mobile-route')) {
      const tmp = state.mobileOrigem || '';
      state.mobileOrigem = state.mobileDestino || '';
      state.mobileDestino = tmp;
      render();
      return;
    }
    if (t.hasAttribute('data-set-mobile-agenciador')) {
      state.mobileAgenciadorFilter = t.dataset.setMobileAgenciador;
      render();
      return;
    }
    if (t.hasAttribute('data-clear-mobile-vc')) {
      state.mobileVehicles = [];
      state.mobileBodyworks = [];
      render();
      return;
    }
    if (t.hasAttribute('data-set-mobile-eval-tab')) {
      state.mobileEvalTab = t.dataset.setMobileEvalTab;
      render();
      return;
    }
    if (t.hasAttribute('data-mobile-profile-sub')) {
      state.mobileProfileSubpage = t.dataset.mobileProfileSub || '';
      if (t.hasAttribute('data-mobile-screen')) {
        state.mobileScreen = t.dataset.mobileScreen;
      }
      state.modal = null;
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-doc-detail')) {
      const id = t.dataset.toggleDocDetail;
      state.mobileExpandedDoc = state.mobileExpandedDoc === id ? '' : id;
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-veh-menu')) {
      const vid = t.dataset.toggleVehMenu;
      state.mobileOpenVehMenu = state.mobileOpenVehMenu === vid ? null : vid;
      render();
      return;
    }
    if (t.hasAttribute('data-confirm-remove-vehicle')) {
      if (state.mobileOffline) {
        showToast('Sem conexão. Reconecte-se para remover um veículo.');
        return;
      }
      const vid = t.dataset.confirmRemoveVehicle;
      const list = state.driverProfile.veiculos || [];
      const target = list.find((v) => v.id === vid);
      state.driverProfile.veiculos = list.filter((v) => v.id !== vid);
      state.modal = null;
      state.mobileOpenVehMenu = null;
      if (target) {
        pushAudit('Veículos', `Motorista ${state.driverProfile.nome} desvinculou veículo ${target.placa} (${state.driverProfile.veiculos.length}/3 restantes; histórico e vínculos de terceiros preservados)`, state.driverProfile.nome);
      }
      saveState();
      render();
      if (state.driverProfile.veiculos.length === 0) {
        showToast('Último veículo desvinculado (0/3). Cadastre e valide outro veículo para liberar o contato com anunciantes.');
      } else {
        showToast(target ? `Veículo ${target.placa} desvinculado (${state.driverProfile.veiculos.length}/3 cadastrados).` : 'Veículo removido.');
      }
      return;
    }
    if (t.hasAttribute('data-mobile-screen')) {
      if (t.dataset.mobileProfileTab) state.mobileProfileTab = t.dataset.mobileProfileTab;
      if (t.dataset.mobileAuthTab) state.mobileAuthTab = t.dataset.mobileAuthTab;
      state.mobileScreen = t.dataset.mobileScreen;
      if (t.dataset.mobileScreen === 'perfil' && !t.hasAttribute('data-mobile-profile-sub')) {
        state.mobileProfileSubpage = '';
      }
      if (t.dataset.mobileScreen !== 'detalhe') {
        state.mobileDetailCoordsOpen = false;
      }
      state.mobileCompare = false;
      state.modal = null;
      saveState();
      render();
      return;
    }
    if (t.hasAttribute('data-mobile-auth-tab')) {
      state.mobileAuthTab = t.dataset.mobileAuthTab;
      render();
      return;
    }
    if (t.hasAttribute('data-mobile-profile-tab')) {
      state.mobileProfileTab = t.dataset.mobileProfileTab;
      render();
      return;
    }
    if (t.hasAttribute('data-mobile-vp')) {
      state.mobileViewport = t.dataset.mobileVp;
      saveState();
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-sunlight')) {
      state.mobileSunlight = !state.mobileSunlight;
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-offline')) {
      state.mobileOffline = !state.mobileOffline;
      render();
      return;
    }
    if (t.hasAttribute('data-mobile-ui-state')) {
      state.mobileUiState = t.dataset.mobileUiState;
      if (state.mobileUiState === 'normal') {
        state.mobileOffline = false;
      }
      render();
      return;
    }
    if (t.hasAttribute('data-mobile-refresh')) {
      if (state.mobileOffline) {
        showToast('Sem conexão. Exibindo os últimos dados carregados em cache.');
        return;
      }
      state.mobileLastSync = `Atualizado às ${nowTime()}`;
      state.mobileUiState = 'normal';
      render();
      showToast('Listagem de fretes atualizada.');
      return;
    }
    if (t.hasAttribute('data-set-driver-elig')) {
      state.driverProfile.eligibilityState = t.dataset.setDriverElig;
      saveState();
      render();
      return;
    }
    if (t.hasAttribute('data-open-mobile-freight')) {
      if (e.target.closest('[data-toggle-fav]')) return;
      state.selectedFreightId = t.dataset.openMobileFreight;
      state.mobileCompare = false;
      state.mobileScreen = 'detalhe';
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-fav')) {
      const id = t.dataset.toggleFav;
      const favs = state.mobileFavorites || [];
      state.mobileFavorites = favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id];
      saveState();
      render();
      return;
    }
    if (t.hasAttribute('data-cycle-mobile-radius')) {
      const seq = [0, 50, 100, 200];
      const next = seq[(seq.indexOf(state.mobileRadius || 0) + 1) % seq.length];
      state.mobileRadius = next;
      render();
      return;
    }
    if (t.hasAttribute('data-set-mobile-radius')) {
      state.mobileRadius = Number(t.dataset.setMobileRadius);
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-qfilter')) {
      const k = t.dataset.toggleQfilter;
      state[k] = state[k] === 'sim' ? 'todos' : 'sim';
      render();
      return;
    }
    if (t.hasAttribute('data-clear-mobile-search')) {
      state.mobileSearch = '';
      render();
      return;
    }
    if (t.hasAttribute('data-clear-mobile-filters')) {
      state.mobileSearch = '';
      state.mobileOrigem = '';
      state.mobileDestino = '';
      state.mobileRadius = 0;
      state.mobileVehicles = [];
      state.mobileBodyworks = [];
      state.mobileTrackerFilter = 'todos';
      state.mobileLonaFilter = 'todos';
      state.mobileRefrigFilter = 'todos';
      state.mobileAgenciadorFilter = 'todos';
      state.mobileMinValor = '';
      state.mobileMaxPesoKg = '';
      render();
      return;
    }
    if (t.hasAttribute('data-mobile-vtab')) {
      state.mobileVeicTab = t.dataset.mobileVtab;
      render();
      return;
    }
    if (t.hasAttribute('data-mobile-ctab')) {
      state.mobileCarrTab = t.dataset.mobileCtab;
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-mobile-veh')) {
      const v = t.dataset.toggleMobileVeh;
      state.mobileVehicles = state.mobileVehicles.includes(v) ? state.mobileVehicles.filter((x) => x !== v) : [...state.mobileVehicles, v];
      render();
      return;
    }
    if (t.hasAttribute('data-toggle-mobile-carr')) {
      const c = t.dataset.toggleMobileCarr;
      state.mobileBodyworks = state.mobileBodyworks.includes(c) ? state.mobileBodyworks.filter((x) => x !== c) : [...state.mobileBodyworks, c];
      render();
      return;
    }
    if (t.hasAttribute('data-open-mobile-modal') || t.hasAttribute('data-open-cm-modal')) {
      state.mobileOpenVehMenu = null;
      state.modal = {
        type: t.dataset.openMobileModal || t.dataset.openCmModal,
        freightId: t.dataset.freightId || state.selectedFreightId,
        docKey: t.dataset.docKey,
        negId: t.dataset.negId,
        vehId: t.dataset.vehId
      };
      render();
      return;
    }
    if (t.hasAttribute('data-regularize-driver-doc')) {
      if (state.mobileOffline) {
        showToast('Sem conexão. Reconecte-se para enviar o documento.');
        return;
      }
      state.driverProfile.eligibilityState = 'em_analise';
      state.driverProfile.cnh.validade = '22/12/2031';
      state.driverProfile.cnh.diasRestantes = 365;
      const acc = state.adminAccounts.find((a) => a.id === 'ADM-3190');
      if (acc) {
        acc.status = 'Em análise';
        acc.motivoPendencia = 'CNH reenviada (regularização)';
        acc.docsStatus = 'Nova CNH enviada aguardando conferência';
      }
      pushAudit('Documentos', 'Carlos Eduardo Pereira enviou CNH atualizada para regularização', 'Carlos Eduardo Pereira (App)');
      saveState();
      render();
      showToast('Nova CNH enviada! Cadastro encaminhado ao Admin — busca liberada enquanto aguarda conferência.');
      return;
    }
    if (t.hasAttribute('data-driver-reg-step')) {
      state.driverSignup.step = Number(t.dataset.driverRegStep);
      render();
      return;
    }
    if (t.hasAttribute('data-driver-type')) {
      state.driverSignup.driverType = t.dataset.driverType;
      state.driverSignup.rntrcTitular = t.dataset.driverType === 'vinculado' ? 'Transportadora (ETC)' : 'Próprio (TAC)';
      render();
      return;
    }
    if (t.hasAttribute('data-driver-cpf-lookup')) {
      state.driverSignup.cpfLookupStatus = state.driverSignup.cpfLookupStatus === 'unavailable' ? 'ok' : 'unavailable';
      render();
      showToast(state.driverSignup.cpfLookupStatus === 'ok' ? 'CPF validado via API.' : 'Indisponibilidade simulada: preenchimento manual liberado.');
      return;
    }
    if (t.hasAttribute('data-ocr-upload')) {
      if (state.mobileOffline) {
        showToast('Sem conexão. O envio do documento não foi realizado e nenhuma tentativa foi consumida.');
        return;
      }
      const k = t.dataset.ocrUpload;
      const src = t.dataset.ocrSource;
      const doc = state.driverSignup[k];
      doc.status = 'processing';
      doc.attempts = Math.min(2, (doc.attempts || 0) + 1);
      doc.fileName = k === 'cnh' ? (src === 'PDF' ? 'CNH_Digital_Roberto.pdf' : 'CNH_Foto_Frente.jpg') : (src === 'PDF' ? 'CRLV_QRT8F41.pdf' : 'CRLV_Foto.jpg');
      doc.fileSource = src;
      doc.fileSize = src === 'PDF' ? '412 KB' : '1,2 MB';
      render();
      setTimeout(() => {
        if (state.driverSignup[k].status === 'processing') {
          state.driverSignup[k].status = 'success';
          saveState();
          render();
          showToast(`${k.toUpperCase()} lido com sucesso (${src}).`);
        }
      }, 600);
      return;
    }
    if (t.hasAttribute('data-ocr-retry')) {
      if (state.mobileOffline) {
        showToast('Sem conexão. Reconecte-se antes de tentar nova leitura (tentativa não consumida).');
        return;
      }
      const k = t.dataset.ocrRetry;
      const doc = state.driverSignup[k];
      doc.attempts = Math.min(2, (doc.attempts || 0) + 1);
      doc.status = doc.attempts >= 2 ? 'manual' : 'success';
      render();
      showToast(doc.status === 'manual' ? '2 tentativas concluídas: documento encaminhado para análise manual no Admin.' : 'Nova leitura concluída com sucesso.');
      return;
    }
    if (t.hasAttribute('data-ocr-replace')) {
      const k = t.dataset.ocrReplace;
      state.driverSignup[k].status = 'waiting';
      state.driverSignup[k].fileName = '';
      render();
      return;
    }
    if (t.hasAttribute('data-ocr-set-state')) {
      const k = t.dataset.ocrSetState;
      state.driverSignup[k].status = t.dataset.ocrState;
      render();
      return;
    }
    if (t.hasAttribute('data-ocr-toggle-edit')) {
      const k = t.dataset.ocrToggleEdit;
      state.driverSignup[k].editing = !state.driverSignup[k].editing;
      render();
      return;
    }
    if (t.hasAttribute('data-driver-capture-selfie')) {
      state.driverSignup.selfieOk = true;
      render();
      showToast('Selfie biométrica capturada.');
      return;
    }
    if (t.hasAttribute('data-driver-complete-signup')) {
      if (state.mobileOffline) {
        showToast('Sem conexão. Seus dados foram preservados; reconecte-se para enviar o cadastro.');
        return;
      }
      const reg = state.driverSignup;
      const newAcc = {
        id: `ADM-${3200 + state.adminAccounts.length}`,
        tipo: 'Motorista',
        subtipo: reg.crlv.titularTerceiro ? '1 veículo (Terceiro)' : '1 veículo (Próprio)',
        nome: reg.nome,
        documento: reg.cpf,
        cidadeUf: 'Maringá/PR',
        status: 'Em análise',
        motivoPendencia: reg.cnh.status === 'manual' ? '2ª tentativa OCR · Revisão manual' : 'Novo cadastro via App Motorista',
        validacaoFonte: `CPF + OCR (${reg.cnh.attempts}/2) + Selfie ${reg.selfieOk ? 'OK' : 'Pendente'}`,
        validacaoOk: true,
        assinatura: 'Não aplicável',
        whatsapp: reg.celular,
        docsStatus: `CNH Cat. ${reg.cnh.data.categoria} + CRLV ${reg.crlv.data.placa}`,
        tentativas: `${reg.cnh.attempts}/2`,
        biometria: reg.selfieOk ? 'Aprovada (96%)' : 'Pendente',
        atualizadoEm: `Hoje ${nowTime()}`,
        responsavel: `Placa ${reg.crlv.data.placa}`,
        comparativo: {
          declarado: `${reg.nome} · CPF ${reg.cpf} · RNTRC ${reg.rntrcNumero}`,
          extraido: `CNH Cat. ${reg.cnh.data.categoria} (Val. ${reg.cnh.data.validade}) · CRLV ${reg.crlv.data.placa} (${reg.crlv.data.marca} ${reg.crlv.data.modelo})`,
          consulta: 'SERPRO CPF: Regular · Sem classificação comercial manual (opcional)'
        },
        docsLista: [
          { id: 'dn1', nome: `CNH (${reg.cnh.fileName || 'CNH.pdf'})`, status: 'Aguardando revisão', validade: reg.cnh.data.validade, possuiArquivo: true, terceiro: false },
          { id: 'dn2', nome: `CRLV Placa ${reg.crlv.data.placa}`, status: 'Aguardando revisão', validade: 'Exercício 2026', possuiArquivo: true, terceiro: Boolean(reg.crlv.titularTerceiro) }
        ],
        historicoDecisoes: [],
        observacao: 'Cadastro recebido do Aplicativo do Motorista.'
      };
      state.adminAccounts.unshift(newAcc);
      state.driverProfile.eligibilityState = 'em_analise';
      state.mobileScreen = 'home';
      pushAudit('Cadastro', `Novo cadastro de motorista ${reg.nome} encaminhado para análise no Admin`, 'App Motorista');
      saveState();
      render();
      showToast('Cadastro enviado para análise no Admin! Você já pode consultar fretes enquanto aguarda aprovação.');
      return;
    }

    // COMPANY MOBILE ACTIONS
    if (t.hasAttribute('data-cm-open-freight')) {
      if (e.target.closest('button')) return;
      const fid = t.dataset.cmOpenFreight;
      const f = state.freights.find((x) => x.id === fid);
      if (!canViewCompanyFreight(f)) {
        showToast('Acesso negado: anúncio não pertence à sua empresa.');
        return;
      }
      state.cmSelectedFreightId = fid;
      state.cmDetailTab = 'visao-geral';
      state.cmScreen = 'frete-detalhe';
      saveState();
      render();
      return;
    }
    if (t.hasAttribute('data-cm-detail-tab')) {
      state.cmDetailTab = t.dataset.cmDetailTab;
      render();
      return;
    }
    if (t.hasAttribute('data-cm-edit-freight')) {
      const f = state.freights.find((x) => x.id === t.dataset.cmEditFreight);
      if (!canEditFreight(f)) {
        showToast('Permissão negada: apenas o publicador do anúncio pode editar seu conteúdo.');
        return;
      }
      if (f) {
        state.pubForm = {
          ...blankPubForm(state.companyProfile),
          editingId: f.id,
          localizacaoTipo: f.localizacaoTipo || 'cep',
          origemCep: f.origemCep || '',
          origemLocal: f.origemLocal || '',
          origemCoords: f.origemCoords || '',
          origemCidade: f.origemCidade,
          origemUf: f.origemUf,
          destinoCidade: f.destinoCidade,
          destinoUf: f.destinoUf,
          coletaData: f.coletaData || '',
          entregaData: f.entregaData || '',
          titulo: f.titulo,
          descricao: f.descricao,
          pesoKg: String(f.pesoKg),
          valor: String(f.valorTotal),
          pagamentoCondicao: f.pagamentoCondicao,
          adiantamentoPct: f.adiantamentoPct,
          aceitaParcial: Boolean(f.aceitaParcial),
          veiculos: clone(f.veiculos || []),
          carrocerias: clone(f.carrocerias || []),
          rastreador: Boolean(f.rastreador),
          lona: Boolean(f.lona),
          refrigeracao: Boolean(f.refrigeracao),
          anttEixos: f.anttEixos ? String(f.anttEixos) : '',
          anttCategoria: f.anttCategoria || 'Carga geral',
          donoCarga: f.donoCarga || '',
          responsavel: f.responsavelNome
        };
        state.cmScreen = 'publicar';
        state.modal = null;
        state.pubDirty = false;
        render();
      }
      return;
    }
    if (t.hasAttribute('data-cm-screen')) {
      state.cmScreen = t.dataset.cmScreen;
      state.modal = null;
      saveState();
      render();
      return;
    }
    if (t.hasAttribute('data-cm-auth-tab')) {
      state.cmAuthTab = t.dataset.cmAuthTab;
      state.cmRegStep = 1;
      render();
      return;
    }
    if (t.hasAttribute('data-cm-reg-step')) {
      state.cmRegStep = Number(t.dataset.cmRegStep);
      render();
      return;
    }
    if (t.hasAttribute('data-cm-reg-back')) {
      if (state.cmRegStep > 1) state.cmRegStep -= 1;
      else state.cmAuthTab = 'login';
      render();
      return;
    }
    if (t.hasAttribute('data-cm-new-freight')) {
      state.pubForm = blankPubForm(state.companyProfile);
      state.modal = null;
      state.pubDirty = false;
      state.cmScreen = 'publicar';
      render();
      return;
    }
    if (t.hasAttribute('data-cm-frete-tab')) {
      state.cmFreteTab = t.dataset.cmFreteTab;
      render();
      return;
    }
    if (t.hasAttribute('data-cm-duplicate-freight')) {
      duplicateFreight(t.dataset.cmDuplicateFreight, 'company-mobile');
      return;
    }
    if (t.hasAttribute('data-cm-close-freight')) {
      if (state.mobileOffline) {
        showToast('Sem conexão. Reconecte-se para encerrar este anúncio.');
        return;
      }
      const f = state.freights.find((x) => x.id === t.dataset.cmCloseFreight);
      if (!canEditFreight(f)) {
        showToast('Permissão negada: apenas o publicador pode encerrar este anúncio.');
        return;
      }
      if (f) {
        f.status = 'Encerrada';
        f.motivoEncerramento = 'Negociado';
        f.expiraEm = 'Encerrada · Negociado';
        saveState();
        render();
        showToast(`Frete ${f.id} encerrado como Negociado.`);
      }
      return;
    }
    if (t.hasAttribute('data-cm-apply-template')) {
      applyTemplate(t.dataset.cmApplyTemplate, 'company-mobile');
      return;
    }
    if (t.hasAttribute('data-cm-pub-draft')) {
      if (state.mobileOffline) {
        showToast('Sem conexão. Reconecte-se para salvar o rascunho.');
        return;
      }
      publishOrSaveFreight('Rascunho');
      return;
    }

    // ADMIN ACTIONS
    if (t.hasAttribute('data-admin-screen')) {
      state.adminScreen = t.dataset.adminScreen;
      saveState();
      render();
      return;
    }
    if (t.hasAttribute('data-admin-tab')) {
      state.adminTab = t.dataset.adminTab;
      render();
      return;
    }
    if (t.hasAttribute('data-open-admin-review')) {
      state.modal = { type: 'admin-review', accountId: t.dataset.openAdminReview };
      render();
      return;
    }
    if (t.hasAttribute('data-admin-decide')) {
      const acc = state.adminAccounts.find((a) => a.id === t.dataset.accId);
      const decision = t.dataset.adminDecide;
      const motivoEl = document.getElementById('admin-review-motivo');
      const motivo = (motivoEl && motivoEl.value.trim()) || 'Decisão registrada pelo analista';
      if (acc) {
        acc.status = decision;
        acc.motivoPendencia = decision === 'Aprovado' ? 'Regular' : motivo;
        acc.historicoDecisoes = acc.historicoDecisoes || [];
        acc.historicoDecisoes.unshift({ data: `16/12/2026 ${nowTime()}`, ator: 'Rafael Mendes', decisao: decision, motivo });
        (acc.docsLista || []).forEach((d) => {
          if (decision === 'Aprovado' && d.possuiArquivo) d.status = 'Aprovado';
        });
        // Sincroniza elegibilidade e CRLVs em análise no App do Motorista!
        if (acc.id === 'ADM-3190' || acc.nome === state.driverProfile.nome) {
          state.driverProfile.eligibilityState = decision === 'Aprovado' ? 'regular' : 'em_analise';
          if (decision === 'Aprovado') {
            (state.driverProfile.veiculos || []).forEach((v) => {
              if (v.crlvStatus === 'Em análise') v.crlvStatus = 'Aprovado';
            });
          }
        }
        pushAudit('Cadastro', `${decision} para ${acc.nome} — Motivo: ${motivo}`);
        state.modal = null;
        saveState();
        render();
        showToast(`${acc.nome}: ${decision} (auditoria e elegibilidade sincronizadas).`);
      }
      return;
    }
    if (t.hasAttribute('data-admin-reconcile-asaas')) {
      pushAudit('Assinatura', 'Executou reconciliação manual de assinaturas e cobranças Asaas', 'Rafael Mendes (Analista)');
      saveState();
      render();
      showToast('Reconciliação Asaas concluída e registrada em auditoria.');
      return;
    }
    if (t.hasAttribute('data-admin-grace')) {
      const sub = state.asaasReconciliation.find((s) => s.id === t.dataset.adminGrace);
      if (sub) {
        sub.status = 'Ativa';
        sub.divergencia = false;
        sub.detalhe = 'Carência administrativa concedida (auditada)';
        pushAudit('Assinatura', `Concedeu carência temporária para ${sub.empresa} (${sub.id})`);
        saveState();
        render();
        showToast(`Carência concedida para ${sub.empresa} e registrada em auditoria.`);
      }
      return;
    }
    if (t.hasAttribute('data-resolve-mod')) {
      const mc = state.moderationCases.find((x) => x.id === t.dataset.resolveMod);
      const med = t.dataset.modMeasure;
      if (mc) {
        mc.status = 'Concluída';
        mc.medida = med;
        pushAudit('Moderação', `Aplicou "${med}" no protocolo ${mc.protocolo} (${mc.denunciado})`, 'Camila Duarte (Moderação)');
        saveState();
        render();
        showToast(`Decisão motivada registrada para ${mc.protocolo}.`);
      }
      return;
    }
    if (t.hasAttribute('data-select-support')) {
      state.activeSupportId = t.dataset.selectSupport;
      render();
      return;
    }
    if (t.hasAttribute('data-resolve-support')) {
      const tk = state.supportTickets.find((x) => x.id === t.dataset.resolveSupport);
      if (tk) {
        tk.status = 'Resolvido';
        pushAudit('Suporte', `Encerrou chamado ${tk.id} (${tk.solicitante})`, 'Thiago Nogueira (Suporte)');
        saveState();
        render();
        showToast(`Chamado ${tk.id} encerrado.`);
      }
      return;
    }
  });

  // INPUT / CHANGE EVENTS
  document.addEventListener('change', (e) => {
    const t = e.target;

    if (t.hasAttribute('data-set-company-profile')) {
      state.companyProfile = t.value;
      const p = Data.companyProfiles[t.value] || Data.companyProfiles.embarcadora;
      state.currentUserId = p.defaultUserId || 'u-eduarda';
      const firstConv = state.conversations.find((c) => canAccessConversation(c));
      state.activeConvId = firstConv ? firstConv.id : null;
      state.webFreteScope = 'todos';
      state.webFreteResp = 'Todos';
      state.webCreatePopover = null;
      state.webOpenFreightMenu = null;
      state.pubForm = blankPubForm(state.companyProfile);
      saveState();
      render();
      return;
    }
    if (t.hasAttribute('data-set-active-user')) {
      const profile = getActiveProfile();
      const target = state.companyUsers.find((u) => u.id === t.value && u.empresaId === profile.empresaId);
      if (target) {
        state.currentUserId = target.id;
        const firstConv = state.conversations.find((c) => canAccessConversation(c));
        state.activeConvId = firstConv ? firstConv.id : null;
        state.webCreatePopover = null;
        state.webOpenFreightMenu = null;
        saveState();
        render();
        showToast(`Sessão alternada para ${target.nome} (${target.papel}).`);
      }
      return;
    }
    if (t.hasAttribute('data-web-dash-period')) { state.webDashPeriod = t.value; render(); return; }
    if (t.hasAttribute('data-web-dash-user')) { state.webDashUser = t.value; render(); return; }
    if (t.hasAttribute('data-web-frete-resp')) {
      const user = getActiveUser();
      if (t.value === user.id) {
        state.webFreteScope = 'meus';
        state.webFreteResp = 'Todos';
      } else {
        state.webFreteScope = 'todos';
        state.webFreteResp = t.value;
      }
      render();
      return;
    }
    if (t.hasAttribute('data-interested-filter')) { state.interestedFilter = t.value; render(); return; }
    if (t.hasAttribute('data-web-frete-sort')) { state.webFreteSort = t.value; render(); return; }
    if (t.hasAttribute('data-wpp-number-filter')) { state.wppNumberFilter = t.value; render(); return; }
    if (t.hasAttribute('data-assign-conv')) {
      const c = state.conversations.find((x) => x.id === t.dataset.assignConv);
      if (c) {
        c.atendente = t.value;
        c.messages.push({
          id: `sys-${Date.now()}`,
          sender: 'system',
          text: t.value === 'Não atribuída' ? 'Conversa retornada para a fila geral' : `Conversa encaminhada para ${t.value}`,
          time: nowTime()
        });
        pushAudit('WhatsApp', `Atribuiu conversa de ${c.motoristaNome} para ${t.value}`, 'Mariana Costa (Gestor)');
        saveState();
        render();
      }
      return;
    }
    if (t.hasAttribute('data-change-user-role')) {
      const activeUser = getActiveUser();
      if (!activeUser.isAdmin) {
        showToast('Apenas administradores da empresa podem alterar papéis.');
        render();
        return;
      }
      const u = state.companyUsers.find((x) => x.id === t.dataset.changeUserRole);
      if (u) {
        u.papel = t.value;
        u.isAdmin = t.value.toLowerCase().includes('admin');
        pushAudit('Usuários', `Alterou papel de ${u.nome} para ${t.value}`, `${activeUser.nome} (${activeUser.papel})`);
        saveState();
        showToast(`Papel de ${u.nome} alterado para ${t.value} (auditado).`);
      }
      return;
    }
    if (t.hasAttribute('data-toggle-ai-prop')) {
      state.aiConfig[t.dataset.toggleAiProp] = t.checked;
      saveState();
      return;
    }
    if (t.hasAttribute('data-pub-check')) {
      state.pubForm[t.dataset.pubCheck] = t.checked;
      render();
      return;
    }
    if (t.hasAttribute('data-pub-field') && (t.tagName === 'SELECT' || t.tagName === 'INPUT')) {
      const key = t.dataset.pubField;
      state.pubDirty = true;
      if (key === 'origemCityUf') {
        const [cid, uf] = t.value.split('/');
        state.pubForm.origemCidade = (cid || '').trim();
        state.pubForm.origemUf = (uf || '').trim().toUpperCase();
      } else if (key === 'destinoCityUf') {
        const [cid, uf] = t.value.split('/');
        state.pubForm.destinoCidade = (cid || '').trim();
        state.pubForm.destinoUf = (uf || '').trim().toUpperCase();
      } else {
        state.pubForm[key] = t.value;
      }
      render();
      return;
    }
    if (t.hasAttribute('data-mobile-filter-select')) {
      state[t.dataset.mobileFilterSelect] = t.value;
      render();
      return;
    }
    if (t.hasAttribute('data-driver-toggle-terms')) { state.driverSignup.acceptedTerms = t.checked; return; }
    if (t.hasAttribute('data-toggle-crlv-terceiro')) { state.driverSignup.crlv.titularTerceiro = t.checked; render(); return; }
    if (t.hasAttribute('data-ocr-select-state')) {
      const k = t.dataset.ocrSelectState;
      state.driverSignup[k].status = t.value;
      if (t.value === 'unreadable') state.driverSignup[k].attempts = Math.max(1, state.driverSignup[k].attempts || 1);
      render();
      return;
    }
    if (t.hasAttribute('data-ocr-file-input') && t.files && t.files[0]) {
      if (state.mobileOffline) {
        showToast('Sem conexão. Reconecte-se para processar o arquivo (tentativa não consumida).');
        return;
      }
      const k = t.dataset.ocrFileInput;
      const f = t.files[0];
      state.driverSignup[k].fileName = f.name;
      state.driverSignup[k].fileSource = f.name.toLowerCase().endsWith('.pdf') ? 'PDF' : 'Imagem';
      state.driverSignup[k].fileSize = `${Math.max(12, Math.round(f.size / 1024))} KB`;
      state.driverSignup[k].attempts = Math.min(2, (state.driverSignup[k].attempts || 0) + 1);
      state.driverSignup[k].status = 'success';
      render();
      showToast(`Arquivo ${f.name} processado com sucesso.`);
      return;
    }
    if (t.hasAttribute('data-admin-status-filter')) { state.adminStatusFilter = t.value; render(); return; }
    if (t.hasAttribute('data-audit-cat')) { state.auditCategory = t.value; render(); return; }
    if (t.hasAttribute('data-assign-support')) {
      const tk = state.supportTickets.find((x) => x.id === t.dataset.assignSupport);
      if (tk) {
        tk.atendente = t.value;
        tk.status = t.value === 'Não atribuído' ? 'Aberto' : 'Em atendimento';
        saveState();
        render();
      }
      return;
    }
  });

  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.hasAttribute('data-web-frete-search')) { state.webFreteQuery = t.value; render(); return; }
    if (t.hasAttribute('data-tpl-picker-search')) { state.tplPickerQuery = t.value; render(); return; }
    if (t.hasAttribute('data-wpp-search')) { state.wppQuery = t.value; render(); return; }
    if (t.hasAttribute('data-wpp-draft-input')) { state.wppDraftText = t.value; return; }
    if (t.hasAttribute('data-mobile-search')) { state.mobileSearch = t.value; render(); return; }
    if (t.hasAttribute('data-mobile-filter-input')) { state[t.dataset.mobileFilterInput] = t.value; return; }
    if (t.hasAttribute('data-admin-search')) { state.adminQuery = t.value; render(); return; }
    if (t.hasAttribute('data-audit-search')) { state.auditQuery = t.value; render(); return; }
    if (t.hasAttribute('data-web-reg-field')) { state.webReg[t.dataset.webRegField] = t.value; return; }
    if (t.hasAttribute('data-driver-field')) { state.driverSignup[t.dataset.driverField] = t.value; return; }
    if (t.hasAttribute('data-ocr-data')) {
      const [docKey, prop] = t.dataset.ocrData.split('.');
      state.driverSignup[docKey].data[prop] = t.value;
      return;
    }
    if (t.hasAttribute('data-pub-field')) {
      const key = t.dataset.pubField;
      state.pubDirty = true;
      if (key === 'origemCityUf') {
        const [cid, uf] = t.value.split('/');
        state.pubForm.origemCidade = (cid || '').trim();
        state.pubForm.origemUf = (uf || '').trim().toUpperCase();
      } else if (key === 'destinoCityUf') {
        const [cid, uf] = t.value.split('/');
        state.pubForm.destinoCidade = (cid || '').trim();
        state.pubForm.destinoUf = (uf || '').trim().toUpperCase();
      } else {
        state.pubForm[key] = t.value;
      }
    }
  });

  // FORM SUBMISSIONS
  document.addEventListener('submit', (e) => {
    const form = e.target;
    e.preventDefault();

    if (form.hasAttribute('data-web-login-form')) {
      state.webScreen = 'dashboard';
      saveState();
      render();
      return;
    }
    if (form.hasAttribute('data-cm-login-form')) {
      state.cmScreen = 'dashboard';
      saveState();
      render();
      return;
    }
    if (form.hasAttribute('data-mobile-login-form')) {
      state.mobileScreen = 'home';
      saveState();
      render();
      return;
    }
    if (form.hasAttribute('data-web-register-form')) {
      const reg = state.webReg;
      state.adminAccounts.unshift({
        id: `ADM-${2050 + state.adminAccounts.length}`,
        tipo: reg.tipo === 'agenciador' ? 'Agenciador' : 'Empresa',
        subtipo: reg.tipo === 'agenciador' ? 'Agenciador PJ' : reg.tipo === 'transportadora' ? 'Transportadora' : 'Embarcadora',
        nome: reg.razaoSocial,
        documento: reg.cnpj,
        cidadeUf: 'Brasil',
        status: 'Em análise',
        motivoPendencia: reg.cnpjStatus === 'unavailable' ? 'Indisponibilidade SERPRO · Revisão manual' : 'Novo cadastro empresarial',
        validacaoFonte: reg.cnpjStatus === 'unavailable' ? 'Fallback manual' : 'SERPRO CNPJ Ativo',
        validacaoOk: reg.cnpjStatus !== 'unavailable',
        assinatura: 'Pendente',
        whatsapp: 'Aguardando aprovação',
        docsStatus: 'Cadastro enviado aguardando análise',
        atualizadoEm: `Hoje ${nowTime()}`,
        responsavel: reg.respNome,
        comparativo: {
          declarado: `${reg.razaoSocial} · CNPJ ${reg.cnpj} · Resp. ${reg.respNome}`,
          extraido: 'Formulário validado',
          consulta: reg.cnpjStatus === 'unavailable' ? 'SERPRO indisponível → Revisão manual' : `SERPRO CNPJ Ativo · CNAE ${reg.cnae}`
        },
        docsLista: [{ id: 'dnw1', nome: 'Consulta cadastral CNPJ', status: 'Aguardando revisão', validade: 'Automático', possuiArquivo: true, terceiro: false }],
        historicoDecisoes: [],
        observacao: 'Cadastro empresarial enviado para aprovação no Admin.'
      });
      pushAudit('Cadastro', `Novo cadastro empresarial (${reg.razaoSocial}) enviado para fila do Admin`, reg.respNome);
      if (state.env === 'company-mobile') state.cmScreen = 'dashboard';
      else state.webScreen = 'dashboard';
      saveState();
      render();
      showToast('Cadastro enviado! Conta acessível em análise — publicação liberada após aprovação no Admin.');
      return;
    }
    if (form.hasAttribute('data-web-pub-form') || form.hasAttribute('data-cm-pub-form')) {
      if (form.hasAttribute('data-cm-pub-form') && state.mobileOffline) {
        showToast('Sem conexão. Reconecte-se para publicar o frete.');
        return;
      }
      publishOrSaveFreight('Ativa');
      return;
    }
    if (form.hasAttribute('data-wpp-send-form')) {
      const text = (state.wppDraftText || '').trim();
      if (!text) return;
      const c = state.conversations.find((x) => x.id === state.activeConvId);
      const user = getActiveUser();
      if (c && canAccessConversation(c)) {
        c.messages.push({
          id: `m-${Date.now()}`,
          sender: 'out',
          author: user.nome,
          text,
          time: nowTime(),
          delivery: 'Lida'
        });
        c.preview = text;
        c.lastTime = nowTime();
        c.aiPaused = true;
        c.needsAttention = false;
        state.wppDraftText = '';
        saveState();
        render();
      }
      return;
    }
    if (form.hasAttribute('data-confirm-wpp-contact')) {
      if (state.mobileOffline) {
        showToast('Sem conexão. Reconecte-se para iniciar contato pelo WhatsApp.');
        return;
      }
      const fid = form.dataset.confirmWppContact;
      const f = state.freights.find((x) => x.id === fid);
      const msg = (form.querySelector('textarea[name="msg"]')?.value || '').trim();
      const dp = state.driverProfile;
      if (f) {
        f.cliques += 1;
        f.contatosEfetivos += 1;
        const ownerWa = (state.whatsappNumbers || []).find((n) => n.usuarioId === f.responsavelId);
        let conv = state.conversations.find((c) => c.ownerUserId === f.responsavelId && c.motoristaNome === dp.nome && c.freightId === f.id);
        if (!conv) {
          conv = {
            id: `conv-${Date.now()}`,
            ownerUserId: f.responsavelId || 'u-eduarda',
            empresaId: f.empresaId || 'emp-agrosul',
            motoristaNome: dp.nome,
            cadastrado: true,
            reputacao: dp.reputacaoMedia,
            telefone: dp.telefone,
            veiculo: `${dp.veiculos[0]?.tipoComercial || 'Veículo'} · Placa ${dp.veiculos[0]?.placa || '—'}`,
            rntrc: `RNTRC ${dp.rntrc.numero} · ${dp.rntrc.status}`,
            docsValidados: {
              cnh: `CNH Cat. ${dp.cnh.categoria} · Validada`,
              crlv: `CRLV-e ${dp.veiculos[0]?.placa || '—'} · Validado`,
              rntrc: `RNTRC ${dp.rntrc.numero} · ${dp.rntrc.status}`
            },
            historicoEmpresa: { contatos: 1, acordos: 0, conclusoes: 0, desistencia: 0, naoComparecimento: 0 },
            freightId: f.id,
            whatsappNumberId: ownerWa ? ownerWa.id : 'wn-eduarda',
            whatsappNumberLabel: f.responsavelWhatsApp,
            atendente: f.responsavelNome,
            aiPaused: false,
            needsAttention: false,
            window24hOpen: true,
            windowInfo: 'Janela 24h ativa · resta 23h 59m',
            unread: 1,
            lastTime: nowTime(),
            preview: msg,
            messages: [
              { id: `m-${Date.now()}`, sender: 'in', text: msg, time: nowTime() }
            ],
            aiEvents: [
              { id: `ev-${Date.now()}`, tipo: 'Dúvida', trecho: '"A carga ainda está disponível?"', confianca: '95%', status: 'ativo' }
            ],
            aiSuggestions: [
              { label: 'Confirmar condições do frete', text: `Olá ${dp.nome.split(' ')[0]}! O frete ${f.id} (${(Number(f.pesoKg) / 1000).toLocaleString('pt-BR')} t anunciadas${f.aceitaParcial ? ', aceita negociação parcial' : ''}) está publicado por ${f.valorLabel}.` }
            ]
          };
          state.conversations.unshift(conv);
        } else {
          conv.messages.push({ id: `m-${Date.now()}`, sender: 'in', text: msg, time: nowTime() });
          conv.preview = msg;
          conv.unread += 1;
          conv.lastTime = nowTime();
        }
        if (canAccessConversation(conv)) {
          state.activeConvId = conv.id;
        }
      }
      state.modal = null;
      saveState();
      render();
      showToast(`Contato enviado para ${f ? f.responsavelNome : 'o publicador'} (${f ? f.responsavelWhatsApp : ''})! A conversa já está na Central WhatsApp individual do responsável.`);
      return;
    }
    if (form.hasAttribute('data-submit-outcome')) {
      const convId = form.dataset.submitOutcome;
      const conv = state.conversations.find((c) => c.id === convId);
      const res = form.querySelector('select[name="resultado"]').value;
      const peso = Number(form.querySelector('input[name="pesoKg"]').value || 0);
      if (conv) {
        const f = state.freights.find((x) => x.id === conv.freightId);
        conv.historicoEmpresa = conv.historicoEmpresa || { contatos: 1, acordos: 0, conclusoes: 0, desistencia: 0, naoComparecimento: 0 };
        if (res === 'acordo_parcial' || res === 'acordo_total') {
          state.commercialMetrics.acordos += 1;
          if (res === 'acordo_parcial') state.commercialMetrics.acordosParciais += 1;
          conv.historicoEmpresa.acordos += 1;
          if (f) {
            const curDisp = Number(f.pesoDisponivelKg ?? f.pesoKg);
            const deducted = res === 'acordo_total' ? curDisp : Math.min(curDisp, peso);
            f.pesoDisponivelKg = Math.max(0, curDisp - deducted);
            f.acordos = f.acordos || [];
            f.acordos.push({
              id: `ac-${Date.now()}`,
              motorista: conv.motoristaNome,
              pesoKg: deducted,
              tipo: res === 'acordo_parcial' ? 'Parcial' : 'Total',
              resultado: 'Acordo confirmado',
              data: `16/12/2026 ${nowTime()}`
            });
          }
          showToast(res === 'acordo_parcial' ? `Acordo parcial de ${peso.toLocaleString('pt-BR')} kg registrado no controle interno.` : 'Acordo total confirmado!');
        } else if (res === 'conclusao' || res === 'nao_comparecimento') {
          if (res === 'conclusao') {
            state.commercialMetrics.conclusoes += 1;
            conv.historicoEmpresa.conclusoes += 1;
          } else {
            state.commercialMetrics.naoComparecimentos += 1;
            conv.historicoEmpresa.naoComparecimento += 1;
          }
          state.negotiations.unshift({
            id: `NEG-${905 + state.negotiations.length}`,
            freightId: conv.freightId || 'UBI-4829',
            rota: f ? `${f.origemCidade}/${f.origemUf} → ${f.destinoCidade}/${f.destinoUf}` : 'Rota negociada',
            empresaNome: (Data.companyProfiles[state.companyProfile] || Data.companyProfiles.embarcadora).fantasia,
            motoristaNome: conv.motoristaNome,
            pesoAcordadoKg: peso || 15000,
            tipoAcordo: 'Confirmado',
            desfecho: res === 'conclusao' ? 'Concluída' : 'Não comparecimento',
            encerradaEm: '16/12/2026',
            avaliacaoMotorista: null,
            avaliacaoEmpresa: null
          });
          showToast(`${res === 'conclusao' ? 'Conclusão' : 'Não comparecimento'} registrado! Indicadores e avaliações bilaterais atualizados.`);
        } else if (res === 'desistencia') {
          state.commercialMetrics.desistencias += 1;
          conv.historicoEmpresa.desistencia += 1;
          showToast('Desistência registrada nos indicadores comerciais.');
        }
        const activeUser = getActiveUser();
        pushAudit('Negociação', `Confirmou "${res}" para ${conv.motoristaNome} (${conv.freightId || 'sem frete'})`, `${activeUser.nome} (${activeUser.papel})`);
      }
      state.modal = null;
      saveState();
      render();
      return;
    }
    if (form.hasAttribute('data-submit-connect-wa')) {
      const user = getActiveUser();
      const profile = getActiveProfile();
      const numero = (form.querySelector('input[name="numero"]')?.value || '').trim();
      const existing = state.whatsappNumbers.find((x) => x.usuarioId === user.id);
      if (existing) {
        if (numero) existing.numero = numero;
        existing.status = 'Conectado';
        existing.conectadoDesde = `Conectado hoje ${nowTime()}`;
        existing.modoConexao = 'Conexão integrada (simulada)';
      } else {
        state.whatsappNumbers.push({
          id: `wn-${Date.now()}`,
          empresaId: profile.empresaId,
          empresa: profile.fantasia,
          numero: numero || user.whatsappVinculado || '+55 (41) 99540-8812',
          usuarioId: user.id,
          usuarioNome: user.nome,
          status: 'Conectado',
          conectadoDesde: `Hoje ${nowTime()}`,
          conversasAtivas: 0,
          modoConexao: 'Conexão integrada (simulada)'
        });
      }
      if (numero) user.whatsappVinculado = numero;
      pushAudit('WhatsApp', `Conectou WhatsApp individual ${numero || user.whatsappVinculado}`, `${user.nome} (${user.papel})`);
      state.modal = null;
      saveState();
      render();
      showToast(`Seu WhatsApp (${numero || user.whatsappVinculado}) está conectado.`);
      return;
    }
    if (form.hasAttribute('data-submit-invite-user')) {
      const activeUser = getActiveUser();
      const profile = getActiveProfile();
      if (!activeUser.isAdmin) {
        showToast('Apenas administradores da empresa podem convidar novos usuários.');
        state.modal = null;
        render();
        return;
      }
      const nome = form.querySelector('input[name="nome"]').value.trim();
      const email = form.querySelector('input[name="email"]').value.trim();
      const celular = form.querySelector('input[name="celular"]').value.trim();
      const papel = form.querySelector('select[name="papel"]').value;
      state.companyUsers.unshift({
        id: `usr-${Date.now()}`,
        empresaId: profile.empresaId,
        nome,
        email,
        celular,
        papel,
        isAdmin: papel.toLowerCase().includes('admin'),
        status: 'Convidado',
        whatsappVinculado: 'Não conectado',
        ultimoAcesso: 'Convite expira em 48h',
        conversasMes: 0
      });
      pushAudit('Usuários', `Enviou convite para ${nome} (${papel})`, `${activeUser.nome} (${activeUser.papel})`);
      state.modal = null;
      saveState();
      render();
      showToast(`Convite enviado para ${email}.`);
      return;
    }
    if (form.hasAttribute('data-submit-represented')) {
      const profile = Data.companyProfiles.agenciador;
      profile.empresasRepresentadas.push({
        id: `rep-${Date.now()}`,
        razao: form.querySelector('input[name="razao"]').value.trim(),
        cnpj: form.querySelector('input[name="cnpj"]').value.trim(),
        cidadeUf: form.querySelector('input[name="cidadeUf"]').value.trim(),
        status: 'Ativa'
      });
      state.modal = null;
      render();
      showToast('Empresa representada vinculada ao Agenciador PJ.');
      return;
    }
    if (form.hasAttribute('data-submit-driver-rating') || form.hasAttribute('data-submit-company-rating')) {
      const isDriver = form.hasAttribute('data-submit-driver-rating');
      if (isDriver && state.mobileOffline) {
        showToast('Sem conexão. Reconecte-se para enviar sua avaliação.');
        return;
      }
      const negId = isDriver ? form.dataset.submitDriverRating : form.dataset.submitCompanyRating;
      const neg = state.negotiations.find((n) => n.id === negId);
      const nota = Number(form.querySelector('select[name="nota"]').value);
      const comentario = (form.querySelector('textarea[name="comentario"]').value || '').trim();
      if (neg) {
        const entry = { nota, comentario, data: '16/12/2026' };
        if (isDriver) neg.avaliacaoMotorista = entry;
        else {
          neg.avaliacaoEmpresa = entry;
          state.driverProfile.totalAvaliacoes += 1;
          state.driverProfile.reputacaoMedia = Number(((state.driverProfile.reputacaoMedia * (state.driverProfile.totalAvaliacoes - 1) + nota) / state.driverProfile.totalAvaliacoes).toFixed(1));
        }
        pushAudit('Avaliação', `Registrou avaliação ${nota}/5 na negociação ${neg.id}`, isDriver ? state.driverProfile.nome : getActiveUser().nome);
      }
      state.modal = null;
      saveState();
      render();
      showToast('Avaliação registrada e reputação recalculada.');
      return;
    }
    if (form.hasAttribute('data-save-vehicle-complements')) {
      if (state.mobileOffline) {
        showToast('Sem conexão. Reconecte-se para salvar alterações do veículo.');
        return;
      }
      const vid = form.dataset.saveVehicleComplements;
      const v = state.driverProfile.veiculos.find((x) => x.id === vid);
      if (v) {
        v.tipoComercial = form.querySelector('select[name="tipoComercial"]').value;
        v.carroceria = form.querySelector('select[name="carroceria"]').value;
        v.lona = form.querySelector('input[name="lona"]').checked;
        v.rastreador = form.querySelector('input[name="rastreador"]').checked;
        v.refrigeracao = form.querySelector('input[name="refrigeracao"]').checked;
        v.observacoes = form.querySelector('input[name="observacoes"]').value;
      }
      state.modal = null;
      saveState();
      render();
      showToast('Complementos opcionais do veículo salvos.');
      return;
    }
    if (form.hasAttribute('data-submit-add-vehicle')) {
      if (state.mobileOffline) {
        showToast('Sem conexão. Reconecte-se para cadastrar um veículo.');
        return;
      }
      if (state.driverProfile.veiculos.length >= 3) {
        showToast('Limite máximo de 3 veículos por conta atingido.');
        return;
      }
      const placa = form.querySelector('input[name="placa"]').value.trim().toUpperCase();
      if (state.driverProfile.veiculos.some((v) => v.placa === placa)) {
        showToast('Esta placa já está cadastrada nesta conta.');
        return;
      }
      const marcaModelo = form.querySelector('input[name="marcaModelo"]').value.trim();
      const titularTipo = form.querySelector('select[name="titularTipo"]').value;
      const tipoComercial = form.querySelector('select[name="tipoComercial"]')?.value || '';
      const carroceria = form.querySelector('select[name="carroceria"]')?.value || '';
      state.driverProfile.veiculos.push({
        id: `veh-${Date.now()}`,
        placa,
        renavam: '01390421882',
        marcaModelo,
        ano: '2024',
        cor: 'Branca',
        titularTipo,
        titularNome: titularTipo === 'Próprio' ? state.driverProfile.nome : 'Proprietário terceiro',
        compartilhado: titularTipo === 'Terceiro',
        crlvExercicio: '2026',
        crlvStatus: 'Em análise',
        tipoComercial,
        carroceria,
        lona: false,
        rastreador: false,
        refrigeracao: false,
        observacoes: ''
      });
      state.modal = null;
      const accDriver = state.adminAccounts.find((a) => a.id === 'ADM-3190');
      if (accDriver) {
        accDriver.status = 'Em análise';
        accDriver.motivoPendencia = `Novo CRLV (${placa}) aguardando conferência`;
        accDriver.docsLista = accDriver.docsLista || [];
        accDriver.docsLista.push({ id: `dv-${Date.now()}`, nome: `CRLV Placa ${placa}`, status: 'Aguardando revisão', validade: 'Exercício 2026', possuiArquivo: true, terceiro: titularTipo === 'Terceiro' });
      }
      pushAudit('Veículos', `Motorista ${state.driverProfile.nome} cadastrou veículo ${placa} (CRLV em análise)`, state.driverProfile.nome);
      saveState();
      render();
      showToast(`Veículo ${placa} cadastrado (${state.driverProfile.veiculos.length}/3). Aguardando validação do CRLV no Admin.`);
      return;
    }
    if (form.hasAttribute('data-submit-update-crlv')) {
      if (state.mobileOffline) {
        showToast('Sem conexão. Reconecte-se para atualizar o CRLV.');
        return;
      }
      const vid = form.dataset.submitUpdateCrlv;
      const v = (state.driverProfile.veiculos || []).find((x) => x.id === vid);
      const exercicio = (form.querySelector('input[name="exercicio"]')?.value || '2026').trim();
      if (v) {
        v.crlvExercicio = exercicio;
        v.crlvStatus = 'Em análise';
        pushAudit('Documentos', `CRLV ${exercicio} do veículo ${v.placa} reenviado para conferência`, state.driverProfile.nome);
      }
      state.modal = null;
      saveState();
      render();
      showToast(v ? `Novo CRLV de ${v.placa} enviado para conferência.` : 'CRLV enviado.');
      return;
    }
    if (form.hasAttribute('data-submit-driver-contact')) {
      if (state.mobileOffline) {
        showToast('Sem conexão. Reconecte-se para atualizar seus dados de contato.');
        return;
      }
      const dp = state.driverProfile;
      dp.telefone = form.querySelector('input[name="telefone"]').value.trim() || dp.telefone;
      dp.email = form.querySelector('input[name="email"]').value.trim() || dp.email;
      dp.cidadeBase = form.querySelector('input[name="cidadeBase"]').value.trim() || dp.cidadeBase;
      state.modal = null;
      saveState();
      render();
      showToast('Dados de contato atualizados.');
      return;
    }
    if (form.hasAttribute('data-confirm-close-freight')) {
      const f = state.freights.find((x) => x.id === form.dataset.confirmCloseFreight);
      if (!canEditFreight(f)) {
        state.modal = null;
        render();
        showToast('Permissão negada: apenas o publicador pode encerrar este anúncio.');
        return;
      }
      const motivo = form.querySelector('select[name="motivo"]').value;
      if (f) {
        f.status = 'Encerrada';
        f.motivoEncerramento = motivo;
        f.expiraEm = `Encerrada · ${motivo}`;
        if (motivo === 'Negociado') state.commercialMetrics.conclusoes += 1;
      }
      state.modal = null;
      saveState();
      render();
      showToast(`Frete ${f.id} encerrado (${motivo}).`);
      return;
    }
    if (form.hasAttribute('data-submit-link-freight')) {
      const c = state.conversations.find((x) => x.id === state.activeConvId);
      const fid = form.querySelector('select[name="freightId"]').value;
      const user = getActiveUser();
      if (c && canAccessConversation(c)) {
        c.freightId = fid;
        pushAudit('WhatsApp', `Associou conversa de ${c.motoristaNome} manualmente ao frete ${fid}`, `${user.nome} (${user.papel})`);
      }
      state.modal = null;
      saveState();
      render();
      showToast(`Conversa associada ao frete ${fid} (auditado).`);
      return;
    }
    if (form.hasAttribute('data-submit-report')) {
      if (state.env === 'mobile' && state.mobileOffline) {
        showToast('Sem conexão. Reconecte-se para enviar a denúncia.');
        return;
      }
      const tipo = form.dataset.submitReport;
      const motivo = form.querySelector('select[name="motivo"]').value;
      const proto = `DEN-2026-0${420 + state.moderationCases.length}`;
      state.moderationCases.unshift({
        id: `MOD-${420 + state.moderationCases.length}`,
        alvo: tipo === 'report-freight' ? `Publicação ${state.selectedFreightId}` : 'Motorista da conversa',
        denunciado: tipo === 'report-freight' ? 'Publicador do anúncio' : 'Motorista reportado',
        denuncianteProtegido: `${tipo === 'report-freight' ? 'Motorista' : 'Empresa'} (identidade protegida)`,
        tipo: tipo === 'report-freight' ? 'Publicação denunciada' : 'Denúncia empresarial',
        motivo,
        protocolo: proto,
        status: 'Em análise',
        data: `16/12/2026 ${nowTime()}`,
        evidencias: 'Evidência anexada',
        medida: null
      });
      pushAudit('Moderação', `Nova denúncia registrada sob protocolo ${proto} (sem bloqueio automático)`, tipo === 'report-freight' ? 'App Motorista' : 'Portal Web');
      state.modal = null;
      saveState();
      render();
      showToast(`Denúncia registrada sob protocolo ${proto} e enviada à fila do Admin.`);
      return;
    }
    if (form.hasAttribute('data-submit-support-ticket')) {
      if (state.env === 'mobile' && state.mobileOffline) {
        showToast('Sem conexão. Reconecte-se para abrir o chamado.');
        return;
      }
      const perfil = form.dataset.submitSupportTicket;
      const categoria = form.querySelector('select[name="categoria"]').value;
      const mensagem = form.querySelector('textarea[name="mensagem"]').value.trim();
      const id = `SUP-2026-0${120 + state.supportTickets.length}`;
      state.supportTickets.unshift({
        id,
        solicitante: perfil === 'Motorista' ? `${state.driverProfile.nome} (Motorista)` : `${(Data.companyProfiles[state.companyProfile] || Data.companyProfiles.embarcadora).fantasia} (Empresa)`,
        perfil,
        categoria,
        assunto: mensagem.slice(0, 52),
        status: 'Aberto',
        atendente: 'Não atribuído',
        atualizadoEm: `Hoje ${nowTime()}`,
        mensagens: [{ autor: perfil, tipo: 'user', texto: mensagem, hora: nowTime() }]
      });
      state.activeSupportId = id;
      pushAudit('Suporte', `Novo chamado ${id} aberto via ${perfil} (separado de negociações)`, perfil);
      state.modal = null;
      saveState();
      render();
      showToast(`Chamado ${id} enviado à Central de Suporte no Admin!`);
      return;
    }
    if (form.hasAttribute('data-reply-support')) {
      const tk = state.supportTickets.find((x) => x.id === form.dataset.replySupport);
      const texto = form.querySelector('input[name="texto"]').value.trim();
      if (tk && texto) {
        tk.mensagens.push({ autor: 'Thiago Nogueira (Suporte UBI)', tipo: 'agent', texto, hora: nowTime() });
        tk.status = 'Em atendimento';
        tk.atendente = 'Thiago Nogueira';
        tk.atualizadoEm = `Hoje ${nowTime()}`;
        saveState();
        render();
      }
      return;
    }
    if (form.hasAttribute('data-submit-forgot')) {
      state.modal = null;
      render();
      showToast('Se o e-mail informado estiver cadastrado, enviamos as instruções de recuperação.');
      return;
    }
  });

  // Fechamento por tecla Escape (popover, menu contextual, drawer e modais)
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (state.webCreatePopover || state.webOpenFreightMenu || state.webFreightDrawerId || state.modal) {
      state.webCreatePopover = null;
      state.webOpenFreightMenu = null;
      state.webFreightDrawerId = null;
      state.modal = null;
      render();
    }
  });

  render();
})();
