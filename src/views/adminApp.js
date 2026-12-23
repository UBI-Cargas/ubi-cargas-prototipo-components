/* ==========================================================================
   UBI CARGAS — PAINEL ADMINISTRATIVO OPERACIONAL COMPLETO
   Alinhado às issues #96, #99, #100, #103, #111, #140, #150, #151, #160:
   - Operação diária eficiente em tabelas com filtros por perfil, estado e motivo
   - Análise documental comparativa (Declarado × OCR × Consulta), CNH + até 3 CRLVs
     analisados separadamente, bloqueio de aprovação sem evidência, decisões motivadas e versões
   - Painel de vencimentos próximos (30 dias) e histórico preservado (cooperativa read-only)
   - Números WhatsApp conectados por empresa (somente leitura)
   - Gestão de Assinaturas e Reconciliação Asaas com ações auditadas
   - Moderação de denúncias com identidade do denunciante protegida (sem banimento automático)
   - Central de Suporte separada das negociações comerciais
   - Equipe administrativa nominal (sem contas compartilhadas) + Auditoria imutável filtrável
   ========================================================================== */

window.UBI = window.UBI || {};

window.UBI.AdminView = (function () {
  const { Icons } = window.UBI;

  function renderShell(state, active, contentHtml) {
    const pendingDocs = state.adminAccounts.filter((a) => a.status === 'Em análise' || a.status === 'Pendência documental').length;
    const openMod = state.moderationCases.filter((m) => m.status !== 'Concluída').length;
    const openSup = (state.supportTickets || []).filter((t) => t.status !== 'Resolvido').length;

    return `
      <div class="ubi-web-page">
        <header class="ubi-topnav" aria-label="Navegação do Painel Administrativo">
          <div class="ubi-topnav-inner">
            <div style="display:flex;align-items:center;gap:10px">
              <button type="button" style="appearance:none;border:none;background:transparent;cursor:pointer;padding:0;display:inline-flex;align-items:center" data-admin-screen="dashboard">
                ${Icons.brandLogo({ dark: false, height: 36 })}
              </button>
              <span class="badge badge-neutral" style="font-size:11px">Admin</span>
            </div>

            <nav class="ubi-nav-links">
              <button type="button" class="ubi-nav-link ${active === 'dashboard' ? 'is-active' : ''}" data-admin-screen="dashboard">Dashboard</button>
              <button type="button" class="ubi-nav-link ${active === 'cadastros' ? 'is-active' : ''}" data-admin-screen="cadastros">
                Cadastros & Docs ${pendingDocs > 0 ? `<span class="ubi-nav-badge" style="background:#f2bd38;color:#222b26">${pendingDocs}</span>` : ''}
              </button>
              <button type="button" class="ubi-nav-link ${active === 'assinaturas' ? 'is-active' : ''}" data-admin-screen="assinaturas">Assinaturas</button>
              <button type="button" class="ubi-nav-link ${active === 'moderacao' ? 'is-active' : ''}" data-admin-screen="moderacao">
                Moderação ${openMod > 0 ? `<span class="ubi-nav-badge">${openMod}</span>` : ''}
              </button>
              <button type="button" class="ubi-nav-link ${active === 'suporte' ? 'is-active' : ''}" data-admin-screen="suporte">
                Suporte ${openSup > 0 ? `<span class="ubi-nav-badge">${openSup}</span>` : ''}
              </button>
              <button type="button" class="ubi-nav-link ${active === 'whatsapp' ? 'is-active' : ''}" data-admin-screen="whatsapp">WhatsApp</button>
              <button type="button" class="ubi-nav-link ${active === 'equipe' ? 'is-active' : ''}" data-admin-screen="equipe">Equipe</button>
              <button type="button" class="ubi-nav-link ${active === 'auditoria' ? 'is-active' : ''}" data-admin-screen="auditoria">Auditoria</button>
            </nav>

            <div class="ubi-user-chip">
              <span class="ubi-avatar">RM</span>
              <span style="text-align:left;line-height:1.2">
                <span style="display:block;font-size:12.5px;font-weight:600;color:#222b26">Rafael Mendes</span>
                <span style="display:block;font-size:11px;color:#287d50">Analista · Nominal</span>
              </span>
            </div>
          </div>
        </header>

        <main class="ubi-main-container">
          ${contentHtml}
        </main>
      </div>
    `;
  }

  function statusBadge(st) {
    if (st === 'Aprovado' || st === 'Ativa' || st === 'Resolvido' || st === 'Concluída') return 'badge-success';
    if (st === 'Em análise' || st === 'Em atendimento' || st === 'Aguardando defesa' || st === 'Pendente') return 'badge-warning';
    if (st === 'Pendência documental' || st === 'Reprovado' || st === 'Inadimplente' || st === 'Aberto') return 'badge-danger';
    return 'badge-neutral';
  }

  // 1. DASHBOARD ADMINISTRATIVO
  function renderDashboard(state) {
    const emAnalise = state.adminAccounts.filter((a) => a.status === 'Em análise');
    const vencimentos = state.adminAccounts.filter((a) => typeof a.vencimentoDias === 'number' && a.vencimentoDias <= 30);
    const inadimplentes = (state.asaasReconciliation || []).filter((s) => s.status === 'Inadimplente').length;
    const openMod = state.moderationCases.filter((m) => m.status !== 'Concluída').length;
    const openSup = (state.supportTickets || []).filter((t) => t.status !== 'Resolvido').length;

    const content = `
      <div class="ubi-page-header">
        <div>
          <span class="badge badge-brand">Governança Operacional UBI Cargas</span>
          <h1 class="ubi-page-title" style="margin-top:8px">Painel Administrativo</h1>
          <p class="ubi-page-subtitle">Análise cadastral com evidências, vencimentos (30 dias), reconciliação Asaas, moderação e suporte.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-outline btn-sm" data-admin-screen="suporte">Suporte (${openSup})</button>
          <button type="button" class="btn btn-primary btn-sm" data-admin-screen="cadastros">Fila de análise (${emAnalise.length})</button>
        </div>
      </div>

      <div class="ubi-kpi-grid">
        <div class="ubi-kpi-card is-hero">
          <div class="ubi-kpi-label">Cadastros em Análise ${Icons.shield(16)}</div>
          <div class="ubi-kpi-value">${emAnalise.length}</div>
          <div class="ubi-kpi-sub">Exceções OCR, 2ª tentativa e fallback SERPRO</div>
        </div>
        <div class="ubi-kpi-card">
          <div class="ubi-kpi-label">Vencimentos (30 dias) <span class="badge badge-warning">Alerta</span></div>
          <div class="ubi-kpi-value">${vencimentos.length}</div>
          <div class="ubi-kpi-sub">CNH e CRLV monitorados individualmente</div>
        </div>
        <div class="ubi-kpi-card">
          <div class="ubi-kpi-label">Moderação / Suporte <span class="badge badge-neutral">Filas</span></div>
          <div class="ubi-kpi-value">${openMod} / ${openSup}</div>
          <div class="ubi-kpi-sub">Denúncias e chamados separados de negociações</div>
        </div>
        <div class="ubi-kpi-card">
          <div class="ubi-kpi-label">Reconciliação Asaas <span class="badge ${inadimplentes ? 'badge-danger' : 'badge-success'}">${inadimplentes} diverg.</span></div>
          <div class="ubi-kpi-value">${(state.asaasReconciliation || []).length}</div>
          <div class="ubi-kpi-sub">Assinaturas de plataforma auditadas</div>
        </div>
      </div>

      <div class="grid-2" style="gap:18px">
        <div class="ubi-card stack-md">
          <div class="row-between">
            <div><h2 style="font-size:17px">Fila Prioritária de Análise Cadastral</h2><p class="text-xs text-muted">Aprovação exige evidência documental; decisão sincroniza imediatamente</p></div>
            <button type="button" class="btn btn-outline btn-xs" data-admin-screen="cadastros">Ver fila completa</button>
          </div>
          <div class="stack-xs">
            ${emAnalise.map((a) => `
              <div class="row-between" style="padding:10px 12px;background:#f7f9f5;border:1px solid #e2e8e0;border-radius:9px;gap:10px">
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <strong class="text-sm">${a.nome}</strong>
                    <span class="badge ${a.tipo === 'Agenciador' ? 'badge-accent' : a.tipo === 'Motorista' ? 'badge-info' : 'badge-brand'}">${a.tipo}</span>
                  </div>
                  <div class="text-xs text-secondary" style="margin-top:2px">${a.motivoPendencia || a.docsStatus} · ${a.cidadeUf}</div>
                </div>
                <button type="button" class="btn btn-primary btn-xs" data-open-admin-review="${a.id}">Analisar →</button>
              </div>
            `).join('') || '<div class="text-xs text-muted">Nenhum cadastro pendente na fila.</div>'}
          </div>
        </div>

        <div class="ubi-card stack-md">
          <div class="row-between">
            <div><h2 style="font-size:17px">Trilha de Auditoria Recente</h2><p class="text-xs text-muted">Registros imutáveis somente inclusão</p></div>
            <button type="button" class="btn btn-outline btn-xs" data-admin-screen="auditoria">Consultar trilha</button>
          </div>
          <div class="stack-xs">
            ${state.adminAuditLog.slice(0, 5).map((log) => `
              <div style="padding:9px 11px;border-bottom:1px solid #edf1eb" class="stack-xs">
                <div class="row-between">
                  <span class="badge badge-neutral">${log.categoria}</span>
                  <span class="font-mono text-xs text-muted">${log.horario} · ${log.protocolo}</span>
                </div>
                <div class="text-xs"><strong>${log.ator}:</strong> ${log.acao}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    return renderShell(state, 'dashboard', content);
  }

  // 2. GESTÃO DE CADASTROS, DOCUMENTOS E VENCIMENTOS (TABULAR OPERACIONAL — #96, #150, #151)
  function renderCadastros(state) {
    const tab = state.adminTab || 'Todos';
    const q = (state.adminQuery || '').toLowerCase();
    const stFilter = state.adminStatusFilter || 'Todos';

    const list = state.adminAccounts.filter((a) => {
      if (tab === 'Em análise' && a.status !== 'Em análise' && a.status !== 'Pendência documental') return false;
      if (tab === 'Empresas' && a.tipo !== 'Empresa') return false;
      if (tab === 'Agenciadores' && a.tipo !== 'Agenciador') return false;
      if (tab === 'Motoristas' && a.tipo !== 'Motorista') return false;
      if (tab === 'Vencimentos' && !(typeof a.vencimentoDias === 'number' && a.vencimentoDias <= 30)) return false;
      if (tab === 'Histórico' && a.tipo !== 'Histórico') return false;
      if (tab === 'Todos' && a.tipo === 'Histórico') return false;
      if (stFilter !== 'Todos' && a.status !== stFilter) return false;
      if (q && !`${a.nome} ${a.documento} ${a.cidadeUf} ${a.motivoPendencia || ''} ${a.docsStatus}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const content = `
      <div class="ubi-breadcrumb"><button type="button" data-admin-screen="dashboard">Dashboard</button><span>›</span><span>Cadastros e Análise Documental</span></div>
      <div class="ubi-page-header">
        <div>
          <h1 class="ubi-page-title">Cadastros, Documentos e Vencimentos</h1>
          <p class="ubi-page-subtitle">Compare dados declarados, OCR e consultas externas; analise CNH e cada CRLV separadamente com registro de auditoria.</p>
        </div>
        <button type="button" class="btn btn-outline btn-sm" data-toast="Relatório da fila cadastral exportado.">Exportar CSV</button>
      </div>

      <div class="ubi-pill-tabs" style="justify-content:flex-start;flex-wrap:wrap">
        ${[
          ['Todos', `Ativos (${state.adminAccounts.filter((a) => a.tipo !== 'Histórico').length})`],
          ['Em análise', `Fila Pendente (${state.adminAccounts.filter((a) => a.status === 'Em análise' || a.status === 'Pendência documental').length})`],
          ['Empresas', `Empresas (${state.adminAccounts.filter((a) => a.tipo === 'Empresa').length})`],
          ['Agenciadores', `Agenciadores PJ (${state.adminAccounts.filter((a) => a.tipo === 'Agenciador').length})`],
          ['Motoristas', `Motoristas (${state.adminAccounts.filter((a) => a.tipo === 'Motorista').length})`],
          ['Vencimentos', `Vencimentos 30d (${state.adminAccounts.filter((a) => typeof a.vencimentoDias === 'number' && a.vencimentoDias <= 30).length})`],
          ['Histórico', 'Histórico (Legado)']
        ].map(([id, label]) => `
          <button type="button" class="ubi-pill-tab ${tab === id ? 'is-active' : ''}" data-admin-tab="${id}">${label}</button>
        `).join('')}
      </div>

      <div class="ubi-card row-between" style="padding:12px 16px;flex-wrap:wrap;gap:10px">
        <div class="row-wrap" style="flex:1;gap:10px">
          <input class="input" style="max-width:340px;min-height:36px;font-size:13px" placeholder="Buscar por nome, CPF/CNPJ, cidade ou motivo..." value="${state.adminQuery || ''}" data-admin-search="1" />
          <select class="select" style="width:auto;min-height:36px;font-size:13px" data-admin-status-filter="1">
            <option value="Todos" ${stFilter === 'Todos' ? 'selected' : ''}>Todas as situações</option>
            <option value="Em análise" ${stFilter === 'Em análise' ? 'selected' : ''}>Em análise</option>
            <option value="Aprovado" ${stFilter === 'Aprovado' ? 'selected' : ''}>Aprovado</option>
            <option value="Pendência documental" ${stFilter === 'Pendência documental' ? 'selected' : ''}>Pendência documental</option>
            <option value="Reprovado" ${stFilter === 'Reprovado' ? 'selected' : ''}>Reprovado</option>
          </select>
        </div>
        <span class="text-xs text-muted">Exibindo <strong>${list.length}</strong> registro(s)</span>
      </div>

      <div class="ubi-card ubi-card-flush">
        <div class="table-wrap" style="border:none">
          <table class="adm-table">
            <thead>
              <tr><th>Conta / Documento</th><th>Perfil</th><th>Motivo / Evidências</th><th>Validação Externa</th><th>Situação</th><th style="text-align:right">Ação</th></tr>
            </thead>
            <tbody>
              ${list.length ? list.map((a) => `
                <tr>
                  <td>
                    <div class="fw-600">${a.nome}</div>
                    <div class="text-xs text-muted font-mono">${a.documento} · ${a.cidadeUf}</div>
                  </td>
                  <td>
                    <span class="badge ${a.tipo === 'Agenciador' ? 'badge-accent' : a.tipo === 'Motorista' ? 'badge-info' : a.tipo === 'Histórico' ? 'badge-neutral' : 'badge-brand'}">${a.tipo}</span>
                    <div class="text-xs text-muted" style="margin-top:2px">${a.subtipo}</div>
                  </td>
                  <td>
                    <div class="text-xs fw-500">${a.motivoPendencia || 'Regular'}</div>
                    <div class="text-xs text-muted">${a.docsStatus}</div>
                  </td>
                  <td class="text-xs text-secondary">${a.validacaoFonte}</td>
                  <td><span class="badge ${statusBadge(a.status)}">${a.status}</span></td>
                  <td style="text-align:right">
                    <button type="button" class="btn btn-xs ${a.status === 'Em análise' ? 'btn-primary' : 'btn-outline'}" data-open-admin-review="${a.id}">
                      ${a.tipo === 'Histórico' ? 'Consultar' : a.status === 'Em análise' ? 'Analisar evidências →' : 'Visualizar'}
                    </button>
                  </td>
                </tr>
              `).join('') : `<tr><td colspan="6" style="text-align:center;padding:28px" class="text-xs text-muted">Nenhum cadastro encontrado para estes filtros.</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>
    `;
    return renderShell(state, 'cadastros', content);
  }

  // 3. ASSINATURAS E RECONCILIAÇÃO ASAAS (#140)
  function renderAssinaturas(state) {
    const subs = state.asaasReconciliation || [];
    const content = `
      <div class="ubi-breadcrumb"><button type="button" data-admin-screen="dashboard">Dashboard</button><span>›</span><span>Assinaturas Asaas</span></div>
      <div class="ubi-page-header">
        <div>
          <h1 class="ubi-page-title">Gestão de Assinaturas e Reconciliação Asaas</h1>
          <p class="ubi-page-subtitle">Assinaturas de acesso à plataforma (nunca pagamento de fretes), divergências e ações administrativas auditadas.</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-admin-reconcile-asaas="1">${Icons.refresh(14)} Executar reconciliação</button>
      </div>

      <div class="ubi-card ubi-card-flush">
        <div class="table-wrap" style="border:none">
          <table class="adm-table">
            <thead><tr><th>ID</th><th>Empresa / CNPJ</th><th>Plano</th><th>Próxima Cobrança</th><th>Reconciliação</th><th>Situação</th><th style="text-align:right">Ação Auditada</th></tr></thead>
            <tbody>
              ${subs.map((s) => `
                <tr>
                  <td class="font-mono fw-600 text-xs">${s.id}</td>
                  <td><div class="fw-600">${s.empresa}</div><div class="text-xs text-muted font-mono">${s.cnpj}</div></td>
                  <td class="text-xs">${s.plano}</td>
                  <td class="text-xs">${s.proximaCobranca}</td>
                  <td class="text-xs ${s.divergencia ? '' : 'text-secondary'}" style="${s.divergencia ? 'color:#a52222;font-weight:600' : ''}">${s.detalhe}</td>
                  <td><span class="badge ${statusBadge(s.status)}">${s.status}</span></td>
                  <td style="text-align:right">
                    ${s.status === 'Inadimplente'
                      ? `<button type="button" class="btn btn-outline btn-xs" data-admin-grace="${s.id}">Conceder carência</button>`
                      : '<span class="text-xs text-muted">Conciliado</span>'}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    return renderShell(state, 'assinaturas', content);
  }

  // 4. MODERAÇÃO E DENÚNCIAS (#111 — SEM BANIMENTO AUTOMÁTICO, DENUNCIANTE PROTEGIDO)
  function renderModeracao(state) {
    const content = `
      <div class="ubi-breadcrumb"><button type="button" data-admin-screen="dashboard">Dashboard</button><span>›</span><span>Denúncias e Moderação</span></div>
      <div class="ubi-page-header">
        <div>
          <h1 class="ubi-page-title">Denúncias e Moderação</h1>
          <p class="ubi-page-subtitle">Acesso controlado às evidências, identidade do denunciante protegida e medidas motivadas (nunca banimento automático).</p>
        </div>
      </div>

      <div class="ubi-card ubi-card-flush">
        <div class="table-wrap" style="border:none">
          <table class="adm-table">
            <thead><tr><th>Protocolo</th><th>Denunciado / Alvo</th><th>Motivo e Evidências</th><th>Denunciante</th><th>Situação</th><th style="text-align:right">Decisão Motivada</th></tr></thead>
            <tbody>
              ${state.moderationCases.map((m) => `
                <tr>
                  <td class="font-mono fw-600 text-xs">${m.protocolo}<div class="text-muted">${m.data}</div></td>
                  <td><div class="fw-600">${m.denunciado}</div><div class="text-xs text-muted">${m.alvo}</div></td>
                  <td class="text-xs"><div>${m.motivo}</div><div class="text-muted">${Icons.paperclip(11)} ${m.evidencias}</div>${m.medida ? `<div style="color:#164b35;font-weight:600;margin-top:2px">Medida: ${m.medida}</div>` : ''}</td>
                  <td class="text-xs text-muted">${Icons.lock(11)} ${m.denuncianteProtegido || 'Identidade protegida'}</td>
                  <td><span class="badge ${statusBadge(m.status)}">${m.status}</span></td>
                  <td style="text-align:right;white-space:nowrap">
                    ${m.status !== 'Concluída' ? `
                      <div style="display:inline-flex;gap:5px">
                        <button type="button" class="btn btn-outline btn-xs" data-resolve-mod="${m.id}" data-mod-measure="Advertência formal">Advertir</button>
                        <button type="button" class="btn btn-danger-outline btn-xs" data-resolve-mod="${m.id}" data-mod-measure="Suspensão temporária de publicações">Suspender</button>
                      </div>
                    ` : '<span class="text-xs text-muted">Encerrada</span>'}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    return renderShell(state, 'moderacao', content);
  }

  // 5. CENTRAL DE SUPORTE AOS USUÁRIOS (#99 — SEPARADA DAS NEGOCIAÇÕES COMERCIAIS!)
  function renderSuporte(state) {
    const tickets = state.supportTickets || [];
    const active = tickets.find((t) => t.id === state.activeSupportId) || tickets[0];

    const content = `
      <div class="ubi-breadcrumb"><button type="button" data-admin-screen="dashboard">Dashboard</button><span>›</span><span>Central de Suporte</span></div>
      <div class="ubi-page-header">
        <div>
          <h1 class="ubi-page-title">Central de Atendimento e Suporte</h1>
          <p class="ubi-page-subtitle">Fila dedicada da equipe UBI, completamente separada das conversas comerciais entre empresas e motoristas.</p>
        </div>
      </div>

      <div class="adm-support-grid">
        <div class="ubi-card ubi-card-flush">
          <div style="padding:12px 14px;border-bottom:1px solid #e8ede6" class="fw-600 text-sm">Chamados (${tickets.length})</div>
          <div class="stack-xs" style="gap:0">
            ${tickets.map((t) => `
              <button type="button" class="ubi-wpp-item ${active && t.id === active.id ? 'is-active' : ''}" data-select-support="${t.id}">
                <div class="row-between">
                  <span class="font-mono text-xs fw-600" style="color:#164b35">${t.id}</span>
                  <span class="badge ${statusBadge(t.status)}" style="font-size:10.5px">${t.status}</span>
                </div>
                <div class="text-sm fw-600">${t.solicitante}</div>
                <div class="text-xs text-secondary">${t.categoria} · ${t.assunto}</div>
                <div class="text-xs text-muted">Atendente: ${t.atendente} · ${t.atualizadoEm}</div>
              </button>
            `).join('')}
          </div>
        </div>

        ${active ? `
          <div class="ubi-card stack-md">
            <div class="row-between" style="padding-bottom:12px;border-bottom:1px solid #e8ede6;flex-wrap:wrap;gap:10px">
              <div>
                <div style="display:flex;align-items:center;gap:8px">
                  <strong style="font-size:16px">${active.assunto}</strong>
                  <span class="badge ${statusBadge(active.status)}">${active.status}</span>
                </div>
                <div class="text-xs text-secondary" style="margin-top:2px">${active.solicitante} · ${active.categoria} · Protocolo ${active.id}</div>
              </div>
              <div style="display:flex;gap:8px;align-items:center">
                <select class="select" style="width:auto;min-height:32px;font-size:12px" data-assign-support="${active.id}">
                  <option value="Não atribuído" ${active.atendente === 'Não atribuído' ? 'selected' : ''}>Não atribuído</option>
                  <option value="Thiago Nogueira" ${active.atendente === 'Thiago Nogueira' ? 'selected' : ''}>Thiago Nogueira</option>
                  <option value="Rafael Mendes" ${active.atendente === 'Rafael Mendes' ? 'selected' : ''}>Rafael Mendes</option>
                </select>
                ${active.status !== 'Resolvido' ? `<button type="button" class="btn btn-primary btn-xs" data-resolve-support="${active.id}">Encerrar chamado</button>` : ''}
              </div>
            </div>

            <div class="stack-sm">
              ${active.mensagens.map((m) => `
                <div style="padding:11px 13px;border-radius:9px;background:${m.tipo === 'agent' ? '#edf6f0' : '#f7f9f5'};border:1px solid ${m.tipo === 'agent' ? '#c5dfd0' : '#e2e8e0'}">
                  <div class="row-between text-xs" style="margin-bottom:4px">
                    <strong style="color:${m.tipo === 'agent' ? '#164b35' : '#222b26'}">${m.autor}</strong>
                    <span class="text-muted">${m.hora}</span>
                  </div>
                  <div class="text-sm" style="line-height:1.45">${m.texto}</div>
                </div>
              `).join('')}
            </div>

            ${active.status !== 'Resolvido' ? `
              <form style="display:flex;gap:8px" data-reply-support="${active.id}">
                <input name="texto" class="input" style="flex:1" placeholder="Responder ao solicitante (histórico auditado)..." required />
                <button type="submit" class="btn btn-primary btn-sm">${Icons.send(14)} Responder</button>
              </form>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
    return renderShell(state, 'suporte', content);
  }

  // 6. NÚMEROS WHATSAPP CONECTADOS POR EMPRESA (SOMENTE LEITURA — #103)
  function renderWhatsappReadOnly(state) {
    const nums = state.whatsappNumbers || [];
    const content = `
      <div class="ubi-breadcrumb"><button type="button" data-admin-screen="dashboard">Dashboard</button><span>›</span><span>Números WhatsApp</span></div>
      <div class="ubi-page-header">
        <div>
          <h1 class="ubi-page-title">Números WhatsApp por Empresa (Somente Leitura)</h1>
          <p class="ubi-page-subtitle">Acompanhamento técnico das conexões empresariais sem acesso ao conteúdo das negociações privadas.</p>
        </div>
      </div>
      <div class="ubi-card ubi-card-flush">
        <div class="table-wrap" style="border:none">
          <table class="adm-table">
            <thead><tr><th>Empresa (Tenant)</th><th>Número Conectado</th><th>Usuário Responsável</th><th>Modo / Status</th><th>Última Atualização</th></tr></thead>
            <tbody>
              ${nums.map((n) => `
                <tr>
                  <td class="fw-600">${n.empresa}</td>
                  <td class="font-mono text-xs">${n.numero}</td>
                  <td class="text-xs">${n.usuarioNome}</td>
                  <td><span class="badge ${n.status === 'Conectado' ? 'badge-whatsapp' : 'badge-warning'}">${n.status}</span></td>
                  <td class="text-xs text-muted">${n.conectadoDesde}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    return renderShell(state, 'whatsapp', content);
  }

  // 7. EQUIPE ADMINISTRATIVA NOMINAL (#160)
  function renderEquipe(state) {
    const content = `
      <div class="ubi-breadcrumb"><button type="button" data-admin-screen="dashboard">Dashboard</button><span>›</span><span>Equipe Administrativa</span></div>
      <div class="ubi-page-header">
        <div><h1 class="ubi-page-title">Usuários Administrativos Nominais</h1><p class="ubi-page-subtitle">Contas individuais com rastreabilidade. Credenciais compartilhadas são vedadas.</p></div>
      </div>
      <div class="ubi-card ubi-card-flush">
        <div class="table-wrap" style="border:none">
          <table class="adm-table">
            <thead><tr><th>Membro</th><th>E-mail Corporativo</th><th>Papel</th><th>Último Acesso</th><th>Status</th></tr></thead>
            <tbody>
              ${state.adminUsers.map((u) => `
                <tr>
                  <td class="fw-600">${u.nome}</td>
                  <td class="text-xs text-secondary">${u.email}</td>
                  <td><span class="badge badge-brand">${u.papel}</span></td>
                  <td class="text-xs text-muted">${u.ultimoAcesso}</td>
                  <td><span class="badge badge-success">${u.status}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    return renderShell(state, 'equipe', content);
  }

  // 8. TRILHA DE AUDITORIA IMUTÁVEL (#100)
  function renderAuditoria(state) {
    const cat = state.auditCategory || 'Todas';
    const q = (state.auditQuery || '').toLowerCase();
    const list = state.adminAuditLog.filter((l) => {
      if (cat !== 'Todas' && l.categoria !== cat) return false;
      if (q && !`${l.ator} ${l.acao} ${l.protocolo} ${l.categoria}`.toLowerCase().includes(q)) return false;
      return true;
    });

    const content = `
      <div class="ubi-breadcrumb"><button type="button" data-admin-screen="dashboard">Dashboard</button><span>›</span><span>Trilha de Auditoria</span></div>
      <div class="ubi-page-header">
        <div><h1 class="ubi-page-title">Trilha de Auditoria (Somente Inclusão)</h1><p class="ubi-page-subtitle">Registros imutáveis de operações críticas, decisões cadastrais, moderação, usuários, WhatsApp e assinaturas.</p></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <input class="input" style="width:240px;min-height:36px;font-size:12.5px" placeholder="Filtrar autor, ação ou protocolo..." value="${state.auditQuery || ''}" data-audit-search="1" />
          <select class="select" style="width:auto;min-height:36px;font-size:12.5px" data-audit-cat="1">
            ${['Todas', 'Cadastro', 'Moderação', 'Suporte', 'Assinatura', 'Documentos', 'WhatsApp', 'Usuários', 'Avaliação'].map((c) => `
              <option value="${c}" ${cat === c ? 'selected' : ''}>${c}</option>
            `).join('')}
          </select>
        </div>
      </div>

      <div class="ubi-card ubi-card-flush">
        <div class="table-wrap" style="border:none">
          <table class="adm-table">
            <thead><tr><th>Horário</th><th>Protocolo</th><th>Categoria</th><th>Autor</th><th>Evento Registrado</th></tr></thead>
            <tbody>
              ${list.map((l) => `
                <tr>
                  <td class="font-mono text-xs">${l.horario}</td>
                  <td class="font-mono text-xs fw-600" style="color:#164b35">${l.protocolo}</td>
                  <td><span class="badge badge-neutral">${l.categoria}</span></td>
                  <td class="fw-600 text-xs">${l.ator}</td>
                  <td class="text-xs">${l.acao}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    return renderShell(state, 'auditoria', content);
  }

  function render(state) {
    const screen = state.adminScreen || 'dashboard';
    if (screen === 'cadastros') return renderCadastros(state);
    if (screen === 'assinaturas') return renderAssinaturas(state);
    if (screen === 'moderacao') return renderModeracao(state);
    if (screen === 'suporte') return renderSuporte(state);
    if (screen === 'whatsapp') return renderWhatsappReadOnly(state);
    if (screen === 'equipe') return renderEquipe(state);
    if (screen === 'auditoria') return renderAuditoria(state);
    return renderDashboard(state);
  }

  return { render };
})();
