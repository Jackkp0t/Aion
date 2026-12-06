'use strict';

(function () {
  const { storageKey: STORAGE_KEY, logo, profile, openWelcome } = window.AionBrand;
  const demo = window.AionDemo;

  const SHAPES = {
    blob: 'M31 5C46 3 59 17 59 32C59 48 46 60 30 59C14 59 4 46 5 30C6 15 16 5 31 5Z',
    cloud: 'M16 18C12 4 33 0 39 13C55 5 66 27 54 36C63 52 43 64 32 53C18 65 1 49 10 37C-1 27 4 17 16 18Z',
    square: 'M13 8H51Q57 8 57 14V50Q57 56 51 56H13Q7 56 7 50V14Q7 8 13 8Z',
    spark: 'M32 3Q38 3 41 20Q61 23 61 32Q61 39 42 43Q38 61 32 61Q25 61 21 43Q3 39 3 32Q3 25 21 21Q25 3 32 3Z',
    clover: 'M32 12C12-8-8 14 12 32C-8 50 14 72 32 52C50 72 72 50 52 32C72 14 50-8 32 12Z',
    house: 'M8 26L27 7Q32 3 37 7L56 26V51Q56 58 49 58H15Q8 58 8 51Z',
    star: 'M32 3L41 21L61 24L46 39L50 60L32 50L14 60L18 39L3 24L23 21Z',
    hexagon: 'M17 5H47L61 32L47 59H17L3 32Z',
    wedge: 'M17 5Q22 1 29 9L57 38Q66 49 50 54L17 60Q3 62 5 47L10 16Q11 8 17 5Z',
    drop: 'M32 3C39 12 57 28 57 39C57 68 7 68 7 39C7 28 25 12 32 3Z',
    pill: 'M22 11H42C69 11 69 53 42 53H22C-5 53-5 11 22 11Z',
  };

  function esc(s) {
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  
  const M_ICONS = {
    arrowLeft: '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
    arrowUp: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
    chevronRight: '<path d="m9 6 6 6-6 6"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    drawer: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M15 4v16"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    checkSquare: '<rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><path d="m8.5 12 2.4 2.4 4.8-4.8"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2 12h2.2M19.8 12H22M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56"/>',
    moon: '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/>',
    chat: '<path d="M21 14a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9Z"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 19.5a4.8 4.8 0 0 1 5.5-4.7"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',
    home: '<path d="m3 10.5 9-7.5 9 7.5"/><path d="M5 9.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V9.5"/>',
    dot: '<circle cx="12" cy="12" r="5" fill="currentColor" stroke="none"/>',
  };
  function mIcon(name, size = 16) {
    return `<svg class="svg-ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${M_ICONS[name] || ""}</svg>`;
  }

  function dotAvatar(dot, size = 28) {
    const p = SHAPES[dot?.shape] || SHAPES.blob;
    const c = dot?.color || '#0f766e';
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" style="flex-shrink:0;">
      <path d="${p}" fill="${esc(c)}" fill-opacity="0.22" stroke="${esc(c)}" stroke-opacity="0.4" stroke-width="2"/>
      <path d="M22 34h6l5-9 4 12 5-7" stroke="var(--fg-strong)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }

  function fmtMdSimple(raw) {
    return esc(String(raw ?? '').trim())
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .split(/\n{2,}/)
      .map((p) => `<p>${p.replace(/\n/g, '<br/>')}</p>`)
      .join('');
  }

  function loadState() {
    try {
      const r = localStorage.getItem(STORAGE_KEY);
      if (r) {
        const parsed = JSON.parse(r);
        if (parsed && Array.isArray(parsed.dots)) return parsed;
      }
    } catch {}
    return window.createInitialAionState();
  }

  let state = loadState();
  let bottomSheet = null; // { type: 'approval' | 'dot' | 'mention', id: string }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function nowTime() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function getRoute() {
    const h = (window.location.hash || '#/profile').replace(/^#/, '');
    return h || '/profile';
  }

  function nav(p) {
    window.location.hash = '#' + p;
  }

  function renderSheet() {
    if (!bottomSheet) return '';
    if (bottomSheet.type === 'approval') {
      const ap = state.approvals.find((a) => a.id === bottomSheet.id) || state.approvals[0];
      const dot = state.dots.find((d) => d.id === ap?.dotId) || state.dots[0];
      return `
        <div class="m-sheet-backdrop" id="m-backdrop">
          <div class="m-sheet" onclick="event.stopPropagation()">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong style="font-size:17px;">${esc(ap.categoryLabel)}</strong>
              <button class="m-icon-btn" id="m-close-sheet">${mIcon('close', 16)}</button>
            </div>
            <div style="font-size:13px;color:var(--muted);margin-bottom:12px;">此授权仅适用于当前任务的一次受控操作。</div>
            <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
              ${dotAvatar(dot, 28)}
              <strong>${esc(dot.name)}</strong>
              <span class="m-chip" style="margin-left:auto;">${ap.status === 'pending' ? '等待批准' : ap.status === 'approved' ? '已批准' : '已拒绝'}</span>
            </div>
            <div style="font-size:14.5px;margin-bottom:10px;">${esc(ap.description)}</div>
            <pre style="padding:10px 12px;border-radius:10px;background:var(--surface);border:1px solid var(--border);font-size:11.5px;white-space:pre-wrap;max-height:170px;overflow-y:auto;">${esc(ap.previewContent)}</pre>
            ${
              ap.status === 'pending'
                ? `<div style="display:flex;gap:10px;margin-top:14px;">
                    <button class="m-btn primary" style="flex:1;" data-m-decide="${esc(ap.id)}" data-val="approved">${esc(ap.approveLabel || '确认允许')}</button>
                    <button class="m-btn" style="flex:1;" data-m-decide="${esc(ap.id)}" data-val="rejected">拒绝操作</button>
                  </div>`
                : `<div style="margin-top:12px;color:var(--success);font-weight:600;font-size:13.5px;">${mIcon('check', 14)} 已记录你的审批决定</div>`
            }
          </div>
        </div>`;
    }
    if (bottomSheet.type === 'dot') {
      const dot = state.dots.find((d) => d.id === bottomSheet.id) || state.dots[0];
      const mems = (state.memories[dot.workspaceJid]?.items || []).filter((i) => i.status === 'active');
      return `
        <div class="m-sheet-backdrop" id="m-backdrop">
          <div class="m-sheet" onclick="event.stopPropagation()">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <div style="display:flex;align-items:center;gap:10px;">
                ${dotAvatar(dot, 34)}
                <div>
                  <strong style="font-size:16px;">${esc(dot.name)}</strong>
                  <div style="font-size:12px;color:var(--meta);">${esc(dot.roleLabel)} · ${esc(dot.modelLabel)}</div>
                </div>
              </div>
              <button class="m-icon-btn" id="m-close-sheet">${mIcon('close', 16)}</button>
            </div>
            <div style="font-weight:600;font-size:13.5px;margin:10px 0 6px;">当前工作区长期记忆 (${mems.length})</div>
            ${mems
              .map(
                (m) => `
              <div style="padding:8px 0;border-bottom:1px solid var(--border-soft);font-size:13px;">
                <strong>[${esc(m.kind)} r${m.revision}] ${esc(m.title)}</strong>
                <div style="color:var(--muted);margin-top:2px;">${esc(m.content)}</div>
              </div>`
              )
              .join('')}
          </div>
        </div>`;
    }
    return '';
  }

  function render() {
    document.documentElement.setAttribute('data-theme', state.theme === 'dark' ? 'dark' : 'light');
    const route = getRoute();
    const pendingCount = state.approvals.filter((a) => a.status === 'pending').length;
    const isChat = route.startsWith('/chat/') || route.startsWith('/group/');

    let contentHtml = '';
    if (route === '/profile') {
      contentHtml = '<div class="m-scroll">' + profile() + '</div>';
    } else if (route.startsWith('/chat/')) {
      const dotId = route.slice('/chat/'.length);
      const dot = state.dots.find((d) => d.id === dotId) || state.dots[0];
      const msgs = state.conversations[dot.id] || [];
      const pendingAp = state.approvals.find((a) => a.dotId === dot.id && a.status === 'pending');

      contentHtml = `
        <div class="m-header">
          <button class="m-icon-btn" data-m-nav="/team" title="返回列表">${mIcon('arrowLeft', 18)}</button>
          <div style="flex:1;display:flex;align-items:center;gap:10px;min-width:0;" data-m-sheet-dot="${esc(dot.id)}">
            ${dotAvatar(dot, 30)}
            <div style="min-width:0;">
              <div style="font-weight:600;font-size:15px;color:var(--fg-strong);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(dot.name)}</div>
              <div style="font-size:11.5px;color:var(--meta);">${mIcon('chevronRight', 12)} 对话与记忆详情 · ${esc(dot.modelLabel)}</div>
            </div>
          </div>
          <button class="m-icon-btn" data-m-sheet-dot="${esc(dot.id)}">${mIcon('drawer', 17)}</button>
        </div>

        <div class="m-scroll" id="m-chat-scroll">
          ${
            pendingAp
              ? `<div class="m-card" style="background:var(--surface);">
                  <div style="font-size:13px;font-weight:600;">${mIcon('dot', 9)} ${esc(pendingAp.title)}</div>
                  <div style="font-size:12px;color:var(--muted);margin:4px 0 8px;">${esc(pendingAp.subtitle || pendingAp.description)}</div>
                  <button class="m-btn primary" style="min-height:34px;font-size:12.5px;" data-m-sheet-ap="${esc(pendingAp.id)}">单手核对权限</button>
                </div>`
              : ''
          }
          ${msgs
            .map(
              (m) => `
            <div class="m-chat-msg">
              <div class="m-chat-meta">
                <strong style="color:${m.role === 'user' ? 'var(--muted)' : 'var(--fg-strong)'};">${m.role === 'user' ? '你' : esc(dot.name)}</strong>
                <span>${esc(m.time)}</span>
              </div>
              <div class="m-chat-body">${fmtMdSimple(m.content)}</div>
            </div>`
            )
            .join('')}
        </div>

        <div class="m-composer">
          <div class="m-composer-box">
            <textarea class="m-composer-input" id="m-input" rows="1" placeholder="输入消息..."></textarea>
            <div class="m-composer-bar">
              <span style="font-size:11.5px;color:var(--meta);">遵循工作区记忆 r${state.memories[dot.workspaceJid]?.storeRevision || 1}</span>
              <button class="m-send-btn" id="m-send-dot" data-dot-id="${esc(dot.id)}">${mIcon('arrowUp', 17)}</button>
            </div>
          </div>
        </div>`;
    } else if (route.startsWith('/group/')) {
      const gid = route.slice('/group/'.length);
      const group = state.groups.find((g) => g.id === gid) || state.groups[0];
      const ap = state.approvals.find((a) => a.groupId === group.id);
      contentHtml = `
        <div class="m-header">
          <button class="m-icon-btn" data-m-nav="/team">${mIcon('arrowLeft', 18)}</button>
          <div style="flex:1;min-width:0;">
            <div style="font-weight:600;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(group.name)}</div>
            <div style="font-size:11.5px;color:var(--meta);">协作预算 ${group.usedBudget}/${group.maxBudget}</div>
          </div>
          ${ap ? `<button class="m-btn primary" style="min-height:32px;padding:0 10px;font-size:12px;" data-m-sheet-ap="${esc(ap.id)}">审批</button>` : ''}
        </div>
        <div class="m-scroll">
          ${group.messages
            .map((m) => {
              const bot = state.dots.find((d) => d.id === m.dotId);
              return `
                <div class="m-chat-msg">
                  <div class="m-chat-meta">
                    <strong style="color:${m.authorKind === 'user' ? 'var(--muted)' : 'var(--fg-strong)'};">${m.authorKind === 'user' ? '你' : esc(bot?.name || '助手')}</strong>
                    <span>${esc(m.time)}</span>
                  </div>
                  <div class="m-chat-body">${fmtMdSimple(m.content)}</div>
                </div>`;
            })
            .join('')}
        </div>
        <div class="m-composer">
          <div class="m-composer-box">
            <textarea class="m-composer-input" id="m-group-input" rows="1" placeholder="输入群聊消息，受控委派团队..."></textarea>
            <div class="m-composer-bar">
              <span style="font-size:11.5px;color:var(--accent);">${mIcon('checkSquare', 13)} 交给团队处理</span>
              <button class="m-send-btn" id="m-send-grp" data-group-id="${esc(group.id)}">${mIcon('arrowUp', 17)}</button>
            </div>
          </div>
        </div>`;
    } else if (route === '/work') {
      contentHtml = `
        <div class="m-header">
          <strong style="font-size:18px;padding-left:4px;">我的工作</strong>
          <span class="m-chip">${pendingCount} 待处理</span>
        </div>
        <div class="m-scroll">
          <div style="font-size:13px;color:var(--muted);margin-bottom:12px;">需要你处理的归档与发布门禁审批</div>
          ${state.approvals
            .map((ap) => {
              const dot = state.dots.find((d) => d.id === ap.dotId) || state.dots[0];
              return `
                <div class="m-card">
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
                    ${dotAvatar(dot, 24)}
                    <strong style="font-size:14px;">${esc(dot.name)}${ap.deviceLabel ? ' · ' + esc(ap.deviceLabel) : ''}</strong>
                  </div>
                  <div style="font-size:12px;color:var(--meta);margin-bottom:4px;">${esc(ap.categoryLabel)}</div>
                  <div style="font-size:13.5px;margin-bottom:10px;">${esc(ap.title)}</div>
                  <div style="display:flex;gap:8px;">
                    <button class="m-btn ${ap.status === 'pending' ? 'primary' : ''}" style="min-height:36px;font-size:13px;" data-m-sheet-ap="${esc(ap.id)}">
                      ${ap.status === 'pending' ? '核对权限与审批' : '查看回执 (' + (ap.status === 'approved' ? '已批准' : '已拒绝') + ')'}
                    </button>
                  </div>
                </div>`;
            })
            .join('')}

          <div style="font-size:13px;color:var(--muted);margin:16px 0 10px;">持续目标 (Goals)</div>
          ${state.goals
            .map(
              (g) => `
            <div class="m-card">
              <strong style="font-size:14px;">${esc(g.title)}</strong>
              <div style="font-size:12px;color:var(--muted);margin-top:4px;">${esc(g.statusLabel)} · 预算 ${g.usedRuns}/${g.maxRuns}</div>
            </div>`
            )
            .join('')}
        </div>`;
    } else if (route === '/me') {
      contentHtml = `
        <div class="m-header">
          <strong style="font-size:18px;padding-left:4px;">研发工具与设置</strong>
          <button class="m-btn" style="min-height:32px;font-size:12px;" id="m-theme-btn">${state.theme === 'dark' ? mIcon('sun', 13) + ' 浅色' : mIcon('moon', 13) + ' 深色'}</button>
        </div>
        <div class="m-scroll">
          <div class="m-card">
            <strong>演示称呼 · ${esc(state.ownerProfile.preferredAddress)}</strong>
            <div style="font-size:12.5px;color:var(--muted);margin-top:4px;">Aion 使用当前浏览器的本地演示状态。</div>
          </div>
          <div style="font-weight:600;margin:14px 0 8px;">研发工具</div>
          ${state.engineeringTools.controls
            .map(
              (d) => `
            <div class="m-card" style="display:flex;justify-content:space-between;align-items:center;">
              <div>
                <div style="font-weight:600;font-size:14px;">${esc(d.name)}</div>
                <div style="font-size:12px;color:var(--muted);">${esc(d.scope)} · ${esc(d.stateText)}</div>
              </div>
              <span class="m-chip">${d.risk === 'high' ? '需审批' : '可演示'}</span>
            </div>`
            )
            .join('')}
        </div>`;
    } else {
      // /team directory
      contentHtml = `
        <div class="m-header">
          <strong style="font-size:18px;padding-left:4px;">我的 助手 与群聊</strong>
        </div>
        <div class="m-scroll">
          <div style="font-size:12px;color:var(--meta);margin-bottom:6px;">研发助手</div>
          ${state.dots
            .map(
              (d) => `
            <div class="m-row" data-m-nav="/chat/${esc(d.id)}">
              ${dotAvatar(d, 36)}
              <div style="flex:1;min-width:0;">
                <div style="font-weight:600;font-size:15px;">${esc(d.name)}</div>
                <div style="font-size:12.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(d.roleLabel)} · ${esc(d.modelLabel)}</div>
              </div>
              <span style="color:var(--meta);">›</span>
            </div>`
            )
            .join('')}

          <div style="font-size:12px;color:var(--meta);margin:18px 0 6px;">协作会话</div>
          ${state.groups
            .map(
              (g) => `
            <div class="m-row" data-m-nav="/group/${esc(g.id)}">
              <div style="width:36px;height:36px;border-radius:999px;background:var(--accent-soft);color:var(--accent);display:grid;place-items:center;">${mIcon('users', 18)}</div>
              <div style="flex:1;min-width:0;">
                <div style="font-weight:600;font-size:15px;">${esc(g.name)}</div>
                <div style="font-size:12.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(g.description)}</div>
              </div>
              <span style="color:var(--meta);">›</span>
            </div>`
            )
            .join('')}
        </div>`;
    }

    const root = document.getElementById('mobile-app');
    root.innerHTML = `
      <div class="phone-stage">
        <div class="m-desktop-link">
          <a href="/" style="color:var(--accent);text-decoration:none;font-weight:600;">${mIcon('arrowLeft', 14)} 返回桌面端完整工作台</a>
        </div>
        <div class="phone-frame">
          <div class="m-status-strip">
            <a href="#/profile" aria-label="Aion 项目介绍">${logo(22)} Aion</a>
            <span><span style="color:var(--success);">${mIcon('dot', 8)}</span> 研发工作台 · 本地演示</span>
          </div>

          ${contentHtml}

          ${
            !isChat
              ? `
            <nav class="m-tabbar">
              <button class="m-tab ${route === '/chat/coordinator' ? 'active' : ''}" data-m-nav="/chat/coordinator">
                <span>${mIcon('chat', 18)}</span><span>调度台</span>
              </button>
              <button class="m-tab ${route === '/team' ? 'active' : ''}" data-m-nav="/team">
                <span>${mIcon('users', 18)}</span><span>团队</span>
              </button>
              <button class="m-tab ${route === '/work' ? 'active' : ''}" data-m-nav="/work">
                ${pendingCount > 0 ? `<span class="m-tab-badge">${pendingCount}</span>` : ''}
                <span>${mIcon('target', 18)}</span><span>工作</span>
              </button>
              <button class="m-tab ${route === '/me' ? 'active' : ''}" data-m-nav="/me">
                <span>${mIcon('home', 18)}</span><span>设置</span>
              </button>
            </nav>`
              : ''
          }

          ${renderSheet()}
        </div>
      </div>`;

    bindMobile();
  }

  function bindMobile() {
    document.querySelector('[data-aion-welcome]')?.addEventListener('click', openWelcome);
    document.querySelectorAll('[data-m-nav]').forEach((el) => {
      el.onclick = () => { bottomSheet = null; nav(el.dataset.mNav); };
    });
    document.querySelectorAll('[data-m-sheet-ap]').forEach((el) => {
      el.onclick = (e) => { e.stopPropagation(); bottomSheet = { type: 'approval', id: el.dataset.mSheetAp }; render(); };
    });
    document.querySelectorAll('[data-m-sheet-dot]').forEach((el) => {
      el.onclick = (e) => { e.stopPropagation(); bottomSheet = { type: 'dot', id: el.dataset.mSheetDot }; render(); };
    });
    document.getElementById('m-backdrop')?.addEventListener('click', () => { bottomSheet = null; render(); });
    document.getElementById('m-close-sheet')?.addEventListener('click', () => { bottomSheet = null; render(); });
    document.getElementById('m-theme-btn')?.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      render();
    });

    document.querySelectorAll('[data-m-decide]').forEach((btn) => {
      btn.onclick = () => {
        if (demo.decideApproval(state, btn.dataset.mDecide, btn.dataset.val, nowTime())) {
          saveState();
          render();
        }
      };
    });

    document.getElementById('m-send-dot')?.addEventListener('click', (e) => {
      const dotId = e.currentTarget.dataset.dotId;
      const dot = state.dots.find((d) => d.id === dotId) || state.dots[0];
      const inp = document.getElementById('m-input');
      const txt = (inp?.value || '').trim();
      if (!txt) return;
      state.conversations[dot.id].push({ id: 'mm-' + Date.now(), role: 'user', content: txt, time: nowTime() });
      inp.value = '';
      saveState();
      render();
      const reply = demo.reply(state, dot, txt);
      state.conversations[dot.id].push({ id: 'mm-' + (Date.now() + 1), role: 'assistant', content: reply.content, time: nowTime() });
      saveState();
      render();
    });

    document.getElementById('m-send-grp')?.addEventListener('click', (e) => {
      const gid = e.currentTarget.dataset.groupId;
      const grp = state.groups.find((g) => g.id === gid) || state.groups[0];
      const inp = document.getElementById('m-group-input');
      const txt = (inp?.value || '').trim();
      if (!txt) return;
      grp.messages.push({ id: 'mg-' + Date.now(), authorKind: 'user', content: txt, time: nowTime() });
      inp.value = '';
      saveState();
      render();
      if (grp.usedBudget < grp.maxBudget) {
        const leadDot = state.dots.find((d) => d.id === grp.memberIds[0]) || state.dots[0];
        const reply = demo.reply(state, leadDot, txt);
        grp.usedBudget += 1;
        grp.events.push(nowTime() + ' · ' + leadDot.name + ' 已回复（预算 ' + grp.usedBudget + '/' + grp.maxBudget + '）');
        grp.messages.push({ id: 'mg-' + (Date.now() + 1), authorKind: 'bot', dotId: leadDot.id, content: reply.content, time: nowTime() });
      }
      saveState();
      render();
    });
  }

  window.addEventListener('hashchange', () => {
    bottomSheet = null;
    render();
  });
  render();
})();
