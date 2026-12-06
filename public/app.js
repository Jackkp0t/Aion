'use strict';

(function () {
  const { storageKey: STORAGE_KEY, logo, profile, openWelcome } = window.AionBrand;
  const demo = window.AionDemo;
  const V = window.AionViews;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.dots) && parsed.memories) return parsed;
      }
    } catch {}
    return window.createInitialAionState();
  }

  let state = loadState();
  let toastTimer = null;
  let createDraft = {
    mode: 'dot',
    dotName: '',
    dotRole: '研发效能助手',
    dotShape: 'cloud',
    dotColor: '#0f766e',
    dotPrompt: '',
    groupName: '',
    groupDesc: '',
    groupMembers: ['coordinator', 'reviewer'],
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function toast(msg) {
    document.querySelector('.toast')?.remove();
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    document.body.appendChild(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.remove(), 2800);
  }

  function nowTime() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function parseRoute() {
    const raw = (window.location.hash || '#/profile').replace(/^#/, '');
    const [pathPart, queryPart] = raw.split('?');
    const params = new URLSearchParams(queryPart || '');
    return { path: pathPart || '/profile', params };
  }

  function navigate(target) {
    const normalized = target.startsWith('/') ? target : '/' + target;
    if ((window.location.hash || '').slice(1) !== normalized) {
      window.location.hash = '#' + normalized;
    } else {
      render();
    }
  }

  function pendingApprovalCount() {
    return state.approvals.filter((a) => a.status === 'pending').length;
  }

  function openModal(title, bodyHtml, onConfirm, confirmText = '确认') {
    document.querySelector('.modal-backdrop')?.remove();
    const wrap = document.createElement('div');
    wrap.className = 'modal-backdrop';
    wrap.innerHTML = `
      <div class="modal-sheet" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <span style="display:flex;align-items:center;gap:8px;">${logo(24)}<strong id="modal-title" style="font-size:16px;color:var(--fg-strong);">${V.esc(title)}</strong></span>
          <button class="btn sm ghost" id="modal-x" aria-label="关闭弹窗">${V.icon('close', 14)}</button>
        </div>
        <div id="modal-content">${bodyHtml}</div>
        <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:18px;">
          <button class="btn" id="modal-cancel">取消</button>
          <button class="btn primary" id="modal-ok">${V.esc(confirmText)}</button>
        </div>
      </div>`;
    document.body.appendChild(wrap);
    const close = () => wrap.remove();
    wrap.querySelector('#modal-x').onclick = close;
    wrap.querySelector('#modal-cancel').onclick = close;
    wrap.onclick = (e) => { if (e.target === wrap) close(); };
    wrap.querySelector('#modal-ok').onclick = () => {
      if (onConfirm(wrap) !== false) close();
    };
    return wrap;
  }

  /* Unified Create Modal (+ button: side-by-side 新建助手 / 新建群聊, preserving drafts per DESIGN.md 14.1) */
  function openUnifiedCreateModal() {
    const renderBody = () => `
      <div class="tabs" style="margin-bottom:14px;">
        <button class="tab-btn accent-active ${createDraft.mode === 'dot' ? 'active' : ''}" data-create-mode="dot" type="button">新建助手</button>
        <button class="tab-btn accent-active ${createDraft.mode === 'group' ? 'active' : ''}" data-create-mode="group" type="button">新建群聊</button>
      </div>
      ${
        createDraft.mode === 'dot'
          ? `
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div>
            <label class="small muted" style="display:block;margin-bottom:4px;">助手 名称</label>
            <input class="input" id="cd-name" placeholder="例如：投资研究、内容主笔、法务顾问..." value="${V.esc(createDraft.dotName)}" />
          </div>
          <div>
            <label class="small muted" style="display:block;margin-bottom:4px;">定位与角色说明</label>
            <input class="input" id="cd-role" value="${V.esc(createDraft.dotRole)}" />
          </div>
          <div>
            <label class="small muted" style="display:block;margin-bottom:4px;">系统身份设定 (Identity Prompt)</label>
            <textarea class="textarea" id="cd-prompt" rows="3" placeholder="描述这个 助手 的工作边界、擅长领域与沟通风格...">${V.esc(createDraft.dotPrompt)}</textarea>
          </div>
          <div class="tiny meta">新建助手会获得独立的演示工作区和记忆列表。</div>
        </div>`
          : `
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div>
            <label class="small muted" style="display:block;margin-bottom:4px;">群聊名称</label>
            <input class="input" id="cg-name" placeholder="例如：新功能架构评审群..." value="${V.esc(createDraft.groupName)}" />
          </div>
          <div>
            <label class="small muted" style="display:block;margin-bottom:4px;">群聊协作目标</label>
            <input class="input" id="cg-desc" placeholder="简述该群聊的受控协作场景..." value="${V.esc(createDraft.groupDesc)}" />
          </div>
          <div>
            <label class="small muted" style="display:block;margin-bottom:6px;">选择加入并授予运行权限的 助手</label>
            <div style="display:flex;flex-direction:column;gap:6px;">
              ${state.dots
                .map(
                  (d) => `
                <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
                  <input type="checkbox" value="${V.esc(d.id)}" class="cg-member" ${createDraft.groupMembers.includes(d.id) ? 'checked' : ''} />
                  ${V.dotAvatar(d, 20)}
                  <span>${V.esc(d.name)}</span>
                  <span class="tiny meta" style="margin-left:auto;">${V.esc(d.modelLabel)}</span>
                </label>`
                )
                .join('')}
            </div>
          </div>
        </div>`
      }`;

    const syncDraftFromDom = (wrap) => {
      if (createDraft.mode === 'dot') {
        createDraft.dotName = wrap.querySelector('#cd-name')?.value ?? createDraft.dotName;
        createDraft.dotRole = wrap.querySelector('#cd-role')?.value ?? createDraft.dotRole;
        createDraft.dotPrompt = wrap.querySelector('#cd-prompt')?.value ?? createDraft.dotPrompt;
      } else {
        createDraft.groupName = wrap.querySelector('#cg-name')?.value ?? createDraft.groupName;
        createDraft.groupDesc = wrap.querySelector('#cg-desc')?.value ?? createDraft.groupDesc;
        createDraft.groupMembers = [...wrap.querySelectorAll('.cg-member:checked')].map((el) => el.value);
      }
    };

    const wrap = openModal(
      '创建新的助手或协作群聊',
      renderBody(),
      (w) => {
        syncDraftFromDom(w);
        if (createDraft.mode === 'dot') {
          const name = createDraft.dotName.trim();
          if (!name) {
            toast('请输入 助手 名称');
            return false;
          }
          const id = 'dot-' + Date.now();
          const wsJid = 'aion:' + id;
          const shapes = ['cloud', 'clover', 'star', 'spark', 'square'];
          const colors = ['#0f766e', '#8b5cf6', '#25637a', '#10b981', '#f59e0b'];
          const newDot = {
            id,
            name,
            roleLabel: createDraft.dotRole.trim() || '专项个人助手',
            shape: shapes[state.dots.length % shapes.length],
            color: colors[state.dots.length % colors.length],
            status: 'idle',
            isDefault: false,
            modelId: 'demo-guided',
            modelLabel: '场景演示',
            workspaceJid: wsJid,
            executionMode: 'host',
            skills: ['workspace-memory-v2', 'markdown-report'],
            mcps: ['filesystem-scoped'],
            description: createDraft.dotPrompt.trim() || `${name} 的独立工作区会话`,
            quickPrompts: [`你好 ${name}，请介绍一下你能帮我处理哪些工作？`],
            systemPrompt: createDraft.dotPrompt.trim() || `你是 ${name}（${createDraft.dotRole}），Aion 的研发效能助手。`,
          };
          state.dots.push(newDot);
          state.conversations[id] = [];
          state.memories[wsJid] = { storeRevision: 0, items: [] };
          createDraft.dotName = '';
          createDraft.dotPrompt = '';
          saveState();
          toast(`已创建助手「${name}」及独立工作区`);
          navigate('/chat/' + id);
          return true;
        } else {
          const gName = createDraft.groupName.trim();
          if (!gName || createDraft.groupMembers.length === 0) {
            toast('请填写群聊名称并至少选择一位助手');
            return false;
          }
          const gid = 'grp-' + Date.now();
          state.groups.push({
            id: gid,
            name: gName,
            description: createDraft.groupDesc.trim() || '多 助手 受控协同群聊',
            memberIds: createDraft.groupMembers,
            usedBudget: 0,
            maxBudget: 6,
            events: [`群聊「${gName}」已创建，已为 ${createDraft.groupMembers.length} 位助手 授予受控运行权限`],
            messages: [],
          });
          createDraft.groupName = '';
          createDraft.groupDesc = '';
          saveState();
          toast(`已创建群聊「${gName}」`);
          navigate('/group/' + gid);
          return true;
        }
      },
      '立即创建'
    );

    const bindModeSwitch = () => {
      wrap.querySelectorAll('[data-create-mode]').forEach((btn) => {
        btn.onclick = () => {
          syncDraftFromDom(wrap);
          createDraft.mode = btn.dataset.createMode;
          wrap.querySelector('#modal-content').innerHTML = renderBody();
          bindModeSwitch();
        };
      });
    };
    bindModeSwitch();
  }

  /* Search / Command Palette (Cmd+K) */
  function openSearchPalette() {
    const items = [
      ...state.dots.map((d) => ({ label: `助手 · ${d.name}`, sub: `${d.roleLabel} (${d.modelLabel})`, path: `/chat/${d.id}` })),
      ...state.groups.map((g) => ({ label: `群聊 · ${g.name}`, sub: `${g.messages.length} 条消息`, path: `/group/${g.id}` })),
      { label: '我的工作 (Goals & 例行任务)', sub: '持续推进目标', path: '/work' },
      { label: `需要你处理 (${pendingApprovalCount()})`, sub: '报告归档与发布门禁审批', path: '/attention' },
      { label: '工作区记忆库 (Workspace Memory v2)', sub: 'CAS 版本与溯源回溯', path: '/memory' },
      { label: '研发工具配置', sub: 'CI 摘要、评审提醒与发布门禁', path: '/capabilities/tools' },
      { label: '能力库：Skills / MCP / Plugins', sub: '能力 Manifest 解析', path: '/capabilities/mcp' },
      { label: '演示用量', sub: '本地回复统计', path: '/usage' },
      { label: '系统与外观设置', sub: '主题、称呼和演示边界', path: '/settings' },
    ];

    const wrap = openModal(
      '搜索 助手、群聊、记忆或页面 (⌘K)',
      `<input class="input" id="cmd-q" placeholder="输入关键词，如：构建哨兵、发布评审、记忆、审批..." style="margin-bottom:10px;" />
       <div id="cmd-list" style="max-height:280px;overflow-y:auto;display:flex;flex-direction:column;gap:4px;"></div>`,
      () => true,
      '关闭'
    );
    const qEl = wrap.querySelector('#cmd-q');
    const listEl = wrap.querySelector('#cmd-list');
    const draw = (q) => {
      const f = (q || '').trim().toLowerCase();
      const matched = items.filter((it) => !f || (it.label + ' ' + it.sub).toLowerCase().includes(f));
      listEl.innerHTML = matched
        .map(
          (it) => `
        <button class="rail-row" data-cmd-nav="${V.esc(it.path)}" style="justify-content:space-between;">
          <span style="color:var(--fg-strong);font-weight:500;">${V.esc(it.label)}</span>
          <span class="tiny meta">${V.esc(it.sub)}</span>
        </button>`
        )
        .join('');
      listEl.querySelectorAll('[data-cmd-nav]').forEach((b) => {
        b.onclick = () => {
          wrap.remove();
          navigate(b.dataset.cmdNav);
        };
      });
    };
    draw('');
    qEl.oninput = () => draw(qEl.value);
    qEl.focus();
  }

  function handleSendDotMessage(dotId) {
    const inputEl = document.getElementById('chat-input');
    const text = (inputEl?.value || '').trim();
    if (!text || state.sendingChatId) return;
    const dot = state.dots.find((d) => d.id === dotId) || state.dots[0];
    if (!state.conversations[dot.id]) state.conversations[dot.id] = [];

    state.conversations[dot.id].push({
      id: 'm-' + Date.now(),
      role: 'user',
      content: text,
      time: nowTime(),
    });
    inputEl.value = '';
    state.sendingChatId = dot.id;
    saveState();
    render();

    const reply = demo.reply(state, dot, text);
    state.conversations[dot.id].push({
      id: 'm-' + (Date.now() + 1),
      role: 'assistant',
      content: reply.content,
      model: reply.model,
      memoryBadge: reply.memoryBadge,
      time: nowTime(),
    });
    state.sendingChatId = null;
    saveState();
    render();
  }

  function handleSendGroupMessage(groupId) {
    const inputEl = document.getElementById('group-input');
    const text = (inputEl?.value || '').trim();
    if (!text || state.sendingChatId) return;
    const group = state.groups.find((g) => g.id === groupId) || state.groups[0];
    const dispatch = document.getElementById('group-dispatch-chk')?.checked ?? true;
    state.groupDispatch = dispatch;

    let mentions = [...(state.selectedMentions || [])];
    if (mentions.length === 0 && dispatch) {
      // Match @name in text or default to first member 助手
      state.dots.forEach((d) => {
        const shortName = d.name.split('·')[0].trim();
        if (text.includes('@' + shortName) || text.includes('@' + d.name)) {
          if (group.memberIds.includes(d.id)) mentions.push(d.id);
        }
      });
      if (mentions.length === 0) mentions = [group.memberIds[0]];
    }

    group.messages.push({
      id: 'gm-' + Date.now(),
      authorKind: 'user',
      content: text,
      mentions,
      time: nowTime(),
    });
    state.selectedMentions = [];
    state.mentionPopoverOpen = false;
    inputEl.value = '';

    if (!dispatch || mentions.length === 0 || group.usedBudget >= group.maxBudget) {
      saveState();
      render();
      return;
    }

    state.sendingChatId = group.id;
    saveState();
    render();

    const remaining = group.maxBudget - group.usedBudget;
    for (const targetDotId of mentions.slice(0, Math.min(2, remaining))) {
      const bot = state.dots.find((d) => d.id === targetDotId);
      if (!bot) continue;
      const reply = demo.reply(state, bot, text);
      group.usedBudget = Math.min(group.maxBudget, group.usedBudget + 1);
      group.events.push(`${nowTime()} · 受控 Handoff 已执行：${bot.name} 完成回复（预算 ${group.usedBudget}/${group.maxBudget}）`);
      group.messages.push({
        id: 'gm-' + Date.now() + '-' + targetDotId,
        authorKind: 'bot',
        dotId: bot.id,
        handoffTag: '受控 Handoff 回复',
        content: reply.content,
        model: reply.model,
        time: nowTime(),
      });
    }

    state.sendingChatId = null;
    saveState();
    render();
  }

  function decideApproval(approvalId, decision) {
    const ap = demo.decideApproval(state, approvalId, decision, nowTime());
    if (!ap) return;
    saveState();
    render();
    toast(decision === 'approved' ? `已批准：${ap.title}` : `已拒绝操作：${ap.title}`);
  }

  /* Main Render */
  function render() {
    document.documentElement.setAttribute('data-theme', state.theme === 'dark' ? 'dark' : 'light');
    document.documentElement.setAttribute('data-font', state.fontStyle === 'anthropic' ? 'anthropic' : 'aion');

    const { path, params } = parseRoute();
    const pendingCount = pendingApprovalCount();
    const defaultDot = state.dots.find((d) => d.isDefault) || state.dots[0];
    const otherDots = state.dots.filter((d) => d.id !== defaultDot.id);

    let mainHtml = '';
    if (path.startsWith('/chat/')) {
      const dotId = path.slice('/chat/'.length) || defaultDot.id;
      mainHtml = V.renderDotChat(state, dotId);
    } else if (path.startsWith('/group/')) {
      const gid = path.slice('/group/'.length);
      mainHtml = V.renderGroupChat(state, gid);
    } else if (path === '/bots') {
      mainHtml = V.renderBotsTeam(state, params.get('tab') || 'bots');
    } else if (path === '/work') {
      mainHtml = V.renderWork(state);
    } else if (path === '/attention') {
      mainHtml = V.renderAttentionPage(state);
    } else if (path === '/memory') {
      mainHtml = V.renderMemory(state);
    } else if (path.startsWith('/capabilities')) {
      const sec = path.split('/')[2] || 'tools';
      mainHtml = V.renderCapabilities(state, sec);
    } else if (path === '/usage') {
      mainHtml = V.renderUsage(state);
    } else if (path === '/settings') {
      mainHtml = V.renderSettings(state);
    } else {
      mainHtml = '<div class="page-scroll">' + profile() + '</div>';
    }

    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="shell">
        <aside class="rail ${state.railCollapsed ? 'collapsed' : ''}">
          <a class="rail-brand" href="#/profile" aria-label="Aion 项目介绍">
            ${logo(30)}
            <span class="brand-name">Aion</span>
          </a>

          <div class="rail-search-row">
            <button class="rail-search-btn" id="open-search-btn" title="搜索 (⌘K)">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
              <span class="rail-search-text">搜索</span>
            </button>
            <button class="rail-plus-btn" id="rail-create-btn" title="新建助手 或群聊">+</button>
          </div>

          <div class="rail-scroll">
            <button class="rail-row ${path === '/chat/' + defaultDot.id ? 'active' : ''}" data-nav="/chat/${V.esc(defaultDot.id)}">
              ${V.dotAvatar(defaultDot, 26)}
              <span class="row-text">${V.esc(defaultDot.name)}</span>
            </button>

            <div class="rail-section">
              <div class="rail-section-label">研发助手</div>
              ${otherDots
                .map(
                  (d) => `
                <button class="rail-row ${path === '/chat/' + d.id ? 'active' : ''}" data-nav="/chat/${V.esc(d.id)}">
                  ${V.dotAvatar(d, 26)}
                  <span class="row-text">${V.esc(d.name)}</span>
                </button>`
                )
                .join('')}
            </div>

            <div class="rail-section">
              <div class="rail-section-label">协作会话</div>
              ${state.groups
                .map(
                  (g) => `
                <button class="rail-row ${path === '/group/' + g.id ? 'active' : ''}" data-nav="/group/${V.esc(g.id)}">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  <span class="row-text">${V.esc(g.name)}</span>
                </button>`
                )
                .join('')}
            </div>

            <div class="rail-section">
              <button class="rail-row rail-sub-toggle" data-nav="/bots?tab=bots">
                <span class="row-text" style="font-size:12.5px;color:var(--meta);">${V.icon('chevronRight', 13)} 团队与会话目录 (${state.dots.length + state.groups.length})</span>
              </button>
              <button class="rail-row" id="collapse-rail-btn" title="收起或展开侧栏">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18"/></svg>
                <span class="row-text">${state.railCollapsed ? '展开' : '收起侧栏'}</span>
              </button>
            </div>
          </div>

          <div class="rail-footer">

            <button class="rail-row ${path === '/work' ? 'active' : ''}" data-nav="/work">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg>
              <span class="row-text">我的工作</span>
            </button>

            <button class="rail-row ${path === '/attention' ? 'active' : ''}" data-nav="/attention">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              <span class="row-text">需要你处理</span>
              ${pendingCount > 0 ? `<span class="row-badge">${pendingCount}</span>` : ''}
            </button>

            <button class="rail-row ${path === '/memory' ? 'active' : ''}" data-nav="/memory">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>
              <span class="row-text">工作区记忆</span>
            </button>

            <button class="rail-row ${path.startsWith('/capabilities') || path === '/usage' ? 'active' : ''}" data-nav="/capabilities/tools">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
              <span class="row-text">研发工具与能力</span>
            </button>

            <button class="rail-row ${path === '/settings' ? 'active' : ''}" data-nav="/settings">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
              <span class="row-text">设置</span>
            </button>

            <div class="rail-user">
              <span class="user-avatar">${V.esc((state.ownerProfile.preferredAddress || 'jackp0t')[0].toUpperCase())}</span>
              <div class="rail-user-info" style="min-width:0;">
                <div style="font-size:13px;font-weight:500;color:var(--fg-strong);">${V.esc(state.ownerProfile.preferredAddress || 'jackp0t')}</div>
                <div class="tiny meta">Aion 项目署名</div>
              </div>
            </div>
          </div>
        </aside>

        <main class="main-stage">
          <div class="continuity-bar">
            <div style="display:flex;align-items:center;gap:10px;">
              <span><span class="status-dot"></span>Aion 研发工作台 · 本地演示</span>
              <button class="bar-link" data-nav="/usage">${V.icon('chart', 13)} 用量 (${state.usageStats.totalCalls} 轮)</button>
            </div>
            <div class="continuity-right">
              <a class="bar-link" href="mobile.html">${V.icon('phone', 13)} 移动端体验</a>
              <button class="bar-link" id="toggle-theme-btn">${state.theme === 'dark' ? V.icon('sun', 13) + ' 浅色' : V.icon('moon', 13) + ' 深色'}</button>
              <button class="bar-link" id="reset-demo-btn">${V.icon('refresh', 13)} 重置演示</button>
            </div>
          </div>

          ${mainHtml}
        </main>
      </div>`;

    bindEvents();
  }

  function bindEvents() {
    document.querySelector('[data-aion-welcome]')?.addEventListener('click', openWelcome);
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.onclick = (e) => {
        e.stopPropagation();
        if (el.dataset.selectWs) {
          state.memoryWorkspaceJid = el.dataset.selectWs;
          state.selectedMemoryId = null;
          state.memoryConflictAlert = null;
        }
        if (el.dataset.selectGoal) {
          state.selectedGoalId = el.dataset.selectGoal;
        }
        saveState();
        navigate(el.dataset.nav);
      };
    });

    document.getElementById('collapse-rail-btn')?.addEventListener('click', () => {
      state.railCollapsed = !state.railCollapsed;
      saveState();
      render();
    });

    document.getElementById('toggle-theme-btn')?.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      render();
    });

    document.getElementById('reset-demo-btn')?.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      state = window.createInitialAionState();
      render();
      toast('已恢复 Aion 的初始演示数据');
    });

    document.getElementById('open-search-btn')?.addEventListener('click', openSearchPalette);
    document.getElementById('rail-create-btn')?.addEventListener('click', openUnifiedCreateModal);
    document.getElementById('open-create-modal')?.addEventListener('click', openUnifiedCreateModal);

    // Context Sheet open/close/tabs
    document.querySelectorAll('[data-open-sheet]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const mode = btn.dataset.openSheet;
        state.sheet = {
          open: true,
          mode,
          targetId: btn.dataset.approvalId || btn.dataset.dotId || btn.dataset.groupId || 'coordinator',
          subTab: 'capabilities',
        };
        saveState();
        render();
      };
    });

    document.querySelectorAll('[data-assistant-detail]').forEach((row) => {
      row.onclick = () => {
        state.sheet = { open: true, mode: 'dot-detail', targetId: row.dataset.assistantDetail, subTab: 'capabilities' };
        saveState();
        render();
      };
    });

    document.querySelectorAll('[data-close-sheet]').forEach((btn) => {
      btn.onclick = () => {
        state.sheet.open = false;
        saveState();
        render();
      };
    });

    document.querySelectorAll('[data-sheet-tab]').forEach((btn) => {
      btn.onclick = () => {
        state.sheet.subTab = btn.dataset.sheetTab;
        saveState();
        render();
      };
    });

    // Save 助手 settings (proving default 助手 rename works cleanly!)
    document.querySelectorAll('[data-save-dot]').forEach((btn) => {
      btn.onclick = () => {
        const dot = state.dots.find((d) => d.id === btn.dataset.saveDot);
        const newName = document.getElementById('rename-dot-input')?.value?.trim();
        const newModel = document.getElementById('model-dot-select')?.value;
        if (dot && newName) {
          dot.name = newName;
          if (newModel) {
            dot.modelId = newModel;
            dot.modelLabel = newModel === 'demo-brief' ? '简短回执' : '场景演示';
          }
          saveState();
          render();
          toast(`已更新助手「${dot.name}」配置`);
        }
      };
    });

    // Quick prompt fill & Send 1-on-1 Chat
    document.querySelectorAll('[data-fill-prompt]').forEach((btn) => {
      btn.onclick = () => {
        const el = document.getElementById('chat-input');
        if (el) {
          el.value = btn.dataset.fillPrompt;
          el.focus();
        }
      };
    });

    const sendChatBtn = document.getElementById('send-chat-btn');
    if (sendChatBtn) {
      sendChatBtn.onclick = () => handleSendDotMessage(sendChatBtn.dataset.dotId);
    }
    document.getElementById('chat-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        if (sendChatBtn) handleSendDotMessage(sendChatBtn.dataset.dotId);
      }
    });

    // Group Chat Mention Picker & Send
    document.getElementById('toggle-mention-btn')?.addEventListener('click', () => {
      state.mentionPopoverOpen = !state.mentionPopoverOpen;
      render();
    });
    document.querySelectorAll('[data-pick-mention]').forEach((btn) => {
      btn.onclick = () => {
        const id = btn.dataset.pickMention;
        const dot = state.dots.find((d) => d.id === id);
        if (!state.selectedMentions) state.selectedMentions = [];
        if (!state.selectedMentions.includes(id)) state.selectedMentions.push(id);
        state.mentionPopoverOpen = false;
        const gIn = document.getElementById('group-input');
        const currentVal = gIn ? gIn.value : '';
        render();
        const gInAfter = document.getElementById('group-input');
        if (gInAfter && dot) {
          gInAfter.value = (currentVal ? currentVal + ' ' : '') + '@' + dot.name.split('·')[0].trim() + ' ';
          gInAfter.focus();
        }
      };
    });
    const sendGroupBtn = document.getElementById('send-group-btn');
    if (sendGroupBtn) {
      sendGroupBtn.onclick = () => handleSendGroupMessage(sendGroupBtn.dataset.groupId);
    }
    document.getElementById('group-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        if (sendGroupBtn) handleSendGroupMessage(sendGroupBtn.dataset.groupId);
      }
    });

    // Approvals
    document.querySelectorAll('[data-decide-approval]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        decideApproval(btn.dataset.decideApproval, btn.dataset.decision);
      };
    });

    // Work / Goals / Routines
    document.querySelectorAll('[data-work-tab]').forEach((btn) => {
      btn.onclick = () => {
        state.workTab = btn.dataset.workTab;
        saveState();
        render();
      };
    });
    document.querySelectorAll('[data-select-goal]').forEach((card) => {
      card.onclick = () => {
        state.selectedGoalId = card.dataset.selectGoal;
        saveState();
        render();
      };
    });
    document.querySelectorAll('[data-advance-goal]').forEach((btn) => {
      btn.onclick = () => {
        const g = state.goals.find((x) => x.id === btn.dataset.advanceGoal);
        if (g && g.usedRuns < g.maxRuns) {
          g.usedRuns += 1;
          g.runs.unshift({
            status: `已执行第 ${g.usedRuns} 步受控调度`,
            time: nowTime(),
            summary: '已记录本轮目标快照、验收项与授权范围。',
          });
          saveState();
          render();
          toast('已推进目标下一步并记录 TaskRun 回执');
        } else {
          toast('已达该目标运行预算上限');
        }
      };
    });
    document.querySelectorAll('[data-complete-goal]').forEach((btn) => {
      btn.onclick = () => {
        const g = state.goals.find((x) => x.id === btn.dataset.completeGoal);
        if (g) {
          g.state = 'completed';
          g.statusLabel = '已完成 · 用户确认通过';
          g.criteria.forEach((c) => { c.done = true; });
          saveState();
          render();
          toast(`目标「${g.title}」已核对完成`);
        }
      };
    });
    document.querySelectorAll('[data-promote-goal-mem]').forEach((btn) => {
      btn.onclick = () => {
        const g = state.goals.find((x) => x.id === btn.dataset.promoteGoalMem);
        if (!g) return;
        const dot = state.dots.find((d) => d.id === g.dotId) || state.dots[0];
        const ws = state.memories[dot.workspaceJid];
        ws.storeRevision += 1;
        ws.items.unshift({
          id: 'wmi-' + Date.now(),
          kind: 'lesson',
          title: `已完成目标沉淀：${g.title}`,
          content: `来自已完成 Goal（预算 ${g.usedRuns}/${g.maxRuns}）：${g.criteria.map((c) => c.text).join('；')}。`,
          canonicalKey: 'goal.promoted.' + Date.now(),
          status: 'active',
          confidence: 0.98,
          revision: 1,
          updatedAt: nowTime(),
          provenance: { sourceType: 'goal_promotion', sourceId: g.id, sessionId: 'durable-goal-session', observedAt: nowTime() },
          versions: [{ revision: 1, changeType: 'create', content: `由已完成目标「${g.title}」显式提炼写入`, createdAt: nowTime() }],
        });
        saveState();
        toast('已将已完成目标结论提炼写入对应工作区记忆库');
        state.memoryWorkspaceJid = dot.workspaceJid;
        navigate('/memory');
      };
    });
    document.getElementById('new-goal-btn')?.addEventListener('click', () => {
      openModal(
        '新建受控持续目标 (Personal Goal)',
        `<div style="display:flex;flex-direction:column;gap:12px;">
          <div>
            <label class="small muted" style="display:block;margin-bottom:4px;">目标描述 (Objective)</label>
            <input class="input" id="ng-title" placeholder="例如：整理本周各渠道客户反馈并输出改进路线图..." />
          </div>
          <div>
            <label class="small muted" style="display:block;margin-bottom:4px;">委派给哪个助手</label>
            <select class="select" id="ng-dot">
              ${state.dots.map((d) => `<option value="${V.esc(d.id)}">${V.esc(d.name)} (${V.esc(d.modelLabel)})</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="small muted" style="display:block;margin-bottom:4px;">完成验证条件（每行一条）</label>
            <textarea class="textarea" id="ng-crit" rows="3" placeholder="核对飞书与 Telegram 反馈记录\n生成经批准的改进方案文档"></textarea>
          </div>
        </div>`,
        (w) => {
          const title = w.querySelector('#ng-title')?.value?.trim();
          const dotId = w.querySelector('#ng-dot')?.value || 'coordinator';
          const crits = (w.querySelector('#ng-crit')?.value || '输出经审核的结构化报告')
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean);
          if (!title) { toast('请填写目标描述'); return false; }
          const gid = 'goal-' + Date.now();
          state.goals.unshift({
            id: gid,
            dotId,
            title,
            state: 'running',
            statusLabel: '进行中 · 已绑定 Durable Session',
            usedRuns: 1,
            maxRuns: 5,
            criteria: crits.map((t) => ({ text: t, done: false })),
            nextAction: '由 Scheduler 按冻结上下文调度首轮执行',
            runs: [{ status: '初始 TaskRun 已创建', time: nowTime(), summary: '已建立不可变 Goal Session 绑定与运行预算账本。' }],
          });
          state.selectedGoalId = gid;
          saveState();
          render();
          toast('已创建新目标并纳入 Durable Scheduler');
          return true;
        },
        '创建目标'
      );
    });

    document.querySelectorAll('[data-run-routine]').forEach((btn) => {
      btn.onclick = () => {
        const rt = state.routines.find((r) => r.id === btn.dataset.runRoutine);
        if (rt) {
          rt.lastRun = `刚刚 (${nowTime()}) · 投递成功`;
          saveState();
          render();
          toast(`已立即触发例行任务：${rt.title}`);
        }
      };
    });
    document.querySelectorAll('[data-toggle-routine]').forEach((btn) => {
      btn.onclick = () => {
        const rt = state.routines.find((r) => r.id === btn.dataset.toggleRoutine);
        if (rt) {
          rt.status = rt.status === 'active' ? 'paused' : 'active';
          saveState();
          render();
        }
      };
    });

    // Workspace Memory v2 Events
    document.getElementById('mem-ws-select')?.addEventListener('change', (e) => {
      state.memoryWorkspaceJid = e.target.value;
      state.selectedMemoryId = null;
      state.memoryConflictAlert = null;
      saveState();
      render();
    });
    document.getElementById('mem-search-input')?.addEventListener('input', (e) => {
      state.memorySearch = e.target.value;
      render();
      const el = document.getElementById('mem-search-input');
      if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
    });
    document.querySelectorAll('[data-mem-kind]').forEach((btn) => {
      btn.onclick = () => {
        state.memoryKindFilter = btn.dataset.memKind;
        state.selectedMemoryId = null;
        saveState();
        render();
      };
    });
    document.querySelectorAll('[data-select-mem]').forEach((card) => {
      card.onclick = () => {
        state.selectedMemoryId = card.dataset.selectMem;
        state.memoryConflictAlert = null;
        saveState();
        render();
      };
    });
    document.querySelectorAll('[data-save-mem]').forEach((btn) => {
      btn.onclick = () => {
        const ws = state.memories[state.memoryWorkspaceJid || state.ownerProfile.workspaceJid];
        const item = ws?.items.find((i) => i.id === btn.dataset.saveMem);
        if (!item) return;
        const expected = Number(btn.dataset.expectedRev);
        if (state.memoryConflictAlert?.itemId === item.id || expected !== item.revision) {
          toast('检测到 409 revision_conflict，请先点击「加载最新版本」再提交');
          return;
        }
        const newTitle = document.getElementById('edit-mem-title')?.value?.trim() || item.title;
        const newContent = document.getElementById('edit-mem-content')?.value?.trim() || item.content;
        item.title = newTitle;
        item.content = newContent;
        item.revision += 1;
        item.updatedAt = nowTime();
        ws.storeRevision += 1;
        item.versions = item.versions || [];
        item.versions.unshift({
          revision: item.revision,
          changeType: 'update',
          content: newContent,
          createdAt: nowTime(),
        });
        saveState();
        render();
        toast(`CAS 校验通过：已更新至 item r${item.revision} (storeRevision #${ws.storeRevision})`);
      };
    });
    document.querySelectorAll('[data-sim-conflict]').forEach((btn) => {
      btn.onclick = () => {
        const ws = state.memories[state.memoryWorkspaceJid || state.ownerProfile.workspaceJid];
        const item = ws?.items.find((i) => i.id === btn.dataset.simConflict);
        if (!item) return;
        const draftTitle = document.getElementById('edit-mem-title')?.value || item.title;
        const draftContent = (document.getElementById('edit-mem-content')?.value || item.content) + '（本地未保存草稿备注）';
        const oldRev = item.revision;
        // Simulate concurrent Agent Runtime write advancing server revision
        item.revision += 1;
        ws.storeRevision += 1;
        item.content = item.content + ' [Agent Runtime 刚刚并发补充了最新会话观察记录]';
        item.versions = item.versions || [];
        item.versions.unshift({
          revision: item.revision,
          changeType: 'agent_concurrent_update',
          content: item.content,
          createdAt: nowTime(),
        });
        state.memoryConflictAlert = {
          itemId: item.id,
          expectedRev: oldRev,
          draftTitle,
          draftContent,
        };
        saveState();
        render();
        toast('已触发 409 revision_conflict：本地草稿已受保护保留！');
      };
    });
    document.getElementById('resolve-mem-load-latest')?.addEventListener('click', () => {
      state.memoryConflictAlert = null;
      saveState();
      render();
      toast('已加载最新版本');
    });
    document.querySelectorAll('[data-forget-mem]').forEach((btn) => {
      btn.onclick = () => {
        const ws = state.memories[state.memoryWorkspaceJid || state.ownerProfile.workspaceJid];
        const item = ws?.items.find((i) => i.id === btn.dataset.forgetMem);
        if (!item) return;
        item.status = 'deleted';
        item.revision += 1;
        ws.storeRevision += 1;
        state.selectedMemoryId = null;
        saveState();
        render();
        toast('已写入 Tombstone 忘记该记忆（活跃检索不再返回，原会话历史与审计保留）');
      };
    });
    document.getElementById('new-memory-btn')?.addEventListener('click', () => {
      const wsJid = state.memoryWorkspaceJid || state.ownerProfile.workspaceJid;
      openModal(
        `在工作区 ${wsJid} 新建记忆条目`,
        `<div style="display:flex;flex-direction:column;gap:12px;">
          <div>
            <label class="small muted" style="display:block;margin-bottom:4px;">知识类型 (Kind)</label>
            <select class="select" id="nm-kind">
              <option value="fact">事实 (fact)</option>
              <option value="decision">决策 (decision)</option>
              <option value="lesson">经验 (lesson)</option>
              <option value="open_loop">待跟进 (open_loop)</option>
            </select>
          </div>
          <div>
            <label class="small muted" style="display:block;margin-bottom:4px;">标题</label>
            <input class="input" id="nm-title" placeholder="简明总结结论..." />
          </div>
          <div>
            <label class="small muted" style="display:block;margin-bottom:4px;">提炼内容</label>
            <textarea class="textarea" id="nm-content" rows="3" placeholder="保存跨 Session 可复用的结论与必要上下文..."></textarea>
          </div>
        </div>`,
        (w) => {
          const kind = w.querySelector('#nm-kind')?.value || 'fact';
          const title = w.querySelector('#nm-title')?.value?.trim();
          const content = w.querySelector('#nm-content')?.value?.trim();
          if (!title || !content) { toast('请填写标题和内容'); return false; }
          const ws = state.memories[wsJid];
          ws.storeRevision += 1;
          const id = 'wmi-' + Date.now();
          ws.items.unshift({
            id,
            workspaceJid: wsJid,
            kind,
            title,
            content,
            canonicalKey: 'user.manual.' + Date.now(),
            status: 'active',
            confidence: 1,
            revision: 1,
            updatedAt: nowTime(),
            provenance: { sourceType: 'web_user', sourceId: 'manual_create', sessionId: 'web_ui', observedAt: nowTime() },
            versions: [{ revision: 1, changeType: 'create', content, createdAt: nowTime() }],
          });
          state.selectedMemoryId = id;
          saveState();
          render();
          toast(`已写入工作区记忆 (storeRevision #${ws.storeRevision})`);
          return true;
        },
        '写入记忆'
      );
    });

    // Engineering tools and capabilities

    document.querySelectorAll('[data-toggle-control]').forEach((button) => {
      button.onclick = () => {
        const tool = state.engineeringTools.controls.find((item) => item.id === button.dataset.toggleControl);
        if (!tool) return;
        if (tool.risk === 'high') {
          let approval = state.approvals.find((item) => item.controlId === tool.id && item.status === 'pending');
          if (!approval) {
            const reviewer = state.dots.find((item) => item.id === 'reviewer') || state.dots[0];
            const requestedState = tool.on ? tool.offLabel : tool.activeLabel;
            approval = {
              id: 'ap-control-' + Date.now(),
              dotId: reviewer.id,
              controlId: tool.id,
              requestedOn: !tool.on,
              categoryLabel: '发布门禁变更',
              title: '请求变更：' + tool.name,
              subtitle: tool.scope + ' · ' + tool.provider,
              description: '确认后将更新当前浏览器的样例配置。',
              boundaryNote: '授权仅适用于本次参数与目标环境。',
              previewContent: 'target: ' + tool.id + '\ncurrent: ' + tool.stateText + '\nrequested: ' + requestedState,
              approveLabel: '批准门禁变更',
              expiresAt: '参数变更前',
              status: 'pending',
            };
            reviewer.status = 'attention';
            state.approvals.unshift(approval);
          }
          state.sheet = { open: true, mode: 'approval', targetId: approval.id };
          saveState();
          navigate('/attention');
          return;
        }
        tool.on = !tool.on;
        tool.stateText = tool.on ? tool.activeLabel : tool.offLabel;
        state.engineeringTools.commands.unshift({
          tool: 'set_control',
          target: tool.name,
          detail: tool.stateText,
          status: 'succeeded',
          time: nowTime(),
        });
        saveState();
        render();
        toast(tool.name + ' · ' + tool.stateText);
      };
    });

    document.querySelectorAll('[data-run-tool-preset]').forEach((button) => {
      button.onclick = () => {
        const enabled = button.dataset.runToolPreset === 'review';
        const title = enabled ? '准备发布评审' : '暂停日常提醒';
        state.engineeringTools.controls.filter((tool) => tool.risk === 'normal').forEach((tool) => {
          tool.on = enabled;
          tool.stateText = enabled ? tool.activeLabel : tool.offLabel;
        });
        state.engineeringTools.commands.unshift({
          tool: 'apply_preset', target: title, detail: '更新 CI 摘要与评审提醒', status: 'succeeded', time: nowTime(),
        });
        saveState();
        render();
        toast('已应用预设：' + title);
      };
    });

    document.querySelectorAll('[data-toggle-skill]').forEach((btn) => {
      btn.onclick = () => {
        const sk = state.capabilities.skills.find((s) => s.id === btn.dataset.toggleSkill);
        if (sk) {
          sk.enabled = !sk.enabled;
          saveState();
          render();
        }
      };
    });

    // Settings
    document.querySelectorAll('[data-settings-sec]').forEach((btn) => {
      btn.onclick = () => {
        state.settingsSection = btn.dataset.settingsSec;
        saveState();
        render();
      };
    });
    document.querySelectorAll('[data-followup-mode]').forEach((btn) => {
      btn.onclick = () => {
        state.followUpMode = btn.dataset.followupMode;
        saveState();
        render();
      };
    });
    document.querySelectorAll('[data-set-theme]').forEach((btn) => {
      btn.onclick = () => {
        state.theme = btn.dataset.setTheme;
        saveState();
        render();
      };
    });
    document.querySelectorAll('[data-set-font]').forEach((btn) => {
      btn.onclick = () => {
        state.fontStyle = btn.dataset.setFont;
        saveState();
        render();
      };
    });
    document.getElementById('save-owner-btn')?.addEventListener('click', () => {
      const val = document.getElementById('owner-address-input')?.value?.trim();
      if (val) {
        state.ownerProfile.preferredAddress = val;
        saveState();
        render();
        toast(`称呼已更新为「${val}」`);
      }
    });


    document.querySelectorAll('[data-toast]').forEach((btn) => {
      btn.onclick = () => toast(btn.dataset.toast);
    });
  }

  window.addEventListener('hashchange', render);
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearchPalette();
    }
  });

  render();
})();
