'use strict';

window.AionBrand = (() => {
  const storageKey = 'aion-demo-state-v1';
  const logo = (size = 28) => `<svg class="aion-mark" width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true">
    <rect width="48" height="48" rx="11" fill="#0f766e"/>
    <path d="M11 34 24 12l13 22M18 26h12" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="24" cy="34" r="3" fill="#99f6e4"/>
  </svg>`;

  function profile() {
    return `
      <div class="aion-portfolio">
        <section class="aion-intro" aria-labelledby="aion-title">
          <p class="aion-byline">${logo(32)} 项目作品 · jackp0t</p>
          <h1 id="aion-title">Aion</h1>
          <h2>研发效能个人助手</h2>
          <p>把 CI 失败线索、发布检查项和待确认的变更收进同一个工作台。沿着一次发布评审，查看助手如何分派任务、保留证据，并把有副作用的操作交给人确认。</p>
          <div class="aion-actions">
            <a class="aion-button aion-primary" href="#/group/release-review">查看发布评审</a>
            <button class="aion-button" type="button" data-aion-welcome>演示指南</button>
          </div>
        </section>

        <section class="aion-cases" aria-labelledby="aion-cases-title">
          <h2 id="aion-cases-title">沿着一次发布走查</h2>
          <ol>
            <li><a href="#/chat/ci">CI 失败分诊<span>从首条失败日志定位受影响的检查项。</span></a></li>
            <li><a href="#/group/release-review">多助手评审<span>查看分工、交接记录和发布门槛。</span></a></li>
            <li><a href="#/work">人工审批与回执<span>核对变更范围，查看审批如何更新任务状态。</span></a></li>
          </ol>
        </section>
        <footer class="aion-byline">Aion · jackp0t 的项目作品 · 静态演示</footer>
      </div>`;
  }

  function openWelcome() {
    const dialog = document.createElement('dialog');
    dialog.className = 'aion-welcome';
    dialog.setAttribute('aria-labelledby', 'aion-welcome-title');
    dialog.innerHTML = `
      ${logo(44)}
      <h2 id="aion-welcome-title">欢迎体验 Aion</h2>
      <p>从发布评审群开始，依次查看 CI 分诊、评审交接和审批回执。演示操作只更新当前浏览器中的样例状态。</p>
      <div class="aion-actions">
        <a class="aion-button aion-primary" href="#/group/release-review">查看发布评审</a>
        <form method="dialog"><button class="aion-button" autofocus>关闭</button></form>
      </div>`;
    dialog.addEventListener('close', () => dialog.remove(), { once: true });
    dialog.querySelector('a').addEventListener('click', () => dialog.close());
    document.body.append(dialog);
    dialog.showModal();
  }

  return { storageKey, logo, profile, openWelcome };
})();
