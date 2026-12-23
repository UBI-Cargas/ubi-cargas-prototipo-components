/* ==========================================================================
   UBI CARGAS — APLICATIVO EMPRESARIAL INDEPENDENTE (MOBILE v8)
   Mesma maturidade visual do Design System Mobile v7:
   - Fix definitivo da grade 2×2 de KPIs (sem empilhamento indevido em 360/390px)
   - Bottom sheet compacto de criação ("Novo frete" | "Criar a partir de modelo")
   - Formulário mobile enxuto com opção "Salvar também como modelo"
   - Gestão de anúncios (Ativos, Pausados, Rascunhos, Encerrados), Modelos e Indicadores
   - Central WhatsApp completa permanece EXCLUSIVA do Portal Web
   ========================================================================== */

window.UBI = window.UBI || {};

window.UBI.CompanyMobileView = (function () {
  const { Icons, Data } = window.UBI;

  const CITY_SUGGESTIONS = [
    'Sorriso/MT', 'Paranaguá/PR', 'Ribeirão Preto/SP', 'Guarujá/SP', 'Santos/SP',
    'Rio Verde/GO', 'São Paulo/SP', 'Criciúma/SC', 'Curitiba/PR', 'Maringá/PR',
    'Lucas do Rio Verde/MT', 'São José dos Campos/SP', 'Rondonópolis/MT', 'Chapecó/SC',
    'Itajaí/SC', 'Campinas/SP', 'Goiânia/GO', 'Uberlândia/MG', 'Londrina/PR'
  ];

  function estimateDistanceKm(orig, dest) {
    if (!orig || !dest) return null;
    const key = `${orig.toLowerCase()}->${dest.toLowerCase()}`;
    if (key.includes('sorriso') && key.includes('paranagu')) return 2145;
    if (key.includes('ribeir') && key.includes('guaru')) return 412;
    if (key.includes('rio verde') && key.includes('são paulo')) return 938;
    if (key.includes('crici') && key.includes('curitiba')) return 492;
    if (key.includes('lucas') && key.includes('são josé')) return 1980;
    if (key.includes('maring') && key.includes('santos')) return 735;
    return 860;
  }

  function getProfile(state) {
    return Data.companyProfiles[state.companyProfile] || Data.companyProfiles.embarcadora;
  }

  function getCurrentUser(state) {
    const profile = getProfile(state);
    const list = (state.companyUsers || []).filter((u) => u.empresaId === profile.empresaId);
    return list.find((u) => u.id === state.currentUserId)
      || list.find((u) => u.id === profile.defaultUserId)
      || list[0]
      || { id: 'u-eduarda', nome: profile.responsavel, papel: profile.papel, isAdmin: true, whatsappVinculado: profile.whatsappNumero };
  }

  function getCompanyFreights(state) {
    const profile = getProfile(state);
    return (state.freights || []).filter((f) => f.empresaId === profile.empresaId && !f.excluidoEm);
  }

  function fmtKgShort(kg) {
    const n = Number(kg) || 0;
    if (n >= 1000) {
      const t = n / 1000;
      return `${Number.isInteger(t) ? t : t.toFixed(1).replace('.', ',')} t`;
    }
    return `${n.toLocaleString('pt-BR')} kg`;
  }

  function renderStatusBar(dark = false) {
    return `
      <div class="m-light-status ${dark ? 'is-dark' : ''}">
        <span>09:42</span>
        <span>4G · 91%</span>
      </div>
    `;
  }

  function renderOfflineStrip(state) {
    if (!state.mobileOffline) return '';
    return `
      <div class="m-v13-offline-bar" role="status">
        <span>${Icons.alert(13)} Sem conexão · exibindo dados em cache</span>
        <button type="button" data-toggle-offline="1">Reconectar</button>
      </div>
    `;
  }

  function renderCmSkeleton(kind = 'list') {
    if (kind === 'dashboard') {
      return `
        <div class="m-cm-kpi-grid" style="flex-shrink:0">
          ${[1, 2, 3, 4].map(() => `
            <div class="m-v13-skel-card" style="padding:12px">
              <div class="m-v13-skel-bar" style="width:55%;height:10px"></div>
              <div class="m-v13-skel-bar" style="width:40%;height:20px"></div>
              <div class="m-v13-skel-bar" style="width:70%;height:10px"></div>
            </div>
          `).join('')}
        </div>
        <div class="m-v13-skel-card">
          <div class="m-v13-skel-bar" style="width:45%;height:16px"></div>
          <div class="m-v13-skel-bar" style="width:88%;height:12px"></div>
          <div class="m-v13-skel-bar" style="width:72%;height:12px"></div>
        </div>
      `;
    }
    return [1, 2, 3].map(() => `
      <div class="m-v13-skel-card">
        <div class="row-between">
          <div class="m-v13-skel-bar" style="width:36%;height:14px"></div>
          <div class="m-v13-skel-bar" style="width:28%;height:16px"></div>
        </div>
        <div class="m-v13-skel-bar" style="width:82%;height:12px"></div>
        <div class="m-v13-skel-bar" style="width:60%;height:11px"></div>
      </div>
    `).join('');
  }

  function renderCmError(title, desc) {
    return `
      <div class="m-v13-state-card">
        <span class="m-v13-state-ico is-err">${Icons.alert(22)}</span>
        <strong style="font-size:15px;color:#222b26">${title}</strong>
        <p class="text-xs text-secondary" style="margin:0;max-width:255px;line-height:1.45">${desc}</p>
        <button type="button" class="btn btn-primary btn-sm" style="margin-top:4px;min-height:42px;padding:0 18px" data-mobile-ui-state="normal">
          Tentar novamente
        </button>
      </div>
    `;
  }

  function renderTabBar(active) {
    const tabs = [
      { id: 'dashboard', label: 'Início', icon: Icons.dashboard(19) },
      { id: 'fretes', label: 'Fretes', icon: Icons.box(19) },
      { id: 'indicadores', label: 'Indicadores', icon: Icons.barChart(19) },
      { id: 'perfil', label: 'Empresa', icon: Icons.building(19) }
    ];
    return `
      <nav class="m-v7-tabbar" aria-label="Navegação do aplicativo empresarial">
        ${tabs.map((t) => `
          <button type="button" class="m-v7-tab ${active === t.id ? 'is-active' : ''}" data-cm-screen="${t.id}">
            <span class="m-v7-tab-icon">${t.icon}</span>
            <span>${t.label}</span>
          </button>
        `).join('')}
      </nav>
    `;
  }

  function renderCompanyFreightCard(f, state) {
    const user = getCurrentUser(state);
    const isOwner = f.responsavelId === user.id;
    const canDel = Boolean(user.isAdmin) || isOwner;
    const totalKg = Number(f.pesoKg) || 0;
    const negKg = (f.acordos || []).reduce((s, a) => s + (Number(a.pesoKg) || 0), 0);
    return `
      <article class="m-alt2-card" style="cursor:pointer" data-cm-open-freight="${f.id}">
        <div class="m-alt2-head">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <strong class="font-mono text-xs" style="color:#164b35">${f.id}</strong>
            <span class="badge ${f.status === 'Ativa' ? 'badge-success' : f.status === 'Pausada' ? 'badge-warning' : 'badge-neutral'}">${f.status}</span>
            <span class="ubi-owner-chip ${isOwner ? 'is-self' : ''}" style="font-size:10.5px;padding:1px 6px">${isOwner ? 'Você' : f.responsavelNome.split(' ')[0]}</span>
          </div>
          <strong class="m-alt2-price" style="font-size:17px">${f.valorLabel}</strong>
        </div>

        <div class="m-alt2-route-grid">
          <div class="m-v7-route">
            <div class="m-v7-stop"><span class="m-v7-pin"></span><span class="m-v7-city">${f.origemCidade}/${f.origemUf}</span></div>
            <div class="m-v7-stop is-dest"><span class="m-v7-pin is-dest"></span><span class="m-v7-city">${f.destinoCidade}/${f.destinoUf}</span></div>
          </div>
          <div class="m-alt2-ops">
            <span class="m-alt2-km">${f.distanciaKm.toLocaleString('pt-BR')} km</span>
            <span class="m-alt2-weight">${fmtKgShort(totalKg)}${negKg > 0 ? ` <span class="m-alt2-weight-sub">· ${fmtKgShort(negKg)} neg.</span>` : ''}</span>
          </div>
        </div>

        <div class="m-alt2-cargo">${f.titulo}</div>

        <div class="row-between text-xs text-muted">
          <span><strong style="color:#164b35">${f.contatosEfetivos} interessados</strong> · ${f.cliques} cliques</span>
          <span style="color:#164b35;font-weight:600">Abrir detalhes ›</span>
        </div>

        <div class="row-wrap" style="gap:6px;padding-top:8px;border-top:1px solid #eef2ec">
          ${isOwner ? `<button type="button" class="btn btn-outline btn-xs" style="flex:1" data-cm-edit-freight="${f.id}">${Icons.edit(12)} Editar</button>` : ''}
          <button type="button" class="btn btn-outline btn-xs" style="flex:1" data-cm-duplicate-freight="${f.id}">${Icons.copy(12)} Duplicar</button>
          ${isOwner ? `
            ${f.status === 'Ativa'
              ? `<button type="button" class="btn btn-outline btn-xs" style="flex:1" data-toggle-pause="${f.id}">Pausar</button>`
              : `<button type="button" class="btn btn-primary btn-xs" style="flex:1" data-toggle-pause="${f.id}">Ativar</button>`}
            ${(f.status === 'Ativa' || f.status === 'Pausada')
              ? `<button type="button" class="btn btn-outline btn-xs" data-cm-close-freight="${f.id}">Encerrar</button>`
              : ''}
          ` : ''}
          ${canDel ? `<button type="button" class="btn btn-danger-outline btn-xs" data-open-delete-freight="${f.id}" title="Excluir anúncio" aria-label="Excluir anúncio">${Icons.trash(12)}</button>` : ''}
        </div>
      </article>
    `;
  }

  // 1. LOGIN E CADASTRO EMPRESARIAL MOBILE
  function renderAuth(state) {
    const profile = getProfile(state);
    const mode = state.cmAuthTab || 'login';
    const step = state.cmRegStep || 1;
    const reg = state.webReg;

    return `
      ${renderStatusBar(true)}
      <div style="background:#164b35;padding:8px 14px 18px;position:relative;flex-shrink:0">
        <div class="row-between" style="min-height:36px">
          ${mode === 'cadastro' ? `
            <button type="button" class="btn btn-xs" style="background:rgba(255,255,255,0.16);color:#ffffff;border:1px solid rgba(255,255,255,0.3);min-height:34px" data-cm-reg-back="1">
              ${Icons.arrowLeft(15)} Voltar
            </button>
          ` : '<span style="width:68px"></span>'}
          ${Icons.brandLogo({ dark: true, height: 34 })}
          <span class="badge badge-accent" style="font-size:10px">Empresa</span>
        </div>
        <svg viewBox="0 0 390 20" style="position:absolute;left:0;right:0;bottom:-1px;width:100%;height:18px;display:block" preserveAspectRatio="none">
          <path d="M0 10 Q110 20 220 11 T390 13 L390 20 L0 20 Z" fill="#edf0eb"></path>
          <path d="M0 10 Q110 20 220 11 T390 13" fill="none" stroke="#f2bd38" stroke-width="2"></path>
        </svg>
      </div>

      <div class="scroll-y" style="flex:1;padding:12px 14px 20px">
        <div class="ubi-card stack-md" style="padding:16px">
          <div class="ubi-auth-tabs">
            <button type="button" class="ubi-auth-tab ${mode === 'login' ? 'is-active' : ''}" data-cm-auth-tab="login">Entrar</button>
            <button type="button" class="ubi-auth-tab ${mode === 'cadastro' ? 'is-active' : ''}" data-cm-auth-tab="cadastro">Criar conta PJ</button>
          </div>

          ${mode === 'login' ? `
            <div>
              <h1 style="font-size:18px;font-weight:700">UBI Cargas Empresas</h1>
              <p class="text-xs text-secondary" style="margin-top:3px">Publique fretes, use modelos e acompanhe resultados no celular.</p>
            </div>
            <form class="stack-sm" data-cm-login-form="1">
              <div class="field">
                <label class="field-label">E-mail corporativo</label>
                <input class="input m-touch-btn" type="email" value="${profile.email}" required />
              </div>
              <div class="field">
                <div class="row-between">
                  <label class="field-label">Senha</label>
                  <button type="button" class="btn btn-ghost btn-xs" style="color:#164b35;padding:0" data-open-cm-modal="forgot-password">Esqueci minha senha</button>
                </div>
                <input class="input m-touch-btn" type="password" value="Logistica2026" required />
              </div>
              <button type="submit" class="btn btn-primary m-touch-btn btn-block">Entrar</button>
              <button type="button" class="btn btn-outline m-touch-btn btn-block" data-cm-screen="dashboard">Entrar direto (${profile.fantasia})</button>
            </form>
          ` : `
            <div class="row-between">
              <span class="badge badge-brand">Etapa ${step} de 2</span>
              <span class="text-xs text-muted">Dados preservados ao voltar</span>
            </div>
            ${step === 1 ? `
              <div class="stack-sm">
                <div class="field">
                  <label class="field-label">Perfil empresarial *</label>
                  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px">
                    <button type="button" class="btn btn-xs ${reg.tipo === 'embarcadora' ? 'btn-primary' : 'btn-outline'}" data-web-reg-type="embarcadora">Embarcadora</button>
                    <button type="button" class="btn btn-xs ${reg.tipo === 'transportadora' ? 'btn-primary' : 'btn-outline'}" data-web-reg-type="transportadora">Transport.</button>
                    <button type="button" class="btn btn-xs ${reg.tipo === 'agenciador' ? 'btn-primary' : 'btn-outline'}" data-web-reg-type="agenciador">Agenc. PJ</button>
                  </div>
                </div>
                <div class="field">
                  <label class="field-label">CNPJ *</label>
                  <div style="display:flex;gap:6px">
                    <input class="input font-mono" value="${reg.cnpj}" data-web-reg-field="cnpj" />
                    <button type="button" class="btn btn-outline btn-xs" data-web-reg-cnpj-lookup="1">Consultar</button>
                  </div>
                </div>
                <div class="field"><label class="field-label">Razão Social *</label><input class="input" value="${reg.razaoSocial}" data-web-reg-field="razaoSocial" /></div>
                <button type="button" class="btn btn-primary m-touch-btn btn-block" data-cm-reg-step="2">Avançar →</button>
              </div>
            ` : `
              <form class="stack-sm" data-web-register-form="1">
                <div class="field"><label class="field-label">Responsável legal *</label><input class="input" value="${reg.respNome}" data-web-reg-field="respNome" required /></div>
                <div class="field"><label class="field-label">CPF do responsável *</label><input class="input font-mono" value="${reg.respCpf}" data-web-reg-field="respCpf" required /></div>
                <div class="field"><label class="field-label">E-mail corporativo *</label><input class="input" type="email" value="${reg.email}" data-web-reg-field="email" required /></div>
                <div class="field"><label class="field-label">Celular / WhatsApp *</label><input class="input font-mono" value="${reg.celular}" data-web-reg-field="celular" required /></div>
                <div class="field"><label class="field-label">Senha *</label><input class="input" type="password" value="Logistica2026" required /></div>
                <div style="display:flex;gap:8px">
                  <button type="button" class="btn btn-outline m-touch-btn" style="flex:1" data-cm-reg-step="1">← Voltar</button>
                  <button type="submit" class="btn btn-primary m-touch-btn" style="flex:2">Enviar p/ análise</button>
                </div>
              </form>
            `}
          `}
        </div>
      </div>
    `;
  }

  // 2. DASHBOARD EMPRESARIAL MOBILE (GRADE 2×2 CORRIGIDA + SHEET COMPACTO DE CRIAÇÃO)
  function renderDashboard(state) {
    const profile = getProfile(state);
    const user = getCurrentUser(state);
    const companyFreights = getCompanyFreights(state);
    const activeFreights = companyFreights.filter((f) => f.status === 'Ativa');
    const totalContacts = companyFreights.reduce((s, f) => s + f.contatosEfetivos, 0);
    const m = state.commercialMetrics;

    return `
      ${renderStatusBar(false)}
      <header class="m-v7-header" style="padding:8px 14px 10px">
        <div class="m-v7-topbar">
          <div style="display:flex;align-items:center;gap:9px;min-width:0">
            ${Icons.brandLogo({ dark: false, height: 34 })}
            <div style="border-left:1px solid #e2e8e0;padding-left:9px;min-width:0">
              <div class="fw-600" style="font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${profile.fantasia}</div>
              <div class="text-xs text-muted">${profile.shortLabel} · ★ ${profile.reputacaoMedia}</div>
            </div>
          </div>
          <button type="button" class="btn btn-primary btn-xs" style="min-height:36px;padding:0 11px" data-open-cm-modal="create-choice">${Icons.plus(14)} Criar</button>
        </div>
      </header>
      ${renderOfflineStrip(state)}

      <div class="scroll-y m-v7-feed is-alt2">
        ${(state.mobileUiState || 'normal') === 'loading' ? renderCmSkeleton('dashboard') : (state.mobileUiState || 'normal') === 'error' ? renderCmError('Não foi possível carregar o resumo', 'Verifique sua conexão e tente novamente.') : `
        <!-- Grade 2×2 real (corrigida contra media query global .grid-2) -->
        <div class="m-cm-kpi-grid" style="flex-shrink:0">
          <div class="ubi-card" style="padding:11px 12px;background:#164b35;color:#fff;border-color:#164b35">
            <div class="text-xs" style="opacity:0.85">Fretes ativos</div>
            <div style="font-size:21px;font-weight:700;margin-top:2px;font-variant-numeric:tabular-nums">${(state.mobileUiState === 'empty') ? 0 : activeFreights.length}</div>
            <div class="text-xs" style="color:#f2bd38">Publicados no app</div>
          </div>
          <div class="ubi-card" style="padding:11px 12px">
            <div class="text-xs text-muted">Conversas WPP</div>
            <div style="font-size:21px;font-weight:700;color:#222b26;margin-top:2px;font-variant-numeric:tabular-nums">${(state.mobileUiState === 'empty') ? 0 : totalContacts}</div>
            <div class="text-xs text-secondary">Últimos 30 dias</div>
          </div>
          <div class="ubi-card" style="padding:11px 12px">
            <div class="text-xs text-muted">Acordos</div>
            <div style="font-size:20px;font-weight:700;color:#164b35;margin-top:2px;font-variant-numeric:tabular-nums">${(state.mobileUiState === 'empty') ? 0 : m.acordos}</div>
            <div class="text-xs text-secondary">${(state.mobileUiState === 'empty') ? '0 parciais' : `${m.acordosParciais} parciais`}</div>
          </div>
          <div class="ubi-card" style="padding:11px 12px">
            <div class="text-xs text-muted">Motoristas online</div>
            <div style="font-size:20px;font-weight:700;color:#222b26;margin-top:2px;font-variant-numeric:tabular-nums">1.420</div>
            <div class="text-xs text-secondary">Ativos na rede</div>
          </div>
        </div>

        <div class="m-v7-meta-bar" style="padding-top:2px">
          <span class="m-v7-count" style="font-weight:600;color:#222b26">Anúncios ativos recentes</span>
          <button type="button" class="m-v7-sort-btn" data-cm-screen="fretes">Ver todos →</button>
        </div>

        ${(state.mobileUiState === 'empty' || activeFreights.length === 0) ? `
          <div class="m-v13-state-card">
            <span class="m-v13-state-ico">${Icons.box(22)}</span>
            <strong style="font-size:14.5px;color:#222b26">Nenhum frete ativo</strong>
            <p class="text-xs text-secondary" style="margin:0;max-width:240px;line-height:1.45">Publique um novo frete ou utilize um modelo compartilhado da empresa.</p>
            <button type="button" class="btn btn-primary btn-sm" style="margin-top:4px;min-height:42px" ${state.mobileOffline ? 'disabled' : ''} data-open-cm-modal="create-choice">${state.mobileOffline ? 'Sem conexão' : 'Criar anúncio'}</button>
          </div>
        ` : activeFreights.slice(0, 3).map((f) => renderCompanyFreightCard(f, state)).join('')}

        <div class="m-v7-notice is-info" style="flex-shrink:0">
          <span>Seu WhatsApp individual e IA estão disponíveis no Portal Web.</span>
          <button type="button" class="m-v7-notice-link" data-go-env="web" data-go-web-screen="whatsapp">Abrir Web</button>
        </div>
        `}
      </div>

      ${renderTabBar('dashboard')}
    `;
  }

  // 3. GESTÃO DE ANÚNCIOS + MODELOS MOBILE
  function renderFretes(state) {
    const tab = state.cmFreteTab || 'Ativa';
    const companyFreights = getCompanyFreights(state);
    const list = companyFreights.filter((f) => f.status === tab);

    return `
      ${renderStatusBar(false)}
      <header class="m-v7-header" style="padding:8px 14px 10px">
        <div class="m-v7-topbar">
          <h1 style="font-size:19px;font-weight:700;color:#222b26">Meus Fretes</h1>
          <button type="button" class="btn btn-primary btn-xs" style="min-height:36px;padding:0 11px" data-open-cm-modal="create-choice">${Icons.plus(14)} Criar</button>
        </div>
        <div class="m-v7-qstrip">
          ${[
            ['Ativa', 'Ativos'],
            ['Pausada', 'Pausados'],
            ['Rascunho', 'Rascunhos'],
            ['Encerrada', 'Encerrados'],
            ['Modelos', 'Modelos']
          ].map(([id, label]) => `
            <button type="button" class="m-v7-qchip ${tab === id ? 'is-active' : ''}" data-cm-frete-tab="${id}">
              ${label} (${id === 'Modelos' ? (state.freightTemplates || []).length : companyFreights.filter((f) => f.status === id).length})
            </button>
          `).join('')}
        </div>
      </header>
      ${renderOfflineStrip(state)}

      <div class="scroll-y m-v7-feed is-alt2">
        ${(state.mobileUiState || 'normal') === 'loading' ? renderCmSkeleton('list') : (state.mobileUiState || 'normal') === 'error' ? renderCmError('Falha ao carregar anúncios', 'Não foi possível consultar os fretes da empresa.') : (state.mobileUiState === 'empty') ? `
          <div class="m-v13-state-card">
            <span class="m-v13-state-ico">${Icons.box(22)}</span>
            <strong style="font-size:14.5px;color:#222b26">Nenhum anúncio encontrado</strong>
            <p class="text-xs text-secondary" style="margin:0;max-width:240px;line-height:1.45">Publique um novo frete ou crie a partir de um modelo compartilhado.</p>
            <button type="button" class="btn btn-primary btn-sm" style="margin-top:4px;min-height:42px" ${state.mobileOffline ? 'disabled' : ''} data-open-cm-modal="create-choice">${state.mobileOffline ? 'Sem conexão' : 'Criar anúncio'}</button>
          </div>
        ` : tab === 'Modelos' ? (
          (state.freightTemplates || []).length ? (state.freightTemplates || []).map((t) => `
            <div class="m-alt2-card" style="cursor:default">
              <div class="row-between">
                <strong class="text-sm" style="color:#222b26">${t.nome}</strong>
                <span class="text-xs text-muted">${t.atualizadoEm}</span>
              </div>
              <div class="text-xs text-secondary">${t.origemCidade}/${t.origemUf} → ${t.destinoCidade}/${t.destinoUf} · ${fmtKgShort(t.pesoKg)} · <strong style="color:#164b35">R$ ${Number(t.valorTotal).toLocaleString('pt-BR')}</strong></div>
              <button type="button" class="btn btn-primary btn-xs m-touch-btn btn-block" data-cm-apply-template="${t.id}">Usar modelo para publicar</button>
            </div>
          `).join('') : `
            <div class="m-v13-state-card">
              <span class="m-v13-state-ico">${Icons.bookmark(22)}</span>
              <strong style="font-size:14.5px;color:#222b26">Nenhum modelo salvo ainda</strong>
              <button type="button" class="btn btn-primary m-touch-btn" data-cm-new-freight="1">Novo frete</button>
            </div>
          `
        ) : list.length ? list.map((f) => renderCompanyFreightCard(f, state)).join('') : `
          <div class="m-v13-state-card">
            <span class="m-v13-state-ico">${Icons.box(22)}</span>
            <strong style="font-size:14.5px;color:#222b26">Nenhum anúncio em "${tab}"</strong>
            <button type="button" class="btn btn-primary m-touch-btn" ${state.mobileOffline ? 'disabled' : ''} data-open-cm-modal="create-choice">Criar anúncio</button>
          </div>
        `}
      </div>
      ${renderTabBar('fretes')}
    `;
  }

  // 3B. DETALHAMENTO COMPLETO DA CARGA PUBLICADA NO APP EMPRESARIAL
  function renderFreteDetalhe(state) {
    const profile = getProfile(state);
    const user = getCurrentUser(state);
    const companyFreights = getCompanyFreights(state);
    const f = companyFreights.find((x) => x.id === state.cmSelectedFreightId) || companyFreights[0];
    if (!f) {
      return `
        ${renderStatusBar(true)}
        <header class="m-v11-det-header">
          <div class="m-v11-det-hleft">
            <button type="button" class="m-v11-det-hbtn" data-cm-screen="fretes" aria-label="Voltar">${Icons.arrowLeft(18)}</button>
            <div class="m-v11-det-htitle">Detalhes da carga</div>
          </div>
        </header>
        <div class="scroll-y m-v7-feed is-alt2">
          <div class="m-v13-state-card">
            <span class="m-v13-state-ico">${Icons.box(22)}</span>
            <strong style="font-size:15px;color:#222b26">Carga não encontrada</strong>
            <button type="button" class="btn btn-primary btn-sm" data-cm-screen="fretes">Voltar para Meus Fretes</button>
          </div>
        </div>
        ${renderTabBar('fretes')}
      `;
    }

    const isOwner = f.responsavelId === user.id;
    const canDel = Boolean(user.isAdmin) || isOwner;
    const tab = state.cmDetailTab || 'visao-geral';
    const totalKg = Number(f.pesoKg) || 0;
    const negKg = (f.acordos || []).reduce((s, a) => s + (Number(a.pesoKg) || 0), 0);
    const dispKg = Math.max(0, Number(f.pesoDisponivelKg ?? (totalKg - negKg)));
    const extras = [f.rastreador ? 'Rastreador' : '', f.lona ? 'Lona' : '', f.refrigeracao ? 'Refrigeração' : ''].filter(Boolean);
    const relatedConvs = (state.conversations || []).filter((c) => c.freightId === f.id && c.empresaId === profile.empresaId);
    const myConvs = relatedConvs.filter((c) => c.ownerUserId === user.id);

    return `
      <div class="m-v11-det-shell">
        ${renderStatusBar(true)}
        <header class="m-v11-det-header">
          <div class="m-v11-det-hleft">
            <button type="button" class="m-v11-det-hbtn" data-cm-screen="fretes" aria-label="Voltar para Meus Fretes">
              ${Icons.arrowLeft(18)}
            </button>
            <div style="min-width:0">
              <div class="m-v11-det-htitle">${f.id} · ${f.status}</div>
              <div class="m-v11-det-hsub">${isOwner ? 'Publicado por você' : `Responsável: ${f.responsavelNome}`}</div>
            </div>
          </div>
          <div class="m-v11-det-hactions">
            ${isOwner ? `
              <button type="button" class="m-v11-det-hbtn" data-cm-edit-freight="${f.id}" title="Editar carga" aria-label="Editar carga">
                ${Icons.edit(17)}
              </button>
            ` : ''}
            <button type="button" class="m-v11-det-hbtn" data-cm-duplicate-freight="${f.id}" title="Duplicar carga" aria-label="Duplicar carga">
              ${Icons.copy(17)}
            </button>
          </div>
        </header>

        ${renderOfflineStrip(state)}

        <div style="background:#ffffff;border-bottom:1px solid #e3e8e0;padding:8px 14px;display:flex;gap:6px;flex-shrink:0">
          <button type="button" class="btn btn-xs ${tab === 'visao-geral' ? 'btn-primary' : 'btn-outline'}" style="flex:1" data-cm-detail-tab="visao-geral">Visão geral</button>
          <button type="button" class="btn btn-xs ${tab === 'interessados' ? 'btn-primary' : 'btn-outline'}" style="flex:1" data-cm-detail-tab="interessados">Interessados (${f.contatosEfetivos})</button>
        </div>

        <div class="m-v11-det-scroll">
          ${tab === 'visao-geral' ? `
            <!-- 1. Rota e programação -->
            <section class="m-v11-card">
              <div class="m-v11-card-title">
                <span class="m-v11-card-title-l">${Icons.mapPin(15)} Rota e programação</span>
                <span class="text-xs text-muted font-mono">${f.distanciaKm.toLocaleString('pt-BR')} km</span>
              </div>
              <div class="m-v7-route" style="gap:10px">
                <div class="m-v7-stop">
                  <span class="m-v7-pin"></span>
                  <div>
                    <div class="m-v7-city">${f.origemCidade}/${f.origemUf}</div>
                    <div class="text-xs text-muted">${f.origemLocal || `${f.origemCidade}/${f.origemUf}`}${f.origemCep ? ` · CEP ${f.origemCep}` : ''}</div>
                    ${f.coletaData ? `<div class="text-xs text-secondary" style="margin-top:2px">Coleta: <strong>${f.coletaData}</strong></div>` : ''}
                  </div>
                </div>
                <div class="m-v7-stop is-dest">
                  <span class="m-v7-pin is-dest"></span>
                  <div>
                    <div class="m-v7-city">${f.destinoCidade}/${f.destinoUf}</div>
                    <div class="text-xs text-muted">${f.destinoLocal || `${f.destinoCidade}/${f.destinoUf}`}</div>
                    ${f.entregaData ? `<div class="text-xs text-secondary" style="margin-top:2px">Entrega prevista: <strong>${f.entregaData}</strong></div>` : ''}
                  </div>
                </div>
              </div>
              ${f.origemCoords ? `<div class="m-v11-recessed text-xs text-secondary font-mono">Coordenadas: ${f.origemCoords}</div>` : ''}
            </section>

            <!-- 2. Carga, valor e controle interno de peso -->
            <section class="m-v11-card">
              <div class="m-v11-card-title">
                <span class="m-v11-card-title-l">${Icons.box(15)} Carga e valores</span>
                <strong class="m-v13-nowrap-money" style="font-size:17px;color:#164b35">${f.valorLabel}</strong>
              </div>
              <div style="font-size:14.5px;font-weight:600;color:#222b26">${f.titulo}</div>
              <p class="text-xs text-secondary" style="margin:0;line-height:1.5">${f.descricao}</p>

              <div class="m-v11-recessed" style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
                <div>
                  <div class="text-xs text-muted">Peso anunciado</div>
                  <div class="fw-700" style="font-size:15px;color:#164b35">${fmtKgShort(totalKg)}</div>
                </div>
                <div>
                  <div class="text-xs text-muted">Saldo interno</div>
                  <div class="fw-700" style="font-size:15px;color:#222b26">${fmtKgShort(dispKg)}</div>
                  ${negKg > 0 ? `<div class="text-xs text-muted">${fmtKgShort(negKg)} negociado(s)</div>` : ''}
                </div>
              </div>

              <div class="stack-xs text-xs text-secondary">
                <div class="row-between"><span>Pagamento</span><strong style="color:#222b26;text-align:right">${f.pagamentoCondicao || 'Pagamento direto'}</strong></div>
                <div class="row-between"><span>Negociação parcial</span><strong style="color:#222b26">${f.aceitaParcial ? 'Aceita parcial' : 'Carga inteira'}</strong></div>
                ${f.anttPiso ? `<div class="row-between"><span>Ref. piso ANTT (${f.anttEixos || '—'} eixos)</span><strong class="m-v13-nowrap-money" style="color:#164b35">R$ ${Number(f.anttPiso).toLocaleString('pt-BR')}</strong></div>` : ''}
              </div>
            </section>

            <!-- 3. Veículos, carrocerias e equipamentos -->
            <section class="m-v11-card">
              <div class="m-v11-card-title">
                <span class="m-v11-card-title-l">${Icons.truck(15)} Veículos e carrocerias</span>
              </div>
              <div class="stack-xs text-xs">
                <div><span class="text-muted">Veículos:</span> <strong style="color:#222b26">${(f.veiculos || []).length ? f.veiculos.join(', ') : 'Qualquer veículo'}</strong></div>
                <div><span class="text-muted">Carrocerias:</span> <strong style="color:#222b26">${(f.carrocerias || []).length ? f.carrocerias.join(', ') : 'Qualquer carroceria'}</strong></div>
                <div><span class="text-muted">Equipamentos:</span> <strong style="color:#222b26">${extras.length ? extras.join(' · ') : 'Sem exigência adicional'}</strong></div>
              </div>
            </section>

            <!-- 4. Responsabilidade e métricas -->
            <section class="m-v11-card">
              <div class="m-v11-card-title">
                <span class="m-v11-card-title-l">${Icons.user(15)} Publicação e alcance</span>
                <span class="text-xs text-muted">${f.expiraEm}</span>
              </div>
              <div class="stack-xs text-xs text-secondary">
                <div class="row-between"><span>Publicador</span><strong style="color:#222b26">${f.responsavelNome}</strong></div>
                <div class="row-between"><span>WhatsApp da carga</span><strong class="font-mono" style="color:#164b35">${f.responsavelWhatsApp}</strong></div>
                ${f.donoCarga ? `<div class="row-between"><span>Dono da carga</span><strong style="color:#7c5400">${f.donoCarga}</strong></div>` : ''}
                <div class="row-between"><span>Desempenho</span><strong style="color:#222b26">${f.cliques} cliques · ${f.contatosEfetivos} interessados</strong></div>
              </div>
            </section>

            <!-- 5. Ações da carga -->
            <section class="m-v11-card" style="gap:8px">
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                ${isOwner ? `<button type="button" class="btn btn-primary btn-sm" style="flex:1" data-cm-edit-freight="${f.id}">${Icons.edit(14)} Editar carga</button>` : ''}
                <button type="button" class="btn btn-outline btn-sm" style="flex:1" data-cm-duplicate-freight="${f.id}">${Icons.copy(14)} Duplicar</button>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                ${isOwner ? `
                  <button type="button" class="btn btn-outline btn-sm" style="flex:1" ${state.mobileOffline ? 'disabled' : ''} data-toggle-pause="${f.id}">
                    ${f.status === 'Ativa' ? 'Pausar anúncio' : 'Reativar anúncio'}
                  </button>
                  ${(f.status === 'Ativa' || f.status === 'Pausada') ? `
                    <button type="button" class="btn btn-outline btn-sm" style="flex:1" ${state.mobileOffline ? 'disabled' : ''} data-cm-close-freight="${f.id}">Encerrar</button>
                  ` : ''}
                ` : ''}
                ${canDel ? `
                  <button type="button" class="btn btn-danger-outline btn-sm" style="flex:1" ${state.mobileOffline ? 'disabled' : ''} data-open-delete-freight="${f.id}">
                    ${Icons.trash(14)} Excluir anúncio
                  </button>
                ` : ''}
              </div>
            </section>
          ` : `
            <!-- Aba Interessados & Acordos -->
            ${(f.acordos || []).length ? `
              <section class="m-v11-card">
                <div class="m-v11-card-title">
                  <span class="m-v11-card-title-l">${Icons.checkCircle(15)} Acordos registrados (${f.acordos.length})</span>
                </div>
                ${f.acordos.map((a) => `
                  <div class="m-v11-recessed stack-xs text-xs">
                    <div class="row-between"><strong style="color:#222b26">${a.motorista}</strong><span class="badge badge-success" style="font-size:10.5px">${a.resultado}</span></div>
                    <div class="text-secondary">${fmtKgShort(a.pesoKg)} · ${a.tipo} · ${a.data}</div>
                  </div>
                `).join('')}
              </section>
            ` : ''}

            <section class="m-v11-card">
              <div class="m-v11-card-title">
                <span class="m-v11-card-title-l">${Icons.whatsapp(15)} Interessados no WhatsApp</span>
              </div>
              ${isOwner ? (
                myConvs.length ? `
                  ${myConvs.map((c) => `
                    <div class="m-v11-recessed stack-xs text-xs">
                      <div class="row-between"><strong style="color:#222b26">${c.motoristaNome}</strong><span style="color:#8c5c00;font-weight:600">★ ${c.reputacao || '4.8'}</span></div>
                      <div class="text-muted">${c.veiculo}</div>
                      <div class="text-secondary">"${c.preview}"</div>
                    </div>
                  `).join('')}
                  <button type="button" class="btn btn-whatsapp btn-sm btn-block" data-go-env="web" data-go-web-screen="whatsapp">
                    ${Icons.whatsapp(14)} Atender na Central WhatsApp (Web)
                  </button>
                ` : `<div class="text-xs text-muted">Nenhum motorista iniciou conversa ainda neste anúncio.</div>`
              ) : `
                <div class="text-xs text-secondary" style="line-height:1.5">
                  Este anúncio foi publicado por <strong>${f.responsavelNome}</strong>. As conversas de WhatsApp são individuais e visíveis apenas ao responsável pela publicação.
                </div>
              `}
            </section>
          `}
        </div>
        ${renderTabBar('fretes')}
      </div>
    `;
  }

  // 4. PUBLICAR / EDITAR FRETE MOBILE — PARIDADE COMPLETA COM O PORTAL WEB
  function renderPublicar(state) {
    const profile = getProfile(state);
    const user = getCurrentUser(state);
    const form = state.pubForm;
    const isEditing = Boolean(form.editingId);
    const Vectors = window.UBI.VehicleVectors;
    const vTab = state.pubVeicTab || 'Pesados';
    const cTab = state.pubCarrTab || 'Abertas';
    const vList = Data.taxonomy.veiculos[vTab] || [];
    const cList = Data.taxonomy.carrocerias[cTab] || [];
    const selV = form.veiculos || [];
    const selC = form.carrocerias || [];
    const allVTabSelected = vList.length > 0 && vList.every((v) => selV.includes(v));
    const allCTabSelected = cList.length > 0 && cList.every((c) => selC.includes(c));

    const origFull = form.origemCidade ? `${form.origemCidade}${form.origemUf ? '/' + form.origemUf : ''}` : '';
    const destFull = form.destinoCidade ? `${form.destinoCidade}${form.destinoUf ? '/' + form.destinoUf : ''}` : '';
    const distKm = estimateDistanceKm(origFull, destFull);
    const valorNum = Number(String(form.valor || '').replace(/[^\d]/g, ''));
    const pesoNum = Number(form.pesoKg || 0);
    const hasRouteAndRef = Boolean(form.origemCidade && form.destinoCidade && form.anttEixos);
    const pisoCalculado = hasRouteAndRef
      ? Math.round((distKm || 600) * (Number(form.anttEixos) >= 9 ? 11.4 : Number(form.anttEixos) >= 7 ? 6.8 : Number(form.anttEixos) >= 5 ? 5.2 : 3.4))
      : null;
    const abaixoPiso = pisoCalculado && valorNum > 0 && valorNum < pisoCalculado;
    const saveAsModel = Boolean(form.saveAsModel);

    return `
      ${renderStatusBar(false)}
      <header class="m-v7-page-head">
        <button type="button" class="m-v7-nav-btn" data-cm-screen="fretes" aria-label="Voltar">${Icons.arrowLeft(19)}</button>
        <span class="m-v7-nav-title">${isEditing ? `Editar ${form.editingId}` : 'Publicar frete'}</span>
        ${!isEditing ? `<button type="button" class="m-v7-text-action" data-open-cm-modal="cm-template-picker">Modelos</button>` : '<span style="width:48px"></span>'}
      </header>
      ${renderOfflineStrip(state)}

      <datalist id="cm-cities-list">
        ${CITY_SUGGESTIONS.map((c) => `<option value="${c}"></option>`).join('')}
      </datalist>

      <form class="scroll-y m-v7-feed is-alt2" style="padding:12px 14px 28px;gap:12px" data-cm-pub-form="1">
        <div class="m-v7-notice is-info" style="flex-shrink:0">
          <span>Responsável: <strong>${user.nome}</strong> · ${user.whatsappVinculado || profile.whatsappNumero}</span>
        </div>

        ${form.sourceTemplateName ? `
          <div class="m-v7-notice is-info" style="flex-shrink:0">
            <span>Modelo: <strong>${form.sourceTemplateName}</strong> (revise antes de publicar)</span>
          </div>
        ` : ''}

        ${profile.id === 'agenciador' ? `
          <section class="m-v10-pub-section" style="background:#fdf9ec;border-color:#e8d69c">
            <div class="row-between">
              <div class="m-v10-pub-sec-title" style="color:#7c5400">Empresa representada</div>
              <span class="badge badge-accent" style="font-size:10.5px">Agenciador PJ</span>
            </div>
            <div class="field">
              <label class="field-label">Dono da carga <span class="field-req">*</span></label>
              <select class="select m-touch-btn" data-pub-field="donoCarga" required>
                ${(profile.empresasRepresentadas || []).map((r) => `<option value="${r.razao}" ${form.donoCarga === r.razao ? 'selected' : ''}>${r.razao} · ${r.cidadeUf}</option>`).join('')}
              </select>
            </div>
          </section>
        ` : ''}

        <!-- Seção 1: Rota e programação (paridade total com Web) -->
        <section class="m-v10-pub-section">
          <div class="row-between" style="gap:6px;flex-wrap:wrap">
            <div class="m-v10-pub-sec-title"><span class="ubi-pub-step-badge">1</span> Rota e programação</div>
            ${distKm ? `<span class="text-xs font-mono" style="color:#164b35;font-weight:600">${distKm.toLocaleString('pt-BR')} km</span>` : ''}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;background:#f0f3ee;padding:3px;border-radius:7px">
            <button type="button" class="btn btn-xs ${form.localizacaoTipo !== 'rural' ? 'btn-primary' : 'btn-ghost'}" data-pub-loc-type="cep">Endereço / CEP</button>
            <button type="button" class="btn btn-xs ${form.localizacaoTipo === 'rural' ? 'btn-primary' : 'btn-ghost'}" data-pub-loc-type="rural">Área rural / Coords</button>
          </div>
          <div class="field">
            <label class="field-label">Origem (Cidade/UF) <span class="field-req">*</span></label>
            <input class="input m-touch-btn" list="cm-cities-list" value="${origFull}" placeholder="Ex.: Sorriso/MT" data-pub-field="origemCityUf" required />
          </div>
          <div class="field">
            <label class="field-label">Destino (Cidade/UF) <span class="field-req">*</span></label>
            <input class="input m-touch-btn" list="cm-cities-list" value="${destFull}" placeholder="Ex.: Paranaguá/PR" data-pub-field="destinoCityUf" required />
          </div>

          ${form.localizacaoTipo === 'rural' ? `
            <div class="field">
              <label class="field-label">Coordenadas da coleta (Lat, Long) <span class="field-req">*</span></label>
              <div style="display:flex;gap:6px">
                <input class="input m-touch-btn font-mono" value="${form.origemCoords || ''}" data-pub-field="origemCoords" placeholder="-12.5425, -55.7211" required />
                <button type="button" class="btn btn-outline btn-xs" data-toast="Ponto rural marcado (-12.5425, -55.7211).">${Icons.mapPin(13)}</button>
              </div>
            </div>
          ` : `
            <div class="field">
              <label class="field-label">CEP de origem (opcional)</label>
              <div style="display:flex;gap:6px">
                <input class="input m-touch-btn font-mono" value="${form.origemCep || ''}" data-pub-field="origemCep" placeholder="00000-000" />
                <button type="button" class="btn btn-outline btn-xs" data-sim-viacep="origem">Buscar</button>
              </div>
            </div>
            <div class="field">
              <label class="field-label">Referência do local (opcional)</label>
              <input class="input m-touch-btn" value="${form.origemLocal || ''}" data-pub-field="origemLocal" placeholder="Ex.: Terminal, fazenda ou rodovia" />
            </div>
          `}

          <div class="m-cm-2col">
            <div class="field"><label class="field-label">Data de coleta</label><input class="input m-touch-btn font-mono" value="${form.coletaData || ''}" data-pub-field="coletaData" placeholder="DD/MM/AAAA" /></div>
            <div class="field"><label class="field-label">Previsão entrega</label><input class="input m-touch-btn font-mono" value="${form.entregaData || ''}" data-pub-field="entregaData" placeholder="DD/MM/AAAA" /></div>
          </div>
        </section>

        <!-- Seção 2: Informações da carga -->
        <section class="m-v10-pub-section">
          <div class="m-v10-pub-sec-title"><span class="ubi-pub-step-badge">2</span> Informações da carga</div>
          <div class="field">
            <label class="field-label">Título da carga <span class="field-req">*</span></label>
            <input class="input m-touch-btn" value="${form.titulo || ''}" placeholder="Ex.: Soja em grãos — Safra 2026" data-pub-field="titulo" required />
          </div>
          <div class="field">
            <label class="field-label">Peso da carga (kg) <span class="field-req">*</span></label>
            <input class="input m-touch-btn font-mono" type="number" min="1" value="${form.pesoKg || ''}" placeholder="37000" data-pub-field="pesoKg" required />
            ${pesoNum > 0 ? `<span class="field-helper">Exibido ao motorista como ${fmtKgShort(pesoNum)}</span>` : ''}
          </div>
          <div class="field">
            <label class="field-label">Descrição e orientações de carregamento</label>
            <textarea class="textarea" rows="3" data-pub-field="descricao" placeholder="Horário de balança, agendamento de descarga, observações...">${form.descricao || ''}</textarea>
          </div>
          <label class="checkbox-row text-sm" style="cursor:pointer">
            <input type="checkbox" ${form.aceitaParcial ? 'checked' : ''} data-pub-check="aceitaParcial" />
            <span>Aceita negociação parcial</span>
          </label>
        </section>

        <!-- Seção 3: Valor, pagamento e piso ANTT -->
        <section class="m-v10-pub-section">
          <div class="m-v10-pub-sec-title"><span class="ubi-pub-step-badge">3</span> Valor e pagamento</div>
          <div class="m-cm-2col">
            <div class="field"><label class="field-label">Valor anunciado (R$) <span class="field-req">*</span></label><input class="input m-touch-btn font-mono" type="number" min="1" value="${form.valor || ''}" placeholder="15800" data-pub-field="valor" required /></div>
            <div class="field"><label class="field-label">Adiantamento (%)</label><input class="input m-touch-btn font-mono" type="number" min="0" max="100" value="${form.adiantamentoPct ?? ''}" placeholder="70" data-pub-field="adiantamentoPct" /></div>
          </div>
          <div class="field">
            <label class="field-label">Condição complementar de pagamento</label>
            <input class="input m-touch-btn" value="${form.pagamentoCondicao || ''}" data-pub-field="pagamentoCondicao" placeholder="Ex.: Saldo na descarga via PIX ou carta-frete" />
          </div>

          <div class="m-v11-recessed stack-xs" style="${abaixoPiso ? 'background:#f8f0d9;border-color:#e4cd88' : ''}">
            <div class="row-between">
              <span class="text-xs fw-600" style="color:#164b35;display:inline-flex;align-items:center;gap:4px">${Icons.shield(13)} Referência piso ANTT</span>
              ${pisoCalculado ? `<strong class="m-v13-nowrap-money" style="font-size:13.5px;color:${abaixoPiso ? '#8a5e00' : '#164b35'}">R$ ${pisoCalculado.toLocaleString('pt-BR')}</strong>` : ''}
            </div>
            <div class="m-cm-2col">
              <select class="select" style="min-height:36px;font-size:12px" data-pub-field="anttEixos" aria-label="Eixos ANTT">
                <option value="" ${!form.anttEixos ? 'selected' : ''}>Eixos (opcional)</option>
                <option value="2" ${String(form.anttEixos) === '2' ? 'selected' : ''}>2 eixos</option>
                <option value="3" ${String(form.anttEixos) === '3' ? 'selected' : ''}>3 eixos</option>
                <option value="5" ${String(form.anttEixos) === '5' ? 'selected' : ''}>5 eixos</option>
                <option value="6" ${String(form.anttEixos) === '6' ? 'selected' : ''}>6 eixos</option>
                <option value="7" ${String(form.anttEixos) === '7' ? 'selected' : ''}>7 eixos</option>
                <option value="9" ${String(form.anttEixos) === '9' ? 'selected' : ''}>9 eixos</option>
              </select>
              <select class="select" style="min-height:36px;font-size:12px" data-pub-field="anttCategoria" aria-label="Categoria ANTT">
                ${Data.taxonomy.anttCategorias.map((c) => `<option value="${c}" ${form.anttCategoria === c ? 'selected' : ''}>${c}</option>`).join('')}
              </select>
            </div>
            <div class="text-xs ${abaixoPiso ? '' : 'text-muted'}" style="${abaixoPiso ? 'color:#8a5e00;font-weight:500' : ''}">
              ${pisoCalculado ? (abaixoPiso ? 'Valor abaixo da referência estimada (informativo).' : 'Estimativa de referência conforme rota e eixos.') : 'Informe rota e eixos para consultar referência.'}
            </div>
          </div>
        </section>

        <!-- Seção 4: Veículos (15), carrocerias (18) e equipamentos (opcional) -->
        <section class="m-v10-pub-section">
          <div class="m-v10-pub-sec-title"><span class="ubi-pub-step-badge">4</span> Veículos, carrocerias e equipamentos</div>
          <div class="text-xs text-muted">Opcional — seleções múltiplas ficam preservadas entre categorias.</div>

          <!-- 4A. 15 Veículos -->
          <div class="stack-xs">
            <div class="row-between">
              <span class="text-xs fw-600" style="color:#222b26">Veículos (${selV.length} sel.)</span>
              <button type="button" class="m-v7-text-action" style="font-size:11.5px" data-pub-toggle-cat="veiculos" data-pub-cat="${vTab}">
                ${allVTabSelected ? `Desmarcar ${vTab}` : `Todos ${vTab}`}
              </button>
            </div>
            <div class="m-v7-qstrip" style="padding:0;gap:5px">
              ${Object.entries(Data.taxonomy.veiculos).map(([cat, arr]) => {
                const catSel = arr.filter((x) => selV.includes(x)).length;
                return `<button type="button" class="m-v7-qchip ${vTab === cat ? 'is-active' : ''}" data-pub-vtab="${cat}">${cat}${catSel ? ` (${catSel})` : ''}</button>`;
              }).join('')}
            </div>
            <div class="m-cm-vsel-grid">
              ${vList.map((v) => {
                const active = selV.includes(v);
                const meta = (Data.taxonomy.veiculosMeta || {})[v] || {};
                return `
                  <button type="button" class="ubi-vsel-card ${active ? 'is-selected' : ''}" style="padding:8px 6px" data-pub-toggle-arr="veiculos" data-pub-val="${v}" aria-pressed="${active}">
                    <span class="ubi-vsel-check">${active ? Icons.check(10) : ''}</span>
                    <div class="ubi-vsel-svg">${Vectors ? Vectors.vehicle(v, 62, 27) : Icons.truck(18)}</div>
                    <div class="ubi-vsel-name" style="font-size:11.5px">${v.replace(' (até 650 kg)', '')}</div>
                    <div class="ubi-vsel-meta" style="font-size:10px">${meta.eixos || 2} eixos</div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <!-- 4B. 18 Carrocerias -->
          <div class="stack-xs" style="padding-top:10px;border-top:1px solid #ecf0ea">
            <div class="row-between">
              <span class="text-xs fw-600" style="color:#222b26">Carrocerias (${selC.length} sel.)</span>
              <button type="button" class="m-v7-text-action" style="font-size:11.5px" data-pub-toggle-cat="carrocerias" data-pub-cat="${cTab}">
                ${allCTabSelected ? `Desmarcar ${cTab}` : `Todas ${cTab}`}
              </button>
            </div>
            <div class="m-v7-qstrip" style="padding:0;gap:5px">
              ${Object.entries(Data.taxonomy.carrocerias).map(([cat, arr]) => {
                const catSel = arr.filter((x) => selC.includes(x)).length;
                return `<button type="button" class="m-v7-qchip ${cTab === cat ? 'is-active' : ''}" data-pub-ctab="${cat}">${cat}${catSel ? ` (${catSel})` : ''}</button>`;
              }).join('')}
            </div>
            <div class="m-cm-vsel-grid">
              ${cList.map((c) => {
                const active = selC.includes(c);
                return `
                  <button type="button" class="ubi-vsel-card ${active ? 'is-selected' : ''}" style="padding:8px 6px" data-pub-toggle-arr="carrocerias" data-pub-val="${c}" aria-pressed="${active}">
                    <span class="ubi-vsel-check">${active ? Icons.check(10) : ''}</span>
                    <div class="ubi-vsel-svg">${Vectors ? Vectors.bodywork(c, 58, 26) : Icons.box(18)}</div>
                    <div class="ubi-vsel-name" style="font-size:11.5px">${c}</div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <!-- 4C. Requisitos do equipamento -->
          <div class="m-v11-recessed row-wrap" style="gap:12px;font-size:13px">
            <label style="cursor:pointer"><input type="checkbox" ${form.rastreador ? 'checked' : ''} data-pub-check="rastreador" /> Rastreador</label>
            <label style="cursor:pointer"><input type="checkbox" ${form.lona ? 'checked' : ''} data-pub-check="lona" /> Lona</label>
            <label style="cursor:pointer"><input type="checkbox" ${form.refrigeracao ? 'checked' : ''} data-pub-check="refrigeracao" /> Refrigeração</label>
          </div>
        </section>

        <section class="m-v10-pub-section">
          ${!isEditing ? `
            <label class="checkbox-row text-sm" style="cursor:pointer">
              <input type="checkbox" ${saveAsModel ? 'checked' : ''} data-toggle-pub-save-model="1" />
              <span>Salvar também como modelo</span>
            </label>
            ${saveAsModel ? `
              <input class="input m-touch-btn" value="${form.modelName || ''}" data-pub-field="modelName" placeholder="Nome do modelo *" required />
            ` : ''}
          ` : ''}
          <div style="display:flex;gap:8px;padding-top:4px">
            <button type="button" class="btn btn-outline m-touch-btn" style="flex:1" ${state.mobileOffline ? 'disabled' : ''} data-cm-pub-draft="1">Rascunho</button>
            <button type="submit" class="m-v7-cta-primary" style="flex:2" ${state.mobileOffline ? 'disabled' : ''}>${state.mobileOffline ? 'Reconecte para publicar' : isEditing ? 'Salvar alterações' : (saveAsModel ? 'Salvar modelo e publicar' : 'Publicar frete')}</button>
          </div>
        </section>
      </form>
    `;
  }

  // 5. INDICADORES MOBILE (GRADE 2×2 CORRIGIDA)
  function renderIndicadores(state) {
    const m = state.commercialMetrics;
    return `
      ${renderStatusBar(false)}
      <header class="m-v7-page-head is-title">
        <div>
          <h1 class="m-v7-page-title">Indicadores</h1>
          <div class="m-v7-page-sub">Resultados comerciais confirmados · Últimos 30 dias</div>
        </div>
      </header>
      ${renderOfflineStrip(state)}
      <div class="scroll-y m-v7-feed is-alt2">
        ${(state.mobileUiState || 'normal') === 'loading' ? renderCmSkeleton('dashboard') : (state.mobileUiState || 'normal') === 'error' ? renderCmError('Erro ao carregar indicadores', 'Não foi possível consultar os indicadores comerciais.') : (state.mobileUiState === 'empty') ? `
          <div class="m-v13-state-card">
            <span class="m-v13-state-ico">${Icons.barChart(22)}</span>
            <strong style="font-size:14.5px;color:#222b26">Sem indicadores no período</strong>
            <p class="text-xs text-secondary" style="margin:0;max-width:240px;line-height:1.45">Os resultados aparecerão assim que houver contatos e negociações confirmadas.</p>
          </div>
        ` : `
        <div class="m-cm-kpi-grid" style="flex-shrink:0">
          <div class="ubi-card" style="padding:12px"><div class="text-xs text-muted">Cliques → Conversas</div><div style="font-size:20px;font-weight:700;color:#164b35">43%</div><div class="text-xs text-secondary">71 conversas</div></div>
          <div class="ubi-card" style="padding:12px"><div class="text-xs text-muted">Acordos</div><div style="font-size:20px;font-weight:700;color:#164b35">${m.acordos}</div><div class="text-xs text-secondary">${m.acordosParciais} parciais</div></div>
          <div class="ubi-card" style="padding:12px"><div class="text-xs text-muted">Conclusões</div><div style="font-size:20px;font-weight:700;color:#287d50">${m.conclusoes}</div><div class="text-xs text-secondary">Confirmadas</div></div>
          <div class="ubi-card" style="padding:12px"><div class="text-xs text-muted">Desist. / Não comp.</div><div style="font-size:20px;font-weight:700;color:#222b26">${m.desistencias} / ${m.naoComparecimentos}</div><div class="text-xs text-secondary">Monitorados</div></div>
        </div>
        <div class="ubi-card stack-xs" style="padding:13px 14px;flex-shrink:0">
          <div class="text-sm fw-600">Central WhatsApp no Portal Web</div>
          <p class="text-xs text-secondary" style="line-height:1.45">Sua Central WhatsApp individual e o assistente de IA permanecem exclusivos do Portal Web.</p>
          <button type="button" class="btn btn-whatsapp btn-xs m-touch-btn btn-block" data-go-env="web" data-go-web-screen="whatsapp">
            ${Icons.whatsapp(14)} Abrir Central no Web
          </button>
        </div>
        `}
      </div>
      ${renderTabBar('indicadores')}
    `;
  }

  // 6. PERFIL EMPRESARIAL MOBILE
  function renderPerfil(state) {
    const profile = getProfile(state);
    const user = getCurrentUser(state);
    return `
      ${renderStatusBar(false)}
      ${renderOfflineStrip(state)}
      <div class="scroll-y m-v7-surface">
        ${(state.mobileUiState || 'normal') === 'loading' ? `<div style="padding:14px">${renderCmSkeleton('list')}</div>` : (state.mobileUiState || 'normal') === 'error' ? `<div style="padding:14px">${renderCmError('Erro ao carregar dados da empresa', 'Tente novamente em alguns instantes.')}</div>` : `
        <div class="m-v7-prof-hero">
          <div class="m-v7-prof-avatar" style="background:#164b35">${user.nome.slice(0, 2).toUpperCase()}</div>
          <div style="min-width:0;flex:1">
            <div class="m-v7-prof-name">${user.nome}</div>
            <div class="m-v7-prof-meta">${user.papel} · ${profile.fantasia}</div>
            <div class="m-v7-elig-line is-ok"><span class="m-v7-elig-dot"></span><span>${profile.statusCadastro} · ${profile.plano}</span></div>
          </div>
        </div>
        <div class="m-v7-band"></div>
        <div class="m-v7-kv-list-row"><span>Empresa</span><strong>${profile.fantasia} (${profile.label})</strong></div>
        <div class="m-v7-kv-list-row"><span>Meu WhatsApp</span><strong class="font-mono">${user.whatsappVinculado || profile.whatsappNumero}</strong></div>
        <div class="m-v7-kv-list-row"><span>Reputação</span><strong>★ ${profile.reputacaoMedia} (${profile.totalAvaliacoes} avaliações)</strong></div>
        ${profile.id === 'agenciador' ? `
          <div class="m-v7-sec-kicker">Empresas representadas (${(profile.empresasRepresentadas || []).length})</div>
          ${(profile.empresasRepresentadas || []).map((r) => `<div class="m-v7-kv-list-row"><span>${r.cidadeUf}</span><strong>${r.razao}</strong></div>`).join('')}
        ` : ''}
        <div class="m-v7-band"></div>
        <button type="button" class="m-v7-menu-row" data-open-cm-modal="forgot-password">
          <div class="m-v7-menu-left"><span class="m-v7-menu-icon">${Icons.lock(18)}</span><div><div class="m-v7-menu-title">Redefinir senha</div></div></div>
          <span class="m-v7-chevron">${Icons.chevronRight(17)}</span>
        </button>
        <button type="button" class="m-v7-menu-row" data-go-env="web" data-go-web-screen="meus-dados">
          <div class="m-v7-menu-left"><span class="m-v7-menu-icon">${Icons.externalLink(18)}</span><div><div class="m-v7-menu-title">Gerenciar conta e Meu WhatsApp no Web</div></div></div>
          <span class="m-v7-chevron">${Icons.chevronRight(17)}</span>
        </button>
        <button type="button" class="m-v7-menu-row" style="border-bottom:none" data-cm-screen="login">
          <div class="m-v7-menu-left"><span class="m-v7-menu-icon">${Icons.arrowLeft(17)}</span><div><div class="m-v7-menu-title" style="color:#4f5e56">Sair da conta</div></div></div>
        </button>
        `}
      </div>
      ${renderTabBar('perfil')}
    `;
  }

  function renderCmModal(state) {
    const m = state.modal;
    if (!m || state.env !== 'company-mobile') return '';

    // Bottom sheet compacto mobile para Criar anúncio (2 opções apenas!)
    if (m.type === 'create-choice') {
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet" role="dialog" aria-modal="true" aria-label="Criar anúncio">
            <div class="m-light-sheet-head">
              <strong style="font-size:15px">Criar anúncio</strong>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <div class="m-light-sheet-body" style="padding:6px 0 12px">
              <button type="button" class="m-v7-menu-row" data-cm-new-freight="1">
                <div class="m-v7-menu-left">
                  <span class="m-v7-menu-icon" style="background:#eaf4ee;color:#164b35">${Icons.plus(18)}</span>
                  <div><div class="m-v7-menu-title">Novo frete</div></div>
                </div>
                <span class="m-v7-chevron">${Icons.chevronRight(17)}</span>
              </button>
              <button type="button" class="m-v7-menu-row" style="border-bottom:none" data-open-cm-modal="cm-template-picker">
                <div class="m-v7-menu-left">
                  <span class="m-v7-menu-icon" style="background:#fdf5dc;color:#8a5e00">${Icons.bookmark(18)}</span>
                  <div><div class="m-v7-menu-title">Criar a partir de modelo</div></div>
                </div>
                <span class="m-v7-chevron">${Icons.chevronRight(17)}</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === 'cm-template-picker') {
      const tpls = state.freightTemplates || [];
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet" role="dialog" aria-modal="true" aria-label="Selecionar modelo">
            <div class="m-light-sheet-head">
              <strong style="font-size:15px">Selecionar modelo</strong>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <div class="m-light-sheet-body" style="padding:8px 0">
              ${tpls.length ? tpls.map((t) => `
                <button type="button" class="m-v7-menu-row" data-cm-apply-template="${t.id}">
                  <div style="min-width:0;flex:1">
                    <div class="m-v7-menu-title">${t.nome}</div>
                    <div class="m-v7-menu-sub">${t.origemCidade}/${t.origemUf} → ${t.destinoCidade}/${t.destinoUf} · ${fmtKgShort(t.pesoKg)} · R$ ${Number(t.valorTotal).toLocaleString('pt-BR')}</div>
                  </div>
                  <span class="m-v7-chevron">${Icons.chevronRight(17)}</span>
                </button>
              `).join('') : `
                <div style="padding:24px 16px;text-align:center" class="stack-sm">
                  <div class="text-sm fw-600">Nenhum modelo salvo</div>
                  <button type="button" class="btn btn-primary btn-sm" data-cm-new-freight="1">Criar novo frete</button>
                </div>
              `}
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === 'delete-freight') {
      const f = (state.freights || []).find((x) => x.id === m.freightId);
      if (!f) return '';
      const user = getCurrentUser(state);
      const isOwn = f.responsavelId === user.id;
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet" role="dialog" aria-modal="true" aria-label="Excluir anúncio">
            <div class="m-light-sheet-head">
              <strong style="font-size:14.5px">Excluir anúncio ${f.id}</strong>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <div class="m-light-sheet-body stack-sm">
              <p class="text-sm text-secondary" style="line-height:1.5;margin:0">
                Tem certeza que deseja excluir <strong>${f.origemCidade}/${f.origemUf} → ${f.destinoCidade}/${f.destinoUf}</strong>${!isOwn ? ` publicado por <strong>${f.responsavelNome}</strong>` : ''}?
              </p>
              <div class="text-xs text-muted">O anúncio sairá da listagem ativa preservando o histórico comercial e a auditoria.</div>
            </div>
            <div class="m-light-sheet-foot">
              <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
              <button type="button" class="btn btn-danger-outline btn-sm" style="flex:1" data-confirm-delete-freight="${f.id}">${Icons.trash(14)} Confirmar exclusão</button>
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === 'forgot-password') {
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet" role="dialog" aria-modal="true" aria-label="Recuperar acesso empresarial">
            <div class="m-light-sheet-head">
              <strong style="font-size:14px">Recuperar acesso</strong>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <form data-submit-forgot="1">
              <div class="m-light-sheet-body stack-sm">
                <div class="text-xs text-secondary">Se o e-mail corporativo estiver cadastrado, enviaremos um link seguro de redefinição.</div>
                <div class="field"><label class="field-label">E-mail corporativo *</label><input class="input" type="email" required placeholder="contato@empresa.com.br" /></div>
              </div>
              <div class="m-light-sheet-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
                <button type="submit" class="btn btn-primary btn-sm" style="flex:1">Enviar link</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }
    return '';
  }

  function render(state) {
    const screen = state.cmScreen || 'dashboard';
    const vp = state.mobileViewport || '390';

    let inner = '';
    if (screen === 'login') inner = renderAuth(state);
    else if (screen === 'fretes') inner = renderFretes(state);
    else if (screen === 'frete-detalhe') inner = renderFreteDetalhe(state);
    else if (screen === 'publicar') inner = renderPublicar(state);
    else if (screen === 'indicadores') inner = renderIndicadores(state);
    else if (screen === 'perfil') inner = renderPerfil(state);
    else inner = renderDashboard(state);

    return `
      <div class="mobile-stage-light">
        <div class="m-light-device vp-${vp}">
          <div class="m-light-screen ${state.mobileSunlight ? 'sunlight-mode' : ''}">
            ${inner}
            ${renderCmModal(state)}
          </div>
        </div>

        <aside class="ubi-card stack-md" style="margin-top:6px">
          <div>
            <span class="badge badge-accent">Aplicativo Empresarial</span>
            <h2 style="font-size:17px;margin-top:8px">App Mobile para Empresas</h2>
            <p class="text-xs text-secondary" style="margin-top:4px">
              Publicação rápida, modelos compartilhados e acompanhamento de anúncios. Central WhatsApp exclusiva do Portal Web.
            </p>
          </div>

          <div class="stack-xs">
            <div class="text-xs fw-600 text-muted">Telas do App Empresarial</div>
            <div class="row-wrap" style="gap:6px">
              ${[
                ['dashboard', 'Início'],
                ['fretes', 'Fretes'],
                ['publicar', 'Publicar'],
                ['indicadores', 'Indicadores'],
                ['perfil', 'Empresa'],
                ['login', 'Login / Cadastro']
              ].map(([id, label]) => `
                <button type="button" class="btn btn-xs ${screen === id ? 'btn-primary' : 'btn-outline'}" data-cm-screen="${id}">${label}</button>
              `).join('')}
            </div>
          </div>

          <div class="stack-xs" style="padding-top:10px;border-top:1px solid #ecefe9">
            <div class="text-xs fw-600 text-muted">Resoluções mobile</div>
            <div class="row-wrap" style="gap:6px">
              ${[
                ['320', '320 × 568'],
                ['360', '360 × 800'],
                ['375', '375 × 667'],
                ['390', '390 × 844'],
                ['412', '412 × 915'],
                ['430', '430 × 932']
              ].map(([v, lbl]) => `
                <button type="button" class="btn btn-xs ${vp === v ? 'btn-primary' : 'btn-outline'}" data-mobile-vp="${v}">${lbl}</button>
              `).join('')}
            </div>
          </div>

          <div class="stack-xs" style="padding-top:10px;border-top:1px solid #ecefe9">
            <div class="text-xs fw-600 text-muted">Estados e ambiente</div>
            <div class="row-wrap" style="gap:6px">
              <button type="button" class="btn btn-xs ${!state.mobileOffline && (state.mobileUiState || 'normal') === 'normal' ? 'btn-primary' : 'btn-outline'}" data-mobile-ui-state="normal">Normal</button>
              <button type="button" class="btn btn-xs ${state.mobileSunlight ? 'btn-primary' : 'btn-outline'}" data-toggle-sunlight="1">Sol</button>
              <button type="button" class="btn btn-xs ${state.mobileOffline ? 'btn-primary' : 'btn-outline'}" data-toggle-offline="1">Offline</button>
              <button type="button" class="btn btn-xs ${state.mobileUiState === 'loading' ? 'btn-primary' : 'btn-outline'}" data-mobile-ui-state="loading">Carregando</button>
              <button type="button" class="btn btn-xs ${state.mobileUiState === 'error' ? 'btn-primary' : 'btn-outline'}" data-mobile-ui-state="error">Erro</button>
              <button type="button" class="btn btn-xs ${state.mobileUiState === 'empty' ? 'btn-primary' : 'btn-outline'}" data-mobile-ui-state="empty">Vazio</button>
            </div>
          </div>

          <button type="button" class="btn btn-outline btn-sm btn-block" data-go-env="web" data-go-web-screen="dashboard">
            ${Icons.building(14)} Ir para Portal Web Empresarial
          </button>
        </aside>
      </div>
    `;
  }

  return { render };
})();
