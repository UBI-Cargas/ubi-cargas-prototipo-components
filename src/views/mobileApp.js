/* ==========================================================================
   UBI CARGAS — APLICATIVO DO MOTORISTA (UX/UI MOBILE DEFINITIVO)
   Alinhado às decisões vigentes de 15–16/12/2026:
   - Descoberta de fretes como tela principal, uso com uma mão, alvos >= 44px
   - Filtros combináveis sem campos obsoletos (sem modalidade/espécie/tipo carga)
   - Preço integral sempre visível; negociação parcial com saldo disponível (kg)
   - 3 estados de elegibilidade: Regular · Em análise (só busca) · Doc. vencida (bloqueia fretes, libera regularização)
   - Onboarding com CNH física/digital, selfie biométrica, OCR, 2 tentativas → Admin, até 3 veículos (próprios/terceiros)
   - Sem seleção de veículo ativo e sem classificação comercial obrigatória no cadastro
   - Avaliações bilaterais pós-encerramento, compartilhamento por link, denúncias e suporte
   - Modais 100% opacos contidos rigorosamente dentro do frame mobile
   ========================================================================== */

window.UBI = window.UBI || {};

window.UBI.MobileView = (function () {
  const { Icons, Data } = window.UBI;

  const OCR_STATES = [
    { id: 'waiting', label: 'Aguardando documento', badge: 'badge-neutral' },
    { id: 'processing', label: 'Processando leitura', badge: 'badge-info' },
    { id: 'success', label: 'Processado com sucesso', badge: 'badge-success' },
    { id: 'partial', label: 'Identificação parcial', badge: 'badge-warning' },
    { id: 'unreadable', label: 'Documento ilegível', badge: 'badge-danger' },
    { id: 'error', label: 'Serviço indisponível', badge: 'badge-warning' },
    { id: 'manual', label: 'Encaminhado p/ análise manual', badge: 'badge-info' }
  ];

  function fmtKg(kg) {
    const n = Number(kg) || 0;
    if (n >= 1000 && n % 1000 === 0) return `${(n / 1000).toLocaleString('pt-BR')} t (${n.toLocaleString('pt-BR')} kg)`;
    return `${n.toLocaleString('pt-BR')} kg`;
  }

  function fmtKgShort(kg) {
    const n = Number(kg) || 0;
    if (n >= 1000) {
      const t = n / 1000;
      return `${Number.isInteger(t) ? t : t.toFixed(1).replace('.', ',')} t`;
    }
    return `${n.toLocaleString('pt-BR')} kg`;
  }

  function monogram(name) {
    const words = String(name || 'UBI').replace(/[^A-Za-zÀ-ÿ0-9 ]/g, '').trim().split(/\s+/);
    if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
    return words[0].slice(0, 2).toUpperCase();
  }

  function activeFilterCount(state) {
    let c = 0;
    if (state.mobileOrigem) c++;
    if (state.mobileDestino) c++;
    if (state.mobileRadius) c++;
    if ((state.mobileVehicles || []).length) c++;
    if ((state.mobileBodyworks || []).length) c++;
    if (state.mobileTrackerFilter && state.mobileTrackerFilter !== 'todos') c++;
    if (state.mobileLonaFilter && state.mobileLonaFilter !== 'todos') c++;
    if (state.mobileRefrigFilter && state.mobileRefrigFilter !== 'todos') c++;
    if (state.mobileAgenciadorFilter && state.mobileAgenciadorFilter !== 'todos') c++;
    if (state.mobileMinValor) c++;
    if (state.mobileMaxPesoKg) c++;
    return c;
  }

  function filterFreights(state) {
    const q = (state.mobileSearch || '').trim().toLowerCase();
    const orig = (state.mobileOrigem || '').trim().toLowerCase();
    const dest = (state.mobileDestino || '').trim().toLowerCase();
    const minVal = Number(state.mobileMinValor || 0);
    const maxPeso = Number(state.mobileMaxPesoKg || 0);

    return state.freights.filter((f) => {
      if (f.status !== 'Ativa' || f.excluidoEm) return false;
      if (orig && !`${f.origemCidade} ${f.origemUf}`.toLowerCase().includes(orig)) return false;
      if (dest && !`${f.destinoCidade} ${f.destinoUf}`.toLowerCase().includes(dest)) return false;
      if ((state.mobileVehicles || []).length > 0 && !f.veiculos.some((v) => state.mobileVehicles.includes(v))) return false;
      if ((state.mobileBodyworks || []).length > 0 && !f.carrocerias.some((c) => state.mobileBodyworks.includes(c))) return false;
      if (state.mobileTrackerFilter === 'sim' && f.rastreador !== true) return false;
      if (state.mobileTrackerFilter === 'nao' && f.rastreador !== false) return false;
      if (state.mobileLonaFilter === 'sim' && f.lona !== true) return false;
      if (state.mobileLonaFilter === 'nao' && f.lona !== false) return false;
      if (state.mobileRefrigFilter === 'sim' && f.refrigeracao !== true) return false;
      if (state.mobileRefrigFilter === 'nao' && f.refrigeracao !== false) return false;
      if (state.mobileAgenciadorFilter === 'sim' && f.publicadorTipo !== 'Agenciador') return false;
      if (state.mobileAgenciadorFilter === 'nao' && f.publicadorTipo === 'Agenciador') return false;
      if (minVal > 0 && (Number(f.valorTotal) || 0) < minVal) return false;
      if (maxPeso > 0 && (Number(f.pesoKg) || 0) > maxPeso) return false;
      if (q) {
        const hay = `${f.id} ${f.origemCidade} ${f.origemUf} ${f.destinoCidade} ${f.destinoUf} ${f.titulo || ''} ${f.descricao || ''} ${f.publicadorNome} ${f.donoCarga || ''} ${(f.veiculos || []).join(' ')} ${(f.carrocerias || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function sortFreights(list, sortMode) {
    const arr = [...list];
    if (sortMode === 'price') {
      arr.sort((a, b) => (Number(b.valorTotal) || 0) - (Number(a.valorTotal) || 0));
    } else if (sortMode === 'distance') {
      arr.sort((a, b) => (Number(a.distanciaKm) || 99999) - (Number(b.distanciaKm) || 99999));
    }
    return arr;
  }

  function sortLabel(sortMode) {
    if (sortMode === 'price') return 'Maior valor';
    if (sortMode === 'distance') return 'Menor distância';
    return 'Mais recentes';
  }

  function shortPayTerm(f) {
    if (f.adiantamentoPct > 0) return `Adiant. ${f.adiantamentoPct}%`;
    if ((f.pagamentoCondicao || '').toLowerCase().includes('pix')) return 'PIX na descarga';
    return 'Pagamento direto';
  }

  function buildSpecsText(f) {
    const parts = [];
    if ((f.veiculos || []).length > 0) {
      parts.push(f.veiculos.length > 1 ? `${f.veiculos[0]} +${f.veiculos.length - 1}` : f.veiculos[0]);
    }
    if ((f.carrocerias || []).length > 0) parts.push(f.carrocerias[0]);
    if (f.rastreador === true) parts.push('Rastreador');
    if (f.lona === true) parts.push('Lona');
    if (f.refrigeracao === true) parts.push('Refrigeração');
    return parts;
  }

  function fmtRating(val) {
    return val != null ? Number(val).toFixed(1).replace('.', ',') : null;
  }

  function renderStatusBar(dark = false) {
    return `
      <div class="m-light-status ${dark ? 'is-dark' : ''}">
        <span>09:42</span>
        <span>4G · 88%</span>
      </div>
    `;
  }

  // ---- v13: ESTADOS TRANSVERSAIS E ELEGIBILIDADE DE CONTATO ----
  function getDriverContactEligibility(state) {
    const dp = state.driverProfile;
    if (dp.eligibilityState === 'vencido') return 'vencido';
    if (dp.eligibilityState === 'em_analise') return 'em_analise';
    const vehs = dp.veiculos || [];
    if (vehs.length === 0) return 'sem_veiculo';
    if (!vehs.some((v) => v.crlvStatus === 'Aprovado')) return 'veiculo_em_analise';
    return 'regular';
  }

  function renderOfflineStrip(state) {
    if (!state.mobileOffline) return '';
    return `
      <div class="m-v13-offline-bar" role="status">
        <span style="display:inline-flex;align-items:center;gap:6px;min-width:0">
          ${Icons.wifiOff(14)}
          <span>Sem conexão · Dados salvos localmente</span>
        </span>
        <button type="button" class="m-v7-text-action" style="font-size:11.5px;color:#6e4a00;flex-shrink:0" data-toggle-offline="1">Reconectar</button>
      </div>
    `;
  }

  function renderScreenError(title, desc) {
    return `
      <div class="m-v13-state-card">
        <span class="m-v13-state-ico is-error">${Icons.alert(20)}</span>
        <strong style="font-size:15px;color:#222b26">${title}</strong>
        <p class="text-xs text-secondary" style="line-height:1.45;margin:0;max-width:250px">${desc}</p>
        <button type="button" class="m-v11-wpp-btn" style="background:#164b35;min-height:42px;font-size:13.5px;margin-top:4px" data-mobile-ui-state="normal">
          Tentar novamente
        </button>
      </div>
    `;
  }

  function renderScreenSkeleton(kind = 'home') {
    if (kind === 'detalhe') {
      return `
        <div class="m-v13-skel-card">
          <div class="ubi-skeleton" style="width:45%;height:14px"></div>
          <div class="ubi-skeleton" style="width:72%;height:18px"></div>
          <div class="ubi-skeleton" style="width:68%;height:18px"></div>
          <div class="ubi-skeleton" style="width:100%;height:34px;border-radius:8px"></div>
        </div>
        <div class="m-v13-skel-card">
          <div class="ubi-skeleton" style="width:40%;height:14px"></div>
          <div class="ubi-skeleton" style="width:85%;height:15px"></div>
          <div class="ubi-skeleton" style="width:100%;height:42px;border-radius:8px"></div>
        </div>
        <div class="m-v13-skel-card">
          <div class="ubi-skeleton" style="width:52%;height:14px"></div>
          <div class="ubi-skeleton" style="width:90%;height:14px"></div>
          <div class="ubi-skeleton" style="width:75%;height:14px"></div>
        </div>
      `;
    }
    if (kind === 'notificacoes') {
      return [1, 2, 3].map(() => `
        <div class="m-v13-skel-card" style="flex-direction:row;align-items:flex-start;gap:12px">
          <div class="ubi-skeleton" style="width:38px;height:38px;border-radius:10px;flex-shrink:0"></div>
          <div style="flex:1;display:flex;flex-direction:column;gap:7px">
            <div class="ubi-skeleton" style="width:50%;height:11px"></div>
            <div class="ubi-skeleton" style="width:82%;height:14px"></div>
            <div class="ubi-skeleton" style="width:95%;height:12px"></div>
          </div>
        </div>
      `).join('');
    }
    if (kind === 'avaliacoes') {
      return `
        <div class="m-v13-skel-card" style="background:#dde7e0;border-color:#cddbd1">
          <div class="row-between">
            <div class="ubi-skeleton" style="width:110px;height:28px"></div>
            <div class="ubi-skeleton" style="width:82px;height:24px;border-radius:999px"></div>
          </div>
        </div>
        ${[1, 2].map(() => `
          <div class="m-v13-skel-card">
            <div style="display:flex;gap:10px;align-items:center">
              <div class="ubi-skeleton" style="width:34px;height:34px;border-radius:8px"></div>
              <div style="flex:1;display:flex;flex-direction:column;gap:5px">
                <div class="ubi-skeleton" style="width:60%;height:14px"></div>
                <div class="ubi-skeleton" style="width:45%;height:11px"></div>
              </div>
            </div>
            <div class="ubi-skeleton" style="width:96%;height:13px"></div>
            <div class="ubi-skeleton" style="width:74%;height:13px"></div>
          </div>
        `).join('')}
      `;
    }
    if (kind === 'veiculos') {
      return [1, 2].map(() => `
        <div class="m-v13-skel-card">
          <div style="display:flex;gap:12px;align-items:center">
            <div class="ubi-skeleton" style="width:70px;height:48px;border-radius:10px;flex-shrink:0"></div>
            <div style="flex:1;display:flex;flex-direction:column;gap:6px">
              <div class="ubi-skeleton" style="width:58%;height:15px"></div>
              <div class="ubi-skeleton" style="width:80%;height:13px"></div>
              <div class="ubi-skeleton" style="width:52%;height:11px"></div>
            </div>
          </div>
          <div class="ubi-skeleton" style="width:100%;height:34px;border-radius:8px"></div>
        </div>
      `).join('');
    }
    if (kind === 'perfil' || kind === 'docs') {
      return `
        <div class="m-v13-skel-card">
          <div style="display:flex;gap:12px;align-items:center">
            <div class="ubi-skeleton" style="width:46px;height:46px;border-radius:12px;flex-shrink:0"></div>
            <div style="flex:1;display:flex;flex-direction:column;gap:6px">
              <div class="ubi-skeleton" style="width:65%;height:15px"></div>
              <div class="ubi-skeleton" style="width:48%;height:12px"></div>
            </div>
          </div>
        </div>
        ${[1, 2].map(() => `
          <div class="m-v13-skel-card">
            <div class="ubi-skeleton" style="width:45%;height:13px"></div>
            <div class="ubi-skeleton" style="width:100%;height:36px;border-radius:8px"></div>
            <div class="ubi-skeleton" style="width:100%;height:36px;border-radius:8px"></div>
          </div>
        `).join('')}
      `;
    }
    // default 'home' / 'salvos'
    return [1, 2, 3].map(() => `
      <div class="m-v13-skel-card">
        <div class="row-between">
          <div class="ubi-skeleton" style="width:118px;height:20px"></div>
          <div class="ubi-skeleton" style="width:32px;height:32px;border-radius:8px"></div>
        </div>
        <div class="ubi-skeleton" style="width:76%;height:15px"></div>
        <div class="ubi-skeleton" style="width:64%;height:15px"></div>
        <div class="ubi-skeleton" style="width:92%;height:12px"></div>
        <div class="row-between" style="padding-top:6px;border-top:1px solid #eef2ec">
          <div class="ubi-skeleton" style="width:120px;height:14px"></div>
          <div class="ubi-skeleton" style="width:38px;height:14px"></div>
        </div>
      </div>
    `).join('');
  }

  function renderV7TabBar(state, active) {
    const favCount = (state.mobileFavorites || []).length;
    const pendingEval = (state.negotiations || []).filter((n) => n.motoristaNome === state.driverProfile.nome && !n.avaliacaoMotorista).length;
    const tabs = [
      { id: 'home', label: 'Fretes', icon: Icons.truck(20), badge: 0 },
      { id: 'favoritos', label: 'Salvos', icon: Icons.bookmark(20, active === 'favoritos'), badge: favCount },
      { id: 'avaliacoes', label: 'Avaliações', icon: Icons.star(20, active === 'avaliacoes'), badge: pendingEval },
      { id: 'perfil', label: 'Perfil', icon: Icons.user(20), badge: 0 }
    ];
    return `
      <nav class="m-v7-tabbar" aria-label="Navegação do aplicativo">
        ${tabs.map((t) => `
          <button type="button" class="m-v7-tab ${active === t.id ? 'is-active' : ''}" data-mobile-screen="${t.id}">
            <span class="m-v7-tab-icon">
              ${t.icon}
              ${t.badge > 0 ? `<span class="m-v7-tab-badge">${t.badge}</span>` : ''}
            </span>
            <span>${t.label}</span>
          </button>
        `).join('')}
      </nav>
    `;
  }

  // =========================================================================
  // ALTERNATIVA 1 — COMPACTA E OPERACIONAL
  // =========================================================================
  function renderCardAlt1(f, state) {
    const isFav = (state.mobileFavorites || []).includes(f.id);
    const totalKg = Number(f.pesoKg) || 0;
    const isParcial = Boolean(f.aceitaParcial);
    const specs = buildSpecsText(f);
    const rating = fmtRating(f.publicadorReputacao);

    return `
      <article class="m-alt1-card" data-open-mobile-freight="${f.id}">
        <div class="m-alt1-top">
          <div class="m-v7-route">
            <div class="m-v7-stop" title="${f.origemCidade}/${f.origemUf}"><span class="m-v7-pin"></span><span class="m-v7-city">${f.origemCidade}/${f.origemUf}</span></div>
            <div class="m-v7-stop is-dest" title="${f.destinoCidade}/${f.destinoUf}"><span class="m-v7-pin is-dest"></span><span class="m-v7-city">${f.destinoCidade}/${f.destinoUf}</span></div>
          </div>
          <div class="m-alt1-price-col">
            <div class="m-alt1-price">${f.valorLabel}</div>
            <div class="m-alt1-term">${shortPayTerm(f)}</div>
          </div>
        </div>

        <div class="m-alt1-mid">
          <div class="m-alt1-cargo">${f.titulo || f.descricao}</div>
          <div class="m-alt1-metrics">
            <strong>${fmtKgShort(totalKg)}</strong> · ${f.distanciaKm.toLocaleString('pt-BR')} km
          </div>
        </div>

        <div class="m-alt1-specs ${specs.length ? '' : 'is-open'}">
          ${specs.length ? specs.join(' · ') : 'Qualquer veículo · Negociação aberta'}
        </div>

        <div class="m-alt1-foot">
          <div class="m-alt1-pub">
            ${f.publicadorTipo === 'Agenciador' ? '<span class="m-alt1-agency-tag">Agenciador</span>' : ''}
            <span class="m-alt1-pub-name" title="${f.publicadorNome}${f.donoCarga ? ` · Carga: ${f.donoCarga}` : ''}">${f.publicadorNome}</span>
            ${rating ? `<span class="m-alt1-rating">★ ${rating}</span>` : ''}
          </div>
          <div style="display:flex;align-items:center;gap:4px;flex-shrink:0">
            <span class="m-alt1-time">${f.publicadoHa}</span>
            <button type="button" class="m-v11-bookmark-btn ${isFav ? 'is-saved' : ''}" data-toggle-fav="${f.id}" title="${isFav ? 'Remover dos salvos' : 'Salvar frete'}" aria-label="Salvar frete">
              ${Icons.bookmark(17, isFav)}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  // =========================================================================
  // ALTERNATIVA 2 — EQUILIBRADA E COMERCIAL
  // =========================================================================
  function renderCardAlt2(f, state) {
    const isFav = (state.mobileFavorites || []).includes(f.id);
    const totalKg = Number(f.pesoKg) || 0;
    const isParcial = Boolean(f.aceitaParcial);
    const specs = buildSpecsText(f);
    const rating = fmtRating(f.publicadorReputacao);
    const isAgency = f.publicadorTipo === 'Agenciador';

    return `
      <article class="m-alt2-card" data-open-mobile-freight="${f.id}">
        <div class="m-alt2-head">
          <div class="m-alt2-price-wrap">
            <span class="m-alt2-price">${f.valorLabel}</span>
            <span class="m-alt2-term">· ${shortPayTerm(f)}</span>
          </div>
          <div class="m-alt2-head-right">
            <span class="m-alt2-time">${f.publicadoHa}</span>
            <button type="button" class="m-v11-bookmark-btn ${isFav ? 'is-saved' : ''}" data-toggle-fav="${f.id}" title="${isFav ? 'Remover dos salvos' : 'Salvar frete'}" aria-label="Salvar frete">
              ${Icons.bookmark(18, isFav)}
            </button>
          </div>
        </div>

        <div class="m-alt2-route-grid">
          <div class="m-v7-route">
            <div class="m-v7-stop" title="${f.origemCidade}/${f.origemUf}"><span class="m-v7-pin"></span><span class="m-v7-city">${f.origemCidade}/${f.origemUf}</span></div>
            <div class="m-v7-stop is-dest" title="${f.destinoCidade}/${f.destinoUf}"><span class="m-v7-pin is-dest"></span><span class="m-v7-city">${f.destinoCidade}/${f.destinoUf}</span></div>
          </div>
          <div class="m-alt2-ops">
            <span class="m-alt2-km">${f.distanciaKm.toLocaleString('pt-BR')} km</span>
            <span class="m-alt2-weight">
              ${fmtKgShort(totalKg)}
            </span>
          </div>
        </div>

        <div class="m-alt2-cargo-block">
          <div class="m-alt2-cargo">${f.titulo || f.descricao}</div>
          <div class="m-alt2-specs ${specs.length ? '' : 'is-open'}">
            ${Icons.truck(13)}
            <span>${specs.length ? specs.join(' · ') : 'Qualquer veículo · Negociação aberta'}</span>
          </div>
        </div>

        <div class="m-alt2-foot">
          <div class="m-alt2-pub">
            <span class="m-alt2-avatar ${isAgency ? 'is-agency' : ''}">${monogram(f.publicadorNome)}</span>
            <div class="m-alt2-pub-text">
              <span class="m-alt2-pub-name" title="${f.publicadorNome}">${f.publicadorNome}</span>
              ${isAgency ? `<span class="m-alt2-pub-sub">Agenciador${f.donoCarga ? ` · Carga: ${f.donoCarga}` : ''}</span>` : ''}
            </div>
          </div>
          ${rating
            ? `<span class="m-alt2-rating"><span class="star">★</span> ${rating}</span>`
            : `<span class="m-alt2-rating is-empty">Novo</span>`}
        </div>
      </article>
    `;
  }

  // =========================================================================
  // ALTERNATIVA 3 — COMERCIAL REFINADA
  // =========================================================================
  function renderCardAlt3(f, state) {
    const isFav = (state.mobileFavorites || []).includes(f.id);
    const totalKg = Number(f.pesoKg) || 0;
    const isParcial = Boolean(f.aceitaParcial);
    const specs = buildSpecsText(f);
    const rating = fmtRating(f.publicadorReputacao);
    const isAgency = f.publicadorTipo === 'Agenciador';

    return `
      <article class="m-alt3-card ${isAgency ? 'is-agency' : ''}" data-open-mobile-freight="${f.id}">
        <div class="m-alt3-body">
          <div class="m-alt3-eyebrow">
            <div class="m-alt3-pub-line">
              ${isAgency ? '<span class="m-alt3-role">Agenciador ·</span>' : ''}
              <span class="m-alt3-pub-name" title="${f.publicadorNome}">${f.publicadorNome}</span>
              ${rating ? `<span class="m-alt3-rating">★ ${rating}</span>` : ''}
            </div>
            <div class="m-alt3-eyebrow-right">
              <span class="m-alt3-time">${f.publicadoHa}</span>
              <button type="button" class="m-v7-fav ${isFav ? 'is-fav' : ''}" data-toggle-fav="${f.id}" title="${isFav ? 'Remover dos salvos' : 'Salvar frete'}" aria-label="Salvar frete">
                ${Icons.star(17, isFav)}
              </button>
            </div>
          </div>

          <div class="m-alt3-split">
            <div class="m-v7-route">
              <div class="m-v7-stop" title="${f.origemCidade}/${f.origemUf}"><span class="m-v7-pin"></span><span class="m-v7-city">${f.origemCidade}/${f.origemUf}</span></div>
              <div class="m-v7-stop is-dest" title="${f.destinoCidade}/${f.destinoUf}"><span class="m-v7-pin is-dest"></span><span class="m-v7-city">${f.destinoCidade}/${f.destinoUf}</span></div>
            </div>
            <div class="m-alt3-commercial">
              <div class="m-alt3-price">${f.valorLabel}</div>
              <div class="m-alt3-term">${shortPayTerm(f)}</div>
              <div class="m-alt3-balance is-full">
                ${fmtKgShort(totalKg)}
              </div>
            </div>
          </div>

          <div class="m-alt3-cargo">${f.titulo || f.descricao}</div>
          ${isAgency && f.donoCarga ? `<div class="m-alt3-owner">Dono da carga: ${f.donoCarga}</div>` : ''}
        </div>

        <div class="m-alt3-strip">
          <span class="m-alt3-strip-specs ${specs.length ? '' : 'is-open'}">
            ${specs.length ? specs.join(' · ') : 'Qualquer veículo · Negociação aberta'}
          </span>
          <span class="m-alt3-strip-km">${f.distanciaKm.toLocaleString('pt-BR')} km</span>
        </div>
      </article>
    `;
  }

  function renderHomeV7(state, altKey) {
    const dp = state.driverProfile;
    if (dp.eligibilityState === 'vencido') {
      return renderExpiredLockScreen(state);
    }

    const sortMode = state.mobileSort || 'recent';
    const list = sortFreights(filterFreights(state), sortMode);
    const fCount = activeFilterCount(state);
    const uiState = state.mobileUiState || 'normal';

    const renderCard = altKey === '1' ? renderCardAlt1 : altKey === '3' ? renderCardAlt3 : renderCardAlt2;
    const feedClass = altKey === '1' ? 'is-alt1' : altKey === '3' ? 'is-alt3' : 'is-alt2';
    const hasUnreadNotif = (state.driverNotifications || []).some((n) => !n.lida);

    return `
      ${renderStatusBar(true)}
      <header class="m-v12-home-header">
        <div class="m-v12-home-top">
          <div class="m-v7-brand-loc">
            ${Icons.brandLogo({ dark: true, height: 34 })}
            <button type="button" class="m-v12-loc-pill" data-toggle-mobile-filters="1" title="Definir região de busca">
              ${Icons.mapPin(12)}
              <span>${state.mobileOrigem || dp.cidadeBase}</span>
            </button>
          </div>
          <div style="display:flex;align-items:center;gap:6px">
            <button type="button" class="m-v11-det-hbtn" style="width:34px;height:34px" data-mobile-refresh="1" title="Atualizar listagem" aria-label="Atualizar listagem">
              ${Icons.refresh(16)}
            </button>
            <button type="button" class="m-v11-det-hbtn" style="width:34px;height:34px;position:relative" data-mobile-screen="notificacoes" title="Notificações" aria-label="Notificações">
              ${Icons.bell(16)}
              ${hasUnreadNotif ? '<span style="position:absolute;top:6px;right:6px;width:7px;height:7px;border-radius:999px;background:#f2bd38;border:1.5px solid #164b35"></span>' : ''}
            </button>
          </div>
        </div>

        <div class="m-v12-home-search-row">
          <div class="m-v12-search-box">
            <span style="display:inline-flex;color:#5c6c63">${Icons.search(16)}</span>
            <input type="text" placeholder="Cidade, carga ou empresa..." value="${state.mobileSearch || ''}" data-mobile-search="1" aria-label="Buscar fretes" />
            ${state.mobileSearch ? `<button type="button" style="border:none;background:transparent;color:#6b7870;cursor:pointer;padding:4px;display:inline-flex" data-clear-mobile-search="1" aria-label="Limpar busca">${Icons.close(14)}</button>` : ''}
          </div>
          <button type="button" class="m-v12-filter-btn ${fCount > 0 ? 'has-filters' : ''}" data-toggle-mobile-filters="1" aria-label="Abrir filtros">
            ${Icons.sliders(15)}
            <span>${fCount > 0 ? fCount : 'Filtros'}</span>
          </button>
        </div>
      </header>

      <div class="m-v12-qfilters-bar">
        <button type="button" class="m-v7-qchip ${state.mobileRadius ? 'is-active' : ''}" data-cycle-mobile-radius="1">
          ${Icons.mapPin(12)} ${state.mobileRadius ? `Raio ${state.mobileRadius} km` : 'Raio'}
        </button>
        <button type="button" class="m-v7-qchip ${state.mobileTrackerFilter === 'sim' ? 'is-active' : ''}" data-toggle-qfilter="mobileTrackerFilter">
          Rastreador
        </button>
        <button type="button" class="m-v7-qchip ${state.mobileLonaFilter === 'sim' ? 'is-active' : ''}" data-toggle-qfilter="mobileLonaFilter">
          Lona
        </button>
        <button type="button" class="m-v7-qchip ${state.mobileRefrigFilter === 'sim' ? 'is-active' : ''}" data-toggle-qfilter="mobileRefrigFilter">
          Refrigeração
        </button>
        <button type="button" class="m-v7-qchip ${state.mobileAgenciadorFilter === 'sim' ? 'is-active' : ''}" data-toggle-qfilter="mobileAgenciadorFilter">
          Agenciador
        </button>
        ${fCount > 0 || state.mobileSearch ? `
          <button type="button" class="m-v7-qchip is-clear" data-clear-mobile-filters="1">
            ${Icons.close(12)} Limpar
          </button>
        ` : ''}
      </div>

      ${renderOfflineStrip(state)}

      <div class="scroll-y m-v7-feed ${feedClass}">
        ${(() => {
          const elig = getDriverContactEligibility(state);
          if (elig === 'sem_veiculo') {
            return `
              <div class="m-v7-notice is-warning">
                <span><strong>Sem veículo vinculado.</strong> Cadastre um veículo para liberar o contato.</span>
                <button type="button" class="m-v7-notice-link" data-mobile-profile-sub="veiculos" data-mobile-screen="perfil">Cadastrar</button>
              </div>
            `;
          }
          if (elig === 'veiculo_em_analise') {
            return `
              <div class="m-v7-notice is-info">
                <span><strong>CRLV em análise.</strong> Consulta liberada; contato ativa após conferência.</span>
                <button type="button" class="m-v7-notice-link" data-mobile-profile-sub="docs" data-mobile-screen="perfil">Ver status</button>
              </div>
            `;
          }
          if (elig === 'em_analise') {
            return `
              <div class="m-v7-notice is-info">
                <span><strong>Cadastro em análise.</strong> Consulta liberada; contato ativa após conferência.</span>
                <button type="button" class="m-v7-notice-link" data-mobile-profile-sub="docs" data-mobile-screen="perfil">Ver status</button>
              </div>
            `;
          }
          if (dp.cnh.diasRestantes <= 7) {
            return `
              <div class="m-v7-notice is-warning">
                <span><strong>CNH vence em ${dp.cnh.diasRestantes} dias</strong> (${dp.cnh.validade})</span>
                <button type="button" class="m-v7-notice-link" data-mobile-profile-sub="docs" data-mobile-screen="perfil">Atualizar</button>
              </div>
            `;
          }
          return '';
        })()}

        <div class="m-v7-meta-bar">
          <span class="m-v7-count">
            ${uiState === 'loading' ? 'Atualizando fretes...' : uiState === 'empty' ? '0 fretes' : `${list.length} ${list.length === 1 ? 'frete' : 'fretes'}`}
          </span>
          <button type="button" class="m-v7-sort-btn" data-cycle-mobile-sort="1" title="Alternar ordenação">
            <span>${sortLabel(sortMode)}</span>
            <span style="font-size:11px;opacity:0.8">⇅</span>
          </button>
        </div>

        ${uiState === 'loading'
          ? renderScreenSkeleton('home')
          : uiState === 'error'
            ? renderScreenError('Não foi possível carregar os fretes', 'Ocorreu uma instabilidade temporária. Seus filtros foram mantidos.')
            : (uiState !== 'empty' && list.length > 0)
              ? list.map((f) => renderCard(f, state)).join('')
              : `
                <div class="m-v13-state-card">
                  <span class="m-v13-state-ico">${Icons.search(20)}</span>
                  <strong style="font-size:15px;color:#222b26">Nenhum frete encontrado</strong>
                  <p class="text-xs text-secondary" style="margin:0;max-width:250px;line-height:1.45">Ajuste ou limpe os filtros para visualizar todas as cargas disponíveis.</p>
                  <button type="button" class="m-v11-wpp-btn" style="background:#164b35;min-height:42px;font-size:13.5px;margin-top:4px" data-clear-mobile-filters="1">Limpar filtros</button>
                </div>
              `}
      </div>

      ${renderV7TabBar(state, 'home')}
    `;
  }

  function renderTabBar(state, active) {
    const favCount = (state.mobileFavorites || []).length;
    const pendingEval = (state.negotiations || []).filter((n) => n.motoristaNome === state.driverProfile.nome && !n.avaliacaoMotorista).length;
    const tabs = [
      { id: 'home', label: 'Fretes', icon: Icons.truck(19) },
      { id: 'favoritos', label: favCount > 0 ? `Salvos (${favCount})` : 'Salvos', icon: Icons.star(19, active === 'favoritos') },
      { id: 'avaliacoes', label: pendingEval > 0 ? `Avaliar (${pendingEval})` : 'Avaliações', icon: Icons.award(19) },
      { id: 'perfil', label: 'Perfil', icon: Icons.user(19) }
    ];
    return `
      <nav class="m-light-tabbar" aria-label="Navegação do aplicativo">
        ${tabs.map((t) => `
          <button class="m-light-tab ${active === t.id ? 'is-active' : ''}" data-mobile-screen="${t.id}">
            ${t.icon}
            <span>${t.label}</span>
          </button>
        `).join('')}
      </nav>
    `;
  }

  // Card de Frete Mobile v6 — Alta legibilidade, hierarquia clara de preço, rota, saldo e publicador
  function renderFreightCard(f, state) {
    const isFav = (state.mobileFavorites || []).includes(f.id);
    const totalKg = Number(f.pesoKg) || 0;
    const isParcial = Boolean(f.aceitaParcial);

    const specs = [];
    if ((f.veiculos || []).length > 0) {
      specs.push(f.veiculos.length > 1 ? `${f.veiculos[0]} +${f.veiculos.length - 1}` : f.veiculos[0]);
    }
    if ((f.carrocerias || []).length > 0) specs.push(f.carrocerias[0]);
    if (f.rastreador === true) specs.push('Rastreador');
    if (f.lona === true) specs.push('Lona');
    if (f.refrigeracao === true) specs.push('Refrigeração');

    return `
      <article class="m-freight-v2" data-open-mobile-freight="${f.id}">
        <div class="row-between" style="align-items:flex-start;gap:8px">
          <div>
            <div class="m-freight-price">${f.valorLabel}</div>
            <div class="text-xs text-muted" style="margin-top:2px">
              ${f.adiantamentoPct > 0 ? `Adiantamento ${f.adiantamentoPct}%` : 'Pagamento direto'} · ${f.publicadoHa}
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:6px">
            <span class="badge ${f.publicadorTipo === 'Agenciador' ? 'badge-accent' : 'badge-brand'}">${f.publicadorTipo}</span>
            <button type="button" class="m-fav-btn ${isFav ? 'is-fav' : ''}" style="width:36px;height:36px" data-toggle-fav="${f.id}" title="${isFav ? 'Remover dos salvos' : 'Salvar frete'}" aria-label="Salvar frete">
              ${Icons.star(16, isFav)}
            </button>
          </div>
        </div>

        <div class="m-route-compact">
          <div class="m-route-node">
            <strong style="font-weight:600">${f.origemCidade}/${f.origemUf}</strong>
            <span class="text-xs text-muted" style="font-variant-numeric:tabular-nums">${f.distanciaKm.toLocaleString('pt-BR')} km</span>
          </div>
          <div class="m-route-node is-dest">
            <strong style="font-weight:600">${f.destinoCidade}/${f.destinoUf}</strong>
            <span class="text-xs fw-600" style="color:#164b35;font-variant-numeric:tabular-nums">${fmtKgShort(totalKg)}${isParcial ? ' · Parcial' : ''}</span>
          </div>
        </div>

        <div class="text-xs" style="color:#36453d;line-height:1.4">
          <strong style="font-weight:600">${f.titulo || f.descricao}</strong>
        </div>

        <div class="row-between" style="padding-top:8px;border-top:1px solid #eef2ec;gap:6px">
          <div style="min-width:0">
            <div class="text-xs fw-600" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${f.publicadorNome} <span style="color:#9e6b00">★ ${f.publicadorReputacao || '4.8'}</span></div>
            ${f.donoCarga ? `<div class="text-xs text-muted" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Dono da carga: ${f.donoCarga}</div>` : ''}
          </div>
          <span class="text-xs fw-600" style="color:#164b35;flex-shrink:0">Ver frete →</span>
        </div>

        <div class="row-wrap" style="gap:4px">
          ${specs.length
            ? specs.map((s) => `<span class="badge badge-neutral" style="font-size:11px;padding:2px 7px">${s}</span>`).join('')
            : `<span class="badge badge-brand" style="font-size:11px;padding:2px 7px">Negociação aberta · Qualquer veículo</span>`}
        </div>
      </article>
    `;
  }

  // Tela bloqueada por documentação vencida (mantém acesso à conta e regularização!)
  function renderExpiredLockScreen(state) {
    const dp = state.driverProfile;
    return `
      ${renderStatusBar(false)}
      <div class="m-app-header">
        <div class="row-between">
          ${Icons.brandLogo({ dark: false, height: 34 })}
          <span class="badge badge-danger">Documentação vencida</span>
        </div>
      </div>
      <div class="scroll-y stack-md" style="flex:1;padding:18px 16px">
        <div class="ubi-card stack-md" style="border-top:3px solid #c93b3b;text-align:left">
          <div style="width:44px;height:44px;border-radius:10px;background:#fdecec;color:#a52222;display:grid;place-items:center">
            ${Icons.alert(22)}
          </div>
          <div>
            <h2 style="font-size:18px;font-weight:700;color:#222b26">Regularize sua documentação para ver fretes</h2>
            <p class="text-xs text-secondary" style="margin-top:6px;line-height:1.5">
              Sua <strong>CNH (Cat. ${dp.cnh.categoria})</strong> consta vencida. O acesso à listagem e contato de fretes fica suspenso até o envio do documento atualizado, mas sua conta e histórico permanecem preservados.
            </p>
          </div>
          <div style="background:#f7f9f5;border:1px solid #e2e8e0;border-radius:8px;padding:10px 12px" class="stack-xs text-xs">
            <div class="row-between"><span>CNH (${dp.cnh.numero})</span><span class="badge badge-danger">Vencida</span></div>
            <div class="row-between"><span>Veículos cadastrados (${dp.veiculos.length}/3)</span><span class="badge badge-success">CRLVs vigentes</span></div>
            <div class="row-between"><span>RNTRC ${dp.rntrc.numero}</span><span class="badge badge-success">${dp.rntrc.status}</span></div>
          </div>
          <button type="button" class="btn btn-primary m-touch-btn btn-block" data-mobile-profile-sub="docs" data-mobile-screen="perfil">
            ${Icons.upload(16)} Regularizar documento agora
          </button>
          <button type="button" class="btn btn-outline m-touch-btn btn-block" data-open-mobile-modal="support-ticket">
            ${Icons.lifeBuoy(15)} Falar com o Suporte UBI
          </button>
        </div>
      </div>
      ${renderV7TabBar(state, 'home')}
    `;
  }

  // 1. TELA INICIAL — CONSOLIDADA NA ALTERNATIVA 2 (EQUILIBRADA E COMERCIAL)
  function renderHome(state) {
    return renderHomeV7(state, '2');
  }

  // 2. FRETES SALVOS — CABEÇALHO VERDE INSTITUCIONAL + BOOKMARK AMARELO #F2BD38 (v13)
  function renderFavoritos(state) {
    const dp = state.driverProfile;
    if (dp.eligibilityState === 'vencido') return renderExpiredLockScreen(state);

    const uiState = state.mobileUiState || 'normal';
    const favIds = state.mobileFavorites || [];
    const savedAll = uiState === 'empty'
      ? []
      : favIds.map((id) => state.freights.find((f) => f.id === id)).filter(Boolean);
    const activeFavs = savedAll.filter((f) => f.status === 'Ativa' && !f.excluidoEm);
    const unavailFavs = savedAll.filter((f) => f.status !== 'Ativa' || f.excluidoEm);

    return `
      <div class="m-v11-det-shell">
        ${renderStatusBar(true)}
        <header class="m-v11-det-header">
          <div class="m-v11-det-hleft">
            <span class="m-v13-saved-hdr-mark" aria-hidden="true">${Icons.bookmark(18, true)}</span>
            <div style="min-width:0">
              <div class="m-v11-det-htitle">Fretes salvos</div>
              <div class="m-v11-det-hsub">
                ${uiState === 'loading'
                  ? 'Atualizando salvos...'
                  : `${activeFavs.length} ${activeFavs.length === 1 ? 'disponível' : 'disponíveis'}${unavailFavs.length ? ` · ${unavailFavs.length} ${unavailFavs.length === 1 ? 'indisponível' : 'indisponíveis'}` : ''}`}
              </div>
            </div>
          </div>
        </header>

        ${renderOfflineStrip(state)}

        <div class="m-v11-det-scroll">
          ${uiState === 'loading'
            ? renderScreenSkeleton('home')
            : uiState === 'error'
              ? renderScreenError('Não foi possível carregar seus fretes salvos', 'Verifique sua conexão e tente novamente.')
              : savedAll.length === 0 ? `
                <div class="m-v13-state-card">
                  <span class="m-v13-state-ico" style="background:#fdf6df;color:#9e6b00">${Icons.bookmark(20, false)}</span>
                  <strong style="font-size:15px;color:#222b26">Nenhum frete salvo</strong>
                  <p class="text-xs text-secondary" style="line-height:1.5;max-width:250px;margin:0">
                    Toque no marcador nos anúncios para acompanhar e comparar antes de entrar em contato.
                  </p>
                  <button type="button" class="m-v11-wpp-btn" style="margin-top:4px;background:#164b35;min-height:42px;font-size:13.5px" data-mobile-screen="home">Explorar fretes</button>
                </div>
              ` : `
                ${activeFavs.length ? activeFavs.map((f) => renderCardAlt2(f, state)).join('') : ''}

                ${unavailFavs.length ? `
                  <div class="m-v11-group-label" style="margin-top:${activeFavs.length ? '4px' : '0'}">Não disponíveis no momento</div>
                  ${unavailFavs.map((f) => `
                    <article class="m-v11-saved-unavail">
                      <div class="row-between" style="gap:8px;align-items:flex-start">
                        <div style="min-width:0">
                          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                            <span class="badge badge-neutral" style="background:#e6eae4;color:#4a5850;border:none;font-size:11px">Não disponível · ${f.excluidoEm ? 'Removido' : f.status}</span>
                            <span class="font-mono text-xs text-muted">${f.id}</span>
                          </div>
                          <div style="font-size:14.5px;font-weight:600;color:#4f5d55;margin-top:6px">
                            ${f.origemCidade}/${f.origemUf} → ${f.destinoCidade}/${f.destinoUf}
                          </div>
                          <div class="text-xs text-muted" style="margin-top:2px">
                            ${f.titulo} · ${fmtKgShort(f.pesoKg)} · ${f.publicadorNome}
                          </div>
                        </div>
                        <button type="button" class="m-v11-bookmark-btn is-saved" data-toggle-fav="${f.id}" title="Remover dos salvos" aria-label="Remover dos salvos">
                          ${Icons.bookmark(17, true)}
                        </button>
                      </div>
                      <div class="row-between" style="padding-top:6px;border-top:1px solid #e4e9e2;gap:8px">
                        <button type="button" class="m-v7-text-action" style="font-size:12px;color:#5a6961" data-open-mobile-freight="${f.id}">Ver anúncio</button>
                        <button type="button" class="m-v7-text-action" style="font-size:12px;color:#9b2c2c" data-toggle-fav="${f.id}">Remover dos salvos</button>
                      </div>
                    </article>
                  `).join('')}
                ` : ''}
              `}
        </div>
        ${renderV7TabBar(state, 'favoritos')}
      </div>
    `;
  }

  // 3. DETALHE DO FRETE — COMPOSIÇÃO COMERCIAL APROVADA PELA GESTÃO (v11)
  function renderDetalhe(state) {
    const dp = state.driverProfile;
    if (dp.eligibilityState === 'vencido') return renderExpiredLockScreen(state);

    const f = state.freights.find((x) => x.id === state.selectedFreightId) || state.freights[0];
    const isFav = (state.mobileFavorites || []).includes(f.id);
    const isActive = f.status === 'Ativa' && !f.excluidoEm;
    const totalKg = Number(f.pesoKg) || 0;
    const isParcial = Boolean(f.aceitaParcial);
    const isAgency = f.publicadorTipo === 'Agenciador';
    const rating = fmtRating(f.publicadorReputacao);
    const showCoords = Boolean(state.mobileDetailCoordsOpen);
    const showAntt = Boolean(state.mobileDetailAnttOpen);

    const extras = [];
    if (f.rastreador === true) extras.push('Rastreador');
    if (f.lona === true) extras.push('Lona');
    if (f.refrigeracao === true) extras.push('Refrigeração');

    const footerAdvanceText = f.adiantamentoPct > 0
      ? `Adiantamento de ${f.adiantamentoPct}%`
      : shortPayTerm(f);

    return `
      <div class="m-v11-det-shell">
        ${renderStatusBar(true)}

        <!-- Cabeçalho verde institucional compacto (sem duplicar preço) -->
        <header class="m-v11-det-header">
          <div class="m-v11-det-hleft">
            <button type="button" class="m-v11-det-hbtn" data-mobile-screen="home" aria-label="Voltar para fretes">
              ${Icons.arrowLeft(18)}
            </button>
            <div style="min-width:0">
              <div class="m-v11-det-htitle">Detalhes do frete</div>
              <div class="m-v11-det-hsub">${f.id} · ${f.publicadoHa}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
            <button type="button" class="m-v11-det-hbtn ${isFav ? 'is-saved' : ''}" data-toggle-fav="${f.id}" title="${isFav ? 'Remover dos salvos' : 'Salvar frete'}" aria-label="${isFav ? 'Remover dos salvos' : 'Salvar frete'}">
              ${Icons.bookmark(18, isFav)}
            </button>
            <button type="button" class="m-v11-det-hbtn" data-open-mobile-modal="share-freight" data-freight-id="${f.id}" title="Compartilhar frete" aria-label="Compartilhar frete">
              ${Icons.share(17)}
            </button>
          </div>
        </header>

        <!-- Conteúdo rolável sobre fundo neutro #EDF0EB com margens e superfícies independentes -->
        ${renderOfflineStrip(state)}
        <div class="m-v11-det-scroll">
          ${(state.mobileUiState || 'normal') === 'loading'
            ? renderScreenSkeleton('detalhe')
            : (state.mobileUiState || 'normal') === 'error'
              ? renderScreenError('Não foi possível carregar este frete', 'Ocorreu uma falha temporária ao consultar os dados do anúncio.')
              : `
          ${!isActive ? `
            <div class="m-v11-card" style="background:#f8f0d9;border-color:#e4cd88;padding:11px 14px">
              <div class="text-xs fw-600" style="color:#724d00">
                Publicação indisponível (${f.excluidoEm ? 'removida' : f.status.toLowerCase()}). Este anúncio não aceita novos contatos.
              </div>
            </div>
          ` : ''}

          <!-- 1. Rota do frete -->
          <section class="m-v11-card">
            <div class="m-v11-card-title">
              <span class="m-v11-card-title-l">${Icons.mapPin(15)} Rota do frete</span>
              <span class="font-mono text-xs fw-600" style="color:#46564e">${f.distanciaKm.toLocaleString('pt-BR')} km</span>
            </div>

            <div class="m-v11-route-timeline">
              <div class="m-v11-route-stop">
                <span class="m-v11-route-dot"></span>
                <div style="min-width:0;flex:1">
                  <div style="font-size:15.5px;font-weight:700;color:#222b26;line-height:1.2">${f.origemCidade}/${f.origemUf}</div>
                  <div style="font-size:12px;color:#5a6961;margin-top:2px">Coleta: <strong style="color:#36453d;font-weight:600">${f.coletaData || 'A combinar'}</strong></div>
                </div>
              </div>
              <div class="m-v11-route-stop">
                <span class="m-v11-route-dot is-dest"></span>
                <div style="min-width:0;flex:1">
                  <div style="font-size:15.5px;font-weight:700;color:#222b26;line-height:1.2">${f.destinoCidade}/${f.destinoUf}</div>
                  <div style="font-size:12px;color:#5a6961;margin-top:2px">Entrega: <strong style="color:#36453d;font-weight:600">${f.entregaData || 'A combinar'}</strong></div>
                </div>
              </div>
            </div>

            <div class="m-v11-recessed" style="display:flex;flex-direction:column;gap:8px">
              <div class="row-between" style="gap:8px">
                <span class="text-xs text-secondary">Local de carregamento e descarga</span>
                <button type="button" class="m-v7-text-action" style="font-size:12px" data-toggle-detail-coords="1">
                  <span>${showCoords ? 'Ocultar' : 'Endereços e mapa'}</span>
                  ${Icons.chevronDown(14)}
                </button>
              </div>
              ${showCoords ? `
                <div style="font-size:12px;color:#394840;display:flex;flex-direction:column;gap:4px;padding-top:6px;border-top:1px solid #e1e7df">
                  <div><strong>Origem:</strong> ${f.origemLocal}${f.origemCep ? ` · CEP ${f.origemCep}` : ''}</div>
                  <div><strong>Destino:</strong> ${f.destinoLocal}${f.destinoCep ? ` · CEP ${f.destinoCep}` : ''}</div>
                  <button type="button" class="m-v7-text-action" style="justify-content:flex-start;padding-top:2px;font-size:12px" data-toast-msg="Rota pronta para abrir no mapa de navegação.">
                    ${Icons.navigation(13)} Abrir rota no mapa
                  </button>
                </div>
              ` : ''}
            </div>
          </section>

          <!-- 2. Sobre a carga (peso exclusivamente anunciado · sem saldo disponível) -->
          <section class="m-v11-card">
            <div class="m-v11-card-title">
              <span class="m-v11-card-title-l">${Icons.box(15)} Sobre a carga</span>
            </div>

            <div style="display:flex;flex-direction:column;gap:4px">
              <div style="font-size:15px;font-weight:600;color:#222b26;line-height:1.3">${f.titulo}</div>
              <p style="font-size:13.5px;color:#46554d;line-height:1.5;margin:0">${f.descricao}</p>
            </div>

            <div class="m-v11-recessed" style="display:flex;align-items:center;justify-content:space-between;gap:10px">
              <span class="text-xs text-muted">Peso da carga</span>
              <span style="font-size:16px;font-weight:700;color:#164b35;font-variant-numeric:tabular-nums">${fmtKgShort(totalKg)}</span>
            </div>

            ${(() => {
              const rawCond = String(f.pagamentoCondicao || '').trim();
              const parts = rawCond.split('·').map((s) => s.trim()).filter(Boolean);
              const compParts = f.adiantamentoPct > 0
                ? parts.filter((p) => !/^adiantamento/i.test(p))
                : parts;
              const complementary = compParts.join(' · ');
              return complementary ? `
                <div style="display:flex;align-items:flex-start;gap:8px;font-size:12.5px;color:#45544c">
                  <span style="color:#287d50;margin-top:1px;flex-shrink:0">${Icons.creditCard(14)}</span>
                  <span><strong style="color:#222b26;font-weight:600">Saldo e pagamento:</strong> ${complementary}</span>
                </div>
              ` : '';
            })()}
          </section>

          <!-- 3. Características desejadas (ícones funcionais · leitura vertical confortável) -->
          <section class="m-v11-card">
            <div class="m-v11-card-title">
              <span class="m-v11-card-title-l">${Icons.truck(15)} Características desejadas</span>
            </div>

            <div class="m-v11-spec-stack">
              <div class="m-v11-spec-item">
                <span class="m-v11-spec-ico">${Icons.truck(15)}</span>
                <div style="min-width:0;flex:1">
                  <div class="m-v11-spec-label">Veículos</div>
                  <div class="m-v11-spec-val">${(f.veiculos || []).length ? f.veiculos.join(', ') : 'Qualquer veículo'}</div>
                </div>
              </div>
              <div class="m-v11-spec-item">
                <span class="m-v11-spec-ico">${Icons.box(15)}</span>
                <div style="min-width:0;flex:1">
                  <div class="m-v11-spec-label">Carrocerias</div>
                  <div class="m-v11-spec-val">${(f.carrocerias || []).length ? f.carrocerias.join(', ') : 'Qualquer carroceria'}</div>
                </div>
              </div>
              ${extras.length ? `
                <div class="m-v11-spec-item">
                  <span class="m-v11-spec-ico">${Icons.shield(15)}</span>
                  <div style="min-width:0;flex:1">
                    <div class="m-v11-spec-label">Requisitos complementares</div>
                    <div class="m-v11-spec-val">${extras.join(' · ')}</div>
                  </div>
                </div>
              ` : ''}
            </div>
          </section>

          <!-- 4. Empresa responsável (título sem competição de badge em 360px) -->
          <section class="m-v11-card">
            <div class="m-v11-card-title">
              <span class="m-v11-card-title-l">${Icons.building(15)} Empresa responsável</span>
            </div>

            <div style="display:flex;align-items:flex-start;gap:11px">
              <span class="m-alt2-avatar ${isAgency ? 'is-agency' : ''}" style="width:42px;height:42px;font-size:13.5px;border-radius:10px">${monogram(f.publicadorNome)}</span>
              <div style="min-width:0;flex:1">
                <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                  <span style="font-size:14.5px;font-weight:700;color:#222b26;line-height:1.25">${f.publicadorNome}</span>
                  ${rating ? `<span style="font-size:12.5px;font-weight:700;color:#9e6b00;white-space:nowrap;flex-shrink:0">★ ${rating}</span>` : '<span class="text-xs text-muted">Novo anunciante</span>'}
                </div>
                ${isAgency ? `
                  <div style="margin-top:4px">
                    <span class="badge badge-accent" style="font-size:10.5px">Agenciador PJ</span>
                  </div>
                ` : ''}
                <div style="font-size:12.5px;color:#55645c;margin-top:4px">
                  Atendimento: <strong style="color:#222b26;font-weight:500">${f.responsavelNome}</strong>
                </div>
                ${f.donoCarga ? `<div style="font-size:12px;color:#7c5c12;margin-top:2px">Dono da carga: ${f.donoCarga}</div>` : ''}
              </div>
            </div>

            <div style="padding-top:6px;border-top:1px solid #eef2ec;display:flex;justify-content:flex-end">
              <button type="button" class="m-v7-text-action" style="font-size:12px;color:#7b6666" data-open-mobile-modal="report-freight" data-freight-id="${f.id}">
                ${Icons.flag(12)} Denunciar anúncio
              </button>
            </div>
          </section>

          <!-- 5. Referência ANTT (título e valor sempre lado a lado; Detalhes abaixo quando não couber) -->
          ${f.anttPiso ? `
            <section class="m-v11-card" style="background:#f5f7f3;border-color:#d8e1d7;gap:8px">
              <div class="m-v13-antt-row">
                <div class="m-v13-antt-main">
                  <span class="m-v11-card-title-l text-xs fw-600" style="color:#164b35">${Icons.shield(14)} Referência piso ANTT</span>
                  <strong class="m-v13-nowrap-money" style="font-size:14.5px;color:#164b35">R$ ${f.anttPiso.toLocaleString('pt-BR')}</strong>
                </div>
                <button type="button" class="m-v7-text-action m-v13-antt-btn" style="font-size:12px" data-toggle-detail-antt="1">
                  ${showAntt ? 'Ocultar' : 'Detalhes'}
                </button>
              </div>
              ${f.valorTotal < f.anttPiso ? `
                <div style="font-size:12px;color:#8c5c00;background:#f8f0d9;padding:6px 9px;border-radius:7px">
                  Valor anunciado abaixo da referência estimada para esta rota.
                </div>
              ` : ''}
              ${showAntt ? `
                <div style="font-size:12px;color:#55645c;padding-top:6px;border-top:1px solid #dde5dc;line-height:1.45">
                  Estimativa para ${f.anttEixos} eixos · ${f.anttCategoria} · ${f.distanciaKm.toLocaleString('pt-BR')} km. Valor de referência sujeito às condições reais da operação.
                </div>
              ` : ''}
            </section>
          ` : ''}
          `}
        </div>

        <!-- Rodapé comercial fixo aprovado pela gestão -->
        ${(() => {
          const elig = getDriverContactEligibility(state);
          const isUiBlocked = state.mobileUiState === 'loading' || state.mobileUiState === 'error';
          return `
        <footer class="m-v11-det-footer">
          ${elig === 'sem_veiculo' ? `
            <div style="font-size:12px;color:#724d00;text-align:center;line-height:1.35">
              Cadastre e valide ao menos um veículo para liberar o contato com anunciantes.
            </div>
            <button type="button" class="m-v11-wpp-btn" style="background:#164b35" data-mobile-profile-sub="veiculos" data-mobile-screen="perfil">
              ${Icons.truck(17)} Cadastrar veículo
            </button>
          ` : elig === 'veiculo_em_analise' ? `
            <div style="font-size:12px;color:#1c4770;text-align:center;line-height:1.35">
              CRLV do veículo em validação — o contato libera assim que conferido.
            </div>
            <button type="button" class="m-v11-wpp-btn" style="background:#164b35" data-mobile-profile-sub="docs" data-mobile-screen="perfil">
              Acompanhar validação
            </button>
          ` : elig === 'em_analise' ? `
            <div style="font-size:12px;color:#1c4770;text-align:center">Cadastro em análise — o contato libera após a conferência.</div>
            <button type="button" class="m-v11-wpp-btn" style="background:#164b35" data-mobile-profile-sub="docs" data-mobile-screen="perfil">
              Acompanhar cadastro
            </button>
          ` : !isActive ? `
            <div class="m-v11-det-price-right">
              <span class="m-v11-det-price-val m-v13-nowrap-money" style="color:#6d7b73">${f.valorLabel}</span>
              <span class="m-v11-det-price-sub">${footerAdvanceText}</span>
            </div>
            <button type="button" class="m-v11-wpp-btn" disabled>Publicação indisponível</button>
          ` : state.mobileOffline ? `
            <div class="m-v11-det-price-right">
              <span class="m-v11-det-price-val m-v13-nowrap-money">${f.valorLabel}</span>
              <span class="m-v11-det-price-sub">${footerAdvanceText}</span>
            </div>
            <button type="button" class="m-v11-wpp-btn" disabled>${Icons.wifiOff(17)} Sem conexão para contato</button>
          ` : `
            <div class="m-v11-det-price-right">
              <span class="m-v11-det-price-val m-v13-nowrap-money">${f.valorLabel}</span>
              <span class="m-v11-det-price-sub">${footerAdvanceText}</span>
            </div>
            <button type="button" class="m-v11-wpp-btn" ${isUiBlocked ? 'disabled' : ''} data-open-mobile-modal="wpp-preview" data-freight-id="${f.id}">
              ${Icons.whatsapp(18)} Falar no WhatsApp
            </button>
          `}
        </footer>`;
        })()}
      </div>
    `;
  }

  // 3B. NOTIFICAÇÕES — CABEÇALHO VERDE + DETALHE EM BOTTOM SHEET + ESTADOS TRANSVERSAIS (v13)
  function renderNotificacoes(state) {
    const uiState = state.mobileUiState || 'normal';
    const items = uiState === 'empty' ? [] : (state.driverNotifications || []);
    const unreadCount = items.filter((n) => !n.lida).length;
    const hoje = items.filter((n) => /hoje|min|agora/i.test(n.tempo || ''));
    const anteriores = items.filter((n) => !/hoje|min|agora/i.test(n.tempo || ''));

    const renderNotifItem = (n) => {
      const catMap = {
        documento: { cls: 'is-doc', label: 'Atenção documental', icon: Icons.alert(18) },
        avaliacao: { cls: 'is-eval', label: 'Avaliação pendente', icon: Icons.star(18, false) },
        frete: { cls: 'is-freight', label: 'Oportunidade de frete', icon: Icons.box(18) },
        veiculo: { cls: 'is-ok', label: 'Validação concluída', icon: Icons.checkCircle(18) }
      };
      const meta = catMap[n.tipo] || catMap.frete;
      return `
        <button type="button" class="m-v11-notif-card ${n.lida ? 'is-read' : 'is-unread'}" data-open-driver-notif="${n.id}">
          <span class="m-v11-notif-ico ${meta.cls}">${meta.icon}</span>
          <div style="flex:1;min-width:0">
            <div class="row-between" style="gap:8px;margin-bottom:3px">
              <span class="m-v11-notif-cat ${meta.cls}">${meta.label}</span>
              <div style="display:flex;align-items:center;gap:6px;flex-shrink:0">
                <span style="font-size:11px;color:#6c7b73;font-variant-numeric:tabular-nums">${n.tempo}</span>
                ${!n.lida ? '<span class="m-v9-notif-dot" aria-label="Não lida"></span>' : ''}
              </div>
            </div>
            <div style="font-size:13.5px;font-weight:600;color:#222b26;line-height:1.3">${n.titulo}</div>
            <p style="font-size:12.5px;color:#4f5e56;line-height:1.42;margin:3px 0 0">${n.mensagem}</p>
          </div>
          <span style="color:#8a9890;align-self:center;flex-shrink:0">${Icons.chevronRight(16)}</span>
        </button>
      `;
    };

    return `
      <div class="m-v11-det-shell">
        ${renderStatusBar(true)}
        <header class="m-v11-det-header">
          <div class="m-v11-det-hleft">
            <button type="button" class="m-v11-det-hbtn" data-mobile-screen="home" aria-label="Voltar para fretes">
              ${Icons.arrowLeft(18)}
            </button>
            <div style="min-width:0">
              <div class="m-v11-det-htitle">Notificações</div>
              <div class="m-v11-det-hsub">${unreadCount > 0 ? `${unreadCount} não ${unreadCount === 1 ? 'lida' : 'lidas'}` : 'Todas lidas'}</div>
            </div>
          </div>
          ${unreadCount > 0 && uiState === 'normal' ? `
            <button type="button" class="m-v11-det-hbtn" style="width:auto;padding:0 10px;font-size:11.5px;font-weight:600" data-mark-all-notifs="1">Marcar lidas</button>
          ` : ''}
        </header>

        ${renderOfflineStrip(state)}

        <div class="m-v11-det-scroll">
          ${uiState === 'loading'
            ? renderScreenSkeleton('notificacoes')
            : uiState === 'error'
              ? renderScreenError('Não foi possível carregar as notificações', 'Tente novamente em instantes.')
              : items.length ? `
                ${hoje.length ? `
                  <div class="m-v11-group-label">Hoje</div>
                  ${hoje.map(renderNotifItem).join('')}
                ` : ''}
                ${anteriores.length ? `
                  <div class="m-v11-group-label" style="margin-top:${hoje.length ? '4px' : '0'}">Anteriores</div>
                  ${anteriores.map(renderNotifItem).join('')}
                ` : ''}
              ` : `
                <div class="m-v13-state-card">
                  <span class="m-v13-state-ico">${Icons.bell(20)}</span>
                  <strong style="font-size:15px;color:#222b26">Nenhuma notificação</strong>
                  <p class="text-xs text-secondary" style="margin:0;max-width:250px;line-height:1.45">Avisos sobre fretes, avaliações e documentos aparecem aqui.</p>
                </div>
              `}
        </div>
        ${renderV7TabBar(state, 'home')}
      </div>
    `;
  }

  // 4. AVALIAÇÕES BILATERAIS — COMPOSIÇÃO DE REPUTAÇÃO + ESTADOS TRANSVERSAIS (v13)
  function renderAvaliacoes(state) {
    const dp = state.driverProfile;
    const uiState = state.mobileUiState || 'normal';
    const myNegs = uiState === 'empty' ? [] : (state.negotiations || []).filter((n) => n.motoristaNome === dp.nome);
    const pendentes = myNegs.filter((n) => !n.avaliacaoMotorista);
    const recebidas = myNegs.filter((n) => n.avaliacaoEmpresa || n.avaliacaoMotorista);
    const activeTab = state.mobileEvalTab || (pendentes.length > 0 ? 'pendentes' : 'recebidas');

    return `
      <div class="m-v11-det-shell">
        ${renderStatusBar(false)}
        <header class="m-v7-page-head is-title" style="background:#ffffff;border-bottom:1px solid #dbe2d9">
          <div>
            <h1 class="m-v7-page-title">Avaliações</h1>
            <div class="m-v7-page-sub">Sua reputação nas negociações encerradas</div>
          </div>
        </header>

        ${renderOfflineStrip(state)}

        <div class="m-v11-det-scroll">
          ${uiState === 'loading'
            ? renderScreenSkeleton('avaliacoes')
            : uiState === 'error'
              ? renderScreenError('Não foi possível carregar suas avaliações', 'Ocorreu uma instabilidade temporária. Tente novamente.')
              : `
          <!-- Hero de reputação institucional -->
          <section class="m-v11-rep-hero" aria-label="Resumo da reputação">
            <div style="display:flex;align-items:center;gap:12px">
              <span class="m-v11-rep-score">${uiState === 'empty' ? '—' : dp.reputacaoMedia.toFixed(1).replace('.', ',')}</span>
              <div style="display:flex;flex-direction:column;gap:2px">
                <span class="m-v11-rep-stars" aria-label="Nota ${dp.reputacaoMedia} de 5">★★★★★</span>
                <span style="font-size:12px;color:rgba(235,244,238,0.88)">${uiState === 'empty' ? 'Nenhuma avaliação ainda' : `${dp.totalAvaliacoes} avaliações recebidas`}</span>
              </div>
            </div>
            <span class="m-v11-rep-verified">${Icons.shield(13)} Verificado</span>
          </section>

          <!-- Controle segmentado Recebidas / Para avaliar -->
          <div class="m-v11-seg" role="tablist">
            <button type="button" class="m-v11-seg-btn ${activeTab === 'recebidas' ? 'is-active' : ''}" data-set-mobile-eval-tab="recebidas">
              Recebidas (${recebidas.length})
            </button>
            <button type="button" class="m-v11-seg-btn ${activeTab === 'pendentes' ? 'is-active' : ''}" data-set-mobile-eval-tab="pendentes">
              Para avaliar (${pendentes.length})
            </button>
          </div>

          ${activeTab === 'pendentes' ? (
            pendentes.length ? pendentes.map((n) => `
              <article class="m-v11-review-card">
                <div class="row-between" style="gap:8px;align-items:flex-start">
                  <div style="display:flex;align-items:center;gap:10px;min-width:0">
                    <span class="m-alt2-avatar">${monogram(n.empresaNome)}</span>
                    <div style="min-width:0">
                      <div style="font-size:14.5px;font-weight:700;color:#222b26;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${n.empresaNome}</div>
                      <div style="font-size:12px;color:#5a6961;margin-top:1px">${n.rota}</div>
                    </div>
                  </div>
                  <span class="badge ${n.desfecho === 'Não comparecimento' ? 'badge-warning' : 'badge-neutral'}" style="font-size:11px;flex-shrink:0">${n.desfecho}</span>
                </div>
                <div class="m-v11-recessed" style="font-size:12px;color:#4f5e56;display:flex;justify-content:space-between;gap:8px">
                  <span class="font-mono fw-600" style="color:#164b35">${n.freightId}</span>
                  <span>Encerrada em ${n.encerradaEm}</span>
                </div>
                <button type="button" class="m-v11-wpp-btn" style="background:#164b35;min-height:42px;font-size:13.5px" ${state.mobileOffline ? 'disabled' : ''} data-open-mobile-modal="rate-negotiation" data-neg-id="${n.id}">
                  ${Icons.star(15, false)} ${state.mobileOffline ? 'Reconecte para avaliar' : 'Avaliar empresa'}
                </button>
              </article>
            `).join('') : `
              <div class="m-v13-state-card">
                <span class="m-v13-state-ico">${Icons.checkCircle(20)}</span>
                <strong style="font-size:15px;color:#222b26">Nenhuma avaliação pendente</strong>
                <p class="text-xs text-secondary" style="line-height:1.45;max-width:250px;margin:0">
                  Quando uma negociação for encerrada, ela aparecerá aqui para você avaliar a empresa.
                </p>
              </div>
            `
          ) : (
            recebidas.length ? recebidas.map((n) => {
              const notaEmp = n.avaliacaoEmpresa ? n.avaliacaoEmpresa.nota : (n.avaliacaoMotorista ? n.avaliacaoMotorista.nota : 5);
              return `
                <article class="m-v11-review-card">
                  <div class="row-between" style="gap:8px;align-items:flex-start">
                    <div style="display:flex;align-items:center;gap:10px;min-width:0">
                      <span class="m-alt2-avatar">${monogram(n.empresaNome)}</span>
                      <div style="min-width:0">
                        <div style="font-size:14.5px;font-weight:700;color:#222b26;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${n.empresaNome}</div>
                        <div style="font-size:12px;color:#5a6961;margin-top:1px">${n.rota} · ${n.encerradaEm}</div>
                      </div>
                    </div>
                    <span style="display:inline-flex;align-items:center;gap:3px;padding:3px 8px;border-radius:7px;background:#f8f0d9;color:#805300;font-size:12.5px;font-weight:700;flex-shrink:0">
                      ★ ${notaEmp.toFixed(1).replace('.', ',')}
                    </span>
                  </div>

                  ${n.avaliacaoEmpresa ? `
                    <p style="font-size:13.5px;color:#2a352f;line-height:1.5;margin:0">"${n.avaliacaoEmpresa.comentario}"</p>
                  ` : ''}

                  ${n.avaliacaoMotorista ? `
                    <div class="m-v11-review-recip">
                      <div class="row-between" style="gap:6px">
                        <span style="font-size:11.5px;font-weight:600;color:#164b35">Sua avaliação para a empresa</span>
                        <span style="font-size:11.5px;font-weight:700;color:#8c5c00">★ ${n.avaliacaoMotorista.nota},0</span>
                      </div>
                      <span style="font-size:12.5px;color:#4f5e56;line-height:1.4">
                        ${n.avaliacaoMotorista.comentario || 'Avaliação registrada sem comentário.'}
                      </span>
                    </div>
                  ` : ''}
                </article>
              `;
            }).join('') : `
              <div class="m-v13-state-card">
                <span class="m-v13-state-ico">${Icons.star(20, false)}</span>
                <strong style="font-size:15px;color:#222b26">Nenhuma avaliação recebida</strong>
                <p class="text-xs text-secondary" style="line-height:1.45;max-width:250px;margin:0">
                  Suas avaliações aparecem aqui assim que você concluir suas primeiras negociações.
                </p>
              </div>
            `
          )}
          `}
        </div>
        ${renderV7TabBar(state, 'avaliacoes')}
      </div>
    `;
  }

  // 5. PERFIL DO MOTORISTA — SUBPÁGINAS NO PADRÃO VISUAL APROVADO (v12)
  function renderPerfilSubpage(state, sub) {
    const dp = state.driverProfile;
    const expandedDoc = state.mobileExpandedDoc || '';
    const openVehMenu = state.mobileOpenVehMenu || null;
    const Vectors = window.UBI.VehicleVectors;
    const titles = {
      dados: { t: 'Dados pessoais', s: 'Identificação, contato e registro profissional' },
      docs: { t: 'Documentos', s: 'CNH, RNTRC e CRLVs vinculados' },
      veiculos: { t: 'Meus veículos', s: `${dp.veiculos.length} de 3 cadastrados` },
      suporte: { t: 'Suporte e denúncias', s: 'Atendimento da equipe UBI Cargas' },
      seguranca: { t: 'Segurança e privacidade', s: 'Acesso, verificação e LGPD' }
    };
    const metaHead = titles[sub] || { t: 'Conta', s: '' };

    const cnhIsExpired = dp.eligibilityState === 'vencido';
    const cnhIsSoon = !cnhIsExpired && dp.cnh.diasRestantes <= 7;
    const cnhIsReview = dp.eligibilityState === 'em_analise';

    return `
      <div class="m-v11-det-shell">
        ${renderStatusBar(true)}
        <header class="m-v11-det-header">
          <div class="m-v11-det-hleft">
            <button type="button" class="m-v11-det-hbtn" data-mobile-profile-sub="" aria-label="Voltar para perfil">
              ${Icons.arrowLeft(18)}
            </button>
            <div style="min-width:0">
              <div class="m-v11-det-htitle">${metaHead.t}</div>
              ${metaHead.s ? `<div class="m-v11-det-hsub">${metaHead.s}</div>` : ''}
            </div>
          </div>
          ${sub === 'veiculos' && dp.veiculos.length < 3 ? `
            <button type="button" class="m-v11-det-hbtn" data-open-mobile-modal="add-driver-vehicle" title="Adicionar veículo" aria-label="Adicionar veículo">
              ${Icons.plus(18)}
            </button>
          ` : ''}
        </header>

        ${renderOfflineStrip(state)}

        <div class="m-v11-det-scroll">
          ${(state.mobileUiState || 'normal') === 'loading'
            ? renderScreenSkeleton(sub === 'veiculos' ? 'veiculos' : sub === 'docs' ? 'docs' : 'perfil')
            : (state.mobileUiState || 'normal') === 'error'
              ? renderScreenError(`Não foi possível carregar ${metaHead.t.toLowerCase()}`, 'Verifique sua conexão e tente novamente.')
              : sub === 'dados' ? `
            <!-- Identificação visual do motorista -->
            <section class="m-v11-card" style="gap:10px">
              <div style="display:flex;align-items:center;gap:12px">
                <div class="m-v7-prof-avatar" style="width:46px;height:46px;font-size:15px">${monogram(dp.nome)}</div>
                <div style="min-width:0;flex:1">
                  <div style="font-size:15.5px;font-weight:700;color:#222b26;line-height:1.25">${dp.nome}</div>
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px">
                    <span class="badge ${dp.eligibilityState === 'regular' ? 'badge-success' : dp.eligibilityState === 'em_analise' ? 'badge-warning' : 'badge-danger'}" style="font-size:11px">
                      ${dp.eligibilityState === 'regular' ? 'Cadastro regular' : dp.eligibilityState === 'em_analise' ? 'Em análise' : 'Pendência documental'}
                    </span>
                    <span style="font-size:12px;font-weight:600;color:#8c5c00">★ ${dp.reputacaoMedia.toFixed(1).replace('.', ',')}</span>
                  </div>
                </div>
              </div>
            </section>

            <!-- Grupo 1: Identificação (protegido por validação documental) -->
            <section class="m-v11-card">
              <div class="m-v11-card-title">
                <span class="m-v11-card-title-l">${Icons.user(15)} Identificação</span>
                <span class="text-xs text-muted" style="display:inline-flex;align-items:center;gap:4px">${Icons.lock(12)} Validado</span>
              </div>
              <div class="m-v11-recessed" style="display:flex;flex-direction:column;gap:9px">
                <div>
                  <div class="text-xs text-muted">Nome completo</div>
                  <div class="text-sm fw-600" style="color:#222b26;margin-top:1px">${dp.nome}</div>
                </div>
                <div style="border-top:1px solid #e3e9e1;padding-top:8px">
                  <div class="text-xs text-muted">CPF</div>
                  <div class="text-sm fw-600 font-mono" style="color:#222b26;margin-top:1px">${dp.cpf}</div>
                </div>
              </div>
            </section>

            <!-- Grupo 2: Contato (editável pelo motorista) -->
            <section class="m-v11-card">
              <div class="m-v11-card-title">
                <span class="m-v11-card-title-l">${Icons.phone(15)} Contato</span>
                <button type="button" class="m-v7-text-action" style="font-size:12px" data-open-mobile-modal="edit-driver-contact">
                  ${Icons.edit(13)} Editar
                </button>
              </div>
              <div class="stack-xs">
                <div class="row-between" style="padding:4px 0">
                  <span class="text-xs text-muted">Celular (WhatsApp)</span>
                  <strong class="text-sm font-mono" style="color:#222b26">${dp.telefone}</strong>
                </div>
                <div class="row-between" style="padding:7px 0;border-top:1px solid #eef2ec">
                  <span class="text-xs text-muted">E-mail</span>
                  <strong class="text-xs" style="color:#222b26">${dp.email}</strong>
                </div>
                <div class="row-between" style="padding:7px 0 2px;border-top:1px solid #eef2ec">
                  <span class="text-xs text-muted">Cidade base</span>
                  <strong class="text-sm" style="color:#222b26">${dp.cidadeBase}</strong>
                </div>
              </div>
            </section>

            <!-- Grupo 3: Informações profissionais -->
            <section class="m-v11-card">
              <div class="m-v11-card-title">
                <span class="m-v11-card-title-l">${Icons.shield(15)} Informações profissionais</span>
                <span class="badge badge-success" style="font-size:11px">${dp.rntrc.status}</span>
              </div>
              <div class="m-v11-recessed" style="display:flex;flex-direction:column;gap:8px">
                <div class="row-between">
                  <span class="text-xs text-muted">Atuação</span>
                  <strong class="text-sm" style="color:#222b26">Motorista ${dp.tipoMotorista}</strong>
                </div>
                <div class="row-between" style="border-top:1px solid #e3e9e1;padding-top:8px">
                  <span class="text-xs text-muted">RNTRC (ANTT)</span>
                  <strong class="text-sm font-mono" style="color:#164b35">${dp.rntrc.numero} · ${dp.rntrc.titular}</strong>
                </div>
              </div>
            </section>

          ` : sub === 'docs' ? `
            <div class="m-v11-group-label">Documentos obrigatórios</div>

            <!-- CNH -->
            <section class="m-v11-card" style="${cnhIsExpired ? 'border-color:#ebb2b2' : cnhIsSoon ? 'border-color:#e4cd88' : ''}">
              <div class="row-between" style="gap:10px;align-items:flex-start">
                <div style="display:flex;align-items:center;gap:11px;min-width:0">
                  <span class="m-v11-notif-ico ${cnhIsExpired ? 'is-doc' : cnhIsSoon ? 'is-doc' : cnhIsReview ? 'is-eval' : 'is-ok'}" style="${cnhIsExpired ? 'background:#fcecec;color:#a52222' : ''}">
                    ${Icons.fileText(18)}
                  </span>
                  <div style="min-width:0">
                    <div style="font-size:14.5px;font-weight:700;color:#222b26">CNH · Categoria ${dp.cnh.categoria}</div>
                    <div class="text-xs text-muted" style="margin-top:2px">Validade: ${dp.cnh.validade}${dp.cnh.ear ? ' · EAR ativo' : ''}</div>
                  </div>
                </div>
                <span class="badge ${cnhIsExpired ? 'badge-danger' : cnhIsSoon || cnhIsReview ? 'badge-warning' : 'badge-success'}" style="font-size:11px;flex-shrink:0">
                  ${cnhIsExpired ? 'Vencida' : cnhIsReview ? 'Em análise' : cnhIsSoon ? `Vence em ${dp.cnh.diasRestantes}d` : 'Regular'}
                </span>
              </div>

              ${cnhIsExpired ? `
                <div style="background:#fcecec;border-radius:8px;padding:9px 11px;font-size:12px;color:#8c2323;line-height:1.4">
                  Envie sua CNH renovada para liberar novamente o acesso aos fretes.
                </div>
              ` : cnhIsSoon ? `
                <div style="background:#f8f0d9;border-radius:8px;padding:9px 11px;font-size:12px;color:#724d00;line-height:1.4">
                  Renove e envie a nova CNH antes de ${dp.cnh.validade} para evitar interrupção no acesso.
                </div>
              ` : ''}

              <div class="row-between" style="padding-top:6px;border-top:1px solid #eef2ec;gap:8px">
                <button type="button" class="m-v7-text-action" style="font-size:12.5px" data-toggle-doc-detail="cnh">
                  ${expandedDoc === 'cnh' ? 'Ocultar detalhes' : 'Ver detalhes'}
                </button>
                <button type="button" class="btn ${cnhIsExpired || cnhIsSoon ? 'btn-primary' : 'btn-outline'} btn-xs" data-regularize-driver-doc="cnh">
                  ${Icons.upload(13)} ${cnhIsExpired || cnhIsSoon ? 'Atualizar CNH' : 'Enviar nova'}
                </button>
              </div>
              ${expandedDoc === 'cnh' ? `
                <div class="m-v11-recessed text-xs text-secondary stack-xs">
                  <div><strong>Registro:</strong> ${dp.cnh.numero}</div>
                  <div><strong>Documento:</strong> ${dp.cnh.origem}</div>
                </div>
              ` : ''}
            </section>

            <!-- RNTRC -->
            <section class="m-v11-card">
              <div class="row-between" style="gap:10px;align-items:center">
                <div style="display:flex;align-items:center;gap:11px;min-width:0">
                  <span class="m-v11-notif-ico is-ok">${Icons.shield(18)}</span>
                  <div style="min-width:0">
                    <div style="font-size:14.5px;font-weight:700;color:#222b26">RNTRC (ANTT)</div>
                    <div class="text-xs text-muted" style="margin-top:2px">Registro ${dp.rntrc.numero} · ${dp.rntrc.titular}</div>
                  </div>
                </div>
                <span class="badge badge-success" style="font-size:11px">${dp.rntrc.status}</span>
              </div>
            </section>

            <div class="m-v11-group-label" style="margin-top:4px">CRLVs dos veículos (${dp.veiculos.length})</div>
            ${dp.veiculos.map((v) => {
              const ok = v.crlvStatus === 'Aprovado';
              return `
                <section class="m-v11-card">
                  <div class="row-between" style="gap:10px;align-items:center">
                    <div style="display:flex;align-items:center;gap:11px;min-width:0">
                      <span class="m-v11-notif-ico ${ok ? 'is-ok' : 'is-doc'}">${Icons.truck(18)}</span>
                      <div style="min-width:0">
                        <div style="font-size:14px;font-weight:700;color:#222b26">CRLV · ${v.placa}</div>
                        <div class="text-xs text-muted" style="margin-top:2px">${v.marcaModelo} · Exercício ${v.crlvExercicio}</div>
                      </div>
                    </div>
                    <span class="badge ${ok ? 'badge-success' : 'badge-warning'}" style="font-size:11px">${ok ? 'Regular' : v.crlvStatus}</span>
                  </div>
                  <div class="row-between" style="padding-top:6px;border-top:1px solid #eef2ec">
                    <span class="text-xs text-muted font-mono">RENAVAM ${v.renavam}</span>
                    <button type="button" class="m-v7-text-action" style="font-size:12px" data-open-mobile-modal="update-vehicle-crlv" data-veh-id="${v.id}">
                      ${Icons.upload(13)} Atualizar CRLV
                    </button>
                  </div>
                </section>
              `;
            }).join('')}

          ` : sub === 'veiculos' ? `
            ${(state.mobileUiState === 'empty' || dp.veiculos.length === 0) ? `
              <div class="m-v13-state-card">
                <span class="m-v13-state-ico">${Icons.truck(22)}</span>
                <strong style="font-size:15px;color:#222b26">Nenhum veículo cadastrado</strong>
                <p class="text-xs text-secondary" style="margin:0;max-width:255px;line-height:1.48">
                  Você continua consultando fretes normalmente. Cadastre e valide ao menos um veículo com CRLV para liberar o contato com anunciantes.
                </p>
                <button type="button" class="m-v11-wpp-btn" style="background:#164b35;min-height:44px;font-size:13.5px;margin-top:6px" ${state.mobileOffline ? 'disabled' : ''} data-open-mobile-modal="add-driver-vehicle">
                  ${Icons.plus(16)} ${state.mobileOffline ? 'Reconecte para cadastrar' : 'Cadastrar veículo'}
                </button>
              </div>
            ` : `
            ${dp.veiculos.map((v) => {
              const comp = [v.tipoComercial, v.carroceria, v.lona ? 'Lona' : '', v.rastreador ? 'Rastreador' : '', v.refrigeracao ? 'Refrigeração' : ''].filter(Boolean);
              const crlvOk = v.crlvStatus === 'Aprovado';
              const isMenuOpen = openVehMenu === v.id;
              return `
                <article class="m-v12-veh-card">
                  <div class="m-v12-veh-top">
                    <span class="m-v12-veh-illus">
                      ${Vectors ? Vectors.vehicle(v.tipoComercial || 'Carreta', 66, 30) : Icons.truck(24)}
                    </span>
                    <div style="min-width:0;flex:1">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                        <span class="font-mono" style="font-size:15.5px;font-weight:700;color:#164b35;letter-spacing:0.02em">${v.placa}</span>
                        <span class="badge ${crlvOk ? 'badge-success' : 'badge-warning'}" style="font-size:10.5px">${crlvOk ? 'CRLV Regular' : v.crlvStatus}</span>
                      </div>
                      <div style="font-size:14px;font-weight:600;color:#222b26;margin-top:2px;line-height:1.25">${v.marcaModelo}</div>
                      <div style="font-size:12px;color:#5a6961;margin-top:2px">
                        ${v.ano} · ${v.cor} · ${v.titularTipo}${v.compartilhado ? ' (compartilhado)' : ''}
                      </div>
                    </div>

                    <div class="m-v12-veh-menu-wrap">
                      <button type="button" class="m-v12-veh-kebab" data-toggle-veh-menu="${v.id}" aria-label="Ações do veículo ${v.placa}" title="Mais ações">⋮</button>
                      ${isMenuOpen ? `
                        <div class="m-v12-veh-menu" role="menu">
                          <button type="button" class="m-v12-veh-menu-item" data-open-mobile-modal="vehicle-detail" data-veh-id="${v.id}">
                            ${Icons.eye(14)} Ver detalhes
                          </button>
                          <button type="button" class="m-v12-veh-menu-item" data-open-mobile-modal="edit-vehicle-complements" data-veh-id="${v.id}">
                            ${Icons.edit(14)} Editar veículo
                          </button>
                          <button type="button" class="m-v12-veh-menu-item" data-open-mobile-modal="update-vehicle-crlv" data-veh-id="${v.id}">
                            ${Icons.upload(14)} Atualizar documento
                          </button>
                          <button type="button" class="m-v12-veh-menu-item is-danger" data-open-mobile-modal="remove-driver-vehicle" data-veh-id="${v.id}">
                            ${Icons.trash(14)} Remover veículo
                          </button>
                        </div>
                      ` : ''}
                    </div>
                  </div>

                  <div class="m-v11-recessed" style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
                    <span style="font-size:12.5px;color:${comp.length ? '#222b26' : '#5e6d65'};font-weight:${comp.length ? '500' : '400'}">
                      ${comp.length ? comp.join(' · ') : 'Características comerciais não informadas'}
                    </span>
                    <button type="button" class="m-v7-text-action" style="font-size:12px" data-open-mobile-modal="edit-vehicle-complements" data-veh-id="${v.id}">
                      ${Icons.edit(12)} Editar veículo
                    </button>
                  </div>
                </article>
              `;
            }).join('')}

            ${dp.veiculos.length < 3 ? `
              <button type="button" class="m-v11-wpp-btn" style="background:#164b35;margin-top:2px" ${state.mobileOffline ? 'disabled' : ''} data-open-mobile-modal="add-driver-vehicle">
                ${Icons.plus(17)} ${state.mobileOffline ? 'Sem conexão para adicionar' : 'Adicionar veículo'}
              </button>
            ` : `
              <div class="m-v11-card" style="background:#f5f7f3;padding:11px 14px">
                <div class="text-xs text-secondary">Limite de 3 veículos cadastrados atingido. Remova um vínculo ou atualize um CRLV quando precisar substituir.</div>
              </div>
            `}
            `}

          ` : sub === 'suporte' ? `
            <section class="m-v11-card" style="padding:0;gap:0;overflow:hidden">
              <button type="button" class="m-v7-menu-row" data-open-mobile-modal="support-ticket">
                <div class="m-v7-menu-left">
                  <span class="m-v7-menu-icon">${Icons.lifeBuoy(18)}</span>
                  <div>
                    <div class="m-v7-menu-title">Abrir chamado de suporte</div>
                    <div class="m-v7-menu-sub">Dúvidas sobre conta, documentos ou aplicativo</div>
                  </div>
                </div>
                <span class="m-v7-chevron">${Icons.chevronRight(17)}</span>
              </button>
              <button type="button" class="m-v7-menu-row" style="border-bottom:none" data-open-mobile-modal="report-freight" data-freight-id="${state.freights[0].id}">
                <div class="m-v7-menu-left">
                  <span class="m-v7-menu-icon">${Icons.flag(18)}</span>
                  <div>
                    <div class="m-v7-menu-title">Registrar denúncia</div>
                    <div class="m-v7-menu-sub">Relatar anúncio irregular ou divergência</div>
                  </div>
                </div>
                <span class="m-v7-chevron">${Icons.chevronRight(17)}</span>
              </button>
            </section>
          ` : `
            <div class="m-v11-group-label">Acesso e privacidade</div>
            <section class="m-v11-card" style="padding:0;gap:0;overflow:hidden">
              <button type="button" class="m-v7-menu-row" data-open-mobile-modal="forgot-password">
                <div class="m-v7-menu-left">
                  <span class="m-v7-menu-icon">${Icons.lock(18)}</span>
                  <div>
                    <div class="m-v7-menu-title">Redefinir senha</div>
                    <div class="m-v7-menu-sub">Enviar link seguro para seu e-mail</div>
                  </div>
                </div>
                <span class="m-v7-chevron">${Icons.chevronRight(17)}</span>
              </button>
              <button type="button" class="m-v7-menu-row" data-toast-msg="E-mail de verificação reenviado para ${dp.email}.">
                <div class="m-v7-menu-left">
                  <span class="m-v7-menu-icon">${Icons.checkCircle(18)}</span>
                  <div>
                    <div class="m-v7-menu-title">Verificar e-mail</div>
                    <div class="m-v7-menu-sub">${dp.email}</div>
                  </div>
                </div>
                <span class="m-v7-chevron">${Icons.chevronRight(17)}</span>
              </button>
              <button type="button" class="m-v7-menu-row" style="border-bottom:none" data-toast-msg="Solicitação de exclusão de conta e dados registrada conforme LGPD.">
                <div class="m-v7-menu-left">
                  <span class="m-v7-menu-icon" style="background:#fcecec;color:#a52222">${Icons.trash(18)}</span>
                  <div>
                    <div class="m-v7-menu-title" style="color:#a52222">Solicitar exclusão de conta</div>
                    <div class="m-v7-menu-sub">Atendimento conforme diretrizes da LGPD</div>
                  </div>
                </div>
                <span class="m-v7-chevron">${Icons.chevronRight(17)}</span>
              </button>
            </section>
          `}
        </div>
        ${renderV7TabBar(state, 'perfil')}
      </div>
    `;
  }

  function renderPerfil(state) {
    if (state.mobileProfileSubpage) {
      return renderPerfilSubpage(state, state.mobileProfileSubpage);
    }

    const dp = state.driverProfile;
    const docSubClass = dp.eligibilityState === 'vencido' ? 'is-danger' : dp.cnh.diasRestantes <= 7 ? 'is-warn' : 'is-ok';
    const docSubText = dp.eligibilityState === 'vencido'
      ? 'CNH vencida · Toque para enviar'
      : dp.cnh.diasRestantes <= 7
        ? `CNH vence em ${dp.cnh.diasRestantes} dias · CRLVs vigentes`
        : 'CNH, CRLVs e RNTRC vigentes';

    const uiState = state.mobileUiState || 'normal';
    const contactElig = getDriverContactEligibility(state);
    const eligClass = contactElig === 'regular' ? 'is-ok' : (contactElig === 'vencido' ? 'is-danger' : 'is-warn');
    const eligText = contactElig === 'regular'
      ? 'Cadastro regular · Contato liberado'
      : contactElig === 'sem_veiculo'
        ? 'Sem veículo vinculado · Cadastre para contatar'
        : contactElig === 'veiculo_em_analise'
          ? 'CRLV em análise · Consulta liberada'
          : contactElig === 'em_analise'
            ? 'Em análise · Consulta liberada'
            : 'Documentação vencida · Regularize sua CNH';

    return `
      <div class="m-v11-det-shell">
        ${renderStatusBar(true)}
        <header class="m-v11-det-header">
          <div class="m-v11-det-hleft">
            <div style="min-width:0">
              <div class="m-v11-det-htitle">Perfil</div>
              <div class="m-v11-det-hsub">Sua conta, documentos e veículos</div>
            </div>
          </div>
        </header>

        ${renderOfflineStrip(state)}

        <div class="m-v11-det-scroll">
          ${uiState === 'loading'
            ? renderScreenSkeleton('perfil')
            : uiState === 'error'
              ? renderScreenError('Não foi possível carregar seu perfil', 'Verifique sua conexão e tente novamente.')
              : `
          <!-- Identificação pessoal em superfície destacada -->
          <section class="m-v11-card" style="padding:14px 15px;gap:12px">
            <div style="display:flex;align-items:center;gap:12px">
              <div class="m-v7-prof-avatar">${monogram(dp.nome)}</div>
              <div style="min-width:0;flex:1">
                <div class="m-v7-prof-name">${dp.nome}</div>
                <div class="m-v7-prof-meta">${dp.cidadeBase} · Motorista ${dp.tipoMotorista}</div>
                <div class="m-v7-elig-line ${eligClass}">
                  <span class="m-v7-elig-dot"></span>
                  <span>${eligText}</span>
                </div>
              </div>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
              <button type="button" class="m-v11-recessed" style="text-align:left;cursor:pointer" data-mobile-screen="avaliacoes">
                <div style="font-size:15px;font-weight:700;color:#222b26"><span style="color:#d49400">★</span> ${dp.reputacaoMedia.toFixed(1).replace('.', ',')}</div>
                <div style="font-size:11.5px;color:#5a6961;margin-top:2px">${dp.totalAvaliacoes} avaliações</div>
              </button>
              <button type="button" class="m-v11-recessed" style="text-align:left;cursor:pointer" data-mobile-profile-sub="veiculos">
                <div style="font-size:15px;font-weight:700;color:#164b35">${dp.veiculos.length} de 3</div>
                <div style="font-size:11.5px;color:#5a6961;margin-top:2px">Veículos cadastrados</div>
              </button>
            </div>
          </section>

          <div class="m-v11-group-label">Sua conta</div>
          <section class="m-v11-card" style="padding:0;gap:0;overflow:hidden">
            <button type="button" class="m-v7-menu-row" data-mobile-profile-sub="dados">
              <div class="m-v7-menu-left">
                <span class="m-v7-menu-icon">${Icons.user(18)}</span>
                <div style="min-width:0">
                  <div class="m-v7-menu-title">Dados pessoais</div>
                  <div class="m-v7-menu-sub">CPF, celular, e-mail e RNTRC</div>
                </div>
              </div>
              <span class="m-v7-chevron">${Icons.chevronRight(17)}</span>
            </button>

            <button type="button" class="m-v7-menu-row" data-mobile-profile-sub="docs">
              <div class="m-v7-menu-left">
                <span class="m-v7-menu-icon">${Icons.fileText(18)}</span>
                <div style="min-width:0">
                  <div class="m-v7-menu-title">Documentos</div>
                  <div class="m-v7-menu-sub ${docSubClass}">${docSubText}</div>
                </div>
              </div>
              <span class="m-v7-chevron">${Icons.chevronRight(17)}</span>
            </button>

            <button type="button" class="m-v7-menu-row" style="border-bottom:none" data-mobile-profile-sub="veiculos">
              <div class="m-v7-menu-left">
                <span class="m-v7-menu-icon">${Icons.truck(18)}</span>
                <div style="min-width:0">
                  <div class="m-v7-menu-title">Veículos</div>
                  <div class="m-v7-menu-sub">${dp.veiculos.length ? dp.veiculos.map((v) => v.placa).join(' · ') : 'Nenhum veículo vinculado'}</div>
                </div>
              </div>
              <span class="m-v7-chevron">${Icons.chevronRight(17)}</span>
            </button>
          </section>

          <div class="m-v11-group-label">Reputação e suporte</div>
          <section class="m-v11-card" style="padding:0;gap:0;overflow:hidden">
            <button type="button" class="m-v7-menu-row" data-mobile-screen="avaliacoes">
              <div class="m-v7-menu-left">
                <span class="m-v7-menu-icon">${Icons.star(18, false)}</span>
                <div style="min-width:0">
                  <div class="m-v7-menu-title">Avaliações</div>
                  <div class="m-v7-menu-sub">Nota ${dp.reputacaoMedia.toFixed(1).replace('.', ',')} · Avaliar empresas e histórico</div>
                </div>
              </div>
              <span class="m-v7-chevron">${Icons.chevronRight(17)}</span>
            </button>

            <button type="button" class="m-v7-menu-row" data-mobile-profile-sub="suporte">
              <div class="m-v7-menu-left">
                <span class="m-v7-menu-icon">${Icons.lifeBuoy(18)}</span>
                <div style="min-width:0">
                  <div class="m-v7-menu-title">Suporte e denúncias</div>
                  <div class="m-v7-menu-sub">Atendimento da equipe UBI Cargas</div>
                </div>
              </div>
              <span class="m-v7-chevron">${Icons.chevronRight(17)}</span>
            </button>

            <button type="button" class="m-v7-menu-row" data-mobile-profile-sub="seguranca">
              <div class="m-v7-menu-left">
                <span class="m-v7-menu-icon">${Icons.lock(18)}</span>
                <div style="min-width:0">
                  <div class="m-v7-menu-title">Segurança e privacidade</div>
                  <div class="m-v7-menu-sub">Senha, verificação de conta e LGPD</div>
                </div>
              </div>
              <span class="m-v7-chevron">${Icons.chevronRight(17)}</span>
            </button>

            <button type="button" class="m-v7-menu-row" style="border-bottom:none" data-mobile-screen="login">
              <div class="m-v7-menu-left">
                <span class="m-v7-menu-icon" style="background:#f5f7f3;color:#5f6d65">${Icons.arrowLeft(17)}</span>
                <div>
                  <div class="m-v7-menu-title" style="color:#4f5e56">Sair da conta</div>
                </div>
              </div>
            </button>
          </section>
          `}
        </div>
        ${renderV7TabBar(state, 'perfil')}
      </div>
    `;
  }

  // 6. LOGIN & CADASTRO NATIVO MOBILE (SEM TEXTOS TÉCNICOS, ETAPAS CLARAS)
  function renderOcrDocCard(docKey, title, doc) {
    const stateObj = OCR_STATES.find((s) => s.id === doc.status) || OCR_STATES[0];
    const zoneClass = doc.status === 'success' ? 'is-success'
      : (doc.status === 'partial' || doc.status === 'error') ? 'is-warning'
        : doc.status === 'unreadable' ? 'is-error' : '';

    return `
      <div class="m-v9-doc-block ${zoneClass}">
        <div class="row-between">
          <div class="fw-600 text-sm" style="color:#222b26">${title}</div>
          ${doc.status !== 'waiting' ? `<span class="badge ${stateObj.badge}">${stateObj.label}</span>` : ''}
        </div>

        ${doc.status === 'waiting' ? `
          <div class="text-xs text-secondary">Foto ou PDF do documento.</div>
          <div class="m-cm-2col">
            <button type="button" class="btn btn-outline btn-xs m-touch-btn" data-ocr-upload="${docKey}" data-ocr-source="Foto">
              ${Icons.camera(15)} Tirar foto
            </button>
            <button type="button" class="btn btn-outline btn-xs m-touch-btn" data-ocr-upload="${docKey}" data-ocr-source="PDF">
              ${Icons.upload(15)} Escolher arquivo
            </button>
          </div>
          <label class="text-xs" style="color:#164b35;font-weight:500;cursor:pointer;text-align:center;padding-top:2px">
            Anexar arquivo do dispositivo
            <input type="file" accept="image/*,.pdf" style="display:none" data-ocr-file-input="${docKey}" />
          </label>
        ` : `
          <div class="ocr-doc-thumb">
            <div style="display:flex;align-items:center;gap:8px;min-width:0">
              <span style="color:#164b35">${Icons.fileText(17)}</span>
              <div style="min-width:0">
                <div class="text-xs fw-600" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${doc.fileName || 'documento.pdf'}</div>
                <div class="text-xs text-muted">${doc.fileSource || 'PDF'} · ${doc.fileSize || '412 KB'}</div>
              </div>
            </div>
            <div style="display:flex;gap:5px;flex-shrink:0">
              <button type="button" class="btn btn-outline btn-xs" data-open-mobile-modal="doc-preview" data-doc-key="${docKey}" title="Visualizar" aria-label="Visualizar documento">${Icons.eye(13)}</button>
              <button type="button" class="btn btn-outline btn-xs" data-ocr-replace="${docKey}" title="Substituir" aria-label="Substituir documento">${Icons.refresh(13)}</button>
            </div>
          </div>

          ${doc.status === 'processing' ? `
            <div class="text-xs text-secondary">Lendo documento...</div>
          ` : doc.status === 'unreadable' ? `
            <div class="alert alert-danger" style="padding:9px 11px;font-size:12px">
              <span>${Icons.alert(14)}</span>
              <span>${(doc.attempts || 1) >= 2
                ? 'Seu documento será analisado pela nossa equipe.'
                : 'Não conseguimos ler o documento. Envie uma foto mais nítida.'}</span>
            </div>
            <div style="display:flex;gap:8px">
              ${(doc.attempts || 1) < 2 ? `<button type="button" class="btn btn-primary btn-xs m-touch-btn" style="flex:1" data-ocr-retry="${docKey}">Enviar outra foto</button>` : ''}
              <button type="button" class="btn btn-outline btn-xs m-touch-btn" style="flex:1" data-ocr-set-state="${docKey}" data-ocr-state="manual">Enviar para análise</button>
            </div>
          ` : doc.status === 'error' ? `
            <div class="alert alert-warning" style="padding:9px 11px;font-size:12px">
              <span>${Icons.alert(14)}</span>
              <span>Não foi possível validar agora. Tente novamente mais tarde.</span>
            </div>
            <div style="display:flex;gap:8px">
              <button type="button" class="btn btn-primary btn-xs" style="flex:1" data-ocr-set-state="${docKey}" data-ocr-state="success">Tentar novamente</button>
              <button type="button" class="btn btn-outline btn-xs" style="flex:1" data-ocr-set-state="${docKey}" data-ocr-state="manual">Seguir para análise</button>
            </div>
          ` : doc.status === 'manual' ? `
            <div class="alert alert-info" style="padding:9px 11px;font-size:12px">
              <span>${Icons.shield(14)}</span>
              <span>Seu documento será analisado pela nossa equipe.</span>
            </div>
          ` : ''}
        `}
      </div>
    `;
  }

  function renderLogin(state) {
    const tab = state.mobileAuthTab || 'login';
    const reg = state.driverSignup;
    const stepTitles = {
      1: 'Crie sua conta',
      2: 'CNH e selfie',
      3: 'Cadastre seu veículo'
    };

    return `
      ${renderStatusBar(true)}
      <div style="background:#164b35;padding:10px 16px 20px;position:relative;flex-shrink:0">
        <div style="display:flex;justify-content:center">${Icons.brandLogo({ dark: true, height: 34 })}</div>
        <svg viewBox="0 0 390 22" style="position:absolute;left:0;right:0;bottom:-1px;width:100%;height:20px;display:block" preserveAspectRatio="none">
          <path d="M0 10 Q110 22 220 12 T390 14 L390 22 L0 22 Z" fill="#f5f6f2"></path>
          <path d="M0 10 Q110 22 220 12 T390 14" fill="none" stroke="#f2bd38" stroke-width="2"></path>
        </svg>
      </div>

      <div class="scroll-y" style="flex:1;padding:14px 16px 24px;background:#f5f6f2">
        <div class="stack-md">
          <div class="ubi-auth-tabs" style="background:#ffffff">
            <button type="button" class="ubi-auth-tab ${tab === 'login' ? 'is-active' : ''}" data-mobile-auth-tab="login">Entrar</button>
            <button type="button" class="ubi-auth-tab ${tab === 'cadastro' ? 'is-active' : ''}" data-mobile-auth-tab="cadastro">Criar conta</button>
          </div>

          ${tab === 'login' ? `
            <div class="ubi-card stack-md" style="padding:18px 16px">
              <div style="text-align:center;padding:2px 0">
                <div style="display:flex;justify-content:center">${Icons.brandLogo({ dark: false, height: 40 })}</div>
                <div class="text-xs text-secondary" style="margin-top:6px">Encontre fretes e negocie direto no WhatsApp</div>
              </div>
              <form class="stack-sm" data-mobile-login-form="1">
                <div class="field">
                  <label class="field-label">E-mail ou celular</label>
                  <input class="input m-touch-btn" value="carlos.estrada@email.com" required />
                </div>
                <div class="field">
                  <div class="row-between">
                    <label class="field-label">Senha</label>
                    <button type="button" class="btn btn-ghost btn-xs" style="color:#164b35;padding:0" data-open-mobile-modal="forgot-password">Esqueci minha senha</button>
                  </div>
                  <input class="input m-touch-btn" type="password" value="Estrada2026" required />
                </div>
                <button type="submit" class="btn btn-primary m-touch-btn btn-block">Entrar</button>
                <button type="button" class="btn btn-outline m-touch-btn btn-block" data-mobile-screen="home">Entrar direto (Carlos Eduardo)</button>
              </form>
            </div>
          ` : `
            <div class="ubi-card stack-md" style="padding:16px">
              <!-- Indicador de progresso nativo mobile (sem botões comprimidos) -->
              <div class="m-v9-step-head">
                <div class="m-v9-step-meta">
                  <span>Etapa ${reg.step} de 3</span>
                  ${reg.step > 1 ? `<button type="button" style="border:none;background:none;color:#164b35;font-size:12px;font-weight:600;cursor:pointer;padding:0" data-driver-reg-step="${reg.step - 1}">Voltar</button>` : ''}
                </div>
                <div class="m-v9-step-track">
                  <div class="m-v9-step-fill" style="width:${Math.round((reg.step / 3) * 100)}%"></div>
                </div>
                <h2 class="m-v9-step-title">${stepTitles[reg.step]}</h2>
              </div>

              ${reg.step === 1 ? `
                <div class="stack-sm">
                  <div class="field">
                    <label class="field-label">CPF <span class="field-req">*</span></label>
                    <div style="display:flex;gap:8px">
                      <input class="input m-touch-btn" value="${reg.cpf}" data-driver-field="cpf" />
                      <button type="button" class="btn btn-outline btn-xs" style="white-space:nowrap;min-height:44px;padding:0 12px" data-driver-cpf-lookup="1">Validar</button>
                    </div>
                    ${reg.cpfLookupStatus === 'unavailable' ? '<div class="text-xs" style="color:#9e6b00">Não foi possível consultar agora. Continue preenchendo manualmente.</div>' : ''}
                  </div>
                  <div class="field">
                    <label class="field-label">Nome completo <span class="field-req">*</span></label>
                    <input class="input m-touch-btn" value="${reg.nome}" data-driver-field="nome" />
                  </div>
                  <div class="field">
                    <label class="field-label">Celular (WhatsApp) <span class="field-req">*</span></label>
                    <input class="input m-touch-btn" value="${reg.celular}" data-driver-field="celular" />
                  </div>
                  <div class="field">
                    <label class="field-label">E-mail <span class="field-req">*</span></label>
                    <input class="input m-touch-btn" type="email" value="${reg.email}" data-driver-field="email" />
                  </div>
                  <div class="field">
                    <label class="field-label">Senha <span class="field-req">*</span></label>
                    <input class="input m-touch-btn" type="password" value="Motorista2026" placeholder="Mínimo 8 caracteres" />
                  </div>
                  <div class="field">
                    <label class="field-label">Atuação</label>
                    <div class="m-cm-2col">
                      <button type="button" class="btn btn-xs m-touch-btn ${reg.driverType === 'autonomo' ? 'btn-primary' : 'btn-outline'}" data-driver-type="autonomo">Autônomo</button>
                      <button type="button" class="btn btn-xs m-touch-btn ${reg.driverType === 'vinculado' ? 'btn-primary' : 'btn-outline'}" data-driver-type="vinculado">Vinculado</button>
                    </div>
                  </div>
                  <div class="m-cm-2col">
                    <div class="field">
                      <label class="field-label">RNTRC</label>
                      <input class="input m-touch-btn" value="${reg.rntrcNumero}" data-driver-field="rntrcNumero" />
                    </div>
                    <div class="field">
                      <label class="field-label">Titular</label>
                      <select class="select m-touch-btn" data-driver-field="rntrcTitular">
                        <option ${reg.rntrcTitular === 'Próprio (TAC)' ? 'selected' : ''}>Próprio (TAC)</option>
                        <option ${reg.rntrcTitular === 'Transportadora (ETC)' ? 'selected' : ''}>Transportadora (ETC)</option>
                        <option ${reg.rntrcTitular === 'Terceiro autorizado' ? 'selected' : ''}>Terceiro autorizado</option>
                      </select>
                    </div>
                  </div>
                  <label style="display:flex;align-items:flex-start;gap:8px;font-size:12px;color:#4a5750;padding-top:4px">
                    <input type="checkbox" ${reg.acceptedTerms ? 'checked' : ''} data-driver-toggle-terms="1" style="margin-top:2px" />
                    <span>Li e aceito os Termos de Uso e a Política de Privacidade.</span>
                  </label>
                  <button type="button" class="btn btn-primary m-touch-btn btn-block" data-driver-reg-step="2">Continuar</button>
                </div>
              ` : reg.step === 2 ? `
                <div class="stack-sm">
                  ${renderOcrDocCard('cnh', 'CNH (física ou digital)', reg.cnh)}

                  ${(reg.cnh.status === 'success' || reg.cnh.status === 'partial') ? `
                    <div style="background:#f8faf7;border:1px solid #dfe6dd;border-radius:10px;padding:12px" class="stack-xs">
                      <div class="row-between">
                        <span class="text-xs fw-600" style="color:#164b35">Dados identificados</span>
                        <button type="button" class="btn btn-ghost btn-xs" style="color:#164b35;padding:2px 6px" data-ocr-toggle-edit="cnh">${reg.cnh.editing ? 'Salvar' : 'Corrigir'}</button>
                      </div>
                      ${reg.cnh.editing ? `
                        <div class="field"><label class="field-label">Nome</label><input class="input" value="${reg.cnh.data.nome}" data-ocr-data="cnh.nome" /></div>
                        <div class="m-cm-2col">
                          <div class="field"><label class="field-label">Registro</label><input class="input" value="${reg.cnh.data.registro}" data-ocr-data="cnh.registro" /></div>
                          <div class="field"><label class="field-label">Categoria</label><input class="input" value="${reg.cnh.data.categoria}" data-ocr-data="cnh.categoria" /></div>
                        </div>
                        <div class="field"><label class="field-label">Validade</label><input class="input" value="${reg.cnh.data.validade}" data-ocr-data="cnh.validade" /></div>
                      ` : `
                        <div class="text-xs"><strong>${reg.cnh.data.nome}</strong></div>
                        <div class="text-xs text-secondary">Registro ${reg.cnh.data.registro} · Cat. <strong>${reg.cnh.data.categoria}</strong> · ${reg.cnh.data.ear}</div>
                        <div class="text-xs">Validade: <strong style="color:${reg.cnh.data.validade ? '#164b35' : '#9e6b00'}">${reg.cnh.data.validade || 'Revisar'}</strong></div>
                      `}
                    </div>
                  ` : ''}

                  <div class="m-v9-doc-block" style="flex-direction:row;align-items:center;justify-content:space-between">
                    <div>
                      <div class="text-sm fw-600" style="color:#222b26">Selfie de verificação</div>
                      <div class="text-xs text-muted">${reg.selfieOk ? 'Capturada' : 'Foto rápida do rosto'}</div>
                    </div>
                    <button type="button" class="btn btn-xs ${reg.selfieOk ? 'btn-outline' : 'btn-primary'}" style="min-height:40px;padding:0 12px" data-driver-capture-selfie="1">
                      ${reg.selfieOk ? `${Icons.check(13)} OK` : `${Icons.camera(13)} Tirar selfie`}
                    </button>
                  </div>

                  <button type="button" class="btn btn-primary m-touch-btn btn-block" data-driver-reg-step="3" ${reg.cnh.status === 'waiting' || reg.cnh.status === 'processing' || reg.cnh.status === 'unreadable' ? 'disabled' : ''}>Continuar</button>
                </div>
              ` : `
                <div class="stack-sm">
                  ${renderOcrDocCard('crlv', 'CRLV do veículo', reg.crlv)}

                  ${(reg.crlv.status === 'success' || reg.crlv.status === 'partial') ? `
                    <div style="background:#f8faf7;border:1px solid #dfe6dd;border-radius:10px;padding:12px" class="stack-xs">
                      <div class="row-between">
                        <span class="text-xs fw-600" style="color:#164b35">Veículo identificado</span>
                        <span class="badge ${reg.crlv.titularTerceiro ? 'badge-info' : 'badge-brand'}">${reg.crlv.titularTerceiro ? 'Terceiro' : 'Próprio'}</span>
                      </div>
                      <div class="text-xs"><strong>${reg.crlv.data.placa}</strong> · RENAVAM ${reg.crlv.data.renavam}</div>
                      <div class="text-xs text-secondary">${reg.crlv.data.marca} ${reg.crlv.data.modelo} · ${reg.crlv.data.ano}</div>
                      <label style="display:flex;align-items:center;gap:7px;font-size:12px;color:#4a5750;padding-top:4px">
                        <input type="checkbox" ${reg.crlv.titularTerceiro ? 'checked' : ''} data-toggle-crlv-terceiro="1" />
                        Veículo de terceiro ou compartilhado
                      </label>
                    </div>
                  ` : ''}

                  <div class="text-xs text-muted">Você pode completar esses dados depois.</div>

                  <button type="button" class="btn btn-primary m-touch-btn btn-block" data-driver-complete-signup="1" ${reg.crlv.status === 'waiting' || reg.crlv.status === 'processing' || reg.crlv.status === 'unreadable' ? 'disabled' : ''}>Concluir cadastro</button>
                </div>
              `}
            </div>
          `}
        </div>
      </div>
    `;
  }

  // 7. MODAIS E TELAS DE FILTROS CONTIDOS DENTRO DO FRAME MOBILE (100% OPACOS!)
  function renderMobileModal(state) {
    // Tela completa nativa de Filtros e Ordenação (Fase 3 — divulgação progressiva de veículos/carrocerias)
    if (state.mobileFilterSheetOpen) {
      const veicGroups = Data.taxonomy.veiculos;
      const carrGroups = Data.taxonomy.carrocerias;
      const selV = state.mobileVehicles || [];
      const selC = state.mobileBodyworks || [];
      const total = filterFreights(state).length;
      const sortMode = state.mobileSort || 'recent';
      const subpage = state.mobileFilterSubpage || null; // null | 'veiculos'

      // Sub-tela dedicada: Veículos (15 tipos) e Carrocerias (18 tipos)
      if (subpage === 'veiculos') {
        const totalVC = selV.length + selC.length;
        return `
          <div class="m-v7-full-overlay" role="dialog" aria-modal="true" aria-label="Veículos e carrocerias">
            ${renderStatusBar(false)}
            <header class="m-v7-page-head">
              <button type="button" class="m-v7-nav-btn" data-mobile-filter-sub="" aria-label="Voltar para filtros">
                ${Icons.arrowLeft(19)}
              </button>
              <span class="m-v7-nav-title">Veículos e carrocerias</span>
              <span style="width:40px;text-align:right;font-size:12px;font-weight:600;color:#164b35">${totalVC > 0 ? `${totalVC} sel.` : ''}</span>
            </header>

            <div class="m-v7-filter-body">
              <div class="m-v7-filter-sec" style="padding-bottom:10px;background:#f8faf7">
                <div style="font-size:12.5px;color:#4f5e56;line-height:1.4">
                  Seleção opcional — você continua vendo todos os fretes quando nenhum tipo estiver marcado.
                </div>
              </div>

              <div class="m-v7-filter-sec">
                <div class="m-v7-sec-label">
                  <span>Tipos de veículo (15)</span>
                  <span style="font-size:12px;color:#66756d">${selV.length} selecionado(s)</span>
                </div>
                ${Object.entries(veicGroups).map(([group, items]) => `
                  <div style="display:flex;flex-direction:column;gap:7px;margin-top:4px">
                    <div style="font-size:11px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;color:#66756d">${group}</div>
                    <div class="m-v7-pill-grid">
                      ${items.map((v) => `
                        <button type="button" class="m-v7-choice ${selV.includes(v) ? 'is-active' : ''}" data-toggle-mobile-veh="${v}">
                          ${selV.includes(v) ? Icons.check(13) : ''}
                          <span>${v}</span>
                        </button>
                      `).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>

              <div class="m-v7-filter-sec" style="border-bottom:none">
                <div class="m-v7-sec-label">
                  <span>Tipos de carroceria (18)</span>
                  <span style="font-size:12px;color:#66756d">${selC.length} selecionado(s)</span>
                </div>
                ${Object.entries(carrGroups).map(([group, items]) => `
                  <div style="display:flex;flex-direction:column;gap:7px;margin-top:4px">
                    <div style="font-size:11px;font-weight:600;letter-spacing:0.04em;text-transform:uppercase;color:#66756d">${group}</div>
                    <div class="m-v7-pill-grid">
                      ${items.map((c) => `
                        <button type="button" class="m-v7-choice ${selC.includes(c) ? 'is-active' : ''}" data-toggle-mobile-carr="${c}">
                          ${selC.includes(c) ? Icons.check(13) : ''}
                          <span>${c}</span>
                        </button>
                      `).join('')}
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="m-v7-filter-foot">
              <button type="button" class="m-v7-clear-link" data-clear-mobile-vc="1">Limpar tipos</button>
              <button type="button" class="m-v7-cta-primary" data-mobile-filter-sub="">
                Aplicar (${total} ${total === 1 ? 'frete' : 'fretes'})
              </button>
            </div>
          </div>
        `;
      }

      const vcSummary = [...selV, ...selC];
      const vcSummaryText = vcSummary.length === 0
        ? 'Todos os veículos e carrocerias'
        : vcSummary.length <= 2
          ? vcSummary.join(', ')
          : `${vcSummary.slice(0, 2).join(', ')} +${vcSummary.length - 2}`;

      return `
        <div class="m-v7-full-overlay" role="dialog" aria-modal="true" aria-label="Filtros e ordenação">
          ${renderStatusBar(false)}
          <header class="m-v7-page-head">
            <button type="button" class="m-v7-nav-btn" data-toggle-mobile-filters="1" aria-label="Fechar filtros">
              ${Icons.close(20)}
            </button>
            <span class="m-v7-nav-title">Filtros e ordenação</span>
            <span style="width:40px"></span>
          </header>

          <div class="m-v7-filter-body">
            <!-- 1. Origem, destino e raio -->
            <section class="m-v7-filter-sec">
              <div class="m-v7-sec-label"><span>Rota e raio de busca</span></div>
              <div class="m-v7-route-inputs">
                <div class="m-v7-route-fields">
                  <div class="m-v7-soft-input">
                    <span class="m-v7-pin"></span>
                    <input placeholder="Origem (cidade ou UF)" value="${state.mobileOrigem || ''}" data-mobile-filter-input="mobileOrigem" aria-label="Origem" />
                  </div>
                  <div class="m-v7-soft-input">
                    <span class="m-v7-pin is-dest"></span>
                    <input placeholder="Destino (cidade ou UF)" value="${state.mobileDestino || ''}" data-mobile-filter-input="mobileDestino" aria-label="Destino" />
                  </div>
                </div>
                <button type="button" class="m-v7-swap-btn" data-swap-mobile-route="1" title="Inverter origem e destino" aria-label="Inverter origem e destino">⇅</button>
              </div>

              <div style="font-size:12px;color:#5f6d65;margin-top:2px">Raio a partir da origem</div>
              <div class="m-v7-seg-row cols-4">
                ${[0, 50, 100, 200].map((r) => `
                  <button type="button" class="m-v7-seg-btn ${(state.mobileRadius || 0) === r ? 'is-active' : ''}" data-set-mobile-radius="${r}">${r ? `${r} km` : 'Qualquer'}</button>
                `).join('')}
              </div>
            </section>

            <!-- 2. Ordenação -->
            <section class="m-v7-filter-sec">
              <div class="m-v7-sec-label"><span>Ordenar resultados por</span></div>
              <div class="m-v7-seg-row cols-3">
                ${[
                  ['recent', 'Mais recentes'],
                  ['price', 'Maior valor'],
                  ['distance', 'Menor distância']
                ].map(([id, label]) => `
                  <button type="button" class="m-v7-seg-btn ${sortMode === id ? 'is-active' : ''}" data-set-mobile-sort="${id}">${label}</button>
                `).join('')}
              </div>
            </section>

            <!-- 3. Veículos e carrocerias (divulgação progressiva) -->
            <button type="button" class="m-v7-menu-row" style="border-bottom:1px solid #edf1eb" data-mobile-filter-sub="veiculos">
              <div class="m-v7-menu-left">
                <span class="m-v7-menu-icon">${Icons.truck(18)}</span>
                <div style="min-width:0">
                  <div class="m-v7-menu-title">Veículos e carrocerias</div>
                  <div class="m-v7-menu-sub ${vcSummary.length ? 'is-ok' : ''}">${vcSummaryText}</div>
                </div>
              </div>
              <span class="m-v7-chevron">${Icons.chevronRight(17)}</span>
            </button>

            <!-- 4. Características do frete -->
            <section class="m-v7-filter-sec">
              <div class="m-v7-sec-label"><span>Características do frete</span></div>
              <div class="m-v7-pill-grid">
                <button type="button" class="m-v7-choice ${state.mobileTrackerFilter === 'sim' ? 'is-active' : ''}" data-toggle-qfilter="mobileTrackerFilter">
                  ${state.mobileTrackerFilter === 'sim' ? Icons.check(13) : ''}<span>Rastreador</span>
                </button>
                <button type="button" class="m-v7-choice ${state.mobileLonaFilter === 'sim' ? 'is-active' : ''}" data-toggle-qfilter="mobileLonaFilter">
                  ${state.mobileLonaFilter === 'sim' ? Icons.check(13) : ''}<span>Com lona</span>
                </button>
                <button type="button" class="m-v7-choice ${state.mobileRefrigFilter === 'sim' ? 'is-active' : ''}" data-toggle-qfilter="mobileRefrigFilter">
                  ${state.mobileRefrigFilter === 'sim' ? Icons.check(13) : ''}<span>Refrigeração</span>
                </button>
              </div>
            </section>

            <!-- 5. Publicador -->
            <section class="m-v7-filter-sec">
              <div class="m-v7-sec-label"><span>Publicado por</span></div>
              <div class="m-v7-seg-row cols-3">
                ${[
                  ['todos', 'Todos'],
                  ['nao', 'Empresa'],
                  ['sim', 'Agenciador']
                ].map(([val, label]) => `
                  <button type="button" class="m-v7-seg-btn ${(state.mobileAgenciadorFilter || 'todos') === val ? 'is-active' : ''}" data-set-mobile-agenciador="${val}">${label}</button>
                `).join('')}
              </div>
            </section>

            <!-- 6. Valor mínimo e peso -->
            <section class="m-v7-filter-sec" style="border-bottom:none">
              <div class="m-v7-sec-label"><span>Valor e peso</span></div>
              <div class="grid-2" style="gap:10px">
                <div class="field">
                  <label class="field-label" style="font-size:12px">Valor mínimo (R$)</label>
                  <div class="m-v7-soft-input">
                    <input type="number" placeholder="Ex.: 3000" value="${state.mobileMinValor || ''}" data-mobile-filter-input="mobileMinValor" />
                  </div>
                </div>
                <div class="field">
                  <label class="field-label" style="font-size:12px">Peso até (kg)</label>
                  <div class="m-v7-soft-input">
                    <input type="number" placeholder="Ex.: 37000" value="${state.mobileMaxPesoKg || ''}" data-mobile-filter-input="mobileMaxPesoKg" />
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div class="m-v7-filter-foot">
            <button type="button" class="m-v7-clear-link" data-clear-mobile-filters="1">Limpar filtros</button>
            <button type="button" class="m-v7-cta-primary" data-toggle-mobile-filters="1">
              Ver ${total} ${total === 1 ? 'frete' : 'fretes'}
            </button>
          </div>
        </div>
      `;
    }

    const m = state.modal;
    if (!m) return '';

    if (m.type === 'wpp-preview') {
      const f = state.freights.find((x) => x.id === m.freightId) || state.freights[0];
      const dp = state.driverProfile;
      const defaultMsg = `Olá! Sou ${dp.nome}, motorista no UBI Cargas. Tenho interesse no frete ${f.id} (${f.origemCidade}/${f.origemUf} → ${f.destinoCidade}/${f.destinoUf}, ${fmtKgShort(f.pesoKg)}). A carga ainda está disponível?`;
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet" role="dialog" aria-modal="true" aria-label="Contato via WhatsApp">
            <div class="m-light-sheet-head">
              <div style="display:flex;align-items:center;gap:8px">
                <strong style="font-size:15px;color:#222b26">${f.publicadorNome}</strong>
              </div>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1" aria-label="Fechar">${Icons.close(16)}</button>
            </div>
            <form data-confirm-wpp-contact="${f.id}">
              <div class="m-light-sheet-body stack-sm">
                <div style="background:#f5f6f2;border:1px solid #e2e8e0;border-radius:8px;padding:10px 12px" class="stack-xs">
                  <div class="row-between">
                    <span class="text-xs fw-600">${f.origemCidade}/${f.origemUf} → ${f.destinoCidade}/${f.destinoUf}</span>
                    <strong class="text-xs" style="color:#164b35">${f.valorLabel}</strong>
                  </div>
                  <div class="text-xs text-muted">${f.id} · ${fmtKgShort(f.pesoKg)} · ${f.responsavelNome}</div>
                </div>
                <div class="field">
                  <label class="field-label">Mensagem</label>
                  <textarea class="textarea" name="msg" rows="3" style="font-size:13px;line-height:1.45">${defaultMsg}</textarea>
                </div>
                <button type="button" class="btn btn-ghost btn-xs" style="justify-content:flex-start;color:#164b35;padding:2px 0" data-toast-msg="Número ${f.responsavelWhatsApp} copiado.">
                  ${Icons.copy(12)} Copiar número (${f.responsavelWhatsApp})
                </button>
              </div>
              <div class="m-light-sheet-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
                <button type="submit" class="btn btn-whatsapp btn-sm" style="flex:1">${Icons.whatsapp(15)} Abrir WhatsApp</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (m.type === 'share-freight') {
      const f = state.freights.find((x) => x.id === m.freightId) || state.freights[0];
      const link = `https://ubi.cargas/f/${f.id}`;
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet" role="dialog" aria-modal="true" aria-label="Compartilhar frete">
            <div class="m-light-sheet-head">
              <strong style="font-size:14.5px">Compartilhar frete</strong>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1" aria-label="Fechar">${Icons.close(16)}</button>
            </div>
            <div class="m-light-sheet-body stack-sm">
              <div style="display:flex;gap:6px">
                <input class="input" readonly value="${link}" style="font-size:12px" />
                <button type="button" class="btn btn-primary btn-xs" data-toast-msg="Link copiado!">${Icons.copy(14)}</button>
              </div>
              <div style="background:#f7f9f5;border:1px solid #e2e8e0;border-radius:8px;padding:10px 12px" class="stack-xs text-xs">
                <div class="row-between"><strong>${f.origemCidade}/${f.origemUf} → ${f.destinoCidade}/${f.destinoUf}</strong><span class="badge ${f.status === 'Ativa' ? 'badge-success' : 'badge-danger'}">${f.status === 'Ativa' ? 'Ativa' : 'Indisponível'}</span></div>
                ${f.status === 'Ativa'
                  ? `<div><strong>${f.valorLabel}</strong> · Peso da carga: ${fmtKgShort(f.pesoKg)}</div>`
                  : `<div style="color:#a52222">Publicação indisponível no momento.</div>`}
              </div>
            </div>
            <div class="m-light-sheet-foot">
              <button type="button" class="btn btn-primary btn-sm btn-block" data-close-modal="1">Concluir</button>
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === 'rate-negotiation') {
      const neg = (state.negotiations || []).find((n) => n.id === m.negId);
      if (!neg) return '';
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet" role="dialog" aria-modal="true" aria-label="Avaliar negociação">
            <div class="m-light-sheet-head">
              <strong style="font-size:14px">Avaliar ${neg.empresaNome}</strong>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <form data-submit-driver-rating="${neg.id}">
              <div class="m-light-sheet-body stack-sm">
                <div class="text-xs text-secondary">${neg.freightId} · ${neg.rota} · ${neg.desfecho}</div>
                <div class="field">
                  <label class="field-label">Nota (1 a 5 estrelas) *</label>
                  <select name="nota" class="select">
                    <option value="5">★★★★★ — 5 (Excelente)</option>
                    <option value="4">★★★★☆ — 4 (Boa)</option>
                    <option value="3">★★★☆☆ — 3 (Regular)</option>
                    <option value="2">★★☆☆☆ — 2 (Ruim)</option>
                    <option value="1">★☆☆☆☆ — 1 (Muito ruim)</option>
                  </select>
                </div>
                <div class="field">
                  <label class="field-label">Comentário opcional (até 500 caracteres)</label>
                  <textarea name="comentario" maxlength="500" rows="3" class="textarea" placeholder="Conte como foi o atendimento e a negociação..."></textarea>
                </div>
              </div>
              <div class="m-light-sheet-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Avaliar depois</button>
                <button type="submit" class="btn btn-primary btn-sm" style="flex:1">Enviar avaliação</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (m.type === 'edit-vehicle-complements') {
      const v = (state.driverProfile.veiculos || []).find((x) => x.id === m.vehId);
      if (!v) return '';
      const allV = [].concat(...Object.values(Data.taxonomy.veiculos));
      const allC = [].concat(...Object.values(Data.taxonomy.carrocerias));
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet" role="dialog" aria-modal="true" aria-label="Editar veículo">
            <div class="m-light-sheet-head">
              <strong style="font-size:14.5px">Editar veículo · ${v.placa}</strong>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <form data-save-vehicle-complements="${v.id}">
              <div class="m-light-sheet-body stack-sm">
                <div class="m-v11-recessed text-xs text-secondary" style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                  <div><strong style="color:#222b26">${v.marcaModelo}</strong> · ${v.ano} · ${v.cor}</div>
                  <span style="display:inline-flex;align-items:center;gap:4px;color:#5a6961">${Icons.lock(11)} CRLV</span>
                </div>
                <div class="field">
                  <label class="field-label">Tipo comercial (opcional)</label>
                  <select name="tipoComercial" class="select">
                    <option value="">Não informar</option>
                    ${allV.map((t) => `<option value="${t}" ${v.tipoComercial === t ? 'selected' : ''}>${t}</option>`).join('')}
                  </select>
                </div>
                <div class="field">
                  <label class="field-label">Carroceria (opcional)</label>
                  <select name="carroceria" class="select">
                    <option value="">Não informar</option>
                    ${allC.map((c) => `<option value="${c}" ${v.carroceria === c ? 'selected' : ''}>${c}</option>`).join('')}
                  </select>
                </div>
                <div class="row-wrap" style="gap:12px;font-size:12.5px">
                  <label><input type="checkbox" name="lona" ${v.lona ? 'checked' : ''} /> Lona</label>
                  <label><input type="checkbox" name="rastreador" ${v.rastreador ? 'checked' : ''} /> Rastreador</label>
                  <label><input type="checkbox" name="refrigeracao" ${v.refrigeracao ? 'checked' : ''} /> Refrigeração</label>
                </div>
                <div class="field">
                  <label class="field-label">Observações</label>
                  <input name="observacoes" class="input" value="${v.observacoes || ''}" placeholder="Ex.: Equipado com cintas e cantoneiras" />
                </div>
              </div>
              <div class="m-light-sheet-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
                <button type="submit" class="btn btn-primary btn-sm" style="flex:1">Salvar alterações</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (m.type === 'vehicle-detail') {
      const v = (state.driverProfile.veiculos || []).find((x) => x.id === m.vehId);
      if (!v) return '';
      const Vectors = window.UBI.VehicleVectors;
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet" role="dialog" aria-modal="true" aria-label="Detalhes do veículo">
            <div class="m-light-sheet-head">
              <strong style="font-size:14.5px">Detalhes · ${v.placa}</strong>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <div class="m-light-sheet-body stack-sm">
              <div style="display:flex;align-items:center;gap:12px">
                <span class="m-v12-veh-illus">${Vectors ? Vectors.vehicle(v.tipoComercial || 'Carreta', 66, 30) : Icons.truck(24)}</span>
                <div>
                  <div style="font-size:15px;font-weight:700;color:#222b26">${v.marcaModelo}</div>
                  <div class="text-xs text-muted">${v.ano} · ${v.cor}</div>
                </div>
              </div>
              <div class="m-v11-recessed stack-xs text-xs">
                <div class="row-between"><span class="text-muted">Placa</span><strong class="font-mono">${v.placa}</strong></div>
                <div class="row-between"><span class="text-muted">RENAVAM</span><strong class="font-mono">${v.renavam}</strong></div>
                <div class="row-between"><span class="text-muted">Titularidade</span><strong>${v.titularTipo}${v.compartilhado ? ' · Compartilhado' : ''}</strong></div>
                <div class="row-between"><span class="text-muted">CRLV</span><strong>Exercício ${v.crlvExercicio} · ${v.crlvStatus}</strong></div>
                <div class="row-between"><span class="text-muted">Tipo / Carroceria</span><strong>${v.tipoComercial || '—'} · ${v.carroceria || '—'}</strong></div>
              </div>
            </div>
            <div class="m-light-sheet-foot">
              <button type="button" class="btn btn-outline btn-sm" data-open-mobile-modal="edit-vehicle-complements" data-veh-id="${v.id}">Editar veículo</button>
              <button type="button" class="btn btn-primary btn-sm" style="flex:1" data-close-modal="1">Fechar</button>
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === 'update-vehicle-crlv') {
      const v = (state.driverProfile.veiculos || []).find((x) => x.id === m.vehId);
      if (!v) return '';
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet" role="dialog" aria-modal="true" aria-label="Atualizar CRLV">
            <div class="m-light-sheet-head">
              <strong style="font-size:14.5px">Atualizar CRLV · ${v.placa}</strong>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <form data-submit-update-crlv="${v.id}">
              <div class="m-light-sheet-body stack-sm">
                <div class="text-xs text-secondary">Envie a foto ou PDF do CRLV vigente de <strong>${v.marcaModelo}</strong> para conferência.</div>
                <label class="btn btn-outline btn-sm" style="justify-content:center;cursor:pointer">
                  ${Icons.upload(15)} Anexar PDF ou foto do CRLV-e 2026
                  <input type="file" accept=".pdf,image/*" style="display:none" />
                </label>
                <div class="field">
                  <label class="field-label">Exercício do documento</label>
                  <input name="exercicio" class="input font-mono" value="2026" required />
                </div>
              </div>
              <div class="m-light-sheet-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
                <button type="submit" class="btn btn-primary btn-sm" style="flex:1">Enviar para validação</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (m.type === 'remove-driver-vehicle') {
      const v = (state.driverProfile.veiculos || []).find((x) => x.id === m.vehId);
      if (!v) return '';
      const isLast = (state.driverProfile.veiculos || []).length <= 1;
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet" role="dialog" aria-modal="true" aria-label="Remover veículo">
            <div class="m-light-sheet-head">
              <strong style="font-size:14.5px">Remover veículo</strong>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <div class="m-light-sheet-body stack-sm">
              <div class="m-v11-recessed">
                <div style="font-size:14px;font-weight:700;color:#222b26">${v.placa} · ${v.marcaModelo}</div>
                <div class="text-xs text-muted" style="margin-top:2px">${v.ano} · ${v.titularTipo}${v.compartilhado ? ' (compartilhado)' : ''}</div>
              </div>
              ${isLast ? `
                <div style="background:#f8f0d9;border:1px solid #e4cd88;border-radius:9px;padding:10px 12px;font-size:12.5px;color:#724d00;line-height:1.48">
                  <strong>Atenção:</strong> Você ficará temporariamente sem acesso ao contato com anunciantes até cadastrar e validar outro veículo.
                </div>
              ` : ''}
              <p class="text-xs text-secondary" style="line-height:1.5;margin:0">
                Este veículo será <strong>desvinculado exclusivamente do seu perfil</strong>. O histórico documental e eventuais vínculos de outros motoristas permanecem preservados.
              </p>
            </div>
            <div class="m-light-sheet-foot">
              <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
              <button type="button" class="btn btn-danger-outline btn-sm" style="flex:1" ${state.mobileOffline ? 'disabled' : ''} data-confirm-remove-vehicle="${v.id}">
                ${state.mobileOffline ? 'Sem conexão' : 'Confirmar remoção'}
              </button>
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === 'notification-detail') {
      const n = (state.driverNotifications || []).find((x) => x.id === m.notifId);
      if (!n) return '';
      const catMap = {
        documento: { cls: 'is-doc', label: 'Atenção documental', icon: Icons.alert(19), cta: 'Atualizar CNH' },
        avaliacao: { cls: 'is-eval', label: 'Avaliação pendente', icon: Icons.star(19, false), cta: 'Avaliar' },
        frete: { cls: 'is-freight', label: 'Oportunidade de frete', icon: Icons.box(19), cta: 'Ver frete' },
        veiculo: { cls: 'is-ok', label: 'Validação concluída', icon: Icons.checkCircle(19), cta: 'Ver documento' }
      };
      const meta = catMap[n.tipo] || catMap.frete;
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet m-v13-notif-sheet" role="dialog" aria-modal="true" aria-label="Detalhes da notificação">
            <div class="m-light-sheet-head">
              <div style="display:flex;align-items:center;gap:8px">
                <span class="m-v11-notif-ico ${meta.cls}" style="width:30px;height:30px;border-radius:8px">${meta.icon}</span>
                <div>
                  <div class="m-v11-notif-cat ${meta.cls}">${meta.label}</div>
                  <div class="text-xs text-muted" style="font-variant-numeric:tabular-nums">${n.tempo}</div>
                </div>
              </div>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1" aria-label="Fechar">${Icons.close(16)}</button>
            </div>
            <div class="m-light-sheet-body stack-sm">
              <h3 style="font-size:15.5px;font-weight:700;color:#222b26;line-height:1.3;margin:0">${n.titulo}</h3>
              <p class="text-sm text-secondary" style="line-height:1.52;margin:0">${n.mensagem}</p>
            </div>
            <div class="m-light-sheet-foot">
              <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Fechar</button>
              <button type="button" class="btn btn-primary btn-sm" style="flex:1" data-notif-action="${n.id}">${meta.cta}</button>
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === 'edit-driver-contact') {
      const dp = state.driverProfile;
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet" role="dialog" aria-modal="true" aria-label="Editar contato">
            <div class="m-light-sheet-head">
              <strong style="font-size:14.5px">Editar contato</strong>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <form data-submit-driver-contact="1">
              <div class="m-light-sheet-body stack-sm">
                <div class="field"><label class="field-label">Celular (WhatsApp) *</label><input name="telefone" class="input font-mono" value="${dp.telefone}" required /></div>
                <div class="field"><label class="field-label">E-mail *</label><input name="email" type="email" class="input" value="${dp.email}" required /></div>
                <div class="field"><label class="field-label">Cidade base *</label><input name="cidadeBase" class="input" value="${dp.cidadeBase}" required /></div>
              </div>
              <div class="m-light-sheet-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
                <button type="submit" class="btn btn-primary btn-sm" style="flex:1">Salvar contato</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (m.type === 'add-driver-vehicle') {
      const allV = [].concat(...Object.values(Data.taxonomy.veiculos));
      const allC = [].concat(...Object.values(Data.taxonomy.carrocerias));
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet" role="dialog" aria-modal="true" aria-label="Adicionar veículo">
            <div class="m-light-sheet-head">
              <strong style="font-size:14.5px">Adicionar veículo</strong>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <form data-submit-add-vehicle="1">
              <div class="m-light-sheet-body stack-sm">
                <label class="btn btn-outline btn-sm" style="justify-content:center;cursor:pointer">
                  ${Icons.upload(15)} Anexar CRLV (foto ou PDF) — leitura automática
                  <input type="file" accept=".pdf,image/*" style="display:none" />
                </label>
                <div class="grid-2" style="gap:8px">
                  <div class="field"><label class="field-label">Placa *</label><input name="placa" class="input font-mono" value="NRT-6H84" required /></div>
                  <div class="field">
                    <label class="field-label">Vínculo</label>
                    <select name="titularTipo" class="select">
                      <option value="Terceiro">Terceiro / compartilhado</option>
                      <option value="Próprio">Próprio</option>
                    </select>
                  </div>
                </div>
                <div class="field"><label class="field-label">Marca / Modelo *</label><input name="marcaModelo" class="input" value="Scania R 450 A6x2" required /></div>
                <div class="grid-2" style="gap:8px">
                  <div class="field">
                    <label class="field-label">Tipo (opcional)</label>
                    <select name="tipoComercial" class="select">
                      <option value="">Informar depois</option>
                      ${allV.map((t) => `<option value="${t}" ${t === 'Carreta LS' ? 'selected' : ''}>${t}</option>`).join('')}
                    </select>
                  </div>
                  <div class="field">
                    <label class="field-label">Carroceria (opcional)</label>
                    <select name="carroceria" class="select">
                      <option value="">Informar depois</option>
                      ${allC.map((c) => `<option value="${c}" ${c === 'Sider' ? 'selected' : ''}>${c}</option>`).join('')}
                    </select>
                  </div>
                </div>
              </div>
              <div class="m-light-sheet-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
                <button type="submit" class="btn btn-primary btn-sm" style="flex:1">Cadastrar veículo</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (m.type === 'support-ticket') {
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet" role="dialog" aria-modal="true" aria-label="Abrir chamado de suporte">
            <div class="m-light-sheet-head">
              <strong style="font-size:14px">Suporte UBI Cargas</strong>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <form data-submit-support-ticket="Motorista">
              <div class="m-light-sheet-body stack-sm">
                <div class="field">
                  <label class="field-label">Assunto *</label>
                  <select name="categoria" class="select">
                    <option>Cadastro e Documentos</option>
                    <option>Recuperação de Acesso</option>
                    <option>Dúvida sobre o Aplicativo</option>
                  </select>
                </div>
                <div class="field">
                  <label class="field-label">Descreva sua solicitação *</label>
                  <textarea name="mensagem" rows="3" class="textarea" required placeholder="Explique como nossa equipe pode ajudar..."></textarea>
                </div>
              </div>
              <div class="m-light-sheet-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
                <button type="submit" class="btn btn-primary btn-sm" style="flex:1">Enviar ao suporte</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (m.type === 'doc-preview') {
      const doc = state.driverSignup[m.docKey] || state.driverSignup.cnh;
      const isCnh = m.docKey === 'cnh';
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet" role="dialog" aria-modal="true" aria-label="Prévia do documento">
            <div class="m-light-sheet-head">
              <strong style="font-size:14px">${isCnh ? 'Prévia da CNH' : 'Prévia do CRLV'}</strong>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <div class="m-light-sheet-body stack-sm">
              <div style="background:#f5f6f2;border:1px solid #d7e0d6;border-radius:8px;padding:14px" class="stack-xs">
                <div class="row-between">
                  <span class="badge badge-brand">${isCnh ? 'CNH Digital' : 'CRLV-e'}</span>
                  <span class="text-xs text-muted">${doc.fileName}</span>
                </div>
                ${isCnh ? `
                  <div class="text-sm fw-600" style="margin-top:4px">${doc.data.nome}</div>
                  <div class="text-xs text-secondary">CPF: ${doc.data.cpf} · Reg.: ${doc.data.registro}</div>
                  <div class="text-xs text-secondary">Cat.: ${doc.data.categoria} · Val.: ${doc.data.validade || 'Não identificada'}</div>
                ` : `
                  <div class="text-sm fw-600" style="margin-top:4px">Placa ${doc.data.placa} · ${doc.data.marca} ${doc.data.modelo}</div>
                  <div class="text-xs text-secondary">RENAVAM: ${doc.data.renavam} · Ano: ${doc.data.ano} · Cor: ${doc.data.cor}</div>
                `}
              </div>
            </div>
            <div class="m-light-sheet-foot">
              <button type="button" class="btn btn-outline btn-sm" data-ocr-replace="${m.docKey}" data-close-modal="1">Substituir</button>
              <button type="button" class="btn btn-primary btn-sm" style="flex:1" data-close-modal="1">Fechar</button>
            </div>
          </div>
        </div>
      `;
    }

    if (m.type === 'report-freight') {
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet" role="dialog" aria-modal="true" aria-label="Denunciar publicação">
            <div class="m-light-sheet-head">
              <strong style="font-size:14px">Registrar denúncia</strong>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <form data-submit-report="report-freight">
              <div class="m-light-sheet-body stack-sm">
                <div class="text-xs text-secondary">Sua identidade permanece protegida e você receberá um protocolo imediato.</div>
                <div class="field">
                  <label class="field-label">Motivo *</label>
                  <select name="motivo" class="select">
                    <option>Divergência de valor ou condições anunciadas</option>
                    <option>Frete já encerrado mantido como ativo</option>
                    <option>Suspeita de golpe ou anúncio fraudulento</option>
                    <option>Conduta inadequada na negociação</option>
                  </select>
                </div>
                <div class="field">
                  <label class="field-label">Descrição e evidências</label>
                  <textarea name="detalhes" rows="3" class="textarea" placeholder="Descreva o ocorrido..."></textarea>
                </div>
                <label class="btn btn-outline btn-xs" style="justify-content:center;cursor:pointer">
                  ${Icons.paperclip(13)} Anexar captura de conversa (opcional)
                  <input type="file" style="display:none" />
                </label>
              </div>
              <div class="m-light-sheet-foot">
                <button type="button" class="btn btn-outline btn-sm" data-close-modal="1">Cancelar</button>
                <button type="submit" class="btn btn-primary btn-sm" style="flex:1">Enviar denúncia</button>
              </div>
            </form>
          </div>
        </div>
      `;
    }

    if (m.type === 'forgot-password') {
      return `
        <div class="m-light-sheet-overlay" data-close-modal="1">
          <div class="m-light-sheet" role="dialog" aria-modal="true" aria-label="Recuperar acesso">
            <div class="m-light-sheet-head">
              <strong style="font-size:14px">Recuperar acesso</strong>
              <button type="button" class="btn btn-ghost btn-xs" data-close-modal="1">${Icons.close(16)}</button>
            </div>
            <form data-submit-forgot="1">
              <div class="m-light-sheet-body stack-sm">
                <div class="text-xs text-secondary">Se o e-mail informado estiver cadastrado, enviaremos um link para redefinição de senha.</div>
                <div class="field">
                  <label class="field-label">E-mail cadastrado *</label>
                  <input class="input" type="email" required placeholder="seu@email.com" />
                </div>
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

  // VISUALIZAÇÃO COMPARATIVA TEMPORÁRIA — EXCLUSIVA PARA AVALIAÇÃO DA GESTÃO (FASE 2)
  function renderCompareView(state) {
    const vp = state.mobileViewport || '360';
    const dp = state.driverProfile;
    const alts = [
      {
        key: '1',
        title: 'Alternativa 1 — Compacta e operacional',
        sub: 'Máxima densidade útil (~3+ ofertas na tela), preço alinhado à rota e leitura rápida.',
        recommended: false
      },
      {
        key: '2',
        title: 'Alternativa 2 — Equilibrada e comercial',
        sub: 'Equilíbrio ideal entre densidade, respiro visual, hierarquia e conforto sob luz externa.',
        recommended: true
      },
      {
        key: '3',
        title: 'Alternativa 3 — Comercial refinada',
        sub: 'Acento institucional lateral (Empresa vs. Agenciador) e faixa operacional inferior dedicada.',
        recommended: false
      }
    ];

    return `
      <div class="m-compare-shell">
        <div class="m-compare-bar">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="badge badge-accent">Avaliação de Composição · Temporário</span>
              <strong style="font-size:16px;color:#222b26">Comparativo da Listagem de Fretes (App Motorista)</strong>
            </div>
            <p class="text-xs text-secondary" style="margin-top:4px">
              Mesmos 8 fretes variados, mesma identidade UBI Estrada e interações reais compartilhadas. Role cada celular para avaliar separação, densidade e leitura.
            </p>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <button type="button" class="btn btn-xs ${vp === '360' ? 'btn-primary' : 'btn-outline'}" data-mobile-vp="360">360 × 800</button>
            <button type="button" class="btn btn-xs ${vp === '390' ? 'btn-primary' : 'btn-outline'}" data-mobile-vp="390">390 × 844</button>
            <button type="button" class="btn btn-xs ${vp === '412' ? 'btn-primary' : 'btn-outline'}" data-mobile-vp="412">412 × 915</button>
            <span style="width:1px;height:18px;background:#dce3da;margin:0 2px"></span>
            <button type="button" class="btn btn-xs ${dp.eligibilityState === 'regular' ? 'btn-primary' : 'btn-outline'}" data-set-driver-elig="regular">Regular</button>
            <button type="button" class="btn btn-xs ${dp.eligibilityState === 'em_analise' ? 'btn-primary' : 'btn-outline'}" data-set-driver-elig="em_analise">Em análise</button>
            <span style="width:1px;height:18px;background:#dce3da;margin:0 2px"></span>
            <button type="button" class="btn btn-xs btn-outline" data-set-mobile-alt="v6">Ver v6 Atual</button>
            <button type="button" class="btn btn-xs btn-primary" data-toggle-mobile-compare="0">Voltar ao simulador único</button>
          </div>
        </div>

        <div class="m-compare-grid">
          ${alts.map((a) => `
            <div class="m-compare-col">
              <div class="m-compare-col-head ${a.recommended ? 'is-recommended' : ''}">
                <div>
                  <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                    <strong style="font-size:13.5px;color:#222b26">${a.title}</strong>
                    ${a.recommended ? '<span class="badge badge-brand" style="font-size:10.5px">Recomendada</span>' : ''}
                  </div>
                  <div class="text-xs text-secondary" style="margin-top:3px;line-height:1.35">${a.sub}</div>
                </div>
                <button type="button" class="btn btn-xs btn-outline" style="flex-shrink:0" data-open-alt-single="${a.key}">Abrir</button>
              </div>
              <div class="m-compare-phone vp-${vp}">
                <div class="m-light-screen ${state.mobileSunlight ? 'sunlight-mode' : ''}">
                  ${renderHomeV7(state, a.key)}
                  ${renderMobileModal(state)}
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function render(state) {
    if (state.mobileCompare && !state.cleanMode) {
      return renderCompareView(state);
    }

    const screen = state.mobileScreen || 'home';
    const vp = state.mobileViewport || '390';
    const dp = state.driverProfile;
    const alt = state.mobileAlt || '2';

    let inner = '';
    if (screen === 'login') inner = renderLogin(state);
    else if (screen === 'favoritos') inner = renderFavoritos(state);
    else if (screen === 'detalhe') inner = renderDetalhe(state);
    else if (screen === 'notificacoes') inner = renderNotificacoes(state);
    else if (screen === 'avaliacoes') inner = renderAvaliacoes(state);
    else if (screen === 'perfil') inner = renderPerfil(state);
    else inner = renderHome(state);

    return `
      <div class="mobile-stage-light">
        <div class="m-light-device vp-${vp}">
          <div class="m-light-screen ${state.mobileSunlight ? 'sunlight-mode' : ''}">
            ${inner}
            ${renderMobileModal(state)}
          </div>
        </div>

        <aside class="ubi-card stack-md" style="margin-top:6px">
          <div>
            <span class="badge badge-brand">Aplicativo do Motorista</span>
            <h2 style="font-size:17px;margin-top:8px">Controles de simulação</h2>
            <p class="text-xs text-secondary" style="margin-top:4px">
              Listagem comercial, detalhe simplificado com peso anunciado, notificações dedicadas e cadastro enxuto.
            </p>
          </div>

          <div class="stack-xs">
            <div class="text-xs fw-600 text-muted">Telas</div>
            <div class="row-wrap" style="gap:6px">
              ${[
                ['home', 'Fretes'],
                ['detalhe', 'Detalhe'],
                ['notificacoes', 'Notificações'],
                ['favoritos', 'Salvos'],
                ['avaliacoes', 'Avaliações'],
                ['perfil', 'Perfil'],
                ['login', 'Login / Cadastro']
              ].map(([id, label]) => `
                <button type="button" class="btn btn-xs ${screen === id ? 'btn-primary' : 'btn-outline'}" data-mobile-screen="${id}">${label}</button>
              `).join('')}
            </div>
          </div>

          <div class="stack-xs" style="padding-top:10px;border-top:1px solid #ecefe9">
            <div class="text-xs fw-600 text-muted">Situação cadastral (elegibilidade)</div>
            <div class="row-wrap" style="gap:6px">
              ${[
                ['regular', 'Regular'],
                ['em_analise', 'Em análise'],
                ['vencido', 'Doc. vencida']
              ].map(([id, label]) => `
                <button type="button" class="btn btn-xs ${dp.eligibilityState === id ? 'btn-primary' : 'btn-outline'}" data-set-driver-elig="${id}">${label}</button>
              `).join('')}
            </div>
          </div>

          <div class="stack-xs" style="padding-top:10px;border-top:1px solid #ecefe9">
            <div class="text-xs fw-600 text-muted">Dimensões mobile (QA)</div>
            <div class="row-wrap" style="gap:5px">
              ${[
                ['320', '320 × 568'],
                ['360', '360 × 800'],
                ['375', '375 × 667'],
                ['390', '390 × 844'],
                ['412', '412 × 915'],
                ['430', '430 × 932']
              ].map(([id, lbl]) => `
                <button type="button" class="btn btn-xs ${vp === id ? 'btn-primary' : 'btn-outline'}" data-mobile-vp="${id}">${lbl}</button>
              `).join('')}
            </div>
          </div>

          <div class="stack-xs" style="padding-top:10px;border-top:1px solid #ecefe9">
            <div class="text-xs fw-600 text-muted">Estados transversais</div>
            <div class="row-wrap" style="gap:5px">
              <button type="button" class="btn btn-xs ${!state.mobileOffline && (state.mobileUiState || 'normal') === 'normal' ? 'btn-primary' : 'btn-outline'}" data-mobile-ui-state="normal">Normal</button>
              <button type="button" class="btn btn-xs ${state.mobileSunlight ? 'btn-accent' : 'btn-outline'}" data-toggle-sunlight="1">${Icons.sun(12)} Sol</button>
              <button type="button" class="btn btn-xs ${state.mobileOffline ? 'btn-danger-outline' : 'btn-outline'}" data-toggle-offline="1">${Icons.wifiOff(12)} Offline</button>
              <button type="button" class="btn btn-xs ${(state.mobileUiState || 'normal') === 'loading' ? 'btn-primary' : 'btn-outline'}" data-mobile-ui-state="${state.mobileUiState === 'loading' ? 'normal' : 'loading'}">Carregando</button>
              <button type="button" class="btn btn-xs ${(state.mobileUiState || 'normal') === 'error' ? 'btn-danger-outline' : 'btn-outline'}" data-mobile-ui-state="${state.mobileUiState === 'error' ? 'normal' : 'error'}">Erro</button>
              <button type="button" class="btn btn-xs ${(state.mobileUiState || 'normal') === 'empty' ? 'btn-primary' : 'btn-outline'}" data-mobile-ui-state="${state.mobileUiState === 'empty' ? 'normal' : 'empty'}">Vazio</button>
            </div>
          </div>

          <button type="button" class="btn btn-whatsapp btn-sm btn-block" data-go-env="web" data-go-web-screen="whatsapp">
            ${Icons.whatsapp(15)} Abrir Central WhatsApp (Web)
          </button>
        </aside>
      </div>
    `;
  }

  return { render };
})();
