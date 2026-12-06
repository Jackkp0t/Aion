'use strict';

window.AionViews = (function () {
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

  const ICONS = {
    chevronRight: '<path d="m9 6 6 6-6 6"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    arrowUp: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    drawer: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M15 4v16"/>',
    sparkle: '<path d="M12 3.5 14.2 9.8 20.5 12l-6.3 2.2L12 20.5 9.8 14.2 3.5 12l6.3-2.2L12 3.5Z"/>',
    thought: '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M7.5 14.5C5.9 13.3 5 11.5 5 9.5A7 7 0 0 1 19 9.5c0 2-.9 3.8-2.5 5-.6.5-1 1.2-1 2H8.5c0-.8-.4-1.5-1-2Z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>',
    alert: '<path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="m5.7 5.7 12.6 12.6"/>',
    home: '<path d="m3 10.5 9-7.5 9 7.5"/><path d="M5 9.5V19a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 19V9.5"/><path d="M9.5 20.5v-6h5v6"/>',
    skills: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><path d="M17 13.5v7M13.5 17h7"/>',
    mcp: '<path d="M9 7V3"/><path d="M15 7V3"/><path d="M6 7h12v4a6 6 0 0 1-12 0V7Z"/><path d="M12 17v4"/>',
    plugin: '<path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z"/><path d="m4 7 8 4.5L20 7"/><path d="M12 11.5V21.5"/>',
    play: '<polygon points="7 5 19 12 7 19 7 5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2 12h2.2M19.8 12H22M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56"/>',
    moon: '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/>',
    building: '<rect x="4" y="3" width="10" height="18" rx="1.5"/><path d="M14 9h5a1 1 0 0 1 1 1v11H14"/><path d="M7.5 7h3M7.5 11h3M7.5 15h3M16.5 13h1.5M16.5 16.5h1.5"/>',
    user: '<circle cx="12" cy="8" r="3.8"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    launch: '<path d="M7 17 17 7"/><path d="M9 7h8v8"/><rect x="3.5" y="3.5" width="17" height="17" rx="3.5" stroke-opacity="0.35"/>',
    bolt: '<path d="M13 2 4.5 13.5H12L11 22l8.5-11.5H12L13 2Z"/>',
    search: '<circle cx="11" cy="11" r="6.8"/><path d="m20 20-3.8-3.8"/>',
    shield: '<path d="M12 2.8 19.5 6v5.6c0 5-3.2 8.4-7.5 9.9-4.3-1.5-7.5-4.9-7.5-9.9V6L12 2.8Z"/><path d="m9 12 2 2 4-4"/>',
    chart: '<path d="M4 20h16"/><rect x="6" y="11" width="2.8" height="6" rx="0.8"/><rect x="10.6" y="7" width="2.8" height="10" rx="0.8"/><rect x="15.2" y="9.5" width="2.8" height="7.5" rx="0.8"/>',
    phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.4"/><path d="M11 18.2h2"/>',
    dot: '<circle cx="12" cy="12" r="5" fill="currentColor" stroke="none"/>',
  };

  function icon(name, size = 14) {
    return `<svg class="svg-ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function dotAvatar(dot, size = 28) {
    const shapePath = SHAPES[dot?.shape] || SHAPES.blob;
    const color = dot?.color || '#0f766e';
    const status = dot?.status || 'idle';
    const pip =
      status === 'attention'
        ? '<span class="dot-status-pip attention" title="等待你的批准">!</span>'
        : status === 'working'
          ? `<span class="dot-status-pip working" title="正在执行">${icon('dot', 8)}</span>`
          : '';
    return `
      <span class="dot-avatar-wrap" style="width:${size}px;height:${size}px;">
        <svg width="${size}" height="${size}" viewBox="0 0 64 64" fill="none">
          <path d="${shapePath}" fill="${esc(color)}" fill-opacity="0.20" stroke="${esc(color)}" stroke-opacity="0.38" stroke-width="2"/>
          <path d="M22 34h6l5-9 4 12 5-7" stroke="var(--fg-strong)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        ${pip}
      </span>`;
  }

  function inlineFmt(text) {
    let s = esc(text);
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    return s;
  }

  function renderMd(raw) {
    const text = String(raw ?? '').trim();
    if (!text) return '';
    const lines = text.split('\n');
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Code block
      if (line.trim().startsWith('```')) {
        const buf = [];
        i += 1;
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          buf.push(esc(lines[i]));
          i += 1;
        }
        i += 1;
        out.push(`<pre>${buf.join('\n')}</pre>`);
        continue;
      }

      // Markdown table
      if (line.includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1])) {
        const parseRow = (r) =>
          r
            .trim()
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map((c) => inlineFmt(c.trim()));
        const headers = parseRow(line);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].includes('|') && lines[i].trim() !== '') {
          rows.push(parseRow(lines[i]));
          i += 1;
        }
        out.push(
          `<table class="md-table"><thead><tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows
            .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`)
            .join('')}</tbody></table>`
        );
        continue;
      }

      // Headings
      const hm = line.match(/^(#{1,4})\s+(.+)$/);
      if (hm) {
        const tag = hm[1].length <= 2 ? 'h3' : 'h4';
        out.push(`<${tag}>${inlineFmt(hm[2])}</${tag}>`);
        i += 1;
        continue;
      }

      // Unordered list
      if (/^\s*[-*]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          items.push(`<li>${inlineFmt(lines[i].replace(/^\s*[-*]\s+/, ''))}</li>`);
          i += 1;
        }
        out.push(`<ul>${items.join('')}</ul>`);
        continue;
      }

      // Ordered list
      if (/^\s*\d+[.)]\s+/.test(line)) {
        const items = [];
        while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) {
          items.push(`<li>${inlineFmt(lines[i].replace(/^\s*\d+[.)]\s+/, ''))}</li>`);
          i += 1;
        }
        out.push(`<ol>${items.join('')}</ol>`);
        continue;
      }

      if (!line.trim()) {
        i += 1;
        continue;
      }

      // Paragraph
      const pBuf = [];
      while (
        i < lines.length &&
        lines[i].trim() !== '' &&
        !lines[i].trim().startsWith('```') &&
        !/^(#{1,4})\s+/.test(lines[i]) &&
        !/^\s*[-*]\s+/.test(lines[i]) &&
        !/^\s*\d+[.)]\s+/.test(lines[i]) &&
        !(lines[i].includes('|') && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1]))
      ) {
        pBuf.push(inlineFmt(lines[i]));
        i += 1;
      }
      out.push(`<p>${pBuf.join('<br/>')}</p>`);
    }
    return out.join('');
  }

  function kindLabel(kind) {
    const map = { fact: '事实', decision: '决策', lesson: '经验', open_loop: '待跟进' };
    return map[kind] || kind;
  }

  function kindChipClass(kind) {
    const map = { fact: 'accent', decision: 'success', lesson: '', open_loop: 'warning' };
    return map[kind] || '';
  }

  /* 1. 1-on-1 助手 Conversation Canvas */
  function renderDotChat(state, dotId) {
    const dot = state.dots.find((d) => d.id === dotId) || state.dots[0];
    const msgs = state.conversations[dot.id] || [];
    const wsMem = state.memories[dot.workspaceJid] || { storeRevision: 0, items: [] };
    const activeMemCount = wsMem.items.filter((m) => m.status === 'active').length;
    const pendingForDot = state.approvals.filter((a) => a.dotId === dot.id && a.status === 'pending');

    return `
      <header class="conv-header">
        <div class="conv-header-left">
          ${dotAvatar(dot, 32)}
          <div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="conv-title">${esc(dot.name)}</span>
              <span class="chip">${esc(dot.roleLabel)}</span>
              <span class="chip accent">${esc(dot.modelLabel)}</span>
            </div>
            <div class="conv-sub">
              <span>工作区记忆 r${wsMem.storeRevision}（${activeMemCount} 条活跃）</span>
              <span>·</span>
              <span>${dot.executionMode === 'host' ? 'Host 受控运行时' : 'Docker 容器隔离'}</span>
              <button class="bar-link" data-open-sheet="dot-detail" data-dot-id="${esc(dot.id)}" style="padding:1px 6px;">${icon('chevronRight', 13)} 对话与能力详情</button>
            </div>
          </div>
        </div>
        <div class="conv-header-actions">
          ${
            pendingForDot.length > 0
              ? `<button class="btn sm" data-open-sheet="approval" data-approval-id="${esc(pendingForDot[0].id)}" style="border-color:var(--warning);color:var(--warning);">
                  ${icon('dot', 9)} ${pendingForDot.length} 项待你批准
                </button>`
              : ''
          }
          <button class="btn sm ghost" data-nav="/memory" data-select-ws="${esc(dot.workspaceJid)}">记忆库 (${activeMemCount})</button>
          <button class="btn sm ghost" data-open-sheet="dot-detail" data-dot-id="${esc(dot.id)}" title="展开右侧上下文面板">
            面板 ${icon('drawer', 14)}
          </button>
        </div>
      </header>

      <div class="stage-body">
        <div class="canvas-col">
          <div class="timeline" id="chat-timeline">
            <div class="timeline-inner">
              ${
                msgs.length === 0
                  ? `
                <div style="padding:64px 0 24px;display:flex;flex-direction:column;gap:12px;">
                  <div style="display:flex;align-items:center;gap:14px;">
                    ${dotAvatar(dot, 44)}
                    <div>
                      <div style="font-size:22px;font-weight:600;color:var(--fg-strong);">今天需要我帮你处理什么？</div>
                      <div class="muted">我是 ${esc(dot.name)}。从下方交代一项工作，我会结合工作区记忆持续跟进。</div>
                    </div>
                  </div>
                </div>`
                  : msgs
                      .map((m) => {
                        if (m.role === 'user') {
                          return `
                            <div class="msg-item">
                              <div class="msg-head">
                                <span class="msg-author user">你 (${esc(state.ownerProfile.preferredAddress || 'jackp0t')})</span>
                                <span class="msg-time">${esc(m.time)}</span>
                              </div>
                              <div class="msg-body">${renderMd(m.content)}</div>
                            </div>`;
                        }
                        return `
                          <div class="msg-item">
                            <div class="msg-head">
                              <span class="msg-author">
                                ${dotAvatar(dot, 26)}
                                <span>${esc(dot.name)}</span>
                              </span>
                              <span class="msg-time">${esc(m.time)}</span>
                            </div>
                            ${
                              m.toolTraces && m.toolTraces.length
                                ? `
                              <details class="trace-fold">
                                <summary>${icon('chevronRight', 13)} 工具与运行时轨迹 · ${m.toolTraces.length} 步</summary>
                                <div class="trace-box">
                                  ${m.toolTraces
                                    .map(
                                      (t) =>
                                        `<div style="margin-bottom:4px;"><code style="font-family:var(--font-mono);font-size:11.5px;">${esc(t.tool)}</code> — ${esc(t.summary)}</div>`
                                    )
                                    .join('')}
                                </div>
                              </details>`
                                : ''
                            }
                            ${
                              m.reasoning
                                ? `
                              <details class="trace-fold">
                                <summary>${icon('thought', 14)} 样例说明 (${esc(m.model || dot.modelLabel)})</summary>
                                <div class="trace-box">${esc(m.reasoning)}</div>
                              </details>`
                                : ''
                            }
                            <div class="msg-body bot-indent">${renderMd(m.content)}</div>
                            ${
                              m.approvalId
                                ? (() => {
                                    const ap = state.approvals.find((a) => a.id === m.approvalId);
                                    if (!ap) return '';
                                    return `
                                      <div class="inline-status-strip">
                                        <div style="display:flex;align-items:center;gap:10px;">
                                          ${dotAvatar(dot, 24)}
                                          <div>
                                            <div style="font-size:13.5px;font-weight:500;color:var(--fg-strong);">
                                              ${esc(ap.title)} · ${ap.status === 'pending' ? '等待批准' : ap.status === 'approved' ? '已批准执行' : '已拒绝'}
                                            </div>
                                            <div class="tiny meta">${esc(ap.subtitle)}</div>
                                          </div>
                                        </div>
                                        <button class="btn sm ${ap.status === 'pending' ? 'primary' : ''}" data-open-sheet="approval" data-approval-id="${esc(ap.id)}">
                                          ${ap.status === 'pending' ? '核对并审批' : '查看回执'}
                                        </button>
                                      </div>`;
                                  })()
                                : ''
                            }
                            <div class="msg-foot">
                              <span class="chip">${esc(m.model || dot.modelLabel)}</span>
                              ${m.memoryBadge ? `<span class="chip accent">${esc(m.memoryBadge)}</span>` : ''}
                              ${m.tokens ? `<span>${esc(m.tokens)}</span>` : ''}
                            </div>
                          </div>`;
                      })
                      .join('')
              }
              ${
                state.sendingChatId === dot.id
                  ? `<div class="msg-item"><div class="msg-author">${dotAvatar(dot, 24)} <span>${esc(dot.name)} · 正在生成演示回复…</span></div></div>`
                  : ''
              }
            </div>
          </div>

          <div class="composer-dock">
            <div class="composer-card">
              <textarea class="composer-input" id="chat-input" rows="2" placeholder="向 ${esc(dot.name)} 交代任务或直接对话（本地演示）..."></textarea>
              <div class="composer-toolbar">
                <div class="composer-left-tools">
                  ${(dot.quickPrompts || [])
                    .map(
                      (qp) =>
                        `<button class="bar-link" data-fill-prompt="${esc(qp)}" style="background:var(--surface-2);padding:3px 9px;border-radius:999px;">${icon('sparkle', 12)} ${esc(qp.slice(0, 20))}…</button>`
                    )
                    .join('')}
                </div>
                <button class="composer-send" id="send-chat-btn" data-dot-id="${esc(dot.id)}" title="发送消息 (Enter)">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        ${state.sheet.open ? renderContextSheet(state) : ''}
      </div>`;
  }

  /* 2. Native Multi-助手 Group Chat View */
  function renderGroupChat(state, groupId) {
    const group = state.groups.find((g) => g.id === groupId) || state.groups[0];
    const memberDots = group.memberIds.map((id) => state.dots.find((d) => d.id === id)).filter(Boolean);
    const pendingAp = state.approvals.find((a) => a.groupId === group.id && a.status === 'pending') ||
      state.approvals.find((a) => a.groupId === group.id);

    return `
      <header class="conv-header">
        <div class="conv-header-left">
          <button class="btn sm ghost" data-nav="/bots?tab=groups" title="返回群聊列表">${icon('arrowLeft', 15)}</button>
          <div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="conv-title">${esc(group.name)}</span>
              <span class="chip accent">受控 Handoff · 预算 ${group.usedBudget}/${group.maxBudget}</span>
            </div>
            <div class="conv-sub">
              <span>${memberDots.map((d) => esc(d.name)).join(' · ')}</span>
            </div>
          </div>
        </div>
        <div class="conv-header-actions">
          <span class="small meta" style="margin-right:6px;">本地演示记录</span>
          ${
            pendingAp
              ? `<button class="btn sm ${pendingAp.status === 'pending' ? 'primary' : ''}" data-open-sheet="approval" data-approval-id="${esc(pendingAp.id)}">
                  ${pendingAp.status === 'pending' ? `${icon('dot', 9)} 待审批成果` : '查看已审成果'}
                </button>`
              : ''
          }
          <button class="btn sm ghost" data-open-sheet="group-work" data-group-id="${esc(group.id)}">团队与授权 ${icon('drawer', 14)}</button>
        </div>
      </header>

      <div class="stage-body">
        <div class="canvas-col">
          <div class="timeline" id="chat-timeline">
            <div class="timeline-inner">
              <details class="team-fold">
                <summary>${icon('chevronRight', 13)} 团队动态 · ${group.events.length} 条受控调度记录（展开核验）</summary>
                <div class="trace-box" style="margin-top:8px;">
                  ${group.events.map((ev) => `<div style="margin-bottom:4px;">• ${esc(ev)}</div>`).join('')}
                </div>
              </details>

              ${group.messages
                .map((m) => {
                  if (m.authorKind === 'user') {
                    const mentionNames = (m.mentions || [])
                      .map((id) => state.dots.find((d) => d.id === id)?.name)
                      .filter(Boolean);
                    return `
                      <div class="msg-item">
                        <div class="msg-head">
                          <span class="msg-author user">你 (${esc(state.ownerProfile.preferredAddress || 'jackp0t')})</span>
                          <span class="msg-time">${esc(m.time)}</span>
                        </div>
                        <div class="msg-body">${renderMd(m.content)}</div>
                        ${
                          mentionNames.length
                            ? `<div class="tiny meta">提及受控委派: ${mentionNames.map((n) => `@${esc(n)}`).join('  ')}</div>`
                            : ''
                        }
                      </div>`;
                  }
                  const bot = state.dots.find((d) => d.id === m.dotId) || state.dots[0];
                  return `
                    <div class="msg-item">
                      <div class="msg-head">
                        <span class="msg-author">
                          ${dotAvatar(bot, 26)}
                          <span>${esc(bot.name)}</span>
                          <span class="chip">${esc(m.handoffTag || bot.roleLabel)}</span>
                        </span>
                        <span class="msg-time">${esc(m.time)}</span>
                      </div>
                      ${
                        m.reasoning
                          ? `
                        <details class="trace-fold">
                          <summary>${icon('thought', 14)} 样例说明 (${esc(m.model || bot.modelLabel)})</summary>
                          <div class="trace-box">${esc(m.reasoning)}</div>
                        </details>`
                          : ''
                      }
                      <div class="msg-body bot-indent">${renderMd(m.content)}</div>
                      ${
                        m.approvalId
                          ? (() => {
                              const ap = state.approvals.find((a) => a.id === m.approvalId);
                              if (!ap) return '';
                              return `
                                <div class="inline-status-strip">
                                  <div style="display:flex;align-items:center;gap:10px;">
                                    ${dotAvatar(bot, 24)}
                                    <div>
                                      <div style="font-size:13.5px;font-weight:500;color:var(--fg-strong);">
                                        ${esc(bot.name)} · ${ap.status === 'pending' ? '等待批准写入私有成果' : ap.status === 'approved' ? '私有成果已批准归档' : '已拒绝操作'}
                                      </div>
                                      <div class="tiny meta">${esc(ap.title)}</div>
                                    </div>
                                  </div>
                                  <button class="btn sm ${ap.status === 'pending' ? 'primary' : ''}" data-open-sheet="approval" data-approval-id="${esc(ap.id)}">查看</button>
                                </div>`;
                            })()
                          : ''
                      }
                      <div class="msg-foot">
                        <span class="chip">${esc(m.model || bot.modelLabel)}</span>
                        ${m.tokens ? `<span>${esc(m.tokens)}</span>` : ''}
                      </div>
                    </div>`;
                })
                .join('')}

              ${
                state.sendingChatId === group.id
                  ? `<div class="msg-item"><div class="msg-author"><span class="status-dot"></span> <span>正在记录群聊交接…</span></div></div>`
                  : ''
              }
            </div>
          </div>

          <div class="composer-dock">
            <div class="composer-card">
              ${
                state.mentionPopoverOpen
                  ? `
                <div class="mention-popover">
                  <div class="tiny meta" style="padding:4px 8px 6px;">选择要 @ 提及并授予本轮执行的 助手</div>
                  ${memberDots
                    .map(
                      (d) => `
                    <button class="rail-row" data-pick-mention="${esc(d.id)}" style="margin:0;">
                      ${dotAvatar(d, 22)}
                      <span class="row-text">${esc(d.name)}</span>
                      <span class="tiny meta">${esc(d.modelLabel)}</span>
                    </button>`
                    )
                    .join('')}
                </div>`
                  : ''
              }
              <textarea class="composer-input" id="group-input" rows="2" placeholder="输入消息，使用 @ 选择团队中的 助手 协同处理..."></textarea>
              <div class="composer-toolbar">
                <div class="composer-left-tools">
                  <button class="btn sm ghost" id="toggle-mention-btn" type="button">@ 选择 助手</button>
                  <label style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px;color:var(--muted);cursor:pointer;">
                    <input type="checkbox" id="group-dispatch-chk" ${state.groupDispatch ? 'checked' : ''} />
                    交给团队处理 (受控 Handoff)
                  </label>
                  ${(state.selectedMentions || [])
                    .map((id) => {
                      const d = state.dots.find((x) => x.id === id);
                      return d ? `<span class="chip accent">@${esc(d.name)}</span>` : '';
                    })
                    .join('')}
                </div>
                <button class="composer-send" id="send-group-btn" data-group-id="${esc(group.id)}" title="发送到群聊">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        ${state.sheet.open ? renderContextSheet(state) : ''}
      </div>`;
  }

  /* 3. Secondary Right Context Sheet (Approval / 助手 Detail / Group Runtime) */
  function renderContextSheet(state) {
    const { mode, targetId, subTab } = state.sheet;

    if (mode === 'approval') {
      const ap = state.approvals.find((a) => a.id === targetId) || state.approvals[0];
      const dot = state.dots.find((d) => d.id === ap?.dotId) || state.dots[0];
      if (!ap) return '';
      return `
        <aside class="context-sheet">
          <div class="sheet-header">
            <div>
              <div class="sheet-title">当前工作</div>
              <div class="tiny meta">进度、审批与任务控制。</div>
            </div>
            <button class="btn sm ghost" data-close-sheet="1">${icon('close', 14)}</button>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;margin:8px 0 12px;">
            <div style="display:flex;align-items:center;gap:10px;">
              ${dotAvatar(dot, 28)}
              <strong>${esc(dot.name)}</strong>
            </div>
            <span class="chip ${ap.status === 'pending' ? 'warning' : ap.status === 'approved' ? 'success' : 'danger'}">
              ${ap.status === 'pending' ? '等待批准' : ap.status === 'approved' ? '已批准' : '已拒绝'}
            </span>
          </div>
          <div class="tiny meta" style="margin-bottom:12px;">授权截止: ${esc(ap.expiresAt)}</div>

          <details class="trace-fold" style="margin-left:0;margin-bottom:10px;" open>
            <summary>${icon('chevronRight', 13)} 查看工具与安全边界说明</summary>
            <div class="trace-box">${esc(ap.boundaryNote)}</div>
          </details>

          <div class="approval-surface">
            <div style="font-weight:600;font-size:14px;color:var(--fg-strong);margin-bottom:6px;">
              ${esc(ap.title)} · ${ap.status === 'pending' ? '等待批准' : ap.status === 'approved' ? '已完成' : '已拒绝'}
            </div>
            <div class="small muted" style="margin-bottom:8px;">${esc(ap.description)}</div>
            <div class="artifact-preview">${esc(ap.previewContent)}</div>
            <div class="tiny meta" style="margin-bottom:12px;">此授权仅适用于当前任务的这一次指定操作，不会授予永久目录写权限。</div>
            ${
              ap.status === 'pending'
                ? `
              <div style="display:flex;gap:8px;">
                <button class="btn primary" data-decide-approval="${esc(ap.id)}" data-decision="approved">${esc(ap.approveLabel || '批准指定内容')}</button>
                <button class="btn" data-decide-approval="${esc(ap.id)}" data-decision="rejected">拒绝操作</button>
              </div>`
                : `<div class="small" style="color:var(--success);font-weight:500;">${icon('check', 14)} 决策已持久化记录（状态：${ap.status === 'approved' ? '已批准并核验 Hash' : '已拒绝并阻断'}）</div>`
            }
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
            <button class="btn sm" data-toast="已暂停该运行实例并保留原 Checkpoint">暂停任务</button>
            <button class="btn sm" data-toast="已发送受控中断信号">终止当前执行</button>
          </div>

          <details class="trace-fold" style="margin-left:0;margin-top:14px;">
            <summary>${icon('chevronRight', 13)} 查看执行来源与回执摘要</summary>
            <div class="trace-box mono" style="font-size:11.5px;">
              request_id: ${esc(ap.id)}<br/>
              workspace: ${esc(dot.workspaceJid)}<br/>
              runtime: pi-durable-node<br/>
              model: ${esc(dot.modelLabel)}
            </div>
          </details>
        </aside>`;
    }

    if (mode === 'group-work') {
      const group = state.groups.find((g) => g.id === targetId) || state.groups[0];
      const members = group.memberIds.map((id) => state.dots.find((d) => d.id === id)).filter(Boolean);
      return `
        <aside class="context-sheet">
          <div class="sheet-header">
            <div>
              <div class="sheet-title">${esc(group.name)}</div>
              <div class="tiny meta">受控群聊成员、运行授权与预算</div>
            </div>
            <button class="btn sm ghost" data-close-sheet="1">${icon('close', 14)}</button>
          </div>
          <p class="small muted">${esc(group.description)}</p>
          <div style="margin:12px 0;padding:12px;border-radius:var(--r-md);background:var(--surface);border:1px solid var(--border);">
            <div style="font-weight:600;font-size:13px;">群聊执行治理 (Bot Handoffs)</div>
            <div class="tiny muted" style="margin-top:4px;">普通文本 <code>@name</code> 不会隐式触发越权执行；仅群主已授予 Runtime Grant 的 Bot 成员可在预算上限内响应委派。</div>
            <div style="margin-top:8px;" class="chip accent">已用调用预算: ${group.usedBudget} / ${group.maxBudget}</div>
          </div>
          <div style="font-weight:600;font-size:13px;margin:14px 0 8px;">已授权 助手 成员 (${members.length})</div>
          ${members
            .map(
              (m) => `
            <div class="flat-row" style="padding:10px 0;">
              <div style="display:flex;align-items:center;gap:10px;">
                ${dotAvatar(m, 28)}
                <div>
                  <div style="font-weight:500;">${esc(m.name)}</div>
                  <div class="tiny meta">${esc(m.roleLabel)} · ${esc(m.modelLabel)}</div>
                </div>
              </div>
              <span class="chip success">已授运行权</span>
            </div>`
            )
            .join('')}
        </aside>`;
    }

    // Default: 助手 Detail Sheet (matching desktop-light-bot-detail.png)
    const dot = state.dots.find((d) => d.id === targetId) || state.dots[0];
    const tab = subTab || 'capabilities';
    const wsMem = state.memories[dot.workspaceJid] || { storeRevision: 0, items: [] };

    return `
      <aside class="context-sheet">
        <div class="sheet-header">
          <div class="sheet-title">${esc(dot.name)}</div>
          <button class="btn sm ghost" data-close-sheet="1">${icon('close', 14)}</button>
        </div>
        <div class="small muted" style="margin-bottom:14px;">对话、当前工作与已配置能力。</div>

        <div style="display:flex;align-items:center;gap:12px;margin-bottom:16px;">
          ${dotAvatar(dot, 42)}
          <div>
            <div style="font-weight:600;font-size:16px;color:var(--fg-strong);">${esc(dot.name)}</div>
            <div class="small meta">${esc(dot.roleLabel)} ${dot.isDefault ? '· 默认协调员 (非硬编码 Chief)' : ''}</div>
          </div>
        </div>

        <div class="tabs" style="gap:14px;margin-bottom:16px;">
          ${[
            ['capabilities', '能力'],
            ['memory', '记忆'],
            ['work', '当前工作'],
            ['settings', '设置'],
          ]
            .map(
              ([k, label]) =>
                `<button class="tab-btn accent-active ${tab === k ? 'active' : ''}" data-sheet-tab="${k}">${label}</button>`
            )
            .join('')}
        </div>

        ${
          tab === 'capabilities'
            ? `
          <div style="display:flex;flex-direction:column;gap:12px;font-size:13.5px;">
            <div><strong>模型：</strong> ${esc(dot.modelLabel)}</div>
            <div><strong>执行边界：</strong> ${dot.executionMode === 'host' ? 'Host 本地受控进程' : 'Docker Agent Runner 隔离容器'}</div>
            <div><strong>已挂载技能 (Skills)：</strong> ${(dot.skills || []).map((s) => `<span class="chip" style="margin:2px;">${esc(s)}</span>`).join('')}</div>
            <div><strong>外部连接 (MCP)：</strong> ${(dot.mcps || []).map((m) => `<span class="chip accent" style="margin:2px;">${esc(m)}</span>`).join('')}</div>
            ${
              dot.policyGates
                ? `<div style="margin-top:6px;padding:12px;border-radius:var(--r-md);background:var(--surface);border:1px solid var(--border-soft);display:flex;flex-direction:column;gap:8px;font-size:12.5px;">
                    <div><strong style="color:var(--success);">自动只读 (READ_AUTO)：</strong><span class="muted">${esc(dot.policyGates.readAuto)}</span></div>
                    <div><strong style="color:var(--warning);">单次参数绑定审批 (Call Intent)：</strong><span class="muted">${esc(dot.policyGates.approval)}</span></div>
                    <div><strong style="color:var(--danger);">物理不挂载禁区 (BLOCKED)：</strong><span class="muted">${esc(dot.policyGates.blocked)}</span></div>
                  </div>`
                : ""
            }
            <div class="small meta" style="margin-top:4px;line-height:1.6;">
              执行模式用于展示任务隔离边界，实际交互在浏览器内模拟。
            </div>
          </div>`
            : tab === 'memory'
              ? `
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <span class="small muted">独立工作区记忆 (r${wsMem.storeRevision})</span>
              <button class="btn sm ghost" data-nav="/memory" data-select-ws="${esc(dot.workspaceJid)}">打开完整记忆库 ${icon('arrowRight', 13)}</button>
            </div>
            ${wsMem.items
              .filter((i) => i.status === 'active')
              .map(
                (it) => `
              <div style="padding:10px 0;border-bottom:1px solid var(--border-soft);">
                <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
                  <span class="chip ${kindChipClass(it.kind)}">${kindLabel(it.kind)}</span>
                  <strong style="font-size:13px;">${esc(it.title)}</strong>
                  <span class="tiny meta" style="margin-left:auto;">r${it.revision}</span>
                </div>
                <div class="small muted">${esc(it.content)}</div>
              </div>`
              )
              .join('')}
          </div>`
              : tab === 'work'
                ? `
          <div>
            ${state.goals
              .filter((g) => g.dotId === dot.id)
              .map(
                (g) => `
              <div style="padding:12px;border-radius:var(--r-md);border:1px solid var(--border);margin-bottom:10px;">
                <div style="font-weight:600;font-size:13.5px;">${esc(g.title)}</div>
                <div class="tiny meta" style="margin:4px 0 8px;">${esc(g.statusLabel)} · 预算 ${g.usedRuns}/${g.maxRuns}</div>
                <button class="btn sm" data-nav="/work" data-select-goal="${esc(g.id)}">查看目标详情</button>
              </div>`
              )
              .join('') || '<div class="small muted">当前 助手 暂无关联目标，可在「我的工作」新建委托。</div>'}
          </div>`
                : `
          <div style="display:flex;flex-direction:column;gap:12px;">
            <div>
              <label class="small muted" style="display:block;margin-bottom:4px;">显示名称（个性化重命名，独立于应用品牌）</label>
              <input class="input" id="rename-dot-input" value="${esc(dot.name)}" />
            </div>
            <div>
              <label class="small muted" style="display:block;margin-bottom:4px;">选择回复方式</label>
              <select class="select" id="model-dot-select">
                <option value="demo-brief" ${dot.modelId === 'demo-brief' ? 'selected' : ''}>简短回执</option>
                <option value="demo-guided" ${dot.modelId === 'demo-guided' ? 'selected' : ''}>场景演示</option>
              </select>
            </div>
            <button class="btn primary" data-save-dot="${esc(dot.id)}">保存助手配置</button>
          </div>`
        }
      </aside>`;
  }

  /* 4. My Team / Dots & Groups Page (matching desktop-light-bot-detail.png) */
  function renderBotsTeam(state, tab = 'bots') {
    return `
      <div class="stage-body">
        <div class="page-scroll">
          <div class="page-wrap" style="max-width:760px;">
            <div class="page-head">
              <div>
                <div class="tiny meta" style="letter-spacing:0.08em;text-transform:uppercase;">MY TEAM</div>
                <h1 class="page-h1">我的 助手 与群聊</h1>
              </div>
              <button class="btn primary" id="open-create-modal">+ 新建助手 / 群聊</button>
            </div>

            <div class="tabs">
              <button class="tab-btn accent-active ${tab === 'bots' ? 'active' : ''}" data-nav="/bots?tab=bots">Bots (${state.dots.length})</button>
              <button class="tab-btn accent-active ${tab === 'groups' ? 'active' : ''}" data-nav="/bots?tab=groups">群聊 (${state.groups.length})</button>
            </div>

            ${
              tab === 'bots'
                ? `
              <div class="flat-list">
                ${state.dots
                  .map((d) => {
                    const lastMsg = (state.conversations[d.id] || []).slice(-1)[0];
                    return `
                      <div class="flat-row clickable" data-assistant-detail="${esc(d.id)}">
                        <div style="display:flex;align-items:flex-start;gap:14px;min-width:0;">
                          ${dotAvatar(d, 38)}
                          <div style="min-width:0;">
                            <div style="display:flex;align-items:center;gap:8px;">
                              <strong style="font-size:15px;color:var(--fg-strong);">${esc(d.name)}</strong>
                              ${d.isDefault ? '<span class="chip accent">默认协调员</span>' : ''}
                            </div>
                            <div class="small meta" style="margin-top:2px;">${esc(d.roleLabel)} · ${esc(d.modelLabel)}</div>
                            <div class="small muted" style="margin-top:6px;">${esc(lastMsg ? lastMsg.content.slice(0, 86) + '…' : d.description)}</div>
                            <div class="tiny meta" style="margin-top:6px;">技能已配置 (${(d.skills || []).length}) · 外部连接 (${(d.mcps || []).length}) · 工作区 ${esc(d.workspaceJid)}</div>
                          </div>
                        </div>
                        <div style="display:flex;gap:8px;flex-shrink:0;">
                          <button class="btn sm" data-open-sheet="dot-detail" data-dot-id="${esc(d.id)}">详情</button>
                          <button class="btn sm primary" data-nav="/chat/${esc(d.id)}">发消息</button>
                        </div>
                      </div>`;
                  })
                  .join('')}
              </div>`
                : `
              <div class="flat-list">
                ${state.groups
                  .map(
                    (g) => `
                  <div class="flat-row clickable" data-nav="/group/${esc(g.id)}">
                    <div>
                      <div style="display:flex;align-items:center;gap:8px;">
                        <strong style="font-size:15px;color:var(--fg-strong);">${esc(g.name)}</strong>
                        <span class="chip accent">受控 Handoff ${g.usedBudget}/${g.maxBudget}</span>
                      </div>
                      <div class="small muted" style="margin-top:4px;">${esc(g.description)}</div>
                      <div class="tiny meta" style="margin-top:6px;">成员：${g.memberIds.map((id) => state.dots.find((d) => d.id === id)?.name).filter(Boolean).join(' · ')} · 共 ${g.messages.length} 条协同消息</div>
                    </div>
                    <button class="btn sm primary" data-nav="/group/${esc(g.id)}">进入群聊</button>
                  </div>`
                  )
                  .join('')}
              </div>`
            }
          </div>
        </div>
        ${state.sheet.open ? renderContextSheet(state) : ''}
      </div>`;
  }

  /* 5. My Work / Goals & Routines (matching desktop-light-work-attention.png & desktop-light-goal.png) */
  function renderWork(state) {
    const tab = state.workTab || 'all';
    const pendingApprovals = state.approvals.filter((a) => a.status === 'pending');
    const filteredGoals = state.goals.filter((g) => {
      if (tab === 'running') return g.state === 'running';
      if (tab === 'attention') return g.state === 'attention';
      if (tab === 'completed') return g.state === 'completed';
      return true;
    });
    const selectedGoal = filteredGoals.find((g) => g.id === state.selectedGoalId) || filteredGoals[0] || state.goals[0];

    return `
      <div class="stage-body">
        <div class="page-scroll">
          <div class="page-wrap">
            <div class="page-head">
              <div>
                <h1 class="page-h1">我的工作</h1>
                <p class="page-sub">持续推进的目标、需要你处理的事项与例行计划</p>
              </div>
              <div style="display:flex;gap:8px;">
                <button class="btn" data-toast="已与本地 Pi Durable Scheduler 同步最新回执">${icon('refresh', 14)} 刷新</button>
                <button class="btn primary" id="new-goal-btn">+ 新建目标</button>
              </div>
            </div>

            <div class="tabs">
              ${[
                ['all', `全部 (${state.goals.length})`],
                ['running', `进行中 (${state.goals.filter((g) => g.state === 'running').length})`],
                ['attention', `需要你处理 (${pendingApprovals.length})`],
                ['completed', `已完成 (${state.goals.filter((g) => g.state === 'completed').length})`],
                ['routines', `计划与例行 (${state.routines.length})`],
              ]
                .map(([k, label]) => `<button class="tab-btn ${tab === k ? 'active' : ''}" data-work-tab="${k}">${label}</button>`)
                .join('')}
            </div>

            ${
              tab === 'attention'
                ? renderAttentionCards(state)
                : tab === 'routines'
                  ? `
                <div class="flat-list">
                  ${state.routines
                    .map(
                      (rt) => `
                    <div class="flat-row">
                      <div>
                        <div style="display:flex;align-items:center;gap:8px;">
                          <strong style="font-size:15px;">${esc(rt.title)}</strong>
                          <span class="chip ${rt.status === 'active' ? 'success' : ''}">${rt.status === 'active' ? '启用中' : '已暂停'}</span>
                          <span class="chip">Cron: <code>${esc(rt.cron)}</code> (${esc(rt.timezone)})</span>
                        </div>
                        <div class="small muted" style="margin-top:6px;">${esc(rt.prompt)}</div>
                        <div class="tiny meta" style="margin-top:6px;">投递渠道：${esc(rt.delivery)} · 运行时记忆权限：只读 (防止后台任务污染长期记忆) · 上次运行：${esc(rt.lastRun)}</div>
                      </div>
                      <div style="display:flex;gap:8px;flex-shrink:0;">
                        <button class="btn sm" data-run-routine="${esc(rt.id)}">立即运行</button>
                        <button class="btn sm" data-toggle-routine="${esc(rt.id)}">${rt.status === 'active' ? '暂停' : '恢复'}</button>
                      </div>
                    </div>`
                    )
                    .join('')}
                </div>`
                  : `
                <div class="split-pane">
                  <div style="display:flex;flex-direction:column;gap:8px;">
                    <div class="tiny meta" style="margin-bottom:4px;">${filteredGoals.length} 项任务正在推进</div>
                    ${filteredGoals
                      .map((g) => {
                        const dot = state.dots.find((d) => d.id === g.dotId) || state.dots[0];
                        return `
                          <div class="choice-card ${selectedGoal && selectedGoal.id === g.id ? 'selected' : ''}" data-select-goal="${esc(g.id)}">
                            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
                              ${dotAvatar(dot, 22)}
                              <strong style="font-size:14px;">${esc(g.title)}</strong>
                            </div>
                            <div class="small muted">${esc(g.statusLabel)} · 执行预算 ${g.usedRuns}/${g.maxRuns}</div>
                          </div>`;
                      })
                      .join('')}
                  </div>

                  ${
                    selectedGoal
                      ? (() => {
                          const dot = state.dots.find((d) => d.id === selectedGoal.dotId) || state.dots[0];
                          return `
                            <div>
                              <h2 style="margin:0 0 6px;font-size:20px;font-weight:600;color:var(--fg-strong);">${esc(selectedGoal.title)}</h2>
                              <div class="small muted" style="margin-bottom:12px;">
                                负责助手：<strong>${esc(dot.name)}</strong> · ${esc(selectedGoal.statusLabel)} · 执行预算 ${selectedGoal.usedRuns}/${selectedGoal.maxRuns}
                              </div>
                              ${
                                selectedGoal.approvalId
                                  ? `<div style="margin-bottom:16px;"><button class="btn sm primary" data-open-sheet="approval" data-approval-id="${esc(selectedGoal.approvalId)}">查看工作与审批</button></div>`
                                  : ''
                              }

                              <div style="font-weight:600;margin-bottom:8px;">完成条件 (Server-Checked Criteria)</div>
                              <ol style="margin:0 0 14px;padding-left:20px;line-height:1.7;">
                                ${selectedGoal.criteria
                                  .map(
                                    (c) =>
                                      `<li>${c.done ? icon('check', 13) + ' ' : ''}${esc(c.text)} <span class="tiny meta">${c.done ? '(已验证)' : '(待核验)'}</span></li>`
                                  )
                                  .join('')}
                              </ol>
                              <div class="small" style="margin-bottom:14px;"><strong>下一步：</strong> ${esc(selectedGoal.nextAction)}</div>

                              <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px;">
                                ${
                                  selectedGoal.state !== 'completed'
                                    ? `
                                  <button class="btn primary" data-advance-goal="${esc(selectedGoal.id)}">继续推进下一步</button>
                                  <button class="btn" data-complete-goal="${esc(selectedGoal.id)}">核对证据并完成</button>`
                                    : `
                                  <button class="btn primary" data-promote-goal-mem="${esc(selectedGoal.id)}">提炼结论至长期记忆</button>`
                                }
                              </div>

                              <div style="border-top:1px solid var(--border-soft);padding-top:16px;">
                                <div style="font-weight:600;margin-bottom:10px;">最近执行回执 (TaskRun Receipts)</div>
                                ${selectedGoal.runs
                                  .map(
                                    (r) => `
                                  <div style="padding:12px 14px;border-radius:var(--r-md);background:var(--surface);border:1px solid var(--border-soft);margin-bottom:8px;">
                                    <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:500;">
                                      <span>${esc(r.status)}</span>
                                      <span class="meta">${esc(r.time)}</span>
                                    </div>
                                    <div class="small muted" style="margin-top:4px;">${esc(r.summary)}</div>
                                  </div>`
                                  )
                                  .join('')}
                              </div>
                            </div>`;
                        })()
                      : ''
                  }
                </div>`
            }
          </div>
        </div>
        ${state.sheet.open ? renderContextSheet(state) : ''}
      </div>`;
  }

  function renderAttentionCards(state) {
    const list = state.approvals;
    const pending = list.filter((a) => a.status === 'pending');
    return `
      <div>
        <div class="small muted" style="margin-bottom:12px;">需要你处理 ${pending.length} · 核对报告归档和发布门禁的审批范围</div>
        ${list
          .map((ap) => {
            const dot = state.dots.find((d) => d.id === ap.dotId) || state.dots[0];
            return `
              <div class="attention-card">
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                  <div style="display:flex;align-items:center;gap:10px;">
                    ${dotAvatar(dot, 28)}
                    <strong style="font-size:15px;">${esc(dot.name)}${ap.deviceLabel ? ` · ${esc(ap.deviceLabel)}` : ''}</strong>
                  </div>
                  <span class="chip ${ap.status === 'pending' ? 'warning' : ap.status === 'approved' ? 'success' : 'danger'}">
                    ${esc(ap.categoryLabel)} · ${ap.status === 'pending' ? '待批准' : ap.status === 'approved' ? '已批准' : '已拒绝'}
                  </span>
                </div>
                <div style="font-size:14.5px;color:var(--fg-strong);margin-bottom:4px;">${esc(ap.title)}</div>
                <div class="small muted" style="margin-bottom:12px;">${esc(ap.description)}</div>
                <div style="display:flex;align-items:center;gap:10px;">
                  <button class="btn sm ${ap.status === 'pending' ? 'primary' : ''}" data-open-sheet="approval" data-approval-id="${esc(ap.id)}">
                    ${ap.status === 'pending' ? '查看任务与审批' : '查看审计回执'}
                  </button>
                  ${
                    ap.status === 'pending'
                      ? `<button class="btn sm" data-decide-approval="${esc(ap.id)}" data-decision="approved">${esc(ap.approveLabel || '立即批准')}</button>`
                      : ''
                  }
                  ${
                    ap.groupId
                      ? `<button class="btn sm ghost" data-nav="/group/${esc(ap.groupId)}">前往来源群聊 ${icon('arrowRight', 13)}</button>`
                      : `<button class="btn sm ghost" data-nav="/chat/${esc(dot.id)}">前往来源对话 ${icon('arrowRight', 13)}</button>`
                  }
                </div>
              </div>`;
          })
          .join('')}
      </div>`;
  }

  /* 6. Needs Attention Standalone Route */
  function renderAttentionPage(state) {
    return `
      <div class="stage-body">
        <div class="page-scroll">
          <div class="page-wrap" style="max-width:820px;">
            <div class="page-head">
              <div>
                <h1 class="page-h1">需要你处理</h1>
                <p class="page-sub">发布说明归档与门禁变更的审批队列</p>
              </div>
            </div>
            ${renderAttentionCards(state)}
          </div>
        </div>
        ${state.sheet.open ? renderContextSheet(state) : ''}
      </div>`;
  }

  /* 7. Workspace Memory v2 Page (CAS Revision + Provenance + Isolation) */
  function renderMemory(state) {
    const wsJid = state.memoryWorkspaceJid || state.ownerProfile.workspaceJid;
    const wsStore = state.memories[wsJid] || { storeRevision: 0, items: [] };
    const kindFilter = state.memoryKindFilter || 'all';
    const q = (state.memorySearch || '').trim().toLowerCase();

    const activeItems = wsStore.items.filter((it) => it.status === 'active');
    const filtered = activeItems.filter((it) => {
      if (kindFilter !== 'all' && it.kind !== kindFilter) return false;
      if (q && !(it.title + ' ' + it.content + ' ' + (it.canonicalKey || '')).toLowerCase().includes(q)) return false;
      return true;
    });

    const selected = filtered.find((i) => i.id === state.selectedMemoryId) || filtered[0] || null;

    return `
      <div class="page-scroll">
        <div class="page-wrap">
          <div class="page-head">
            <div>
              <h1 class="page-h1">工作区长期记忆 (Workspace Memory v2)</h1>
              <p class="page-sub">浏览各工作区的样例决策与验证经验。编辑时可以查看条目版本和来源。</p>
            </div>
            <button class="btn primary" id="new-memory-btn">+ 新建记忆条目</button>
          </div>

          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-radius:var(--r-md);background:var(--surface);border:1px solid var(--border);margin-bottom:18px;">
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
              <label class="small muted" for="mem-ws-select">当前工作区边界：</label>
              <select class="select" id="mem-ws-select" style="width:auto;min-width:250px;">
                ${state.dots
                  .map(
                    (d) =>
                      `<option value="${esc(d.workspaceJid)}" ${d.workspaceJid === wsJid ? 'selected' : ''}>${esc(d.name)} (${esc(d.workspaceJid)})</option>`
                  )
                  .join('')}
              </select>
              <span class="chip accent">storeRevision: #${wsStore.storeRevision}</span>
            </div>
            ${
              wsJid === state.ownerProfile.workspaceJid
                ? `<div class="small">协调工作区称呼：<strong>${esc(state.ownerProfile.preferredAddress)}</strong> <span class="chip success">称呼已设置</span></div>`
                : `<div class="tiny meta">当前只显示所选工作区的记忆。</div>`
            }
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-bottom:18px;">
            <input class="input" id="mem-search-input" placeholder="搜索当前工作区…" value="${esc(state.memorySearch || '')}" style="max-width:280px;" />
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${[
                ['all', `全部 (${activeItems.length})`],
                ['fact', `事实 (${activeItems.filter((x) => x.kind === 'fact').length})`],
                ['decision', `决策 (${activeItems.filter((x) => x.kind === 'decision').length})`],
                ['lesson', `经验 (${activeItems.filter((x) => x.kind === 'lesson').length})`],
                ['open_loop', `待跟进 (${activeItems.filter((x) => x.kind === 'open_loop').length})`],
              ]
                .map(
                  ([k, label]) =>
                    `<button class="btn sm ${kindFilter === k ? 'primary' : ''}" data-mem-kind="${k}">${label}</button>`
                )
                .join('')}
            </div>
          </div>

          <div class="split-pane">
            <div style="display:flex;flex-direction:column;gap:8px;">
              ${
                filtered.length === 0
                  ? `<div class="choice-card"><div style="font-weight:600;">当前筛选下暂无记忆</div><div class="small muted" style="margin-top:4px;">切换类别筛选，或点击右上角「新建记忆条目」。</div></div>`
                  : filtered
                      .map(
                        (it) => `
                    <div class="choice-card ${selected && selected.id === it.id ? 'selected' : ''}" data-select-mem="${esc(it.id)}">
                      <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
                        <span class="chip ${kindChipClass(it.kind)}">${kindLabel(it.kind)}</span>
                        <span class="tiny meta" style="margin-left:auto;">item r${it.revision}</span>
                      </div>
                      <div style="font-weight:600;font-size:13.5px;color:var(--fg-strong);">${esc(it.title)}</div>
                      <div class="small muted" style="margin-top:4px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${esc(it.content)}</div>
                    </div>`
                      )
                      .join('')
              }
            </div>

            ${
              selected
                ? `
              <div style="border:1px solid var(--border);border-radius:var(--r-lg);padding:22px 24px;background:var(--bg);">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
                  <div style="display:flex;align-items:center;gap:8px;">
                    <span class="chip ${kindChipClass(selected.kind)}">${kindLabel(selected.kind)}</span>
                    <span class="mono tiny meta">${esc(selected.canonicalKey || selected.id)}</span>
                  </div>
                  <span class="chip">当前版本 r${selected.revision} · 置信度 ${Math.round((selected.confidence ?? 1) * 100)}%</span>
                </div>

                ${
                  state.memoryConflictAlert && state.memoryConflictAlert.itemId === selected.id
                    ? `
                  <div role="alert" style="padding:12px 14px;border-radius:var(--r-md);background:var(--warning-soft);border:1px solid var(--warning);margin-bottom:14px;">
                    <div style="font-weight:600;color:var(--fg-strong);">${icon('alert', 15)} 409 revision_conflict（并发修订冲突保护已生效）</div>
                    <div class="small muted" style="margin-top:4px;">
                      你基于 <code>expectedRevision=r${state.memoryConflictAlert.expectedRev}</code> 编辑草稿期间，Agent Runtime 已将该条目更新至 <code>r${selected.revision}</code>。系统已保护你的本地草稿不被静默覆盖。
                    </div>
                    <div style="margin-top:8px;display:flex;gap:8px;">
                      <button class="btn sm primary" id="resolve-mem-load-latest">加载最新版本 (r${selected.revision})</button>
                    </div>
                  </div>`
                    : ''
                }

                <label class="tiny meta" style="display:block;margin-bottom:4px;">标题</label>
                <input class="input" id="edit-mem-title" value="${esc(state.memoryConflictAlert?.itemId === selected.id ? state.memoryConflictAlert.draftTitle : selected.title)}" style="margin-bottom:10px;font-weight:600;" />

                <label class="tiny meta" style="display:block;margin-bottom:4px;">提炼知识内容（保存时携带 expectedRevision=r${selected.revision} 校验 CAS）</label>
                <textarea class="textarea" id="edit-mem-content" rows="4" style="margin-bottom:12px;">${esc(state.memoryConflictAlert?.itemId === selected.id ? state.memoryConflictAlert.draftContent : selected.content)}</textarea>

                <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px;">
                  <button class="btn primary" data-save-mem="${esc(selected.id)}" data-expected-rev="${selected.revision}">保存修订 (PATCH r${selected.revision} 至 r${selected.revision + 1})</button>
                  <button class="btn" data-sim-conflict="${esc(selected.id)}">模拟并发 409 冲突</button>
                  <button class="btn danger" data-forget-mem="${esc(selected.id)}" style="margin-left:auto;">忘记此条 (Tombstone)</button>
                </div>

                <div style="padding:12px 14px;border-radius:var(--r-md);background:var(--surface);border:1px solid var(--border-soft);margin-bottom:16px;">
                  <div style="font-weight:600;font-size:13px;margin-bottom:6px;">溯源元数据 (Provenance)</div>
                  <div class="small muted mono" style="font-size:12px;line-height:1.7;">
                    sourceType: ${esc(selected.provenance?.sourceType || 'agent_runtime')}<br/>
                    sessionId:  ${esc(selected.provenance?.sessionId || '01a1f3a4-cc11-7872-90c7-91b8581f2c39')}<br/>
                    sourceId:   ${esc(selected.provenance?.sourceId || '本地演示')}<br/>
                    observedAt: ${esc(selected.provenance?.observedAt || selected.updatedAt)}
                  </div>
                </div>

                <div>
                  <div style="font-weight:600;font-size:13px;margin-bottom:8px;">修订审计时间线 (Versions)</div>
                  ${(selected.versions || [])
                    .map(
                      (v) => `
                    <div style="padding:8px 0;border-bottom:1px solid var(--border-soft);font-size:12.5px;">
                      <div style="display:flex;justify-content:space-between;">
                        <strong>r${v.revision} · ${esc(v.changeType)}</strong>
                        <span class="meta">${esc(v.createdAt)}</span>
                      </div>
                      <div class="muted" style="margin-top:2px;">${esc(v.content)}</div>
                    </div>`
                    )
                    .join('')}
                </div>
              </div>`
                : ''
            }
          </div>
        </div>
      </div>`;
  }

  /* 8. Capabilities Hub (Skills / MCP / Plugins / Engineering tools) */
  function renderCapabilities(state, section = 'tools') {
    return `
      <div class="page-scroll">
        <div class="page-wrap">
          <div style="display:flex;align-items:center;gap:10px;padding-bottom:16px;border-bottom:1px solid var(--border);margin-bottom:22px;flex-wrap:wrap;">
            <strong style="font-size:15px;margin-right:8px;">能力库</strong>
            ${[
              ['tools', `${icon('home', 14)} 研发工具`],
              ['skills', `${icon('skills', 14)} Skills 技能`],
              ['mcp', `${icon('mcp', 14)} MCP 服务器`],
              ['plugins', `${icon('plugin', 14)} Plugins 插件`],
            ]
              .map(
                ([k, label]) =>
                  `<button class="btn sm ${section === k ? 'primary' : 'ghost'}" data-nav="/capabilities/${k}">${label}</button>`
              )
              .join('')}
          </div>

          ${
            section === 'tools'
              ? renderEngineeringTools(state)
              : section === 'skills'
                ? renderSkillsSection(state)
                : section === 'mcp'
                  ? renderMcpSection(state)
                  : renderPluginsSection(state)
          }
        </div>
      </div>`;
  }

  function renderEngineeringTools(state) {
    const tools = state.engineeringTools;
    return `
      <div>
        <div class="page-head">
          <div>

            <h1 class="page-h1">研发工具配置</h1>
            <p class="page-sub">试用 CI 摘要和评审提醒。切换灰度门禁时会先生成审批。</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn" data-run-tool-preset="review">准备发布评审</button>
            <button class="btn" data-run-tool-preset="pause">暂停日常提醒</button>
          </div>
        </div>

        <div class="option-grid-2" style="margin-bottom:20px;">
          ${tools.providers
            .map(
              (p) => `
            <div style="padding:16px 18px;border-radius:var(--r-md);border:1px solid var(--border);background:var(--surface);">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong>${esc(p.name)}</strong>
                <span class="chip success">${esc(p.status)}</span>
              </div>

              <div class="small muted" style="margin-top:6px;">${esc(p.protocol)} · ${p.controlCount} 项配置</div>
            </div>`
            )
            .join('')}
        </div>

        <div style="font-weight:600;font-size:15px;margin-bottom:12px;">工具开关</div>
        <div class="option-grid-3" style="margin-bottom:24px;">
          ${tools.controls
            .map(
              (dev) => `
            <div style="padding:16px;border-radius:var(--r-md);border:1px solid var(--border);background:var(--bg);display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                  <span class="tiny meta">${esc(dev.scope)} · ${esc(dev.provider)}</span>
                  <span class="chip ${dev.risk === 'high' ? 'warning' : 'success'}">${dev.risk === 'high' ? '高风险需审批' : '常规受控'}</span>
                </div>
                <div style="font-weight:600;font-size:15px;margin-top:6px;color:var(--fg-strong);">${esc(dev.name)}</div>
                <div class="small muted" style="margin-top:4px;">当前状态：<strong>${esc(dev.stateText)}</strong></div>
              </div>
              <div style="display:flex;gap:8px;align-items:center;">
                <button class="btn sm ${dev.on ? '' : 'primary'}" data-toggle-control="${esc(dev.id)}">
                  ${dev.risk === 'high' ? '请求变更' : dev.on ? '关闭' : '开启'}
                </button>
              </div>
            </div>`
            )
            .join('')}
        </div>

        <div style="font-weight:600;font-size:15px;margin-bottom:10px;">工具操作记录</div>
        <div class="flat-list">
          ${tools.commands
            .map(
              (c) => `
            <div class="flat-row" style="padding:10px 4px;">
              <div>
                <code class="mono" style="font-size:12.5px;">${esc(c.tool)}(${esc(c.target)})</code>
                <span class="small muted" style="margin-left:8px;">${esc(c.detail)}</span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;">
                <span class="chip ${c.status === 'succeeded' ? 'success' : 'warning'}">${esc(c.status)}</span>
                <span class="tiny meta">${esc(c.time)}</span>
              </div>
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  function renderSkillsSection(state) {
    return `
      <div>
        <div class="page-head">
          <div>
            <h1 class="page-h1">Skills 多层级能力解析</h1>
            <p class="page-sub">统一解析内置 (Built-in)、宿主机 (Host)、工作区 (Workspace) 与 Plugin 技能，按各 助手 策略注入有效 Manifest</p>
          </div>
        </div>
        <div class="flat-list">
          ${state.capabilities.skills
            .map(
              (sk) => `
            <div class="flat-row">
              <div>
                <div style="display:flex;align-items:center;gap:8px;">
                  <strong style="font-size:15px;">${esc(sk.name)}</strong>
                  <span class="chip">${esc(sk.scope)}</span>
                  <span class="mono tiny meta">${esc(sk.version)}</span>
                </div>
                <div class="small muted" style="margin-top:4px;">${esc(sk.desc)}</div>
              </div>
              <button class="btn sm ${sk.enabled ? 'primary' : ''}" data-toggle-skill="${esc(sk.id)}">${sk.enabled ? '已启用' : '启用'}</button>
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  function renderMcpSection(state) {
    return `
      <div>
        <div class="page-head">
          <div>
            <h1 class="page-h1">MCP 服务器桥接 (<code>样例工具</code>)</h1>
            <p class="page-sub">查阅样例工具的用途与授权范围。</p>
          </div>
        </div>
        <div class="flat-list">
          ${state.capabilities.mcps
            .map(
              (m) => `
            <div class="flat-row">
              <div>
                <div style="display:flex;align-items:center;gap:8px;">
                  <strong style="font-size:15px;">${esc(m.name)}</strong>
                  <span class="chip accent">${esc(m.transport)}</span>
                  <span class="chip success">${esc(m.status)}</span>
                </div>
                <div class="small muted" style="margin-top:4px;">${esc(m.desc)}</div>
                <div class="tiny meta mono" style="margin-top:6px;">暴露工具: ${m.tools.map((t) => esc(t)).join(', ')}</div>
              </div>
              <span class="tiny meta">${esc(m.boundDots)}</span>
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  function renderPluginsSection(state) {
    return `
      <div>
        <div class="page-head">
          <div>
            <h1 class="page-h1">Plugin Catalog 插件快照</h1>
            <p class="page-sub">支持本机扫描导入、不可变版本快照校验与按用户启用配置</p>
          </div>
        </div>
        <div class="flat-list">
          ${state.capabilities.plugins
            .map(
              (p) => `
            <div class="flat-row">
              <div>
                <div style="display:flex;align-items:center;gap:8px;">
                  <strong style="font-size:15px;">${esc(p.name)}</strong>
                  <span class="mono tiny meta">v${esc(p.version)}</span>
                </div>
                <div class="small muted" style="margin-top:4px;">${esc(p.desc)}</div>
              </div>
              <span class="chip ${p.enabled ? 'success' : ''}">${p.enabled ? '已启用' : '可用'}</span>
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  /* Demo usage */
  function renderUsage(state) {
    const u = state.usageStats;
    return `
      <div class="page-scroll">
        <div class="page-wrap">
          <div class="page-head">
            <div>
              <h1 class="page-h1">演示用量</h1>
              <p class="page-sub">查看本次浏览器会话中生成的样例回复与已启用的回复方式。</p>
            </div>
          </div>

          <div class="option-grid-3" style="margin-bottom:24px;">
            <div style="padding:18px;border-radius:var(--r-md);border:1px solid var(--border);background:var(--surface);">
              <div class="small muted">回复来源</div>
              <div style="font-size:22px;font-weight:600;margin-top:6px;color:var(--success);">${icon('dot', 11)} 本地演示</div>
              <div class="tiny meta" style="margin-top:4px;">使用 Aion 样例数据</div>
            </div>
            <div style="padding:18px;border-radius:var(--r-md);border:1px solid var(--border);background:var(--surface);">
              <div class="small muted">生成样例回复</div>
              <div style="font-size:22px;font-weight:600;margin-top:6px;">${u.totalCalls} 次</div>
              <div class="tiny meta" style="margin-top:4px;">含单聊和群聊交接</div>
            </div>
            <div style="padding:18px;border-radius:var(--r-md);border:1px solid var(--border);background:var(--surface);">
              <div class="small muted">外部模型 Token 用量</div>
              <div style="font-size:22px;font-weight:600;margin-top:6px;">${u.totalTokens.toLocaleString('zh-CN')}</div>
              <div class="tiny meta" style="margin-top:4px;">静态演示使用本地回复</div>
            </div>
          </div>

          <div style="font-weight:600;font-size:15px;margin-bottom:10px;">回复方式</div>
          <div class="flat-list">
            ${u.providers
              .map(
                (p) => `
              <div class="flat-row">
                <div>
                  <div style="display:flex;align-items:center;gap:8px;">
                    <strong>${esc(p.name)}</strong>
                    <code class="mono tiny">${esc(p.model)}</code>
                    <span class="chip ${p.enabled ? 'success' : ''}">${p.enabled ? '启用中' : '已停用'}</span>
                  </div>
                  <div class="small muted" style="margin-top:4px;">来源：<code>${esc(p.endpoint)}</code> · 适用场景：${esc(p.role)}</div>
                </div>
                <div class="small mono meta">运行方式：${esc(p.latency)}</div>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>`;
  }

  /* 10. Settings Center (matching desktop-light-preferences.png) */
  function renderSettings(state) {
    const sec = state.settingsSection || 'general';
    return `
      <div class="settings-shell">
        <nav class="settings-nav">
          <div class="rail-section-label">账户设置</div>
          ${[
            ['profile', '个人资料'],
            ['general', '常规与外观'],
            ['channels', '消息渠道与 ACL'],
            ['devices', '访问边界'],
          ]
            .map(
              ([k, l]) =>
                `<button class="rail-row ${sec === k ? 'active' : ''}" data-settings-sec="${k}"><span class="row-text">${l}</span></button>`
            )
            .join('')}

          <div class="rail-section-label" style="margin-top:16px;">高级设置</div>
          ${[
            ['models', '演示回复方式'],
            ['execution', '执行边界与容量'],
            ['about', '关于 Aion'],
          ]
            .map(
              ([k, l]) =>
                `<button class="rail-row ${sec === k ? 'active' : ''}" data-settings-sec="${k}"><span class="row-text">${l}</span></button>`
            )
            .join('')}
        </nav>

        <div class="settings-body">
          <div style="max-width:680px;">
            ${
              sec === 'general'
                ? `
              <h1 class="page-h1" style="margin-bottom:20px;">常规</h1>
              <div style="margin-bottom:26px;">
                <div style="font-weight:600;margin-bottom:4px;">运行中的后续消息</div>
                <div class="small muted" style="margin-bottom:12px;">选择助手正在运行时发送新消息的默认行为</div>
                <div class="option-grid-2">
                  <button class="choice-card ${state.followUpMode !== 'steer' ? 'selected' : ''}" data-followup-mode="queue">
                    <div style="font-weight:600;">排队 (Queue)</div>
                    <div class="small muted" style="margin-top:4px;">等待当前回复完成，再作为下一轮消息有序发送。</div>
                  </button>
                  <button class="choice-card ${state.followUpMode === 'steer' ? 'selected' : ''}" data-followup-mode="steer">
                    <div style="font-weight:600;">引导 (Steer)</div>
                    <div class="small muted" style="margin-top:4px;">中断当前回复，把新消息作为下一轮优先执行。</div>
                  </button>
                </div>
              </div>

              <div style="margin-bottom:26px;border-top:1px solid var(--border-soft);padding-top:22px;">
                <div style="font-weight:600;margin-bottom:4px;">界面外观与品牌色</div>
                <div class="small muted" style="margin-bottom:12px;">Aion 深海青蓝主题</div>
                <div class="option-grid-2" style="margin-bottom:14px;">
                  <button class="choice-card ${state.theme !== 'dark' ? 'selected' : ''}" data-set-theme="light">
                    <div style="font-weight:600;">${icon('sun', 14)} 浅色模式 (Light)</div>
                    <div class="tiny meta" style="margin-top:4px;">浅底深青</div>
                  </button>
                  <button class="choice-card ${state.theme === 'dark' ? 'selected' : ''}" data-set-theme="dark">
                    <div style="font-weight:600;">${icon('moon', 14)} 深色模式 (Dark)</div>
                    <div class="tiny meta" style="margin-top:4px;">深底亮青</div>
                  </button>
                </div>
                <div class="option-grid-2">
                  <button class="choice-card ${state.fontStyle !== 'anthropic' ? 'selected' : ''}" data-set-font="aion">
                    <div style="font-weight:600;">Aion · 研发工作台</div>
                    <div class="tiny meta" style="margin-top:4px;">Outfit + DM Sans 现代无衬线</div>
                  </button>
                  <button class="choice-card ${state.fontStyle === 'anthropic' ? 'selected' : ''}" data-set-font="anthropic">
                    <div style="font-weight:600;font-family:Georgia,serif;">Hello 你好 · Editorial</div>
                    <div class="tiny meta" style="margin-top:4px;">温润阅读衬线风格</div>
                  </button>
                </div>
              </div>`
                : sec === 'channels'
                  ? `
              <h1 class="page-h1" style="margin-bottom:8px;">消息渠道与工作区 ACL 绑定</h1>
              <p class="page-sub" style="margin-bottom:20px;">将外部 IM 入口绑定至指定 Workspace 或 Session，严格执行群聊话题与 Owner 身份校验</p>
              <div class="flat-list">
                ${state.channels
                  .map(
                    (ch) => `
                  <div class="flat-row">
                    <div>
                      <div style="display:flex;align-items:center;gap:8px;">
                        <strong>${esc(ch.name)}</strong>
                        <span class="chip ${ch.connected ? 'success' : ''}">${ch.connected ? '已连接' : '可接入'}</span>
                      </div>
                      <div class="small muted" style="margin-top:4px;">绑定工作区：<code>${esc(ch.boundWorkspace)}</code> · ACL 策略：${esc(ch.aclRule)}</div>
                    </div>
                    <span class="tiny meta">${esc(ch.route)}</span>
                  </div>`
                  )
                  .join('')}
              </div>`
                  : sec === 'devices'
                    ? `
              <h1 class="page-h1" style="margin-bottom:8px;">研发工具访问边界</h1>

              <p class="page-sub">工作区状态保存在当前浏览器。桌面和移动入口可在同一来源读取这份状态。</p>
              <div class="flat-list">
                <div class="flat-row"><strong>CI 日志</strong><span class="chip">样例只读</span></div>
                <div class="flat-row"><strong>发布门禁</strong><span class="chip warning">人工审批</span></div>
              </div>`
                    : sec === 'profile'
                      ? `
              <h1 class="page-h1" style="margin-bottom:16px;">个人称呼</h1>
              <div style="display:flex;flex-direction:column;gap:14px;">
                <div>
                  <label class="small muted" style="display:block;margin-bottom:4px;">助手对你的称呼</label>
                  <input class="input" id="owner-address-input" value="${esc(state.ownerProfile.preferredAddress)}" />
                </div>
                <button class="btn primary" id="save-owner-btn" style="align-self:flex-start;">保存称呼设置</button>
              </div>`
                      : sec === 'models'
                        ? `
              <h1 class="page-h1" style="margin-bottom:8px;">演示回复方式</h1>
              <p class="page-sub" style="margin-bottom:18px;">在助手设置里选择场景演示或简短回执。</p>
              ${state.usageStats.providers
                .map(
                  (p) => `
                <div style="padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--border);margin-bottom:10px;">
                  <div style="display:flex;justify-content:space-between;">
                    <strong>${esc(p.name)}</strong>
                    <span class="chip ${p.enabled ? 'success' : ''}">${p.enabled ? 'Active' : 'Disabled'}</span>
                  </div>
                  <div class="small mono muted" style="margin-top:4px;">标识：${esc(p.model)} · 来源：${esc(p.endpoint)}</div>
                </div>`
                )
                .join('')}`
                        : `
              <h1 class="page-h1" style="margin-bottom:8px;">执行边界与关于 Aion</h1>

              <p class="page-sub">jackp0t 的研发效能个人助手项目演示。通过 CI 分诊、发布协作与人工审批串联工作流。</p>
              <a class="aion-button" href="#/profile">查看项目介绍</a>`
            }
          </div>
        </div>
      </div>`;
  }

  return {
    esc,
    icon,
    dotAvatar,
    renderMd,
    kindLabel,
    renderDotChat,
    renderGroupChat,
    renderContextSheet,
    renderBotsTeam,
    renderWork,
    renderAttentionPage,
    renderMemory,
    renderCapabilities,
    renderUsage,
    renderSettings,
  };
})();
