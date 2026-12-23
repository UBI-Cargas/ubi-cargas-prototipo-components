/* ==========================================================================
   UBI CARGAS — PORTAL EMPRESARIAL (OPERACIONAL REFINADO v8)
   Identidade UBI Estrada preservada (#164B35 · #287D50 · #F2BD38 · #F5F6F2 · #222B26)
   - Navegação enxuta orientada à rotina: Página Inicial · Meus Fretes · Central WhatsApp · Indicadores · Minha Conta
   - Interessados contextualizados dentro de Meus Fretes (Drawer lateral por anúncio)
   - Popover compacto "Criar anúncio" (Novo frete | Criar a partir de modelo) + Modal compacto de modelos
   - Formulário único de publicação em seções naturais + barra fixa inferior com "Salvar também como modelo"
   - Central WhatsApp limpa, sem painéis redundantes ou exposição documental prematura
   ========================================================================== */

window.UBI = window.UBI || {};

window.UBI.WebView = (function () {
  const { Icons, Data } = window.UBI;

  const CITY_SUGGESTIONS = [
    'Sorriso/MT', 'Lucas do Rio Verde/MT', 'Rondonópolis/MT', 'Sinop/MT', 'Cuiabá/MT',
    'Paranaguá/PR', 'Curitiba/PR', 'Londrina/PR', 'Maringá/PR',
    'Ribeirão Preto/SP', 'Guarujá/SP', 'Santos/SP', 'São Paulo/SP', 'São José dos Campos/SP', 'São José do Rio Preto/SP', 'Campinas/SP',
    'Rio Verde/GO', 'Jataí/GO', 'Goiânia/GO',
    'Uberlândia/MG', 'São Sebastião do Paraíso/MG', 'Belo Horizonte/MG',
    'Joinville/SC', 'Criciúma/SC', 'Itajaí/SC', 'Luís Eduardo Magalhães/BA'
  ];

  function getProfile(state) {
    return Data.companyProfiles[state.companyProfile] || Data.companyProfiles.embarcadora;
  }

  function getCurrentUser(state) {
    const profile = getProfile(state);
    const list = (state.companyUsers || []).filter((u) => u.empresaId === profile.empresaId);
    const found = list.find((u) => u.id === state.currentUserId);
    if (found) return found;
    return list.find((u) => u.id === profile.defaultUserId) || list[0] || {
      id: 'u-eduarda',
      empresaId: profile.empresaId,
      nome: profile.responsavel,
      email: profile.email,
      papel: profile.papel || 'Administradora',
      isAdmin: true,
      whatsappVinculado: profile.whatsappNumero,
      status: 'Ativo'
    };
  }

  function getCompanyTeam(state) {
    const profile = getProfile(state);
    return (state.companyUsers || []).filter((u) => u.empresaId === profile.empresaId);
  }

  function getCompanyFreights(state) {
    const profile = getProfile(state);
    return (state.freights || []).filter((f) => f.empresaId === profile.empresaId && !f.excluidoEm);
  }

  function getMyConversations(state) {
    const user = getCurrentUser(state);
    return (state.conversations || []).filter((c) => c.ownerUserId === user.id);
  }

  function getMyWhatsApp(state) {
    const user = getCurrentUser(state);
    return (state.whatsappNumbers || []).find((n) => n.usuarioId === user.id) || {
      id: `wn-${user.id}`,
      empresaId: user.empresaId,
      numero: user.whatsappVinculado || 'Não conectado',
      usuarioId: user.id,
      usuarioNome: user.nome,
      status: 'Desconectado',
      conectadoDesde: 'Aguardando conexão'
    };
  }

  function canEditFreight(user, f) {
    return Boolean(user && f && f.responsavelId === user.id);
  }

  function canDeleteFreight(user, f) {
    return Boolean(user && f && (user.isAdmin || f.responsavelId === user.id));
  }

  function monogram(name) {
    const words = String(name || 'UBI').replace(/[^A-Za-zÀ-ÿ0-9 ]/g, '').trim().split(/\s+/);
    if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
    return words[0].slice(0, 3).toUpperCase();
  }

  function fmtKg(kg) {
    const n = Number(kg) || 0;
    if (n >= 1000) {
      const t = n / 1000;
      return `${Number.isInteger(t) ? t.toLocaleString('pt-BR') : t.toFixed(1).replace('.', ',')} t`;
    }
    return `${n.toLocaleString('pt-BR')} kg`;
  }

  function estimateDistanceKm(orig, dest) {
    const o = (orig || '').toLowerCase();
    const d = (dest || '').toLowerCase();
    if (!o || !d) return null;
    if (o.includes('sorriso') && d.includes('paranagu')) return 2145;
    if (o.includes('lucas') && d.includes('campos')) return 1980;
    if (o.includes('ribeir') && d.includes('guaru')) return 412;
    if (o.includes('rio verde') && d.includes('são paulo')) return 938;
    if (o.includes('crici') && d.includes('curitiba')) return 492;
    if (o.includes('rondon') && d.includes('uberl')) return 882;
    if (o.includes('paraíso') && d.includes('ribeir')) return 118;
    if (o.includes('luís eduardo') && d.includes('preto')) return 1420;
    if (o.includes('campinas') && d.includes('jundia')) return 48;
    // Estimativa determinística coerente para rotas digitadas na demonstração
    let hash = 0;
    const key = `${o}|${d}`;
    for (let i = 0; i < key.length; i++) hash = ((hash << 5) - hash) + key.charCodeAt(i);
    return 180 + (Math.abs(hash) % 1650);
  }

  function buildSpecsSummary(f) {
    const parts = [];
    if ((f.veiculos || []).length > 0) {
      parts.push(f.veiculos.length > 1 ? `${f.veiculos[0]} +${f.veiculos.length - 1}` : f.veiculos[0]);
    }
    if ((f.carrocerias || []).length > 0) parts.push(f.carrocerias[0]);
    if (f.rastreador) parts.push('Rastreador');
    if (f.lona) parts.push('Lona');
    if (f.refrigeracao) parts.push('Refrigeração');
    return parts.length ? parts.join(' · ') : 'Qualquer veículo · Negociação aberta';
  }

  function getFreightInterestedList(state, freight) {
    const convs = state.conversations.filter((c) => c.freightId === freight.id);
    const items = convs.map((c) => {
      const acordo = (freight.acordos || []).find((a) => a.motorista === c.motoristaNome);
      const neg = (state.negotiations || []).find((n) => n.freightId === freight.id && n.motoristaNome === c.motoristaNome);
      let statusLabel = 'Conversa iniciada';
      let statusClass = 'badge-neutral';
      if (neg) {
        statusLabel = neg.desfecho === 'Concluída' ? 'Negociação concluída' : neg.desfecho === 'Não comparecimento' ? 'Não comparecimento' : 'Não concluída';
        statusClass = neg.desfecho === 'Concluída' ? 'badge-success' : 'badge-warning';
      } else if (acordo) {
        statusLabel = acordo.tipo === 'Parcial' ? `Acordo parcial (${fmtKg(acordo.pesoKg)})` : 'Acordo confirmado';
        statusClass = 'badge-brand';
      } else if ((c.aiEvents || []).some((e) => e.tipo === 'Proposta de valor' || e.tipo === 'Indício de acordo')) {
        statusLabel = 'Negociação iniciada';
        statusClass = 'badge-info';
      } else if ((c.aiEvents || []).some((e) => e.tipo === 'Desistência')) {
        statusLabel = 'Não concluída';
        statusClass = 'badge-warning';
      }
      return {
        convId: c.id,
        nome: c.motoristaNome,
        reputacao: c.reputacao,
        veiculo: c.veiculo,
        ultimaInteracao: c.lastTime,
        preview: c.preview,
        statusLabel,
        statusClass,
        historico: c.historicoEmpresa || { contatos: 1, acordos: 0, conclusoes: 0, naoComparecimento: 0 }
      };
    });

    // Inclui acordos registrados cujo motorista ainda não está na lista curta de conversas ativas
    (freight.acordos || []).forEach((ac) => {
      if (!items.some((i) => i.nome === ac.motorista)) {
        items.push({
          convId: null,
          nome: ac.motorista,
          reputacao: 4.8,
          veiculo: (freight.veiculos && freight.veiculos[0]) || 'Veículo informado na negociação',
          ultimaInteracao: ac.data,
          preview: `${ac.resultado} · ${fmtKg(ac.pesoKg)} (${ac.tipo})`,
          statusLabel: ac.tipo === 'Parcial' ? `Acordo parcial (${fmtKg(ac.pesoKg)})` : 'Acordo confirmado',
          statusClass: 'badge-brand',
          historico: { contatos: 2, acordos: 1, conclusoes: 1, naoComparecimento: 0 }
        });
      }
    });

    return items;
  }

  // Botão "+ Criar anúncio" com popover compacto ancorado (exclusivamente 2 opções)
  function renderCreateButton(state, popoverId, label = 'Criar anúncio') {
    const isOpen = state.webCreatePopover === popoverId;
    return `
      <div class="ubi-create-wrap">
        <button type="button" class="btn btn-primary" data-toggle-create-popover="${popoverId}" aria-haspopup="menu" aria-expanded="${isOpen ? 'true' : 'false'}">
          ${Icons.plus(15)} ${label} ${Icons.chevronDown(14)}
        </button>
        ${isOpen ? `
          <div class="ubi-popover" role="menu" aria-label="Criar anúncio">
            <button type="button" class="ubi-popover-item" role="menuitem" data-start-blank-freight="1">
              ${Icons.plus(16)}
              <span>Novo frete</span>
            </button>
            <button type="button" class="ubi-popover-item" role="menuitem" data-open-template-picker="1">
              ${Icons.bookmark(16)}
              <span>Criar a partir de modelo</span>
            </button>
          </div>
        ` : ''}
      </div>
    `;
  }

  // Menu contextual (⋯) por anúncio respeitando propriedade e papel do usuário
  function renderFreightMenu(state, f) {
    const isOpen = state.webOpenFreightMenu === f.id;
    const user = getCurrentUser(state);
    const isOwner = canEditFreight(user, f);
    const canDel = canDeleteFreight(user, f);

    return `
      <div class="ubi-menu-wrap">
        <button type="button" class="btn btn-outline btn-xs" style="min-width:32px;padding:0 8px;font-weight:700;letter-spacing:1px" data-toggle-freight-menu="${f.id}" title="Mais ações" aria-label="Ações do frete ${f.id}" aria-expanded="${isOpen ? 'true' : 'false'}">⋯</button>
        ${isOpen ? `
          <div class="ubi-menu-popover" role="menu">
            <button type="button" class="ubi-menu-item" role="menuitem" data-open-freight-drawer="${f.id}" data-drawer-tab="visao-geral">${Icons.eye(14)} Ver detalhes</button>
            ${isOwner ? `<button type="button" class="ubi-menu-item" role="menuitem" data-edit-freight="${f.id}">${Icons.edit(14)} Editar</button>` : ''}
            <button type="button" class="ubi-menu-item" role="menuitem" data-duplicate-freight="${f.id}">${Icons.copy(14)} ${f.status === 'Encerrada' ? 'Republicar como meu' : 'Duplicar como meu'}</button>
            ${isOwner ? `
              <div class="ubi-menu-sep"></div>
              ${f.status === 'Ativa'
                ? `<button type="button" class="ubi-menu-item" role="menuitem" data-toggle-pause="${f.id}">${Icons.pause(14)} Pausar anúncio</button>`
                : (f.status === 'Pausada' || f.status === 'Rascunho')
                  ? `<button type="button" class="ubi-menu-item" role="menuitem" data-toggle-pause="${f.id}">${Icons.play(14)} ${f.status === 'Rascunho' ? 'Publicar agora' : 'Retomar anúncio'}</button>`
                  : ''}
              ${(f.status === 'Ativa' || f.status === 'Pausada')
                ? `<button type="button" class="ubi-menu-item is-danger" role="menuitem" data-open-close-freight="${f.id}">${Icons.xCircle(14)} Encerrar anúncio</button>`
                : ''}
            ` : ''}
            ${canDel ? `
              <div class="ubi-menu-sep"></div>
              <button type="button" class="ubi-menu-item is-danger" role="menuitem" data-open-delete-freight="${f.id}">${Icons.trash(14)} Excluir anúncio</button>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
  }

  // Página Dedicada de Detalhamento de Frete (multiusuário + privacidade de conversas)
  function renderFreightDetailPage(state) {
    const profile = getProfile(state);
    const user = getCurrentUser(state);
    const companyFreights = getCompanyFreights(state);
    const fId = state.webFreightDetailId || state.selectedFreightId || (companyFreights[0] && companyFreights[0].id);
    const f = companyFreights.find((x) => x.id === fId);
    if (!f) {
      return renderShell(state, 'fretes', `
        <div class="ubi-card" style="text-align:center;padding:42px 24px">
          <h2 style="font-size:18px;color:#222b26">Anúncio não disponível nesta empresa</h2>
          <p class="text-sm text-secondary" style="margin-top:6px">Este frete não pertence à empresa autenticada ou foi removido da listagem ativa.</p>
          <button type="button" class="btn btn-primary btn-sm" style="margin-top:14px" data-back-to-freights="1">Voltar para Meus Fretes</button>
        </div>
      `);
    }

    const tab = state.webFreightDetailTab || 'visao-geral';
    const isOwner = canEditFreight(user, f);
    const canDel = canDeleteFreight(user, f);
    const interested = getFreightInterestedList(state, f);
    const totalKg = Number(f.pesoKg) || 0;
    const acordos = f.acordos || [];
    const negociadoKg = acordos.reduce((s, a) => s + (Number(a.pesoKg) || 0), 0);
    const restanteInternoKg = Math.max(0, totalKg - negociadoKg);
    const pctNegociado = totalKg > 0 ? Math.min(100, Math.round((negociadoKg / totalKg) * 100)) : 0;
    const negAtivas = interested.filter((i) => i.statusLabel === 'Negociação iniciada' || i.statusLabel.startsWith('Acordo')).length;
    const anttOpen = Boolean(state.webDetailAnttOpen);

    const content = `
      <div class="ubi-fdet-wrap">
        <div>
          <button type="button" class="ubi-fdet-back" data-back-to-freights="1">
            ${Icons.arrowLeft(15)} Voltar para Meus Fretes
          </button>
        </div>

        <!-- Cabeçalho do anúncio -->
        <div class="ubi-fdet-header">
          <div style="min-width:0;flex:1">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="font-mono text-xs fw-700" style="color:#164b35">${f.id}</span>
              <span class="badge ${f.status === 'Ativa' ? 'badge-success' : f.status === 'Pausada' ? 'badge-warning' : f.status === 'Rascunho' ? 'badge-neutral' : 'badge-brand'}">
                ${f.status}${f.motivoEncerramento ? ' · ' + f.motivoEncerramento : ''}
              </span>
              <span class="ubi-owner-chip ${isOwner ? 'is-self' : ''}">${isOwner ? 'Publicado por você' : `Responsável: ${f.responsavelNome}`}</span>
              <span class="text-xs text-muted">${f.publicadoHa}</span>
            </div>
            <h1 style="font-size:22px;font-weight:700;color:#222b26;margin-top:6px">
              ${f.origemCidade}/${f.origemUf} → ${f.destinoCidade}/${f.destinoUf}
            </h1>
            <p class="text-sm text-secondary" style="margin-top:3px">${f.titulo}${f.donoCarga ? ` · Dono da carga: ${f.donoCarga}` : ''}</p>
          </div>

          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            ${isOwner ? `<button type="button" class="btn btn-outline btn-sm" data-edit-freight="${f.id}">${Icons.edit(14)} Editar</button>` : ''}
            <button type="button" class="btn btn-outline btn-sm" data-duplicate-freight="${f.id}">${Icons.copy(14)} ${f.status === 'Encerrada' ? 'Republicar' : 'Duplicar'}</button>
            ${isOwner ? `
              ${f.status === 'Ativa'
                ? `<button type="button" class="btn btn-outline btn-sm" data-toggle-pause="${f.id}">${Icons.pause(14)} Pausar</button>`
                : (f.status === 'Pausada' || f.status === 'Rascunho')
                  ? `<button type="button" class="btn btn-primary btn-sm" data-toggle-pause="${f.id}">${Icons.play(14)} ${f.status === 'Rascunho' ? 'Publicar' : 'Retomar'}</button>`
                  : ''}
              ${(f.status === 'Ativa' || f.status === 'Pausada')
                ? `<button type="button" class="btn btn-outline btn-sm" data-open-close-freight="${f.id}">Encerrar</button>`
                : ''}
            ` : ''}
            ${canDel ? `<button type="button" class="btn btn-danger-outline btn-sm" data-open-delete-freight="${f.id}">${Icons.trash(14)} Excluir</button>` : ''}
          </div>
        </div>

        <!-- Resumo comercial proporcional (assimétrico por relevância · sem duplicar responsável) -->
        <div class="ubi-fdet-summary-v11">
          <div class="ubi-fdet-kpi-hero">
            <span class="text-xs fw-600" style="color:#164b35;letter-spacing:0.02em;text-transform:uppercase">Valor anunciado</span>
            <span style="font-size:24px;font-weight:700;color:#164b35;font-variant-numeric:tabular-nums;line-height:1.15">${f.valorLabel}</span>
            <span class="text-xs text-secondary">${f.pagamentoCondicao || (f.adiantamentoPct ? `Adiantamento ${f.adiantamentoPct}%` : 'Pagamento a combinar')}</span>
          </div>
          <div class="ubi-fdet-kpi-box">
            <span class="text-xs fw-600 text-muted" style="letter-spacing:0.02em;text-transform:uppercase">Peso publicado</span>
            <div style="display:flex;align-items:baseline;gap:8px;flex-wrap:wrap">
              <span style="font-size:21px;font-weight:700;color:#222b26;font-variant-numeric:tabular-nums;line-height:1.2">${fmtKg(totalKg)}</span>
              <span class="badge ${f.aceitaParcial ? 'badge-brand' : 'badge-neutral'}" style="font-size:11px">${f.aceitaParcial ? 'Aceita parcial' : 'Carga integral'}</span>
            </div>
            <span class="text-xs text-secondary">
              ${acordos.length ? `Controle interno: ${fmtKg(negociadoKg)} em ${acordos.length} acordo(s)` : 'Sem acordos registrados no controle interno'}
            </span>
          </div>
          <div class="ubi-fdet-kpi-box">
            <span class="text-xs fw-600 text-muted" style="letter-spacing:0.02em;text-transform:uppercase">Programação</span>
            <span style="font-size:17px;font-weight:700;color:#222b26;line-height:1.25">Coleta ${f.coletaData || 'a combinar'}</span>
            <span class="text-xs text-secondary">
              ${f.entregaData ? `Entrega ${f.entregaData} · ` : ''}${f.distanciaKm.toLocaleString('pt-BR')} km estimados
            </span>
          </div>
        </div>

        <!-- Abas contextuais -->
        <div class="ubi-fdet-tabs" role="tablist">
          <button type="button" class="ubi-fdet-tab ${tab === 'visao-geral' ? 'is-active' : ''}" data-set-detail-tab="visao-geral">
            Visão geral
          </button>
          <button type="button" class="ubi-fdet-tab ${tab === 'interessados' ? 'is-active' : ''}" data-set-detail-tab="interessados">
            Interessados <span class="ubi-fdet-tab-count">${Math.max(f.contatosEfetivos, interested.length)}</span>
          </button>
          <button type="button" class="ubi-fdet-tab ${tab === 'negociacoes' ? 'is-active' : ''}" data-set-detail-tab="negociacoes">
            Negociações <span class="ubi-fdet-tab-count">${acordos.length}</span>
          </button>
        </div>

        ${tab === 'visao-geral' ? `
          <div class="ubi-fdet-editorial">
            <!-- Coluna principal: Rota + Carga e Características -->
            <div class="stack-md">
              <section class="ubi-fdet-panel">
                <h2 class="ubi-fdet-panel-title">${Icons.mapPin(16)} Rota e localização</h2>
                <div class="m-v11-route-timeline" style="gap:16px">
                  <div class="m-v11-route-stop">
                    <span class="m-v11-route-dot"></span>
                    <div style="min-width:0;flex:1">
                      <div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap">
                        <strong style="font-size:15.5px;color:#222b26">${f.origemCidade}/${f.origemUf}</strong>
                        <span class="text-xs text-muted">Coleta: ${f.coletaData || 'A combinar'}</span>
                      </div>
                      <div class="text-sm text-secondary" style="margin-top:2px">${f.origemLocal || 'Endereço não detalhado'}${f.origemCep ? ` · CEP ${f.origemCep}` : ''}</div>
                    </div>
                  </div>
                  <div class="m-v11-route-stop">
                    <span class="m-v11-route-dot is-dest"></span>
                    <div style="min-width:0;flex:1">
                      <div style="display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap">
                        <strong style="font-size:15.5px;color:#222b26">${f.destinoCidade}/${f.destinoUf}</strong>
                        <span class="text-xs text-muted">Entrega: ${f.entregaData || 'A combinar'}</span>
                      </div>
                      <div class="text-sm text-secondary" style="margin-top:2px">${f.destinoLocal || 'Endereço não detalhado'}</div>
                    </div>
                  </div>
                </div>
              </section>

              <section class="ubi-fdet-panel">
                <h2 class="ubi-fdet-panel-title">${Icons.box(16)} Carga e características desejadas</h2>
                <div>
                  <div class="fw-600" style="font-size:15px;color:#222b26">${f.titulo}</div>
                  <p class="text-sm text-secondary" style="margin-top:5px;line-height:1.58">${f.descricao || 'Sem observações adicionais.'}</p>
                </div>

                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;padding-top:12px;border-top:1px solid #ecf0ea">
                  <div class="m-v11-spec-item">
                    <span class="m-v11-spec-ico">${Icons.truck(15)}</span>
                    <div style="min-width:0">
                      <div class="m-v11-spec-label">Veículos</div>
                      <div class="m-v11-spec-val">${(f.veiculos || []).length ? f.veiculos.join(', ') : 'Qualquer veículo'}</div>
                    </div>
                  </div>
                  <div class="m-v11-spec-item">
                    <span class="m-v11-spec-ico">${Icons.box(15)}</span>
                    <div style="min-width:0">
                      <div class="m-v11-spec-label">Carrocerias</div>
                      <div class="m-v11-spec-val">${(f.carrocerias || []).length ? f.carrocerias.join(', ') : 'Aberta à negociação'}</div>
                    </div>
                  </div>
                  <div class="m-v11-spec-item">
                    <span class="m-v11-spec-ico">${Icons.shield(15)}</span>
                    <div style="min-width:0">
                      <div class="m-v11-spec-label">Requisitos complementares</div>
                      <div class="m-v11-spec-val">${[f.rastreador ? 'Rastreador' : null, f.lona ? 'Lona' : null, f.refrigeracao ? 'Refrigeração' : null].filter(Boolean).join(' · ') || 'Nenhum requisito específico'}</div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <!-- Coluna contextual lateral: Responsável, ANTT e Engajamento -->
            <aside class="stack-md">
              <section class="ubi-fdet-panel" style="padding:18px 20px;gap:12px">
                <h2 class="ubi-fdet-panel-title" style="padding-bottom:8px">${Icons.user(15)} Responsável pela publicação</h2>
                <div style="display:flex;align-items:center;gap:11px">
                  <span class="ubi-avatar" style="width:38px;height:38px;font-size:13px">${f.responsavelNome.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()}</span>
                  <div style="min-width:0">
                    <div class="fw-600 text-sm" style="color:#222b26">${f.responsavelNome}${isOwner ? ' (Você)' : ''}</div>
                    <div class="font-mono text-xs text-secondary" style="margin-top:2px">${f.responsavelWhatsApp}</div>
                  </div>
                </div>
                <div class="m-v11-recessed text-xs text-secondary" style="line-height:1.45">
                  Situação do anúncio: <strong style="color:#222b26">${f.expiraEm}</strong>${f.donoCarga ? `<br />Dono da carga: <strong>${f.donoCarga}</strong>` : ''}
                </div>
              </section>

              <section class="ubi-fdet-panel" style="padding:18px 20px;gap:10px;background:#f5f7f3">
                <div class="row-between" style="gap:8px">
                  <span class="text-xs fw-700" style="color:#164b35;display:inline-flex;align-items:center;gap:6px">${Icons.shield(14)} Referência piso ANTT</span>
                  ${f.anttPiso ? `<button type="button" class="btn btn-ghost btn-xs" style="padding:0;min-height:auto;color:#164b35;font-size:12px" data-toggle-web-antt="1">${anttOpen ? 'Ocultar' : 'Detalhes'}</button>` : ''}
                </div>
                <div style="font-size:18px;font-weight:700;color:#222b26;font-variant-numeric:tabular-nums">
                  ${f.anttPiso ? `R$ ${f.anttPiso.toLocaleString('pt-BR')}` : 'Não calculado'}
                </div>
                ${f.anttPiso && f.valorTotal < f.anttPiso ? `
                  <div class="text-xs" style="color:#8c5c00;background:#f8f0d9;padding:6px 9px;border-radius:7px">Valor anunciado abaixo da referência estimada.</div>
                ` : ''}
                ${anttOpen && f.anttPiso ? `
                  <div class="text-xs text-secondary" style="padding-top:6px;border-top:1px solid #dde5dc;line-height:1.45">
                    Estimativa para ${f.anttEixos} eixos · ${f.anttCategoria} · ${f.distanciaKm.toLocaleString('pt-BR')} km. Referência normativa sujeita às condições da operação.
                  </div>
                ` : ''}
              </section>

              <section class="ubi-fdet-panel" style="padding:18px 20px;gap:12px">
                <div class="row-between">
                  <span class="text-xs fw-700" style="color:#164b35">Engajamento do anúncio</span>
                  <button type="button" class="btn btn-ghost btn-xs" style="padding:0;min-height:auto;color:#164b35;font-size:12px" data-set-detail-tab="interessados">Ver interessados →</button>
                </div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center">
                  <div class="m-v11-recessed" style="padding:8px 6px">
                    <div style="font-size:16px;font-weight:700;color:#222b26">${f.cliques}</div>
                    <div class="text-xs text-muted">Cliques</div>
                  </div>
                  <div class="m-v11-recessed" style="padding:8px 6px">
                    <div style="font-size:16px;font-weight:700;color:#164b35">${f.contatosEfetivos}</div>
                    <div class="text-xs text-muted">Conversas</div>
                  </div>
                  <div class="m-v11-recessed" style="padding:8px 6px">
                    <div style="font-size:16px;font-weight:700;color:#287d50">${acordos.length}</div>
                    <div class="text-xs text-muted">Acordos</div>
                  </div>
                </div>
              </section>
            </aside>
          </div>
        ` : tab === 'interessados' ? `
          <div class="stack-md">
            <div class="ubi-funnel-strip" aria-label="Resumo do funil deste frete">
              <div class="ubi-funnel-cell">
                <span>Cliques no app</span>
                <strong>${f.cliques}</strong>
              </div>
              <div class="ubi-funnel-cell is-brand">
                <span>Conversas iniciadas</span>
                <strong>${f.contatosEfetivos}</strong>
              </div>
              <div class="ubi-funnel-cell">
                <span>Em negociação</span>
                <strong>${negAtivas}</strong>
              </div>
              <div class="ubi-funnel-cell is-brand">
                <span>Acordos</span>
                <strong>${acordos.length}</strong>
              </div>
            </div>

            ${!isOwner ? `
              <div class="ubi-fdet-paper" style="padding:28px 24px;text-align:center">
                <div style="color:#164b35;margin-bottom:8px">${Icons.lock(22)}</div>
                <div class="fw-600 text-sm" style="color:#222b26">Atendimento individual de ${f.responsavelNome}</div>
                <p class="text-xs text-secondary" style="margin-top:4px;max-width:460px;margin-inline:auto;line-height:1.5">
                  As conversas de WhatsApp pertencem exclusivamente ao responsável pela publicação. Você pode consultar os números agregados acima e os resultados registrados em Negociações.
                </p>
              </div>
            ` : `
              <div class="ubi-fdet-paper">
                ${interested.length ? `
                  <div class="table-wrap" style="border:none">
                    <table class="adm-table">
                      <thead>
                        <tr>
                          <th>Motorista</th>
                          <th>Situação</th>
                          <th>Última mensagem</th>
                          <th>Histórico na empresa</th>
                          <th style="text-align:right">Conversa</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${interested.map((item) => {
                          const initials = String(item.nome || 'M').split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
                          return `
                          <tr>
                            <td>
                              <div style="display:flex;align-items:center;gap:10px">
                                <span class="ubi-avatar" style="width:34px;height:34px;font-size:12px;flex-shrink:0">${initials}</span>
                                <div style="min-width:0">
                                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                                    <strong class="text-sm" style="color:#222b26">${item.nome}</strong>
                                    ${item.reputacao ? `<span class="text-xs fw-600" style="color:#8a5e00;background:#f8f0d9;padding:1px 6px;border-radius:5px">★ ${Number(item.reputacao).toFixed(1).replace('.', ',')}</span>` : ''}
                                  </div>
                                  <div class="text-xs text-muted" style="margin-top:2px">${item.veiculo}</div>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span class="badge ${item.statusClass}">${item.statusLabel}</span>
                              <div class="text-xs text-muted" style="margin-top:3px;font-variant-numeric:tabular-nums">${item.ultimaInteracao}</div>
                            </td>
                            <td>
                              <span class="ubi-int-preview text-xs text-secondary" title="${String(item.preview || '').replace(/"/g, '&quot;')}">${item.preview}</span>
                            </td>
                            <td class="text-xs text-secondary" style="white-space:nowrap">
                              <strong style="color:#222b26">${item.historico.contatos}</strong> contatos · <strong style="color:#164b35">${item.historico.acordos}</strong> acordos · ${item.historico.conclusoes} concl.${item.historico.naoComparecimento ? ` · <span style="color:#a52222;font-weight:600">${item.historico.naoComparecimento} não comp.</span>` : ''}
                            </td>
                            <td style="text-align:right;white-space:nowrap">
                              ${item.convId ? `
                                <button type="button" class="btn btn-primary btn-xs" data-web-open-conv="${item.convId}">
                                  ${Icons.whatsapp(13)} Abrir conversa
                                </button>
                              ` : `<span class="text-xs text-muted">Registrado</span>`}
                            </td>
                          </tr>
                        `; }).join('')}
                      </tbody>
                    </table>
                  </div>
                ` : `
                  <div style="padding:36px 20px;text-align:center;color:#5f6d65">
                    <div class="fw-600 text-sm" style="color:#222b26">Nenhuma conversa iniciada ainda</div>
                    <p class="text-xs" style="margin-top:4px">${f.cliques} cliques registrados no aplicativo até o momento.</p>
                  </div>
                `}
              </div>
            `}
          </div>
        ` : `
          <div class="stack-md">
            <div class="ubi-fdet-paper">
              <section class="ubi-fdet-sec">
                <div class="row-between" style="margin-bottom:8px;flex-wrap:wrap;gap:8px">
                  <div>
                    <div class="fw-600 text-sm" style="color:#222b26">Acompanhamento interno de volume negociado</div>
                    <div class="text-xs text-secondary" style="margin-top:2px">
                      Peso anunciado no app: <strong>${fmtKg(totalKg)}</strong> · Negociado internamente: <strong style="color:#164b35">${fmtKg(negociadoKg)}</strong> · Restante interno: <strong>${fmtKg(restanteInternoKg)}</strong>
                    </div>
                  </div>
                  <span class="font-mono text-sm fw-700" style="color:#164b35">${pctNegociado}%</span>
                </div>
                <div class="ubi-progress-bar" aria-label="Volume negociado internamente">
                  <div class="ubi-progress-fill" style="width:${pctNegociado}%"></div>
                </div>
              </section>

              <section class="ubi-fdet-sec" style="padding:0">
                ${acordos.length ? `
                  <div class="table-wrap" style="border:none">
                    <table class="adm-table">
                      <thead>
                        <tr><th>Motorista</th><th>Volume acordado</th><th>Tipo</th><th>Situação</th><th>Registrado em</th></tr>
                      </thead>
                      <tbody>
                        ${acordos.map((a) => `
                          <tr>
                            <td class="fw-600">${a.motorista}</td>
                            <td class="font-mono fw-600" style="color:#164b35">${fmtKg(a.pesoKg)}</td>
                            <td><span class="badge ${a.tipo === 'Parcial' ? 'badge-brand' : 'badge-success'}">${a.tipo}</span></td>
                            <td class="text-xs text-secondary">${a.resultado}</td>
                            <td class="text-xs text-muted font-mono">${a.data}</td>
                          </tr>
                        `).join('')}
                      </tbody>
                    </table>
                  </div>
                ` : `
                  <div style="padding:32px 20px;text-align:center;color:#5f6d65">
                    <div class="fw-600 text-sm" style="color:#222b26">Nenhum acordo registrado neste frete</div>
                    <p class="text-xs" style="margin-top:4px">Os acordos são registrados pelo responsável na Central WhatsApp.</p>
                  </div>
                `}
              </section>
            </div>
          </div>
        `}
      </div>
    `;

    return renderShell(state, 'fretes', content);
  }

  // 1. LOGIN & CADASTRO EMPRESARIAL
  function renderWebAuth(state) {
    const mode = state.webAuthTab || 'login';
    const profile = getProfile(state);
    const reg = state.webReg;

    return `
      <div class="ubi-auth-page">
        <header class="ubi-auth-topbar">
          ${Icons.brandLogo({ dark: false, height: 42 })}
        </header>

        <main class="ubi-auth-body">
          <div class="ubi-auth-card stack-md">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;background:#eef1eb;padding:3px;border-radius:8px">
              <button type="button" class="btn btn-xs ${mode === 'login' ? 'btn-primary' : 'btn-ghost'}" data-web-auth-tab="login">Entrar</button>
              <button type="button" class="btn btn-xs ${mode === 'cadastro' ? 'btn-primary' : 'btn-ghost'}" data-web-auth-tab="cadastro">Criar conta</button>
            </div>

            ${mode === 'login' ? `
              <div>
                <h1 style="font-size:22px;font-weight:700;color:#222b26">Olá, ${profile.shortLabel}</h1>
                <p class="text-sm text-secondary" style="margin-top:4px">Acesse o portal de <strong>${profile.fantasia}</strong>.</p>
              </div>

              <form class="stack-md" data-web-login-form="1">
                <div class="field">
                  <label class="field-label" for="w-email">E-mail corporativo</label>
                  <input id="w-email" class="input" type="email" value="${profile.email}" required />
                </div>
                <div class="field">
                  <label class="field-label" for="w-pass">
                    <span>Senha</span>
                    <button type="button" class="btn btn-ghost btn-xs" style="min-height:auto;padding:0;color:#164b35" data-open-modal="forgot-password">Esqueci minha senha</button>
                  </label>
                  <input id="w-pass" class="input" type="password" value="Logistica2026" required />
                </div>
                <button type="submit" class="btn btn-primary btn-lg btn-block">Entrar</button>
              </form>

              <div class="row-between text-xs" style="padding-top:4px">
                <button type="button" class="btn btn-ghost btn-xs" style="padding:0;min-height:auto" data-toast="Se o e-mail estiver cadastrado, enviamos um novo link de confirmação.">Reenviar verificação</button>
                <button type="button" class="btn btn-ghost btn-xs" style="padding:0;min-height:auto;color:#164b35" data-web-screen="dashboard">Acessar painel →</button>
              </div>
            ` : `
              <div>
                <h1 style="font-size:20px;font-weight:700;color:#222b26">Cadastro Empresarial</h1>
                <p class="text-xs text-secondary" style="margin-top:3px">Informe o CNPJ para preenchimento automático dos dados cadastrais.</p>
              </div>

              <form class="stack-sm" data-web-register-form="1">
                <div class="field">
                  <label class="field-label">Perfil da conta <span class="field-req">*</span></label>
                  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
                    <button type="button" class="btn btn-xs ${reg.tipo === 'embarcadora' ? 'btn-primary' : 'btn-outline'}" data-web-reg-type="embarcadora">Embarcadora</button>
                    <button type="button" class="btn btn-xs ${reg.tipo === 'transportadora' ? 'btn-primary' : 'btn-outline'}" data-web-reg-type="transportadora">Transportadora</button>
                    <button type="button" class="btn btn-xs ${reg.tipo === 'agenciador' ? 'btn-primary' : 'btn-outline'}" data-web-reg-type="agenciador">Agenciador PJ</button>
                  </div>
                  ${reg.tipo === 'agenciador' ? '<span class="field-helper">Cadastro exclusivo para Pessoa Jurídica (PJ).</span>' : ''}
                </div>

                <div class="field">
                  <label class="field-label">CNPJ <span class="field-req">*</span></label>
                  <div style="display:flex;gap:6px">
                    <input class="input font-mono" name="cnpj" value="${reg.cnpj}" data-web-reg-field="cnpj" required />
                    <button type="button" class="btn btn-outline btn-sm" data-web-reg-cnpj-lookup="1">Consultar CNPJ</button>
                  </div>
                  <div style="text-align:right">
                    <button type="button" style="border:none;background:none;color:#5a6961;cursor:pointer;font-size:11px;font-weight:500" data-web-reg-cnpj-fallback="1">Preencher manualmente</button>
                  </div>
                </div>

                ${reg.cnpjStatus === 'unavailable' ? `
                  <div class="alert alert-warning" style="padding:9px 11px;font-size:12px">
                    <span>${Icons.alert(15)}</span>
                    <span>Serviço temporariamente indisponível. Preencha manualmente — o cadastro seguirá para revisão manual.</span>
                  </div>
                  <div class="field"><label class="field-label">Razão Social *</label><input class="input" value="${reg.razaoSocial}" data-web-reg-field="razaoSocial" required /></div>
                ` : reg.cnpjConsultado ? `
                  <div style="background:#f4fbf7;border:1px solid #b6ddc6;border-radius:8px;padding:10px 12px" class="stack-xs text-xs">
                    <div class="row-between">
                      <span class="fw-600" style="color:#164b35">${reg.razaoSocial}</span>
                      <span class="badge badge-success">CNPJ Ativo</span>
                    </div>
                    <div class="text-secondary">Abertura: ${reg.abertura} · CNAE: ${reg.cnae}</div>
                    <div class="text-secondary">Endereço: ${reg.endereco}</div>
                  </div>
                ` : ''}

                ${reg.tipo === 'transportadora' ? `
                  <div class="field">
                    <label class="field-label">Número RNTRC (ANTT) <span class="field-req">*</span></label>
                    <input class="input font-mono" value="${reg.rntrc}" data-web-reg-field="rntrc" placeholder="Ex.: 04829173" required />
                  </div>
                ` : ''}

                <div class="grid-2" style="gap:8px">
                  <div class="field"><label class="field-label">Responsável legal *</label><input class="input" value="${reg.respNome}" data-web-reg-field="respNome" required /></div>
                  <div class="field"><label class="field-label">CPF do responsável *</label><input class="input font-mono" value="${reg.respCpf}" data-web-reg-field="respCpf" required /></div>
                </div>

                <div class="grid-2" style="gap:8px">
                  <div class="field"><label class="field-label">E-mail de acesso *</label><input class="input" type="email" value="${reg.email}" data-web-reg-field="email" required /></div>
                  <div class="field"><label class="field-label">Celular / WhatsApp *</label><input class="input font-mono" value="${reg.celular}" data-web-reg-field="celular" required /></div>
                </div>

                <div class="field">
                  <label class="field-label">Senha * <span class="text-xs text-muted">(mín. 8 chars, maiúscula, minúscula e número)</span></label>
                  <input class="input" type="password" value="Logistica2026" required />
                </div>

                <label class="checkbox-row text-xs">
                  <input type="checkbox" checked required />
                  <span>Declaro representar a empresa e aceito os Termos de Uso e Política de Privacidade (LGPD).</span>
                </label>

                <button type="submit" class="btn btn-primary btn-lg btn-block" style="margin-top:4px">Enviar cadastro para análise</button>
              </form>
            `}
          </div>

          <div class="stack-lg" style="padding:12px 0">
            <div>
              ${Icons.brandLogo({ dark: false, height: 76 })}
              <div style="font-size:18px;font-weight:600;color:#164b35;margin-top:14px">
                Unir, Buscar, Integrar Brasil em movimento
              </div>
              <p class="text-sm text-secondary" style="margin-top:8px;max-width:460px;line-height:1.6">
                Publique fretes com modelos compartilhados, acompanhe interessados por anúncio e centralize o WhatsApp da sua equipe comercial.
              </p>
            </div>
          </div>
        </main>
      </div>
    `;
  }

  // SHELL SUPERIOR ENXUTO — 5 ATIVIDADES PRINCIPAIS (IDENTIFICA USUÁRIO + EMPRESA)
  function renderShell(state, activeScreen, contentHtml, opts = {}) {
    const profile = getProfile(state);
    const user = getCurrentUser(state);
    const myConvs = getMyConversations(state);
    const unreadConvs = myConvs.reduce((acc, c) => acc + c.unread, 0);
    const isAccountTab = ['meus-dados', 'usuarios', 'perfil', 'assinatura', 'whatsapp-numeros', 'ia-config', 'avaliacoes', 'seguranca', 'suporte'].includes(activeScreen);
    const isFreightsTab = activeScreen === 'fretes' || activeScreen === 'publicar' || activeScreen === 'frete-detalhe';

    return `
      <div class="ubi-web-page ${opts.viewportLocked ? 'is-viewport-locked' : ''}">
        <header class="ubi-topnav" aria-label="Navegação do Portal Empresarial">
          <div class="ubi-topnav-inner">
            <button type="button" style="appearance:none;border:none;background:transparent;cursor:pointer;padding:0;display:inline-flex;align-items:center" data-web-screen="dashboard" aria-label="UBI Cargas Início">
              ${Icons.brandLogo({ dark: false, height: 38 })}
            </button>

            <nav class="ubi-nav-links">
              <button type="button" class="ubi-nav-link ${activeScreen === 'dashboard' ? 'is-active' : ''}" data-web-screen="dashboard">Página Inicial</button>
              <button type="button" class="ubi-nav-link ${isFreightsTab ? 'is-active' : ''}" data-web-screen="fretes">Meus Fretes</button>
              <button type="button" class="ubi-nav-link ${activeScreen === 'whatsapp' ? 'is-active' : ''}" data-web-screen="whatsapp">
                Central WhatsApp
                ${unreadConvs > 0 ? `<span class="ubi-nav-badge">${unreadConvs}</span>` : ''}
              </button>
              <button type="button" class="ubi-nav-link ${activeScreen === 'indicadores' ? 'is-active' : ''}" data-web-screen="indicadores">Indicadores</button>
              <button type="button" class="ubi-nav-link ${isAccountTab ? 'is-active' : ''}" data-web-screen="meus-dados">Minha Conta</button>
            </nav>

            <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
              <button type="button" class="ubi-user-chip" data-web-screen="meus-dados" title="Minha Conta e Configurações">
                <span class="ubi-avatar">${monogram(user.nome)}</span>
                <span style="text-align:left;line-height:1.2">
                  <span style="display:block;font-size:12.5px;font-weight:600;color:#222b26">${user.nome}</span>
                  <span style="display:block;font-size:11px;color:#5d6b63">${profile.fantasia} · ${user.papel}</span>
                </span>
              </button>
              <button type="button" class="btn btn-ghost btn-xs" style="color:#627068" data-web-screen="login">Sair</button>
            </div>
          </div>
        </header>

        <main class="ubi-main-container ${opts.viewportLocked ? 'is-wpp-container' : ''}">
          ${contentHtml}
        </main>
      </div>
    `;
  }

  // Card de Frete Web Limpo — Identificação discreta do responsável + ações conforme permissão
  function renderWebFreightCard(state, f) {
    const user = getCurrentUser(state);
    const isOwner = canEditFreight(user, f);
    const totalKg = Number(f.pesoKg) || 0;
    const acordos = f.acordos || [];
    const negociadoKg = acordos.reduce((s, a) => s + (Number(a.pesoKg) || 0), 0);
    const acordosCount = acordos.length;

    return `
      <article class="ubi-freight-clean">
        <div class="row-between" style="align-items:flex-start;gap:10px">
          <div style="min-width:0;flex:1">
            <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap">
              <button type="button" class="btn btn-ghost btn-xs font-mono fw-700" style="padding:0;min-height:auto;color:#164b35" data-open-freight-drawer="${f.id}" data-drawer-tab="visao-geral">${f.id}</button>
              <span class="badge ${f.status === 'Ativa' ? 'badge-success' : f.status === 'Pausada' ? 'badge-warning' : f.status === 'Rascunho' ? 'badge-neutral' : 'badge-brand'}">
                ${f.status}${f.motivoEncerramento ? ' · ' + f.motivoEncerramento : ''}
              </span>
              ${f.expiraAlerta && f.status === 'Ativa' ? '<span class="badge badge-warning">Expira hoje</span>' : ''}
            </div>
            <div style="font-size:14.5px;font-weight:600;color:#222b26;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${f.titulo || f.descricao}</div>
            ${f.donoCarga ? `<div class="text-xs" style="color:#7c5c12;margin-top:1px">Dono da carga: ${f.donoCarga}</div>` : ''}
          </div>
          <div style="text-align:right;flex-shrink:0">
            <div class="ubi-price-tag">${f.valorLabel}</div>
            <div class="text-xs text-muted" style="margin-top:2px;font-variant-numeric:tabular-nums">
              ${fmtKg(totalKg)}${negociadoKg > 0 ? ` · <strong style="color:#164b35">${fmtKg(negociadoKg)} negoc.</strong>` : ''}
            </div>
          </div>
        </div>

        <div class="ubi-route" style="cursor:pointer" data-open-freight-drawer="${f.id}" data-drawer-tab="visao-geral">
          <div class="ubi-route-origin">
            <strong>${f.origemCidade}/${f.origemUf}</strong>
            <span class="text-xs text-muted" style="margin-left:6px">${f.distanciaKm.toLocaleString('pt-BR')} km</span>
          </div>
          <div class="ubi-route-dest">
            <strong>${f.destinoCidade}/${f.destinoUf}</strong>
            <span class="text-xs text-muted" style="margin-left:6px">Coleta ${f.coletaData || 'a combinar'}</span>
          </div>
        </div>

        <div class="row-between" style="gap:8px;flex-wrap:wrap">
          <span class="ubi-freight-specs-line" style="flex:1;min-width:140px" title="${buildSpecsSummary(f)}">${buildSpecsSummary(f)}</span>
          <span class="ubi-owner-chip ${isOwner ? 'is-self' : ''}">${isOwner ? 'Você' : f.responsavelNome.split(' ').slice(0, 2).join(' ')}</span>
        </div>

        <div class="ubi-freight-foot">
          <div style="display:flex;align-items:center;gap:10px;min-width:0;flex-wrap:wrap">
            <button type="button" class="ubi-interested-trigger" data-open-freight-drawer="${f.id}" data-drawer-tab="interessados">
              ${Icons.users(13)}
              <span>${f.contatosEfetivos} ${f.contatosEfetivos === 1 ? 'interessado' : 'interessados'}</span>
            </button>
            <span class="ubi-clicks-meta">
              ${f.cliques} cliques${acordosCount ? ` · <strong style="color:#164b35">${acordosCount} acordo${acordosCount > 1 ? 's' : ''}</strong>` : ''}
            </span>
          </div>
          ${renderFreightMenu(state, f)}
        </div>
      </article>
    `;
  }

  // 2. DASHBOARD EMPRESARIAL (OBJETIVO, CONVERSAS INDIVIDUAIS DO USUÁRIO + FRETES DA EMPRESA)
  function renderDashboard(state) {
    const profile = getProfile(state);
    const user = getCurrentUser(state);
    const team = getCompanyTeam(state).filter((u) => u.status === 'Ativo');
    const companyFreights = getCompanyFreights(state);
    const myConvs = getMyConversations(state);
    const period = state.webDashPeriod || '30d';
    const userFilter = state.webDashUser || 'Todos';
    const mult = period === '7d' ? 0.35 : period === '90d' ? 2.6 : 1;

    const activeFreights = companyFreights.filter((f) => f.status === 'Ativa' && (userFilter === 'Todos' || f.responsavelNome === userFilter));
    const totalClicks = Math.round(companyFreights.reduce((s, f) => s + f.cliques, 0) * mult);
    const totalContacts = Math.round(companyFreights.reduce((s, f) => s + f.contatosEfetivos, 0) * mult);
    const totalAcordos = companyFreights.reduce((s, f) => s + (f.acordos || []).length, 0) + Math.round(15 * mult);
    const expiringCount = activeFreights.filter((f) => f.expiraAlerta).length;

    const chartMonths = [
      { m: 'Jul', v: 18, pct: 58 },
      { m: 'Ago', v: 22, pct: 70 },
      { m: 'Set', v: 19, pct: 61 },
      { m: 'Out', v: 26, pct: 84 },
      { m: 'Nov', v: 29, pct: 93 },
      { m: 'Dez', v: 31 + Math.max(0, totalAcordos - 17), pct: 100, hi: true }
    ];

    const content = `
      <div class="ubi-page-header">
        <div>
          <h1 class="ubi-page-title">Olá, ${user.nome.split(' ')[0]}</h1>
          <p class="ubi-page-subtitle">${profile.fantasia} · Fretes da empresa e seus atendimentos individuais.</p>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <select class="select" style="width:auto;min-height:38px;font-size:13px" data-web-dash-period="1" aria-label="Filtrar período">
            <option value="7d" ${period === '7d' ? 'selected' : ''}>Últimos 7 dias</option>
            <option value="30d" ${period === '30d' ? 'selected' : ''}>Últimos 30 dias</option>
            <option value="90d" ${period === '90d' ? 'selected' : ''}>Últimos 90 dias</option>
          </select>
          <select class="select" style="width:auto;min-height:38px;font-size:13px" data-web-dash-user="1" aria-label="Filtrar responsável">
            <option value="Todos" ${userFilter === 'Todos' ? 'selected' : ''}>Toda a equipe</option>
            ${team.map((tm) => `<option value="${tm.nome}" ${userFilter === tm.nome ? 'selected' : ''}>${tm.nome}</option>`).join('')}
          </select>
          ${renderCreateButton(state, 'dash-create', 'Criar anúncio')}
        </div>
      </div>

      <!-- 4 KPIs Essenciais -->
      <div class="ubi-kpi-grid">
        <div class="ubi-kpi-card is-hero">
          <div class="ubi-kpi-label">Fretes Ativos ${Icons.box(16)}</div>
          <div class="ubi-kpi-value">${activeFreights.length}</div>
          <div class="ubi-kpi-sub">${expiringCount > 0 ? `${expiringCount} expira hoje · ` : ''}publicações da empresa</div>
        </div>
        <div class="ubi-kpi-card">
          <div class="ubi-kpi-label">Minhas Conversas</div>
          <div class="ubi-kpi-value">${myConvs.length}</div>
          <div class="ubi-kpi-sub">${myConvs.reduce((s, c) => s + c.unread, 0)} não lidas · seu WhatsApp</div>
        </div>
        <div class="ubi-kpi-card">
          <div class="ubi-kpi-label">Acordos Confirmados</div>
          <div class="ubi-kpi-value">${totalAcordos}</div>
          <div class="ubi-kpi-sub">${state.commercialMetrics.conclusoes} conclusões · ${state.commercialMetrics.naoComparecimentos} não comp.</div>
        </div>
        <div class="ubi-kpi-card">
          <div class="ubi-kpi-label">Cliques e Contatos</div>
          <div class="ubi-kpi-value">${totalContacts}</div>
          <div class="ubi-kpi-sub">${totalClicks} cliques no app · 1.420 motoristas online</div>
        </div>
      </div>

      <!-- Meus Atendimentos Recentes (exclusivamente do usuário autenticado) + Gráfico Mensal -->
      <div class="grid-2" style="gap:18px">
        <section class="ubi-card stack-sm">
          <div class="row-between">
            <h2 style="font-size:16.5px">Meus atendimentos recentes</h2>
            <button type="button" class="btn btn-ghost btn-xs" style="color:#164b35" data-web-screen="whatsapp">Abrir meu WhatsApp →</button>
          </div>
          <div class="ubi-dash-list">
            ${myConvs.length ? myConvs.slice(0, 4).map((c) => {
              const activeSig = (c.aiEvents || []).find((e) => e.status === 'ativo');
              return `
                <div class="ubi-dash-row">
                  <div style="min-width:0;flex:1">
                    <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap">
                      <strong class="text-sm" style="color:#222b26">${c.motoristaNome}</strong>
                      ${c.freightId ? `<span class="font-mono text-xs fw-600" style="color:#164b35">${c.freightId}</span>` : ''}
                      ${c.needsAttention ? '<span class="ubi-wpp-attn-tag">Atenção</span>' : activeSig ? `<span class="badge badge-neutral" style="font-size:10.5px">${activeSig.tipo}</span>` : ''}
                    </div>
                    <div class="text-xs text-secondary" style="margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.preview}</div>
                  </div>
                  <button type="button" class="btn btn-outline btn-xs" data-web-open-conv="${c.id}">Abrir</button>
                </div>
              `;
            }).join('') : `
              <div style="padding:24px 12px;text-align:center" class="text-xs text-muted">
                Nenhuma conversa recebida no seu WhatsApp ainda.
              </div>
            `}
          </div>
        </section>

        <section class="ubi-card stack-md">
          <div class="row-between">
            <div>
              <h2 style="font-size:16.5px">Acordos confirmados por mês</h2>
              <p class="text-xs text-muted">Fechamentos registrados pela equipe</p>
            </div>
            <button type="button" class="btn btn-ghost btn-xs" style="color:#164b35" data-web-screen="indicadores">Indicadores →</button>
          </div>
          <div class="ubi-vchart">
            ${chartMonths.map((b) => `
              <div class="ubi-vbar-col">
                <span class="ubi-vbar-val">${b.v}</span>
                <div class="ubi-vbar ${b.hi ? 'is-highlight' : ''}" style="height:${b.pct}%"></div>
                <span class="ubi-vbar-lbl">${b.m}</span>
              </div>
            `).join('')}
          </div>
          <div class="row-between text-xs text-secondary">
            <span>Conclusões: <strong>${state.commercialMetrics.conclusoes}</strong> · Desistências: <strong>${state.commercialMetrics.desistencias}</strong></span>
            <span>Não comparecimentos: <strong>${state.commercialMetrics.naoComparecimentos}</strong></span>
          </div>
        </section>
      </div>

      <!-- Fretes Ativos da Empresa -->
      <section class="stack-sm">
        <div class="row-between">
          <h2 style="font-size:17px">Fretes ativos da empresa</h2>
          <button type="button" class="btn btn-ghost btn-sm" style="color:#164b35" data-web-screen="fretes">Ver todos em Meus Fretes →</button>
        </div>
        <div class="ubi-freight-grid">
          ${activeFreights.slice(0, 3).map((f) => renderWebFreightCard(state, f)).join('')}
        </div>
      </section>
    `;

    return renderShell(state, 'dashboard', content);
  }

  // 3. MEUS FRETES — PUBLICAÇÕES COMPARTILHADAS DA EMPRESA COM FILTRO DE ESCOPO E RESPONSÁVEL
  function renderFretes(state) {
    const profile = getProfile(state);
    const user = getCurrentUser(state);
    const team = getCompanyTeam(state).filter((u) => u.status === 'Ativo');
    const companyFreights = getCompanyFreights(state);
    const tab = state.webFreteTab || 'Ativa';
    const scope = state.webFreteScope || 'todos'; // todos | meus
    const q = (state.webFreteQuery || '').toLowerCase();
    const resp = state.webFreteResp || 'Todos';
    const sortBy = state.webFreteSort || 'recentes';
    const viewMode = state.webFreteView || 'cards';

    const effectiveResp = scope === 'meus' ? 'Todos' : resp;
    const scopedBase = scope === 'meus'
      ? companyFreights.filter((f) => f.responsavelId === user.id)
      : (effectiveResp !== 'Todos' ? companyFreights.filter((f) => f.responsavelId === effectiveResp) : companyFreights);
    const activeRespObj = effectiveResp !== 'Todos' ? team.find((tm) => tm.id === effectiveResp) : null;

    const counts = {
      Ativa: scopedBase.filter((f) => f.status === 'Ativa').length,
      Pausada: scopedBase.filter((f) => f.status === 'Pausada').length,
      Rascunho: scopedBase.filter((f) => f.status === 'Rascunho').length,
      Encerrada: scopedBase.filter((f) => f.status === 'Encerrada').length,
      Modelos: (state.freightTemplates || []).length
    };

    let filtered = scopedBase.filter((f) => {
      if (f.status !== tab) return false;
      if (q) {
        const hay = `${f.id} ${f.origemCidade} ${f.destinoCidade} ${f.titulo || ''} ${f.descricao || ''} ${f.responsavelNome || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'interessados') {
      filtered = [...filtered].sort((a, b) => (b.contatosEfetivos || 0) - (a.contatosEfetivos || 0));
    } else if (sortBy === 'valor') {
      filtered = [...filtered].sort((a, b) => (Number(b.valorTotal) || 0) - (Number(a.valorTotal) || 0));
    }

    const content = `
      <div class="ubi-page-header">
        <div>
          <h1 class="ubi-page-title">Meus Fretes</h1>
          <p class="ubi-page-subtitle">Publicações de <strong>${profile.fantasia}</strong> · visualize os anúncios da equipe e gerencie os seus.</p>
        </div>
        ${renderCreateButton(state, 'fretes-create', 'Criar anúncio')}
      </div>

      <div class="row-between" style="flex-wrap:wrap;gap:10px">
        <div class="ubi-pill-tabs" role="tablist">
          ${[
            ['Ativa', 'Ativos'],
            ['Pausada', 'Pausados'],
            ['Rascunho', 'Rascunhos'],
            ['Encerrada', 'Encerrados'],
            ['Modelos', 'Modelos']
          ].map(([st, label]) => `
            <button type="button" class="ubi-pill-tab ${tab === st ? 'is-active' : ''}" data-web-frete-tab="${st}">
              ${label} <span class="font-mono" style="opacity:0.78">(${counts[st]})</span>
            </button>
          `).join('')}
        </div>

        ${tab !== 'Modelos' ? `
          <div class="ubi-scope-seg" role="group" aria-label="Filtrar escopo das publicações">
            <button type="button" class="ubi-scope-btn ${scope === 'todos' ? 'is-active' : ''}" data-web-frete-scope="todos">Todos os fretes</button>
            <button type="button" class="ubi-scope-btn ${scope === 'meus' ? 'is-active' : ''}" data-web-frete-scope="meus">Minhas publicações</button>
          </div>
        ` : ''}
      </div>

      ${tab === 'Modelos' ? `
        ${(state.freightTemplates || []).length === 0 ? `
          <div class="ubi-card" style="text-align:center;padding:38px 24px">
            <h3 style="font-size:16px">Nenhum modelo salvo</h3>
            <p class="text-sm text-secondary" style="margin-top:6px">Marque "Salvar também como modelo" ao publicar um frete para reutilizar rotas recorrentes.</p>
            <button type="button" class="btn btn-primary btn-sm" style="margin-top:14px" data-start-blank-freight="1">${Icons.plus(14)} Novo frete</button>
          </div>
        ` : `
          <div class="ubi-tpl-list">
            ${(state.freightTemplates || []).map((tpl) => `
              <div class="ubi-tpl-row" style="cursor:default">
                <div style="min-width:0;flex:1">
                  <div class="fw-600 text-sm" style="color:#222b26">${tpl.nome}</div>
                  <div class="text-xs text-secondary" style="margin-top:2px">
                    ${tpl.origemCidade}/${tpl.origemUf} → ${tpl.destinoCidade}/${tpl.destinoUf} · ${fmtKg(tpl.pesoKg)} · <strong style="color:#164b35">R$ ${Number(tpl.valorTotal).toLocaleString('pt-BR')}</strong>
                  </div>
                  <div class="text-xs text-muted" style="margin-top:2px">Modelo compartilhado da empresa · Atualizado ${tpl.atualizadoEm}</div>
                </div>
                <div style="display:flex;align-items:center;gap:8px;flex-shrink:0">
                  <button type="button" class="btn btn-primary btn-xs" data-apply-pub-template="${tpl.id}">Usar modelo</button>
                  <button type="button" class="btn btn-ghost btn-xs" style="color:#a52222" data-delete-template="${tpl.id}" title="Excluir modelo">${Icons.trash(14)}</button>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      ` : `
        <div class="ubi-card row-between" style="padding:12px 16px;flex-wrap:wrap;gap:10px">
          <div class="row-wrap" style="flex:1;gap:10px">
            <input class="input" style="max-width:300px;min-height:38px;font-size:13px" placeholder="Buscar por código, rota ou carga..." value="${state.webFreteQuery || ''}" data-web-frete-search="1" />
            ${scope === 'todos' ? `
              <select class="select" style="width:auto;min-height:38px;font-size:13px" data-web-frete-resp="1" aria-label="Filtrar por responsável">
                <option value="Todos" ${effectiveResp === 'Todos' ? 'selected' : ''}>Todos os responsáveis</option>
                ${team.map((tm) => `<option value="${tm.id}" ${effectiveResp === tm.id ? 'selected' : ''}>${tm.nome}${tm.id === user.id ? ' (Você)' : ''}</option>`).join('')}
              </select>
            ` : ''}
            ${activeRespObj ? `
              <button type="button" class="ubi-filter-active-chip" data-clear-frete-resp="1" title="Limpar filtro de responsável">
                <span>Responsável: ${activeRespObj.nome.split(' ')[0]}</span>
                ${Icons.close(12)}
              </button>
            ` : ''}
            <select class="select" style="width:auto;min-height:38px;font-size:13px" data-web-frete-sort="1" aria-label="Ordenar anúncios">
              <option value="recentes" ${sortBy === 'recentes' ? 'selected' : ''}>Mais recentes</option>
              <option value="interessados" ${sortBy === 'interessados' ? 'selected' : ''}>Mais interessados</option>
              <option value="valor" ${sortBy === 'valor' ? 'selected' : ''}>Maior valor</option>
            </select>
          </div>
          <div style="display:inline-flex;gap:4px;background:#f0f3ee;padding:3px;border-radius:8px">
            <button type="button" class="btn btn-xs ${viewMode === 'cards' ? 'btn-primary' : 'btn-ghost'}" data-web-frete-view="cards">${Icons.grid(13)} Cards</button>
            <button type="button" class="btn btn-xs ${viewMode === 'table' ? 'btn-primary' : 'btn-ghost'}" data-web-frete-view="table">${Icons.list(13)} Tabela</button>
          </div>
        </div>

        ${filtered.length === 0 ? `
          <div class="ubi-card" style="text-align:center;padding:40px 24px">
            <h3 style="font-size:16px">Nenhum frete nesta visualização</h3>
            <p class="text-sm text-secondary" style="margin-top:6px">Crie um novo anúncio ou ajuste os filtros de busca.</p>
            <button type="button" class="btn btn-primary btn-sm" style="margin-top:14px" data-start-blank-freight="1">${Icons.plus(14)} Novo frete</button>
          </div>
        ` : viewMode === 'cards' ? `
          <div class="ubi-freight-grid">
            ${filtered.map((f) => renderWebFreightCard(state, f)).join('')}
          </div>
        ` : `
          <div class="ubi-card ubi-card-flush">
            <div class="table-wrap" style="border:none">
              <table class="adm-table">
                <thead>
                  <tr><th>Código</th><th>Rota</th><th>Carga / Peso</th><th>Valor</th><th>Cliques / Interessados</th><th>Responsável</th><th style="text-align:right">Ações</th></tr>
                </thead>
                <tbody>
                  ${filtered.map((f) => {
                    const negKg = (f.acordos || []).reduce((s, a) => s + (Number(a.pesoKg) || 0), 0);
                    return `
                    <tr>
                      <td style="white-space:nowrap">
                        <button type="button" class="btn btn-ghost btn-xs font-mono fw-700" style="padding:0;min-height:auto;color:#164b35" data-open-freight-drawer="${f.id}" data-drawer-tab="visao-geral">${f.id}</button>
                        <div class="text-xs text-muted">${f.publicadoHa}</div>
                      </td>
                      <td>
                        <div class="fw-600">${f.origemCidade}/${f.origemUf} → ${f.destinoCidade}/${f.destinoUf}</div>
                        <div class="text-xs text-muted">${f.distanciaKm.toLocaleString('pt-BR')} km · Coleta ${f.coletaData || 'a combinar'}</div>
                      </td>
                      <td>
                        <div class="fw-500">${f.titulo}</div>
                        <div class="text-xs text-muted">${fmtKg(f.pesoKg)}${negKg > 0 ? ` · ${fmtKg(negKg)} negoc.` : ''}</div>
                      </td>
                      <td style="white-space:nowrap">
                        <div class="fw-700" style="color:#164b35;font-variant-numeric:tabular-nums">${f.valorLabel}</div>
                        <div class="text-xs text-muted">${f.anttPiso ? 'ANTT R$ ' + f.anttPiso.toLocaleString('pt-BR') : 'ANTT n/d'}</div>
                      </td>
                      <td style="white-space:nowrap">
                        <button type="button" class="ubi-interested-trigger" style="padding:4px 9px" data-open-freight-drawer="${f.id}" data-drawer-tab="interessados">
                          ${f.contatosEfetivos} interessados
                        </button>
                        <div class="text-xs text-muted" style="margin-top:3px">${f.cliques} cliques</div>
                      </td>
                      <td class="text-xs">${f.responsavelNome}</td>
                      <td style="text-align:right;white-space:nowrap">${renderFreightMenu(state, f)}</td>
                    </tr>
                  `;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `}
      `}
    `;

    return renderShell(state, 'fretes', content);
  }

  // 4. FORMULÁRIO ÚNICO DE PUBLICAÇÃO (SEÇÕES NATURAIS + BARRA FIXA COM SALVAR MODELO)
  function renderPublicar(state) {
    const profile = getProfile(state);
    const form = state.pubForm;
    const isEditing = Boolean(form.editingId);
    const vTab = state.pubVeicTab || 'Pesados';
    const cTab = state.pubCarrTab || 'Abertas';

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
    const user = getCurrentUser(state);
    const myWa = getMyWhatsApp(state);
    const saveAsModel = Boolean(form.saveAsModel);
    const extraOpen = Boolean(state.pubExtraOpen);

    const content = `
      <div class="ubi-pub-wrap">
        <div class="ubi-breadcrumb">
          <button type="button" data-web-screen="fretes">Meus Fretes</button>
          <span>›</span>
          <span>${isEditing ? `Editar ${form.editingId}` : 'Publicar frete'}</span>
        </div>

        <div class="ubi-page-header" style="margin-bottom:0">
          <div>
            <h1 class="ubi-page-title">${isEditing ? `Editar frete ${form.editingId}` : 'Publicar frete'}</h1>
            <p class="ubi-page-subtitle">${profile.fantasia} (${profile.shortLabel})</p>
          </div>
          ${!isEditing ? `
            <button type="button" class="btn btn-outline btn-sm" data-open-template-picker="1">
              ${Icons.bookmark(14)} Preencher com modelo
            </button>
          ` : ''}
        </div>

        <div class="ubi-pub-publisher-bar">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span>Responsável pela publicação: <strong>${user.nome}</strong></span>
            <span class="text-muted">·</span>
            <span>Contato WhatsApp: <strong class="font-mono" style="color:#164b35">${myWa.numero}</strong></span>
          </div>
          <span class="badge ${myWa.status === 'Conectado' ? 'badge-success' : 'badge-warning'}">${myWa.status === 'Conectado' ? 'WhatsApp conectado' : 'Conexão pendente'}</span>
        </div>

        ${form.sourceTemplateName ? `
          <div class="alert alert-info" style="padding:10px 14px;font-size:13px">
            <span>${Icons.bookmark(15)}</span>
            <span>Preenchido a partir do modelo <strong>${form.sourceTemplateName}</strong>. Este novo anúncio será publicado em seu nome (${user.nome}) sem alterar o modelo original.</span>
          </div>
        ` : ''}

        <datalist id="ubi-cities-list">
          ${CITY_SUGGESTIONS.map((c) => `<option value="${c}"></option>`).join('')}
        </datalist>

        <form class="stack-md ubi-pub-form-wrap" data-web-pub-form="1">
          <div class="ubi-pub-stack-v11">
            ${profile.id === 'agenciador' ? `
              <section class="ubi-pub-card-v11" style="background:#fdf9ec;border-color:#e8d69c">
                <div class="ubi-pub-sec-head" style="margin-bottom:0">
                  <div>
                    <h2 class="ubi-pub-sec-title" style="color:#7c5400">Empresa representada</h2>
                    <p class="ubi-pub-sec-hint">Informe a embarcadora proprietária da carga.</p>
                  </div>
                  <span class="badge badge-accent">Agenciador PJ</span>
                </div>
                <div class="field" style="max-width:540px">
                  <label class="field-label">Dono da carga <span class="field-req">*</span></label>
                  <select class="select" data-pub-field="donoCarga" required>
                    ${(profile.empresasRepresentadas || []).map((r) => `
                      <option value="${r.razao}" ${form.donoCarga === r.razao ? 'selected' : ''}>${r.razao} · ${r.cidadeUf}</option>
                    `).join('')}
                  </select>
                </div>
              </section>
            ` : ''}

            <!-- 1. ROTA E PROGRAMAÇÃO (DATAS SEMPRE VISÍVEIS) -->
            <section class="ubi-pub-card-v11">
              <div class="ubi-pub-sec-head" style="margin-bottom:0">
                <div style="display:flex;align-items:center;gap:10px">
                  <span class="ubi-pub-step-badge">1</span>
                  <div>
                    <h2 class="ubi-pub-sec-title">Rota e programação</h2>
                    <p class="ubi-pub-sec-hint">${distKm ? `Distância estimada: ${distKm.toLocaleString('pt-BR')} km` : 'Informe origem, destino e datas previstas da viagem.'}</p>
                  </div>
                </div>
                <div style="display:inline-flex;gap:4px;background:#f0f3ee;padding:3px;border-radius:7px">
                  <button type="button" class="btn btn-xs ${form.localizacaoTipo !== 'rural' ? 'btn-primary' : 'btn-ghost'}" data-pub-loc-type="cep">Endereço / CEP</button>
                  <button type="button" class="btn btn-xs ${form.localizacaoTipo === 'rural' ? 'btn-primary' : 'btn-ghost'}" data-pub-loc-type="rural">Área rural / Coordenadas</button>
                </div>
              </div>

              <div class="grid-2" style="gap:14px">
                <div class="field">
                  <label class="field-label">Origem (Cidade/UF) <span class="field-req">*</span></label>
                  <input class="input" list="ubi-cities-list" value="${origFull}" data-pub-field="origemCityUf" placeholder="Ex.: Sorriso/MT" required />
                </div>
                <div class="field">
                  <label class="field-label">Destino (Cidade/UF) <span class="field-req">*</span></label>
                  <input class="input" list="ubi-cities-list" value="${destFull}" data-pub-field="destinoCityUf" placeholder="Ex.: Paranaguá/PR" required />
                </div>
              </div>

              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px">
                ${form.localizacaoTipo === 'rural' ? `
                  <div class="field" style="grid-column:span 2">
                    <label class="field-label">Coordenadas da coleta (Lat, Long) <span class="field-req">*</span></label>
                    <div style="display:flex;gap:8px">
                      <input class="input font-mono" value="${form.origemCoords || ''}" data-pub-field="origemCoords" placeholder="-12.5425, -55.7211" required />
                      <button type="button" class="btn btn-outline btn-sm" data-toast="Ponto rural marcado (-12.5425, -55.7211).">${Icons.mapPin(14)} Marcar</button>
                    </div>
                  </div>
                ` : `
                  <div class="field">
                    <label class="field-label">CEP de origem (opcional)</label>
                    <div style="display:flex;gap:6px">
                      <input class="input font-mono" value="${form.origemCep || ''}" data-pub-field="origemCep" placeholder="00000-000" />
                      <button type="button" class="btn btn-outline btn-sm" data-sim-viacep="origem">Buscar</button>
                    </div>
                  </div>
                  <div class="field">
                    <label class="field-label">Referência do local (opcional)</label>
                    <input class="input" value="${form.origemLocal || ''}" data-pub-field="origemLocal" placeholder="Ex.: Terminal, fazenda ou rodovia" />
                  </div>
                `}
                <div class="field">
                  <label class="field-label">Data de coleta</label>
                  <input class="input font-mono" value="${form.coletaData || ''}" data-pub-field="coletaData" placeholder="DD/MM/AAAA" />
                </div>
                <div class="field">
                  <label class="field-label">Previsão de entrega</label>
                  <input class="input font-mono" value="${form.entregaData || ''}" data-pub-field="entregaData" placeholder="DD/MM/AAAA" />
                </div>
              </div>
            </section>

            <!-- 2. INFORMAÇÕES DA CARGA -->
            <section class="ubi-pub-card-v11">
              <div class="ubi-pub-sec-head" style="margin-bottom:0">
                <div style="display:flex;align-items:center;gap:10px">
                  <span class="ubi-pub-step-badge">2</span>
                  <h2 class="ubi-pub-sec-title">Informações da carga</h2>
                </div>
                <label class="checkbox-row text-sm" style="cursor:pointer">
                  <input type="checkbox" ${form.aceitaParcial ? 'checked' : ''} data-pub-check="aceitaParcial" />
                  <span>Aceita negociação parcial</span>
                </label>
              </div>

              <div class="ubi-pub-row-cargo">
                <div class="field">
                  <label class="field-label">Peso da carga (kg) <span class="field-req">*</span></label>
                  <input class="input font-mono" type="number" min="1" value="${form.pesoKg || ''}" data-pub-field="pesoKg" placeholder="Ex.: 37000" required />
                  ${pesoNum > 0 ? `<span class="field-helper">Exibido ao motorista como ${fmtKg(pesoNum)}</span>` : ''}
                </div>
                <div class="field">
                  <label class="field-label">Título da carga <span class="field-req">*</span></label>
                  <input class="input" value="${form.titulo || ''}" data-pub-field="titulo" placeholder="Ex.: Soja em grãos — Safra 2026" required />
                </div>
              </div>

              <div class="field">
                <label class="field-label">Descrição e orientações de carregamento</label>
                <textarea class="textarea" rows="2" data-pub-field="descricao" placeholder="Horário de balança, agendamento de descarga, observações...">${form.descricao || ''}</textarea>
              </div>
            </section>

            <!-- 3. VALOR E PAGAMENTO + PISO ANTT CONTEXTUAL (SEM REDUNDÂNCIA NO ADIANTAMENTO) -->
            <section class="ubi-pub-card-v11">
              <div class="ubi-pub-sec-head" style="margin-bottom:0">
                <div style="display:flex;align-items:center;gap:10px">
                  <span class="ubi-pub-step-badge">3</span>
                  <h2 class="ubi-pub-sec-title">Valor e pagamento</h2>
                </div>
              </div>

              <div class="ubi-pub-row-price">
                <div class="field">
                  <label class="field-label">Valor anunciado (R$) <span class="field-req">*</span></label>
                  <input class="input font-mono" type="number" min="1" value="${form.valor || ''}" data-pub-field="valor" placeholder="Ex.: 15800" required />
                </div>
                <div class="field">
                  <label class="field-label">Adiantamento (%)</label>
                  <input class="input font-mono" type="number" min="0" max="100" value="${form.adiantamentoPct ?? ''}" data-pub-field="adiantamentoPct" placeholder="70" />
                </div>
                <div class="field">
                  <label class="field-label">Condição complementar de pagamento</label>
                  <input class="input" value="${form.pagamentoCondicao || ''}" data-pub-field="pagamentoCondicao" placeholder="Ex.: Saldo na descarga via PIX ou carta-frete" />
                </div>
              </div>

              <!-- Piso Mínimo ANTT contextual e proporcional (informativo, não bloqueia publicação) -->
              <div class="ubi-pub-antt-strip ${abaixoPiso ? 'is-warn' : ''}">
                <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                  <span class="text-xs fw-600" style="color:#164b35;display:inline-flex;align-items:center;gap:5px">${Icons.shield(14)} Referência piso ANTT</span>
                  <select class="select" style="width:auto;min-height:32px;font-size:12px;padding:2px 8px" data-pub-field="anttEixos" aria-label="Eixos de referência ANTT">
                    <option value="" ${!form.anttEixos ? 'selected' : ''}>Eixos (opcional)</option>
                    <option value="2" ${String(form.anttEixos) === '2' ? 'selected' : ''}>2 eixos</option>
                    <option value="3" ${String(form.anttEixos) === '3' ? 'selected' : ''}>3 eixos</option>
                    <option value="5" ${String(form.anttEixos) === '5' ? 'selected' : ''}>5 eixos</option>
                    <option value="6" ${String(form.anttEixos) === '6' ? 'selected' : ''}>6 eixos</option>
                    <option value="7" ${String(form.anttEixos) === '7' ? 'selected' : ''}>7 eixos</option>
                    <option value="9" ${String(form.anttEixos) === '9' ? 'selected' : ''}>9 eixos</option>
                  </select>
                  <select class="select" style="width:auto;min-height:32px;font-size:12px;padding:2px 8px" data-pub-field="anttCategoria" aria-label="Categoria ANTT">
                    ${Data.taxonomy.anttCategorias.map((c) => `<option value="${c}" ${form.anttCategoria === c ? 'selected' : ''}>${c}</option>`).join('')}
                  </select>
                </div>
                <div class="text-xs" style="text-align:right">
                  ${pisoCalculado ? `
                    <strong style="font-size:13.5px;color:${abaixoPiso ? '#8a5e00' : '#164b35'};font-variant-numeric:tabular-nums">R$ ${pisoCalculado.toLocaleString('pt-BR')}</strong>
                    ${abaixoPiso ? '<span style="color:#8a5e00;margin-left:6px">· Abaixo da referência estimada</span>' : '<span class="text-muted" style="margin-left:6px">· Estimativa de referência</span>'}
                  ` : `<span class="text-muted">Informe rota e eixos para consultar referência</span>`}
                </div>
              </div>
            </section>

            <!-- 4. VEÍCULOS, CARROCERIAS E EQUIPAMENTOS (SELETOR VISUAL 15 × 18 OPCIONAL) -->
            ${(() => {
              const Vectors = window.UBI.VehicleVectors;
              const vList = Data.taxonomy.veiculos[vTab] || [];
              const cList = Data.taxonomy.carrocerias[cTab] || [];
              const selV = form.veiculos || [];
              const selC = form.carrocerias || [];
              const allVTabSelected = vList.length > 0 && vList.every((v) => selV.includes(v));
              const allCTabSelected = cList.length > 0 && cList.every((c) => selC.includes(c));
              return `
            <section class="ubi-pub-card-v11">
              <div class="ubi-pub-sec-head" style="margin-bottom:0">
                <div style="display:flex;align-items:center;gap:10px">
                  <span class="ubi-pub-step-badge">4</span>
                  <div>
                    <h2 class="ubi-pub-sec-title">Veículos, carrocerias e equipamentos</h2>
                    <p class="ubi-pub-sec-hint">Opcional — seleções múltiplas permanecem salvas ao alternar entre categorias.</p>
                  </div>
                </div>
              </div>

              <!-- 4A. Seleção visual de veículos (15 tipos) -->
              <div class="stack-sm">
                <div class="row-between" style="flex-wrap:wrap;gap:8px">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    <span class="text-sm fw-600" style="color:#222b26">Veículos desejados</span>
                    <div class="ubi-scope-seg" role="tablist">
                      ${Object.entries(Data.taxonomy.veiculos).map(([cat, arr]) => {
                        const catSel = arr.filter((x) => selV.includes(x)).length;
                        return `<button type="button" class="ubi-scope-btn ${vTab === cat ? 'is-active' : ''}" data-pub-vtab="${cat}">${cat} (${arr.length})${catSel ? ` · ${catSel}` : ''}</button>`;
                      }).join('')}
                    </div>
                  </div>
                  <button type="button" class="btn btn-ghost btn-xs" style="color:#164b35" data-pub-toggle-cat="veiculos" data-pub-cat="${vTab}">
                    ${allVTabSelected ? `Desmarcar ${vTab}` : `Selecionar todos em ${vTab}`}
                  </button>
                </div>

                <div class="ubi-vsel-grid">
                  ${vList.map((v) => {
                    const active = selV.includes(v);
                    const meta = (Data.taxonomy.veiculosMeta || {})[v] || {};
                    const displayName = v.replace(' (até 650 kg)', '');
                    return `
                      <button type="button" class="ubi-vsel-card ${active ? 'is-selected' : ''}" data-pub-toggle-arr="veiculos" data-pub-val="${v}" aria-pressed="${active}">
                        <span class="ubi-vsel-check">${active ? Icons.check(11) : ''}</span>
                        <div class="ubi-vsel-svg">${Vectors ? Vectors.vehicle(v, 78, 34) : Icons.truck(22)}</div>
                        <div class="ubi-vsel-name">${displayName}</div>
                        <div class="ubi-vsel-meta">${meta.eixos || 2} eixos · ${Vectors ? Vectors.formatCap(meta.capKg) : ''}</div>
                      </button>
                    `;
                  }).join('')}
                </div>

                ${selV.length ? `
                  <div class="ubi-vsel-summary">
                    <span class="text-xs fw-600 text-muted">Veículos selecionados (${selV.length}):</span>
                    ${selV.map((v) => `
                      <button type="button" class="ubi-vsel-pill" data-pub-toggle-arr="veiculos" data-pub-val="${v}" title="Remover ${v}">
                        <span>${v.replace(' (até 650 kg)', '')}</span> ${Icons.close(11)}
                      </button>
                    `).join('')}
                  </div>
                ` : ''}
              </div>

              <!-- 4B. Seleção visual de carrocerias (18 tipos) -->
              <div class="stack-sm" style="padding-top:12px;border-top:1px solid #ecf0ea">
                <div class="row-between" style="flex-wrap:wrap;gap:8px">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    <span class="text-sm fw-600" style="color:#222b26">Carrocerias desejadas</span>
                    <div class="ubi-scope-seg" role="tablist">
                      ${Object.entries(Data.taxonomy.carrocerias).map(([cat, arr]) => {
                        const catSel = arr.filter((x) => selC.includes(x)).length;
                        return `<button type="button" class="ubi-scope-btn ${cTab === cat ? 'is-active' : ''}" data-pub-ctab="${cat}">${cat} (${arr.length})${catSel ? ` · ${catSel}` : ''}</button>`;
                      }).join('')}
                    </div>
                  </div>
                  <button type="button" class="btn btn-ghost btn-xs" style="color:#164b35" data-pub-toggle-cat="carrocerias" data-pub-cat="${cTab}">
                    ${allCTabSelected ? `Desmarcar ${cTab}` : `Selecionar todas em ${cTab}`}
                  </button>
                </div>

                <div class="ubi-vsel-grid">
                  ${cList.map((c) => {
                    const active = selC.includes(c);
                    return `
                      <button type="button" class="ubi-vsel-card ${active ? 'is-selected' : ''}" data-pub-toggle-arr="carrocerias" data-pub-val="${c}" aria-pressed="${active}">
                        <span class="ubi-vsel-check">${active ? Icons.check(11) : ''}</span>
                        <div class="ubi-vsel-svg">${Vectors ? Vectors.bodywork(c, 72, 32) : Icons.box(20)}</div>
                        <div class="ubi-vsel-name">${c}</div>
                      </button>
                    `;
                  }).join('')}
                </div>

                ${selC.length ? `
                  <div class="ubi-vsel-summary">
                    <span class="text-xs fw-600 text-muted">Carrocerias selecionadas (${selC.length}):</span>
                    ${selC.map((c) => `
                      <button type="button" class="ubi-vsel-pill" data-pub-toggle-arr="carrocerias" data-pub-val="${c}" title="Remover ${c}">
                        <span>${c}</span> ${Icons.close(11)}
                      </button>
                    `).join('')}
                  </div>
                ` : ''}
              </div>

              <!-- 4C. Requisitos do equipamento (contextualizados junto aos veículos) -->
              <div class="m-v11-recessed row-between" style="flex-wrap:wrap;gap:12px">
                <span class="text-xs fw-600" style="color:#164b35">Requisitos do equipamento (opcional)</span>
                <div class="row-wrap" style="gap:16px">
                  <label class="checkbox-row" style="cursor:pointer"><input type="checkbox" ${form.rastreador ? 'checked' : ''} data-pub-check="rastreador" /><span class="text-sm">Rastreador</span></label>
                  <label class="checkbox-row" style="cursor:pointer"><input type="checkbox" ${form.lona ? 'checked' : ''} data-pub-check="lona" /><span class="text-sm">Lona</span></label>
                  <label class="checkbox-row" style="cursor:pointer"><input type="checkbox" ${form.refrigeracao ? 'checked' : ''} data-pub-check="refrigeracao" /><span class="text-sm">Refrigeração</span></label>
                </div>
              </div>
            </section>
              `;
            })()}
          </div>

          <!-- BARRA FIXA INFERIOR DE AÇÕES + SALVAR COMO MODELO -->
          <div class="ubi-pub-actionbar">
            <div style="display:flex;align-items:center;gap:8px">
              <button type="button" class="btn btn-ghost btn-sm" data-cancel-pub="1">Cancelar</button>
              <button type="button" class="btn btn-outline btn-sm" data-pub-submit="Rascunho">Salvar rascunho</button>
            </div>

            <div class="ubi-pub-model-toggle">
              ${!isEditing ? `
                <label class="checkbox-row text-sm" style="cursor:pointer">
                  <input type="checkbox" ${saveAsModel ? 'checked' : ''} data-toggle-pub-save-model="1" />
                  <span>Salvar também como modelo</span>
                </label>
                ${saveAsModel ? `
                  <input class="input ubi-pub-model-input" value="${form.modelName || ''}" data-pub-field="modelName" placeholder="Nome do modelo *" required aria-label="Nome do modelo" />
                ` : ''}
              ` : ''}
              <button type="submit" class="btn btn-primary">
                ${isEditing ? 'Salvar alterações' : saveAsModel ? 'Salvar como modelo e publicar' : 'Publicar frete'}
              </button>
            </div>
          </div>
        </form>
      </div>
    `;

    return renderShell(state, 'publicar', content);
  }

  // 5. CENTRAL WHATSAPP INDIVIDUAL POR USUÁRIO (SEM FILA COMPARTILHADA NEM TRANSFERÊNCIA)
  function renderWhatsApp(state) {
    const user = getCurrentUser(state);
    const myWa = getMyWhatsApp(state);
    const myConvs = getMyConversations(state);
    const filter = state.wppFilter || 'todas';
    const q = (state.wppQuery || '').toLowerCase();

    const convs = myConvs.filter((c) => {
      if (filter === 'nao_lidas' && !(c.unread > 0)) return false;
      if (filter === 'atencao' && !c.needsAttention) return false;
      if (filter === 'sem_frete' && c.freightId) return false;
      if (filter === 'janela' && c.window24hOpen) return false;
      if (q) {
        const hay = `${c.motoristaNome} ${c.telefone} ${c.freightId || ''} ${c.preview} ${c.veiculo}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const activeConv = myConvs.find((c) => c.id === state.activeConvId) || myConvs[0] || null;
    const corrFreight = activeConv && activeConv.freightId ? state.freights.find((f) => f.id === activeConv.freightId) : null;
    const corrNegKg = corrFreight ? (corrFreight.acordos || []).reduce((s, a) => s + (Number(a.pesoKg) || 0), 0) : 0;
    const suggestions = activeConv ? (activeConv.aiSuggestions || []) : [];
    const suggestOpen = state.wppAiSuggestOpen !== false;
    const hist = activeConv ? (activeConv.historicoEmpresa || { contatos: 1, acordos: 0, conclusoes: 0, desistencia: 0, naoComparecimento: 0 }) : null;
    const expandedSignals = state.wppExpandedSignals || {};
    const dotClass = myWa.status === 'Conectado' ? '' : myWa.status === 'Falha de conexão' ? 'is-err' : 'is-off';

    const content = `
      <div class="row-between" style="flex-wrap:wrap;gap:10px;flex-shrink:0">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <h1 style="font-size:21px;font-weight:700;color:#222b26">Central WhatsApp</h1>
          <span class="ubi-wpp-my-pill" title="Acesso exclusivo às suas conversas">
            <span class="ubi-wpp-status-dot ${dotClass}"></span>
            <span><strong>${user.nome.split(' ')[0]}</strong> · <span class="font-mono">${myWa.numero}</span></span>
            <span class="text-xs text-muted">· ${myWa.status}</span>
          </span>
        </div>
        <div style="display:flex;gap:8px">
          <button type="button" class="btn btn-outline btn-xs" data-web-screen="whatsapp-numeros">${Icons.whatsapp(14)} Meu WhatsApp</button>
          <button type="button" class="btn btn-outline btn-xs" data-web-screen="ia-config">${Icons.sparkles(14)} IA ${state.aiConfig.enabled ? 'Ativa' : 'Desligada'}</button>
        </div>
      </div>

      ${myWa.status !== 'Conectado' ? `
        <section class="ubi-card" style="padding:40px 24px;text-align:center">
          <div style="color:#8a5e00;margin-bottom:8px">${Icons.whatsapp(28)}</div>
          <h2 style="font-size:17px;color:#222b26">Seu WhatsApp está ${myWa.status.toLowerCase()}</h2>
          <p class="text-sm text-secondary" style="margin-top:5px;max-width:460px;margin-inline:auto">
            Conecte seu número individual para responder motoristas interessados nos seus fretes.
          </p>
          <button type="button" class="btn btn-whatsapp btn-sm" style="margin-top:14px" data-open-modal="connect-whatsapp-qr" data-wa-id="${myWa.id}">
            ${Icons.whatsapp(14)} ${myWa.status === 'Falha de conexão' ? 'Reconectar WhatsApp' : 'Conectar WhatsApp'}
          </button>
        </section>
      ` : !activeConv ? `
        <section class="ubi-card" style="padding:44px 24px;text-align:center">
          <h2 style="font-size:17px;color:#222b26">Nenhuma conversa no seu WhatsApp ainda</h2>
          <p class="text-sm text-secondary" style="margin-top:5px">Quando um motorista entrar em contato por um frete publicado por você (${user.nome}), a conversa aparecerá aqui.</p>
        </section>
      ` : `
        <div class="wpp-mobile-tabs" role="tablist" aria-label="Alternar painel da Central WhatsApp">
          <button type="button" class="wpp-mobile-tab ${(state.wppMobilePane || 'chat') === 'list' ? 'is-active' : ''}" data-wpp-mobile-pane="list">
            Conversas (${myConvs.length})${myConvs.reduce((s, c) => s + (c.unread || 0), 0) > 0 ? `<span class="wpp-unread-badge">${myConvs.reduce((s, c) => s + (c.unread || 0), 0)}</span>` : ''}
          </button>
          <button type="button" class="wpp-mobile-tab ${(state.wppMobilePane || 'chat') === 'chat' ? 'is-active' : ''}" data-wpp-mobile-pane="chat">
            Chat
          </button>
          <button type="button" class="wpp-mobile-tab ${(state.wppMobilePane || 'chat') === 'context' ? 'is-active' : ''}" data-wpp-mobile-pane="context">
            Frete &amp; Histórico
          </button>
        </div>

        <section class="ubi-wpp-desk" data-mobile-pane="${state.wppMobilePane || 'chat'}" aria-label="Suas conversas do WhatsApp">
          <!-- Coluna 1: Minhas Conversas (exclusivamente do usuário autenticado) -->
          <div class="ubi-wpp-col is-list">
            <div style="padding:10px 12px;border-bottom:1px solid #e8ede6" class="stack-xs">
              <input class="input" style="min-height:36px;font-size:12.5px" placeholder="Buscar motorista, telefone ou frete..." value="${state.wppQuery || ''}" data-wpp-search="1" />
              <div class="ubi-wpp-filter-tabs" role="tablist">
                ${[
                  ['todas', 'Todas'],
                  ['nao_lidas', 'Não lidas'],
                  ['atencao', 'Atenção'],
                  ['janela', 'Fora 24h']
                ].map(([id, label]) => `
                  <button type="button" class="ubi-wpp-ftab ${filter === id ? 'is-active' : ''}" data-wpp-filter="${id}">${label}</button>
                `).join('')}
              </div>
            </div>

            <div class="scroll-y" style="flex:1">
              ${convs.length ? convs.map((c) => `
                <button type="button" class="ubi-wpp-item ${c.id === activeConv.id ? 'is-active' : ''}" data-select-conv="${c.id}">
                  <div class="row-between" style="gap:6px">
                    <strong class="text-sm" style="color:#222b26;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.motoristaNome}</strong>
                    <span class="text-xs text-muted" style="flex-shrink:0;font-variant-numeric:tabular-nums">${c.lastTime}</span>
                  </div>
                  <div class="row-between text-xs" style="gap:6px">
                    <span style="color:${c.freightId ? '#164b35' : '#8a5e00'};font-weight:600">${c.freightId || 'Sem frete'}</span>
                    ${!c.window24hOpen
                      ? '<span class="text-muted">Fora 24h</span>'
                      : c.needsAttention
                        ? '<span class="ubi-wpp-attn-tag">Sua atenção</span>'
                        : `<span class="text-muted">${c.aiPaused ? 'Manual' : 'IA ativa'}</span>`}
                  </div>
                  <div class="row-between" style="gap:6px">
                    <span class="text-xs text-secondary" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c.preview}</span>
                    ${c.unread > 0 ? `<span class="wpp-unread-badge">${c.unread}</span>` : ''}
                  </div>
                </button>
              `).join('') : '<div style="padding:24px 14px;text-align:center" class="text-xs text-muted">Nenhuma conversa neste filtro.</div>'}
            </div>
          </div>

          <!-- Coluna 2: Conversa (cores autênticas do WhatsApp real) -->
          <div class="ubi-wpp-col is-thread">
            <div class="row-between wpp-thread-head">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1">
                <button type="button" class="wpp-mobile-back-btn" data-wpp-mobile-pane="list" aria-label="Voltar para lista de conversas">
                  ${Icons.arrowLeft(16)}
                </button>
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    <strong style="font-size:14.5px;color:#222b26">${activeConv.motoristaNome}</strong>
                    <span class="text-xs" style="color:${activeConv.cadastrado ? '#287d50' : '#8a5e00'};font-weight:500">
                      ${activeConv.cadastrado ? `Verificado · ★ ${activeConv.reputacao || '4.8'}` : 'Contato externo'}
                    </span>
                  </div>
                  <div class="text-xs text-muted">${activeConv.veiculo}</div>
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                ${activeConv.needsAttention ? '<span class="ubi-wpp-attn-tag">Aguardando sua atenção</span>' : ''}
                <button type="button" class="btn btn-xs ${activeConv.aiPaused ? 'btn-outline' : 'btn-primary'}" data-toggle-conv-ai="${activeConv.id}">
                  ${Icons.sparkles(12)} ${activeConv.aiPaused ? 'Retomar IA' : 'Pausar IA'}
                </button>
              </div>
            </div>

            <div class="scroll-y ubi-wpp-canvas" id="wpp-messages-scroll">
              ${activeConv.messages.map((m) => {
                if (m.sender === 'system') {
                  return `
                    <div class="wpp-msg-row is-system">
                      <span class="wpp-system-pill">${m.text}${m.time ? ` · ${m.time}` : ''}</span>
                    </div>
                  `;
                }
                if (m.sender === 'in') {
                  return `
                    <div class="wpp-msg-row is-in">
                      <div class="wpp-msg-bubble is-in">
                        <div>${m.text}</div>
                        ${m.attachment ? `<div class="wpp-msg-attach">${Icons.paperclip(12)} ${m.attachment}</div>` : ''}
                        <div class="wpp-msg-meta"><span>${m.time}</span></div>
                      </div>
                    </div>
                  `;
                }
                if (m.sender === 'ai') {
                  return `
                    <div class="wpp-msg-row is-ai">
                      <div class="wpp-msg-bubble is-ai">
                        <div class="wpp-msg-author is-ai">${Icons.sparkles(11)} Assistente IA</div>
                        <div>${m.text}</div>
                        <div class="wpp-msg-meta"><span>${m.time}</span><span class="wpp-check">✓✓</span></div>
                      </div>
                    </div>
                  `;
                }
                return `
                  <div class="wpp-msg-row is-out">
                    <div class="wpp-msg-bubble is-out">
                      <div class="wpp-msg-author">${user.nome} · Você</div>
                      <div>${m.text}</div>
                      ${m.attachment ? `<div class="wpp-msg-attach">${Icons.paperclip(12)} ${m.attachment}</div>` : ''}
                      <div class="wpp-msg-meta">
                        <span>${m.time}</span>
                        <span class="wpp-check" title="${m.delivery || 'Entregue'}">✓✓</span>
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            ${suggestions.length > 0 && activeConv.window24hOpen ? `
              <div class="wpp-ai-suggest-wrap">
                <button type="button" class="wpp-ai-suggest-toggle" data-toggle-wpp-suggestions="1" aria-expanded="${suggestOpen ? 'true' : 'false'}">
                  <span style="display:inline-flex;align-items:center;gap:5px">${Icons.sparkles(12)} Sugestões da IA (${suggestions.length})</span>
                  <span class="text-xs text-muted">${suggestOpen ? 'Recolher ⌃' : 'Mostrar ⌄'}</span>
                </button>
                ${suggestOpen ? `
                  <div class="wpp-ai-suggest-list">
                    ${suggestions.map((s, idx) => `
                      <button type="button" class="wpp-ai-chip" data-use-ai-suggestion="${idx}" title="Inserir no campo para revisar antes de enviar">
                        ${s.label}
                      </button>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
            ` : ''}

            <div class="wpp-composer-bar">
              ${activeConv.window24hOpen ? `
                <form style="display:flex;gap:8px;align-items:center" data-wpp-send-form="1">
                  <button type="button" class="btn btn-outline btn-xs wpp-attach-btn" data-wpp-attach-sample="1" title="Anexar arquivo" aria-label="Anexar arquivo">${Icons.paperclip(15)}</button>
                  <input id="wpp-composer-input" class="input wpp-composer-input" placeholder="Digite uma mensagem" value="${state.wppDraftText || ''}" data-wpp-draft-input="1" />
                  <button type="submit" class="btn wpp-send-btn btn-sm">${Icons.send(14)} Enviar</button>
                </form>
              ` : `
                <div class="stack-xs">
                  <div class="text-xs" style="color:#855700"><strong>Janela de 24h expirada:</strong> selecione uma mensagem modelo para retomar o contato.</div>
                  <div class="row-wrap" style="gap:6px">
                    ${Data.whatsappTemplates.map((t) => `<button type="button" class="btn btn-outline btn-xs" data-send-wpp-template="${t.id}">${t.label}</button>`).join('')}
                  </div>
                </div>
              `}
            </div>
          </div>

          <!-- Coluna 3: Contexto Comercial Prioritário -->
          <div class="ubi-wpp-col is-context">
            <div class="stack-xs" style="padding-bottom:12px;border-bottom:1px solid #edf1eb">
              <div class="row-between">
                <span class="text-xs fw-600 text-muted" style="text-transform:uppercase;letter-spacing:0.03em">Frete vinculado</span>
                <button type="button" class="btn btn-ghost btn-xs" style="padding:0;min-height:auto;color:#164b35" data-open-modal="link-freight">Alterar</button>
              </div>
              ${corrFreight ? `
                <div class="stack-xs">
                  <div class="row-between">
                    <button type="button" class="btn btn-ghost btn-xs font-mono fw-700" style="padding:0;min-height:auto;color:#164b35" data-open-freight-drawer="${corrFreight.id}" data-drawer-tab="visao-geral">${corrFreight.id}</button>
                    <span class="badge ${corrFreight.status === 'Ativa' ? 'badge-success' : 'badge-neutral'}">${corrFreight.status}</span>
                  </div>
                  <div class="text-sm fw-600" style="color:#222b26">${corrFreight.origemCidade}/${corrFreight.origemUf} → ${corrFreight.destinoCidade}/${corrFreight.destinoUf}</div>
                  <div class="row-between text-xs">
                    <span class="text-secondary">Carga: <strong>${fmtKg(corrFreight.pesoKg)}</strong>${corrNegKg > 0 ? ` · ${fmtKg(corrNegKg)} negoc.` : ''}</span>
                    <strong style="color:#164b35">${corrFreight.valorLabel}</strong>
                  </div>
                  <button type="button" class="btn btn-primary btn-xs btn-block" style="margin-top:6px" data-open-modal="register-outcome" data-conv-id="${activeConv.id}">
                    Registrar acordo / resultado
                  </button>
                </div>
              ` : `
                <div class="text-xs" style="color:#8a5e00">Nenhum frete associado a esta conversa.</div>
              `}
            </div>

            <div class="stack-xs" style="padding-bottom:12px;border-bottom:1px solid #edf1eb">
              <span class="text-xs fw-600 text-muted" style="text-transform:uppercase;letter-spacing:0.03em">Histórico na empresa</span>
              <div class="grid-2 text-xs" style="gap:6px">
                <div>Contatos: <strong>${hist.contatos}</strong></div>
                <div>Acordos: <strong>${hist.acordos}</strong></div>
                <div>Conclusões: <strong style="color:#164b35">${hist.conclusoes}</strong></div>
                <div>Não comp.: <strong style="color:${hist.naoComparecimento > 0 ? '#a52222' : '#222b26'}">${hist.naoComparecimento}</strong></div>
              </div>
            </div>

            <div class="stack-xs">
              <div class="row-between">
                <span class="text-xs fw-600 text-muted" style="text-transform:uppercase;letter-spacing:0.03em">Sinais para confirmação</span>
                <span class="text-xs text-muted">${activeConv.aiEvents.filter((e) => e.status === 'ativo').length} pendente(s)</span>
              </div>
              ${activeConv.aiEvents.length ? activeConv.aiEvents.map((ev) => {
                const isExp = Boolean(expandedSignals[ev.id]);
                return `
                  <div class="wpp-signal-row ${ev.status === 'descartado' ? 'is-dismissed' : ''}">
                    <div class="row-between" style="gap:6px">
                      <strong class="text-xs" style="color:${ev.status === 'confirmado' ? '#164b35' : '#222b26'}">${ev.tipo}</strong>
                      <button type="button" class="btn btn-ghost btn-xs" style="padding:0;min-height:auto;font-size:11px;color:#627269" data-toggle-signal-detail="${ev.id}">
                        ${isExp ? 'Ocultar' : 'Detalhes'}
                      </button>
                    </div>
                    <div class="text-xs text-secondary" style="font-style:italic">${ev.trecho}</div>
                    ${isExp ? `<div class="text-xs text-muted">Confiança estimada: <strong>${ev.confianca}</strong> · Auditoria registrada</div>` : ''}
                    ${ev.status === 'ativo' ? `
                      <div style="display:flex;gap:12px;padding-top:2px">
                        <button type="button" class="btn btn-ghost btn-xs" style="padding:0;min-height:auto;color:#164b35;font-weight:600" data-ai-event-action="confirmado" data-ai-event-id="${ev.id}">Confirmar</button>
                        <button type="button" class="btn btn-ghost btn-xs" style="padding:0;min-height:auto;color:#a52222" data-ai-event-action="descartado" data-ai-event-id="${ev.id}">Descartar</button>
                      </div>
                    ` : `<div class="text-xs" style="color:${ev.status === 'confirmado' ? '#287d50' : '#6c7a72'}">${ev.status === 'confirmado' ? 'Confirmado' : 'Descartado'}</div>`}
                  </div>
                `;
              }).join('') : '<div class="text-xs text-muted">Nenhum sinal pendente nesta conversa.</div>'}
            </div>

            <div style="margin-top:auto;padding-top:10px;border-top:1px solid #ecefe9">
              <button type="button" class="btn btn-ghost btn-xs" style="color:#a52222;padding:4px 0" data-open-modal="report-driver">
                ${Icons.flag(12)} Denunciar motorista
              </button>
            </div>
          </div>
        </section>
      `}
    `;

    return renderShell(state, 'whatsapp', content, { viewportLocked: myWa.status === 'Conectado' && Boolean(activeConv) });
  }

  // 6. INDICADORES COMERCIAIS
  function renderIndicadores(state) {
    const period = state.webDashPeriod || '30d';
    const userFilter = state.webDashUser || 'Todos';
    const m = state.commercialMetrics;

    const content = `
      <div class="ubi-page-header">
        <div>
          <h1 class="ubi-page-title">Indicadores Comerciais</h1>
          <p class="ubi-page-subtitle">Cliques, conversas efetivas, acordos confirmados e histórico por motorista.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <select class="select" style="width:auto;min-height:36px;font-size:13px" data-web-dash-period="1">
            <option value="7d" ${period === '7d' ? 'selected' : ''}>Últimos 7 dias</option>
            <option value="30d" ${period === '30d' ? 'selected' : ''}>Últimos 30 dias</option>
            <option value="90d" ${period === '90d' ? 'selected' : ''}>Últimos 90 dias</option>
          </select>
          <select class="select" style="width:auto;min-height:36px;font-size:13px" data-web-dash-user="1">
            <option value="Todos" ${userFilter === 'Todos' ? 'selected' : ''}>Todos os usuários</option>
            <option value="Mariana Costa" ${userFilter === 'Mariana Costa' ? 'selected' : ''}>Mariana Costa</option>
            <option value="Lucas Ferreira" ${userFilter === 'Lucas Ferreira' ? 'selected' : ''}>Lucas Ferreira</option>
            <option value="Camila Siqueira" ${userFilter === 'Camila Siqueira' ? 'selected' : ''}>Camila Siqueira</option>
          </select>
          <button type="button" class="btn btn-outline btn-sm" data-toast="Relatório comercial exportado em CSV.">Exportar CSV</button>
        </div>
      </div>

      <div class="ubi-kpi-grid">
        <div class="ubi-kpi-card"><div class="ubi-kpi-label">Cliques → Conversas</div><div class="ubi-kpi-value">43%</div><div class="ubi-kpi-sub">71 conversas de 165 cliques</div></div>
        <div class="ubi-kpi-card"><div class="ubi-kpi-label">Acordos Confirmados</div><div class="ubi-kpi-value">${m.acordos}</div><div class="ubi-kpi-sub">${m.acordosParciais} parciais · ${m.conclusoes} conclusões</div></div>
        <div class="ubi-kpi-card"><div class="ubi-kpi-label">Desistências / Não Comp.</div><div class="ubi-kpi-value">${m.desistencias} / ${m.naoComparecimentos}</div><div class="ubi-kpi-sub">Registrados pela equipe</div></div>
        <div class="ubi-kpi-card"><div class="ubi-kpi-label">Motoristas Online</div><div class="ubi-kpi-value">1.420</div><div class="ubi-kpi-sub">Indicador agregado da rede</div></div>
      </div>

      <div class="grid-2" style="gap:18px">
        <div class="ubi-card stack-md">
          <h2 style="font-size:16.5px">Funil Comercial</h2>
          <div class="stack-sm">
            <div class="hbar-row"><span>Cliques no WhatsApp</span><div class="hbar-track"><div class="hbar-fill" style="width:100%"></div></div><span class="font-mono fw-700" style="text-align:right">165</span></div>
            <div class="hbar-row"><span>Conversas iniciadas</span><div class="hbar-track"><div class="hbar-fill is-secondary" style="width:43%"></div></div><span class="font-mono fw-700" style="text-align:right">71</span></div>
            <div class="hbar-row"><span>Indícios de acordo (IA)</span><div class="hbar-track"><div class="hbar-fill is-ai" style="width:18%"></div></div><span class="font-mono fw-700" style="text-align:right">26</span></div>
            <div class="hbar-row"><span>Acordos confirmados</span><div class="hbar-track"><div class="hbar-fill is-accent" style="width:14%"></div></div><span class="font-mono fw-700" style="text-align:right">${m.acordos}</span></div>
            <div class="hbar-row"><span>Conclusões confirmadas</span><div class="hbar-track"><div class="hbar-fill" style="width:11%"></div></div><span class="font-mono fw-700" style="text-align:right">${m.conclusoes}</span></div>
          </div>
        </div>

        <div class="ubi-card stack-md">
          <h2 style="font-size:16.5px">Histórico Comercial por Motorista</h2>
          <table class="adm-table">
            <thead><tr><th>Motorista</th><th>Contatos</th><th>Acordos</th><th>Concl.</th><th>Não comp.</th></tr></thead>
            <tbody>
              ${state.conversations.filter((c) => c.cadastrado).map((c) => {
                const h = c.historicoEmpresa || { contatos: 1, acordos: 0, conclusoes: 0, naoComparecimento: 0 };
                return `
                  <tr>
                    <td class="fw-600 text-xs">${c.motoristaNome}</td>
                    <td class="font-mono text-xs">${h.contatos}</td>
                    <td class="font-mono text-xs">${h.acordos}</td>
                    <td class="font-mono text-xs" style="color:#164b35">${h.conclusoes}</td>
                    <td class="font-mono text-xs" style="color:${h.naoComparecimento ? '#a52222' : '#5b6961'}">${h.naoComparecimento}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
    return renderShell(state, 'indicadores', content);
  }

  // 7. MINHA CONTA — SEPARAÇÃO CLARA ENTRE CONTA PESSOAL E EMPRESA
  function renderAccountLayout(state, activeKey, mainHtml) {
    const profile = getProfile(state);
    const user = getCurrentUser(state);
    const groups = [
      {
        label: 'Minha conta',
        items: [
          { key: 'meus-dados', label: 'Meus dados', icon: Icons.user(15) },
          { key: 'whatsapp-numeros', label: 'Meu WhatsApp', icon: Icons.whatsapp(15) },
          { key: 'ia-config', label: 'Assistente IA', icon: Icons.sparkles(15) }
        ]
      },
      {
        label: 'Empresa',
        items: [
          { key: 'perfil', label: 'Dados da empresa', icon: Icons.building(15) },
          { key: 'usuarios', label: 'Equipe e permissões', icon: Icons.users(15) },
          { key: 'avaliacoes', label: 'Avaliações', icon: Icons.award(15) },
          { key: 'assinatura', label: 'Assinatura', icon: Icons.creditCard(15) }
        ]
      },
      {
        label: 'Ajuda',
        items: [
          { key: 'seguranca', label: 'Segurança', icon: Icons.lock(15) },
          { key: 'suporte', label: 'Suporte', icon: Icons.lifeBuoy(15) }
        ]
      }
    ];

    const content = `
      <div class="stack-md">
        <!-- Cabeçalho único distinguindo Usuário Autenticado e Empresa -->
        <header class="ubi-acct-header">
          <div class="ubi-acct-id">
            <span class="ubi-acct-avatar">${monogram(user.nome)}</span>
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <h1 style="font-size:19px;font-weight:700;color:#222b26">${user.nome}</h1>
                <span class="badge ${user.isAdmin ? 'badge-brand' : 'badge-neutral'}">${user.papel}</span>
              </div>
              <div class="text-xs text-secondary" style="margin-top:3px">
                ${profile.fantasia} (${profile.label}) · <span class="font-mono">${profile.cnpj}</span>
              </div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
            <div style="text-align:right">
              <div style="font-size:14px;font-weight:700;color:#8a5e00">★ ${profile.reputacaoMedia}</div>
              <div class="text-xs text-muted">${profile.totalAvaliacoes} avaliações da empresa</div>
            </div>
          </div>
        </header>

        <div class="ubi-acct-layout">
          <aside class="ubi-acct-nav" aria-label="Seções da conta e empresa">
            ${groups.map((g) => `
              <div class="ubi-acct-nav-group">
                <div class="ubi-acct-nav-label">${g.label}</div>
                ${g.items.map((it) => `
                  <button type="button" class="ubi-acct-nav-item ${activeKey === it.key ? 'is-active' : ''}" data-web-screen="${it.key}">
                    ${it.icon}
                    <span>${it.label}</span>
                  </button>
                `).join('')}
              </div>
            `).join('')}
          </aside>

          <section class="ubi-acct-main">
            ${mainHtml}
          </section>
        </div>
      </div>
    `;

    return renderShell(state, activeKey, content);
  }

  function renderMeusDados(state) {
    const user = getCurrentUser(state);
    const profile = getProfile(state);
    const myWa = getMyWhatsApp(state);
    const main = `
      <div class="ubi-acct-sec-head">
        <div>
          <h2 style="font-size:17px;font-weight:700;color:#222b26">Meus dados</h2>
          <p class="text-xs text-secondary" style="margin-top:2px">Informações pessoais da sua conta vinculada à ${profile.fantasia}.</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-toast="Seus dados foram salvos.">Salvar alterações</button>
      </div>

      <div class="stack-md" style="max-width:720px">
        <div class="grid-2">
          <div class="field"><label class="field-label">Nome completo</label><input class="input" value="${user.nome}" /></div>
          <div class="field"><label class="field-label">Papel na empresa</label><input class="input" value="${user.papel}" disabled /></div>
        </div>
        <div class="grid-2">
          <div class="field"><label class="field-label">E-mail de acesso</label><input class="input" value="${user.email}" /></div>
          <div class="field"><label class="field-label">Celular</label><input class="input font-mono" value="${user.celular}" /></div>
        </div>
        <div style="border-top:1px solid #edf1eb;padding-top:14px" class="row-between">
          <div>
            <div class="text-sm fw-600">WhatsApp vinculado às suas publicações</div>
            <div class="text-xs text-secondary" style="margin-top:2px"><span class="font-mono">${myWa.numero}</span> · ${myWa.status}</div>
          </div>
          <button type="button" class="btn btn-outline btn-xs" data-web-screen="whatsapp-numeros">Gerenciar Meu WhatsApp</button>
        </div>
      </div>
    `;
    return renderAccountLayout(state, 'meus-dados', main);
  }

  function renderPerfil(state) {
    const profile = getProfile(state);
    const user = getCurrentUser(state);
    const main = `
      <div class="ubi-acct-sec-head">
        <div>
          <h2 style="font-size:17px;font-weight:700;color:#222b26">Dados da empresa</h2>
          <p class="text-xs text-secondary" style="margin-top:2px">Informações institucionais de ${profile.fantasia}.</p>
        </div>
        ${user.isAdmin
          ? '<button type="button" class="btn btn-primary btn-sm" data-toast="Dados empresariais atualizados.">Salvar alterações</button>'
          : '<span class="badge badge-neutral">Somente leitura · Administrador edita</span>'}
      </div>

      <div class="stack-md" style="max-width:740px">
        <div class="grid-2">
          <div class="field"><label class="field-label">Tipo de operação</label><input class="input" value="${profile.label}" disabled /></div>
          <div class="field"><label class="field-label">CNPJ</label><input class="input font-mono" value="${profile.cnpj}" disabled /></div>
        </div>
        <div class="grid-2">
          <div class="field"><label class="field-label">Razão social</label><input class="input" value="${profile.nome}" ${user.isAdmin ? '' : 'disabled'} /></div>
          <div class="field"><label class="field-label">Nome fantasia</label><input class="input" value="${profile.fantasia}" ${user.isAdmin ? '' : 'disabled'} /></div>
        </div>
        ${profile.rntrc ? `<div class="field" style="max-width:340px"><label class="field-label">RNTRC (ANTT)</label><input class="input font-mono" value="${profile.rntrc}" disabled /></div>` : ''}
        <div class="field"><label class="field-label">Endereço comercial</label><input class="input" value="${profile.endereco}" ${user.isAdmin ? '' : 'disabled'} /></div>
      </div>

      ${profile.id === 'agenciador' ? `
        <div style="border-top:1px solid #edf1eb;padding-top:18px" class="stack-sm">
          <div class="row-between">
            <div>
              <h3 style="font-size:15px;font-weight:600;color:#222b26">Empresas representadas</h3>
              <p class="text-xs text-muted">Embarcadoras cujas cargas sua agenciadora publica.</p>
            </div>
            ${user.isAdmin ? `<button type="button" class="btn btn-outline btn-xs" data-open-modal="add-represented-company">${Icons.plus(13)} Adicionar empresa</button>` : ''}
          </div>
          <div class="ubi-dash-list">
            ${(profile.empresasRepresentadas || []).map((r) => `
              <div class="ubi-dash-row">
                <div>
                  <div class="text-sm fw-600">${r.razao}</div>
                  <div class="text-xs text-muted">${r.cnpj} · ${r.cidadeUf}</div>
                </div>
                <span class="badge badge-success">${r.status}</span>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    `;
    return renderAccountLayout(state, 'perfil', main);
  }

  function renderUsuarios(state) {
    const user = getCurrentUser(state);
    const team = getCompanyTeam(state);
    const main = `
      <div class="ubi-acct-sec-head">
        <div>
          <h2 style="font-size:17px;font-weight:700;color:#222b26">Equipe e permissões</h2>
          <p class="text-xs text-secondary" style="margin-top:2px">Integrantes vinculados ao CNPJ da empresa. As conversas de WhatsApp permanecem individuais.</p>
        </div>
        ${user.isAdmin ? `<button type="button" class="btn btn-primary btn-sm" data-open-modal="invite-company-user">${Icons.plus(14)} Convidar integrante</button>` : ''}
      </div>

      <div class="table-wrap" style="border:none">
        <table class="adm-table">
          <thead><tr><th>Integrante</th><th>Contato</th><th>Papel</th><th>Status do WhatsApp</th><th>Conta</th>${user.isAdmin ? '<th style="text-align:right">Ação</th>' : ''}</tr></thead>
          <tbody>
            ${team.map((u) => {
              const wa = (state.whatsappNumbers || []).find((n) => n.usuarioId === u.id);
              const waStatus = wa ? wa.status : 'Pendente';
              return `
                <tr>
                  <td>
                    <div class="fw-600">${u.nome}${u.id === user.id ? ' <span class="text-xs" style="color:#164b35">(Você)</span>' : ''}</div>
                    <div class="text-xs text-muted">${u.ultimoAcesso}</div>
                  </td>
                  <td class="text-xs text-secondary">${u.email}${u.celular ? `<div class="text-muted">${u.celular}</div>` : ''}</td>
                  <td>
                    ${user.isAdmin && u.id !== user.id ? `
                      <select class="select" style="width:auto;min-height:30px;padding:2px 8px;font-size:12px" data-change-user-role="${u.id}">
                        <option value="Administradora" ${u.isAdmin ? 'selected' : ''}>Administrador(a)</option>
                        <option value="Agenciador" ${!u.isAdmin ? 'selected' : ''}>Colaborador / Agenciador</option>
                      </select>
                    ` : `<span class="text-xs fw-600">${u.papel}</span>`}
                  </td>
                  <td>
                    <span class="badge ${waStatus === 'Conectado' ? 'badge-success' : waStatus === 'Falha de conexão' ? 'badge-danger' : 'badge-neutral'}">${waStatus}</span>
                  </td>
                  <td><span class="badge ${u.status === 'Ativo' ? 'badge-success' : u.status === 'Convidado' ? 'badge-info' : 'badge-danger'}">${u.status}</span></td>
                  ${user.isAdmin ? `
                    <td style="text-align:right">
                      ${u.id === user.id ? '<span class="text-xs text-muted">—</span>' : `<button type="button" class="btn btn-outline btn-xs" data-toggle-company-user="${u.id}">${u.status === 'Ativo' ? 'Desativar' : u.status === 'Convidado' ? 'Reenviar' : 'Reativar'}</button>`}
                    </td>
                  ` : ''}
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    `;
    return renderAccountLayout(state, 'usuarios', main);
  }

  // MEU WHATSAPP — CONEXÃO SIMPLIFICADA E INDIVIDUAL (SEM CREDENCIAIS TÉCNICAS NEM OUTROS NÚMEROS)
  function renderWhatsappNumeros(state) {
    const user = getCurrentUser(state);
    const myWa = getMyWhatsApp(state);
    const isConn = myWa.status === 'Conectado';
    const isErr = myWa.status === 'Falha de conexão';

    const main = `
      <div class="ubi-acct-sec-head">
        <div>
          <h2 style="font-size:17px;font-weight:700;color:#222b26">Meu WhatsApp</h2>
          <p class="text-xs text-secondary" style="margin-top:2px">Número individual usado nos fretes publicados por ${user.nome}.</p>
        </div>
      </div>

      <div class="ubi-wpp-connect-card ${isConn ? 'is-connected' : isErr ? 'is-error' : ''}">
        <div class="stack-xs">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="ubi-wpp-status-dot ${isConn ? '' : isErr ? 'is-err' : 'is-off'}"></span>
            <strong class="font-mono" style="font-size:16px;color:#222b26">${myWa.numero}</strong>
            <span class="badge ${isConn ? 'badge-whatsapp' : isErr ? 'badge-danger' : 'badge-warning'}">${myWa.status}</span>
          </div>
          <div class="text-xs text-secondary">
            ${isConn
              ? `Conectado desde ${myWa.conectadoDesde} · Os contatos dos seus fretes chegam na sua Central WhatsApp.`
              : isErr
                ? 'A conexão foi interrompida. Reconecte seu número para voltar a receber e enviar mensagens.'
                : 'Conecte seu WhatsApp para receber mensagens de motoristas diretamente na plataforma.'}
          </div>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${isConn ? `
            <button type="button" class="btn btn-outline btn-sm" data-open-modal="connect-whatsapp-qr" data-wa-id="${myWa.id}">Reconectar</button>
            <button type="button" class="btn btn-danger-outline btn-sm" data-toggle-wa-number="${myWa.id}">Desconectar</button>
          ` : `
            <button type="button" class="btn btn-whatsapp btn-sm" data-open-modal="connect-whatsapp-qr" data-wa-id="${myWa.id}">
              ${Icons.whatsapp(15)} ${isErr ? 'Reconectar WhatsApp' : 'Conectar WhatsApp'}
            </button>
          `}
        </div>
      </div>

      ${!isConn ? `
        <div class="alert ${isErr ? 'alert-danger' : 'alert-warning'}" style="padding:11px 14px;font-size:12.5px">
          <span>${Icons.alert(15)}</span>
          <span>${isErr
            ? 'Verifique se o WhatsApp está ativo no seu celular e clique em Reconectar WhatsApp para restabelecer o vínculo.'
            : 'Enquanto seu WhatsApp estiver desconectado, novos fretes publicados por você ainda poderão ser vistos, mas o atendimento integrado ficará pausado.'}</span>
        </div>
      ` : ''}

      <div style="border-top:1px solid #edf1eb;padding-top:14px" class="stack-xs">
        <div class="text-xs fw-600 text-muted" style="text-transform:uppercase;letter-spacing:0.03em">Privacidade e vínculo</div>
        <div class="text-xs text-secondary" style="line-height:1.6">
          • Suas conversas são privadas e acessíveis apenas por você (${user.nome}).<br />
          • Novos anúncios publicados ou duplicados por você usam automaticamente este número.
        </div>
        <div style="padding-top:6px">
          <button type="button" class="btn btn-ghost btn-xs" style="padding:0;color:#627269" data-sim-wa-error="${myWa.id}">
            Simular falha de conexão
          </button>
        </div>
      </div>
    `;
    return renderAccountLayout(state, 'whatsapp-numeros', main);
  }

  function renderAiConfig(state) {
    const ai = state.aiConfig;
    const user = getCurrentUser(state);
    const main = `
      <div class="ubi-acct-sec-head">
        <div>
          <h2 style="font-size:17px;font-weight:700;color:#222b26">Assistente de IA</h2>
          <p class="text-xs text-secondary" style="margin-top:2px">Respostas automáticas para as conversas do seu WhatsApp individual.</p>
        </div>
        <button type="button" class="btn btn-sm ${ai.enabled ? 'btn-danger-outline' : 'btn-primary'}" data-toggle-company-ai="1">
          ${ai.enabled ? 'Desligar IA' : 'Ativar IA'}
        </button>
      </div>

      <div class="stack-md" style="max-width:680px">
        <label class="checkbox-row text-sm">
          <input type="checkbox" ${ai.autoReplyFactualOnly ? 'checked' : ''} data-toggle-ai-prop="autoReplyFactualOnly" />
          <span>Responder automaticamente dúvidas com base nos dados anunciados do frete</span>
        </label>
        <label class="checkbox-row text-sm">
          <input type="checkbox" ${ai.pauseOnHumanTakeover ? 'checked' : ''} data-toggle-ai-prop="pauseOnHumanTakeover" />
          <span>Pausar automação e sinalizar para sua atenção quando houver negociação de valor</span>
        </label>
        <label class="checkbox-row text-sm">
          <input type="checkbox" ${ai.extractEvents ? 'checked' : ''} data-toggle-ai-prop="extractEvents" />
          <span>Destacar sinais comerciais para sua confirmação (${user.nome})</span>
        </label>
        <div class="field">
          <label class="field-label">Mensagem ao pausar para seu atendimento</label>
          <textarea class="textarea" rows="2">${ai.fallbackMessage}</textarea>
        </div>
        <div>
          <button type="button" class="btn btn-primary btn-sm" data-toast="Configurações da IA salvas.">Salvar alterações</button>
        </div>
      </div>
    `;
    return renderAccountLayout(state, 'ia-config', main);
  }

  function renderAssinatura(state) {
    const profile = getProfile(state);
    const main = `
      <div class="ubi-acct-sec-head">
        <div>
          <h2 style="font-size:17px;font-weight:700;color:#222b26">Assinatura e cobranças</h2>
          <p class="text-xs text-secondary" style="margin-top:2px">Plano ativo, forma de pagamento e faturas.</p>
        </div>
        <div style="display:flex;gap:8px">
          <button type="button" class="btn btn-outline btn-xs" data-toast="Portal de pagamento aberto.">Meio de pagamento</button>
          <button type="button" class="btn btn-danger-outline btn-xs" data-toast="Solicitação de cancelamento registrada.">Cancelar plano</button>
        </div>
      </div>

      <div class="ubi-plans-grid">
        <div style="border:1px solid #e4eae2;border-radius:8px;padding:12px 14px">
          <div class="text-xs text-muted">Plano atual</div>
          <div style="font-size:16px;font-weight:700;color:#222b26;margin-top:3px">${profile.plano}</div>
          <div class="text-xs text-secondary" style="margin-top:2px">${profile.ciclo}</div>
        </div>
        <div style="border:1px solid #e4eae2;border-radius:8px;padding:12px 14px">
          <div class="text-xs text-muted">Situação</div>
          <div style="font-size:16px;font-weight:700;color:#164b35;margin-top:3px">Em dia</div>
          <div class="text-xs text-secondary" style="margin-top:2px">${profile.assinaturaStatus}</div>
        </div>
        <div style="border:1px solid #e4eae2;border-radius:8px;padding:12px 14px">
          <div class="text-xs text-muted">Uso na empresa</div>
          <div style="font-size:16px;font-weight:700;color:#222b26;margin-top:3px">${state.companyUsers.filter((u) => u.status === 'Ativo').length} usuários</div>
          <div class="text-xs text-secondary" style="margin-top:2px">${(state.whatsappNumbers || []).filter((n) => n.status === 'Conectado').length} números conectados</div>
        </div>
      </div>

      <div class="table-wrap" style="border:none">
        <table class="adm-table">
          <thead><tr><th>Fatura</th><th>Referência</th><th>Vencimento</th><th>Valor</th><th>Pagamento</th><th>Situação</th><th style="text-align:right">Comprovante</th></tr></thead>
          <tbody>
            ${Data.billingInvoices.map((inv) => `
              <tr>
                <td class="font-mono fw-600">${inv.id}</td>
                <td>${inv.referencia}</td>
                <td class="font-mono text-xs">${inv.vencimento}</td>
                <td class="text-xs">${inv.valor}</td>
                <td class="text-xs text-secondary">${inv.metodo}</td>
                <td><span class="badge badge-success">${inv.status}</span></td>
                <td style="text-align:right"><button type="button" class="btn btn-ghost btn-xs" data-toast="Comprovante ${inv.id} baixado.">PDF</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    return renderAccountLayout(state, 'assinatura', main);
  }

  function renderAvaliacoesWeb(state) {
    const negs = state.negotiations || [];
    const main = `
      <div class="ubi-acct-sec-head">
        <div>
          <h2 style="font-size:17px;font-weight:700;color:#222b26">Avaliações</h2>
          <p class="text-xs text-secondary" style="margin-top:2px">Avalie motoristas após o encerramento de cada negociação.</p>
        </div>
      </div>

      <div class="table-wrap" style="border:none">
        <table class="adm-table">
          <thead><tr><th>Frete</th><th>Motorista</th><th>Rota / Volume</th><th>Desfecho</th><th>Sua avaliação</th><th>Motorista</th><th style="text-align:right">Ação</th></tr></thead>
          <tbody>
            ${negs.map((n) => `
              <tr>
                <td class="font-mono fw-600">${n.freightId}</td>
                <td class="fw-600">${n.motoristaNome}</td>
                <td class="text-xs">${n.rota}<div class="text-muted">${fmtKg(n.pesoAcordadoKg)} (${n.tipoAcordo})</div></td>
                <td><span class="badge ${n.desfecho === 'Concluída' ? 'badge-success' : 'badge-warning'}">${n.desfecho}</span></td>
                <td class="text-xs">${n.avaliacaoEmpresa ? `<strong style="color:#9e6b00">★ ${n.avaliacaoEmpresa.nota}.0</strong> · ${n.avaliacaoEmpresa.comentario}` : '<span class="badge badge-warning">Pendente</span>'}</td>
                <td class="text-xs">${n.avaliacaoMotorista ? `<strong style="color:#9e6b00">★ ${n.avaliacaoMotorista.nota}.0</strong> · ${n.avaliacaoMotorista.comentario}` : '<span class="text-muted">Aguardando</span>'}</td>
                <td style="text-align:right">
                  ${!n.avaliacaoEmpresa ? `<button type="button" class="btn btn-primary btn-xs" data-open-modal="rate-driver-web" data-neg-id="${n.id}">Avaliar</button>` : '<span class="text-xs text-muted">Enviada</span>'}
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
    return renderAccountLayout(state, 'avaliacoes', main);
  }

  function renderSegurancaWeb(state) {
    const main = `
      <div class="ubi-acct-sec-head">
        <div>
          <h2 style="font-size:17px;font-weight:700;color:#222b26">Segurança e privacidade</h2>
          <p class="text-xs text-secondary" style="margin-top:2px">Senha de acesso, sessões e preferências de privacidade.</p>
        </div>
      </div>

      <div class="ubi-dash-list" style="max-width:680px">
        <div class="ubi-dash-row" style="padding:14px 0">
          <div>
            <div class="text-sm fw-600">Senha de acesso</div>
            <div class="text-xs text-muted">Atualize sua senha periodicamente para manter a conta protegida.</div>
          </div>
          <button type="button" class="btn btn-outline btn-xs" data-open-modal="forgot-password">Redefinir senha</button>
        </div>
        <div class="ubi-dash-row" style="padding:14px 0">
          <div>
            <div class="text-sm fw-600">Privacidade e LGPD</div>
            <div class="text-xs text-muted">Consulte termos de uso, política de privacidade e solicitações de dados.</div>
          </div>
          <div style="display:flex;gap:8px">
            <button type="button" class="btn btn-outline btn-xs" data-toast="Termos e Política de Privacidade abertos.">Termos</button>
            <button type="button" class="btn btn-outline btn-xs" data-toast="Solicitação LGPD registrada.">Solicitar dados</button>
          </div>
        </div>
      </div>
    `;
    return renderAccountLayout(state, 'seguranca', main);
  }

  function renderSuporteWeb(state) {
    const main = `
      <div class="ubi-acct-sec-head">
        <div>
          <h2 style="font-size:17px;font-weight:700;color:#222b26">Suporte e denúncias</h2>
          <p class="text-xs text-secondary" style="margin-top:2px">Fale com a equipe UBI Cargas ou registre uma ocorrência.</p>
        </div>
        <button type="button" class="btn btn-danger-outline btn-xs" data-open-modal="report-driver">${Icons.flag(13)} Registrar denúncia</button>
      </div>

      <form class="stack-sm" style="max-width:620px" data-submit-support-ticket="Empresa">
        <div class="field">
          <label class="field-label">Assunto <span class="field-req">*</span></label>
          <select name="categoria" class="select">
            <option>Conexão WhatsApp</option>
            <option>Assinatura e Cobrança</option>
            <option>Usuários e Permissões</option>
            <option>Dúvida Operacional</option>
          </select>
        </div>
        <div class="field">
          <label class="field-label">Mensagem <span class="field-req">*</span></label>
          <textarea name="mensagem" rows="4" class="textarea" required placeholder="Descreva sua dúvida ou solicitação..."></textarea>
        </div>
        <div>
          <button type="submit" class="btn btn-primary btn-sm">${Icons.lifeBuoy(14)} Enviar chamado</button>
        </div>
      </form>
    `;
    return renderAccountLayout(state, 'suporte', main);
  }

  function render(state) {
    const screen = state.webScreen || 'dashboard';
    if (screen === 'login') return renderWebAuth(state);
    if (screen === 'fretes') return renderFretes(state);
    if (screen === 'frete-detalhe') return renderFreightDetailPage(state);
    if (screen === 'publicar') return renderPublicar(state);
    if (screen === 'whatsapp') return renderWhatsApp(state);
    if (screen === 'indicadores') return renderIndicadores(state);
    if (screen === 'usuarios') return renderUsuarios(state);
    if (screen === 'whatsapp-numeros') return renderWhatsappNumeros(state);
    if (screen === 'ia-config') return renderAiConfig(state);
    if (screen === 'assinatura') return renderAssinatura(state);
    if (screen === 'avaliacoes') return renderAvaliacoesWeb(state);
    if (screen === 'seguranca') return renderSegurancaWeb(state);
    if (screen === 'suporte') return renderSuporteWeb(state);
    if (screen === 'meus-dados') return renderMeusDados(state);
    if (screen === 'perfil') return renderPerfil(state);
    return renderDashboard(state);
  }

  return { render };
})();
