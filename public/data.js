'use strict';

// Fictional release-review fixtures for the Aion portfolio.
(() => {
  const roles = [
    {
      id: 'coordinator', name: '调度台', roleLabel: '研发工作协调', shape: 'hexagon', color: '#0f766e',
      description: '汇总发布阻塞项、组织评审并生成待确认的发布说明。',
      question: '请汇总本次发布的阻塞项，生成一份评审草稿。',
      answer: '**建议暂缓扩大灰度。** 构建和静态检查已通过，集成测试仍有一项未结。先在固定提交上重跑失败用例，再按评审清单核对回滚目标。',
      memory: ['decision', '发布检查顺序', '先核对同一提交的 CI 结果，再检查灰度告警和回滚版本。'],
    },
    {
      id: 'ci', name: '构建哨兵', roleLabel: 'CI 与测试分诊', shape: 'square', color: '#25637a',
      description: '归并流水线失败，记录首条失败证据和最小验证范围。',
      question: 'PR #218 的 CI 为什么红了？先列证据，再给复跑顺序。',
      answer: '**首个失败在 integration-test 的缓存一致性用例。** 两次运行使用的提交相同，但缓存键不同。先用空缓存重跑该用例，再在相同运行器上对照上一稳定提交。',
      memory: ['fact', '比较 CI 结果的前置条件', '比较前固定提交、运行器版本与依赖锁文件，并记录是否命中缓存。'],
    },
    {
      id: 'reviewer', name: '变更审阅', roleLabel: '发布门禁与回滚复核', shape: 'spark', color: '#7262a3',
      description: '复核发布门槛和回滚目标，检查审批范围是否与草稿一致。',
      question: '请复核这次灰度发布的验收和回滚门槛。',
      answer: '验收使用同一构建产物的校验值。灰度先覆盖 5% 样例流量并观察 15 分钟。超出样例阈值时暂停扩大范围，将回滚目标交由发布负责人确认。',
      memory: ['decision', '初次灰度的观察窗口', '用 5% 样例流量观察 15 分钟，审批预览需记录回滚目标。'],
    },
    {
      id: 'docs', name: '研记', roleLabel: '工程知识与交接', shape: 'wedge', color: '#976134',
      description: '把核验步骤、待办和责任人整理成可复用的工程记录。',
      question: '把 409 冲突回归的验收步骤写成团队交接清单。',
      answer: '先让两个会话基于同一版本编辑，提交其中一份后用旧版本提交另一份。验收时确认冲突提示出现、旧草稿仍在，并记录更新前后的版本号。',
      memory: ['lesson', '工作区并发编辑的验收', '冲突时保留本地草稿，重试前展示最新版本与版本号。'],
    },
  ];

  const dots = roles.map((role, index) => ({
    id: role.id, name: role.name, roleLabel: role.roleLabel, shape: role.shape, color: role.color,
    status: index === 0 || role.id === 'reviewer' ? 'attention' : 'idle',
    isDefault: index === 0, modelId: 'demo-guided', modelLabel: '场景演示',
    workspaceJid: 'aion:' + role.id, executionMode: index === 0 ? 'host' : 'docker',
    description: role.description, quickPrompts: [role.question],
    skills: ['发布检查清单', '工作区记忆'],
    mcps: ['样例 CI 记录', '审批预览'],
    policyGates: {
      readAuto: '读取当前工作区的样例日志、检查项和团队决策。',
      approval: '报告归档和发布门禁变更需要人工确认。',
      blocked: '生产凭证、部署权限与工作区外文件不可访问。',
    },
  }));

  const conversations = Object.fromEntries(roles.map(({ id, question, answer }) => [id, [
    { id: id + '-request', role: 'user', content: question, time: '10:04' },
    {
      id: id + '-reply', role: 'assistant', content: answer, model: '场景演示', time: '10:05',
      toolTraces: [{ tool: 'read_fixture', summary: '读取当前场景的样例记录' }],
      memoryBadge: '引用工作区记忆 r1',
      ...(id === 'coordinator' ? { approvalId: 'ap-release-draft' } : {}),
    },
  ]]));

  const memories = Object.fromEntries(roles.map(({ id, memory: [kind, title, content] }) => {
    const workspaceJid = 'aion:' + id;
    return [workspaceJid, {
      storeRevision: 1,
      items: [{
        id: 'memory-' + id, workspaceJid, kind, title, content,
        canonicalKey: 'aion.' + id + '.checklist', status: 'active',
        confidence: 1, importance: 0.9, revision: 1, updatedAt: '10:00',
        provenance: { sourceType: 'demo_fixture', sourceId: id + '-request', sessionId: workspaceJid, observedAt: '10:00' },
        versions: [{ revision: 1, changeType: 'create', content, createdAt: '10:00' }],
      }],
    }];
  }));

  const initialState = {
    theme: 'light',
    fontStyle: 'aion',
    followUpMode: 'queue',
    railCollapsed: false,
    settingsSection: 'general',
    workTab: 'all',
    selectedGoalId: 'goal-release-draft',
    memoryWorkspaceJid: 'aion:coordinator',
    memoryKindFilter: 'all',
    memorySearch: '',
    selectedMemoryId: null,
    memoryConflictAlert: null,
    groupDispatch: true,
    mentionPopoverOpen: false,
    selectedMentions: [],
    sendingChatId: null,
    sheet: { open: false, mode: 'dot-detail', targetId: 'coordinator', subTab: 'capabilities' },
    ownerProfile: { workspaceJid: 'aion:coordinator', preferredAddress: 'jackp0t', onboardingState: 'completed' },
    dots,
    conversations,
    memories,
    groups: [
      {
        id: 'release-review', name: '发布评审', description: '从 CI 首条失败证据走到发布审批。',
        memberIds: ['coordinator', 'ci', 'reviewer'], usedBudget: 3, maxBudget: 6,
        events: [
          'jackp0t 发起评审并授权读取 PR #218 的样例流水线。',
          '构建哨兵提交 CI 首条失败证据，变更审阅复核灰度门槛。',
          '调度台保存发布说明草稿并创建单次归档审批。',
        ],
        messages: [
          { id: 'release-1', authorKind: 'user', content: '请检查 PR #218 的失败项、灰度门槛和回滚目标，再把评审结论送我确认。', mentions: ['ci', 'reviewer', 'coordinator'], time: '10:20' },
          { id: 'release-2', authorKind: 'bot', dotId: 'ci', handoffTag: '交接 1 · CI 分诊', content: '**集成测试仍需复跑。** 首个失败点是缓存一致性用例。已在样例检查单记录提交、运行器和缓存键，后续在同一提交复测。', time: '10:22' },
          { id: 'release-3', authorKind: 'bot', dotId: 'reviewer', handoffTag: '交接 2 · 发布复核', content: '评审意见为**暂缓扩大灰度**。等集成测试复跑通过后，从 5% 样例流量起步，观察 15 分钟。回滚目标为上一稳定构建。', time: '10:24' },
          { id: 'release-4', authorKind: 'bot', dotId: 'coordinator', handoffTag: '交接 3 · 审批草稿', content: '已将阻塞项、验收门槛与回滚目标写入发布说明草稿。审批只记录本次归档决定。', approvalId: 'ap-release-draft', time: '10:26' },
        ],
      },
      {
        id: 'ci-triage', name: 'CI 分诊复盘', description: '复盘缓存误判，将验证步骤写入团队记忆。',
        memberIds: ['ci', 'docs'], usedBudget: 2, maxBudget: 4,
        events: ['构建哨兵固定对照条件。', '研记记录回归步骤与后续负责人。'],
        messages: [
          { id: 'triage-1', authorKind: 'user', content: '整理 PR #218 的复跑结果，给出下次处理同类失败的步骤。', mentions: ['ci', 'docs'], time: '11:00' },
          { id: 'triage-2', authorKind: 'bot', dotId: 'ci', handoffTag: '交接 1 · 证据对照', content: '样例结果显示缓存键差异。复跑前先固定提交、运行器和依赖锁文件。', time: '11:03' },
          { id: 'triage-3', authorKind: 'bot', dotId: 'docs', handoffTag: '交接 2 · 交接清单', content: '已记录复跑顺序，并标注由流水线维护者复核缓存键。', time: '11:05' },
        ],
      },
    ],
    approvals: [
      {
        id: 'ap-release-draft', dotId: 'coordinator', groupId: 'release-review', linkedGoalId: 'goal-release-draft',
        categoryLabel: '发布记录归档', title: '确认归档 PR #218 发布说明',
        subtitle: '样例仓库 · 单次归档',
        description: '将当前发布评审结论登记到本地演示回执。',
        boundaryNote: '授权仅覆盖本草稿版本。发布任务继续等待集成测试结果。',
        previewContent: '# PR #218 发布评审\n\n结论：暂缓扩大灰度\n待办：在固定提交上复跑缓存用例\n门槛：5% 灰度，观察 15 分钟\n回滚目标：上一稳定构建',
        approveLabel: '确认归档', expiresAt: '草稿版本变更前', status: 'pending',
      },
      {
        id: 'ap-release-gate', dotId: 'reviewer', controlId: 'release-gate', requestedOn: true,
        categoryLabel: '发布门禁变更', title: '启用样例灰度门禁',
        subtitle: '预发布环境 · 仅修改演示开关',
        description: '模拟要求集成测试通过后才能进入灰度阶段。',
        boundaryNote: '审批范围仅限当前展示的门禁参数与目标环境。',
        previewContent: 'target: release-gate\nenvironment: staging-demo\nrequire: integration-test=passed',
        approveLabel: '批准门禁变更', expiresAt: '门禁参数变更前', status: 'pending',
      },
    ],
    goals: [
      {
        id: 'goal-release-draft', dotId: 'coordinator', title: '归档 PR #218 发布评审',
        state: 'attention', statusLabel: '草稿待审批', usedRuns: 2, maxRuns: 4, approvalId: 'ap-release-draft',
        criteria: [
          { text: '记录 CI 首条失败证据和复跑范围', done: true },
          { text: '记录灰度门槛和回滚目标', done: true },
          { text: '人工确认当前归档草稿', done: false },
        ],
        nextAction: '打开审批抽屉，核对草稿内容并决定是否归档。',
        runs: [
          { status: '草稿待审批', time: '10:26', summary: '已汇总两位助手的核查记录。' },
          { status: '检查项核对完成', time: '10:24', summary: '已复核样例灰度门槛和回滚目标。' },
        ],
      },
      {
        id: 'goal-ci-rerun', dotId: 'ci', title: '复盘缓存一致性用例',
        state: 'running', statusLabel: '待对照空缓存结果', usedRuns: 1, maxRuns: 3,
        criteria: [{ text: '锁定失败提交和运行器', done: true }, { text: '记录复跑对照结果', done: false }],
        nextAction: '先核对空缓存重跑的样例结果。',
        runs: [{ status: '完成首次分诊', time: '10:22', summary: '已确认首个失败用例。' }],
      },
    ],
    routines: [
      { id: 'routine-ci', title: '工作日 CI 汇总', cron: '30 17 * * 1-5', timezone: 'Asia/Shanghai', status: 'active', delivery: '研发工作台', prompt: '按仓库整理失败检查与待复跑项。', lastRun: '样例 · 17:30' },
      { id: 'routine-release', title: '发布前检查提醒', cron: '0 14 * * 5', timezone: 'Asia/Shanghai', status: 'paused', delivery: '发布评审会话', prompt: '检查失败项、待审批草稿与回滚目标。', lastRun: '尚未运行' },
    ],
    engineeringTools: {
      providers: [
        { id: 'fixture-ci', name: 'CI 记录', protocol: '只读样例数据', status: '可演示', controlCount: 2 },
        { id: 'fixture-release', name: '发布门禁', protocol: '本地状态模拟', status: '可演示', controlCount: 1 },
      ],
      controls: [
        { id: 'ci-digest', name: 'CI 失败摘要', scope: '样例仓库', provider: 'CI 记录', risk: 'normal', on: true, stateText: '已开启', activeLabel: '已开启', offLabel: '已关闭' },
        { id: 'review-reminder', name: '评审待办提醒', scope: '发布评审', provider: 'CI 记录', risk: 'normal', on: false, stateText: '已关闭', activeLabel: '已开启', offLabel: '已关闭' },
        { id: 'release-gate', name: '灰度发布门禁', scope: '预发布环境', provider: '发布门禁', risk: 'high', on: false, stateText: '待启用', activeLabel: '要求集成测试通过', offLabel: '待启用' },
      ],
      commands: [{ tool: 'set_control', target: 'CI 失败摘要', detail: '初始化样例配置', status: 'succeeded', time: '10:00' }],
    },
    capabilities: {
      skills: [
        { id: 'sk-triage', name: 'ci-triage', scope: '工作区', version: 'v1', desc: '保留首条失败证据并生成复跑检查单。', enabled: true },
        { id: 'sk-memory', name: 'workspace-memory', scope: '工作区', version: 'v1', desc: '记录验收门槛、决策来源和版本历史。', enabled: true },
      ],
      mcps: [{ name: 'ci-fixtures', transport: '样例映射', status: 'Active', desc: '展示 CI 读取与审批预览的工具边界。', tools: ['read_pipeline', 'preview_release'], boundDots: '构建哨兵、变更审阅' }],
      plugins: [{ name: 'aion-release-notes', version: 'v1', desc: '从评审记录整理发布说明草稿。', enabled: true }],
    },
    channels: [
      { name: '浏览器工作台', connected: true, boundWorkspace: 'aion:coordinator', aclRule: '使用当前浏览器保存演示状态', route: '桌面与移动页面' },
      { name: 'CI 通知入口', connected: false, boundWorkspace: 'aion:ci', aclRule: '样例数据仅供分诊演示', route: '待集成' },
    ],
    usageStats: {
      totalCalls: 0, totalTokens: 0,
      providers: [
        { name: '场景演示', model: 'demo-guided', endpoint: '本地样例', enabled: true, role: '按助手角色呈现参考回复', latency: '本地' },
        { name: '简短回执', model: 'demo-brief', endpoint: '本地样例', enabled: true, role: '登记问题和下一步动作', latency: '本地' },
      ],
    },
  };

  window.createInitialAionState = () => JSON.parse(JSON.stringify(initialState));

  function reply(state, assistant, text) {
    state.usageStats.totalCalls += 1;
    const workspace = state.memories[assistant.workspaceJid];
    const example = roles.find((role) => role.id === assistant.id && role.question === text);
    const receipt = `已在本次演示会话记录「${text.slice(0, 64)}」。`;
    return {
      content: assistant.modelId === 'demo-brief'
        ? receipt
        : example?.answer || `${receipt}\n\n**${assistant.name}的处理范围**：${assistant.description || assistant.roleLabel} 可先记录提交号、验收标准与下一步负责人。`,
      model: assistant.modelLabel,
      memoryBadge: workspace?.items.length ? `工作区记忆 r${workspace.storeRevision}` : '',
    };
  }

  function decideApproval(state, approvalId, decision, time) {
    const approval = state.approvals.find((item) => item.id === approvalId);
    if (approval?.status !== 'pending') return null;
    approval.status = decision;
    const assistant = state.dots.find((item) => item.id === approval.dotId);
    if (assistant) {
      assistant.status = state.approvals.some((item) => item.dotId === assistant.id && item.status === 'pending')
        ? 'attention' : 'idle';
    }

    const goal = state.goals.find((item) => item.id === approval.linkedGoalId);
    if (goal) {
      if (decision === 'approved') {
        goal.state = 'completed';
        goal.statusLabel = '已完成 · 已记录归档确认';
        goal.criteria.forEach((item) => { item.done = true; });
        goal.nextAction = '可将评审结论加入工作区记忆。';
        goal.runs.unshift({ status: '已归档审批回执', time, summary: approval.title });
      } else {
        goal.statusLabel = '待跟进 · 审批已拒绝';
        goal.nextAction = '复查审批内容，再决定是否起草新版本。';
      }
    }

    const tool = state.engineeringTools.controls.find((item) => item.id === approval.controlId);
    if (tool) {
      if (decision === 'approved') {
        tool.on = approval.requestedOn;
        tool.stateText = tool.on ? tool.activeLabel : tool.offLabel;
      }
      state.engineeringTools.commands.unshift({
        tool: 'set_control',
        target: tool.name,
        detail: decision === 'approved' ? `审批已通过 · ${tool.stateText}` : '审批已拒绝',
        status: decision === 'approved' ? 'succeeded' : 'rejected',
        time,
      });
    }
    return approval;
  }

  window.AionDemo = { reply, decideApproval };
})();
