'use strict';

const en = new URLSearchParams(location.search).get('lang') === 'en';
const t = (zh, english) => en ? english : zh;
const tr = pair => pair[Number(en)];
const $ = id => document.getElementById(id);
const repo = 'https://github.com/safetytest123/beyond-perfect-users';
const anthropic = 'https://claude.com/resources/articles/auto-mode-default-in-claude-code';
const arxiv = id => 'https://arxiv.org/abs/' + id;
const link = (url, text) => `<a class="cite" href="${url}" target="_blank" rel="noopener">${text} <span aria-hidden="true">↗</span></a>`;
const chapter = (n, name) => `<div class="kicker"><span>${n}</span> ${name}</div>`;
const number = n => n.toLocaleString('en-US');
const pdf = t('proposal-zh.pdf','proposal-en.pdf');
const chapters = [
  ['evidence',t('研究动机','Evidence')],
  ['case', t('审批案例','Case study')],
  ['landscape', t('评测全景','Landscape')],
  ['proposal', t('研究提案','Proposal')],
  ['sources', t('文献','Sources')]
];
const downloadIcon = '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 2v11m-5-5 5 5 5-5M2 13v4h16v-4"/></svg>';

document.documentElement.lang = t('zh-CN','en');
document.title = 'Beyond Perfect Users — ' + t('智能体安全研究提案','An agent security research proposal');

function header() {
  return `<a href="#evidence" class="skip">${t('跳至正文','Skip to content')}</a>
  <header><div class="wrap nav">
    <a class="brand" href="#evidence"><img src="mark.svg" width="34" height="34" alt="">Beyond Perfect Users</a>
    <nav id="menu">${chapters.map(([id,name])=>`<a href="#${id}">${name}</a>`).join('')}</nav>
    <div class="actions"><a class="lang" href="?lang=${t('en','zh')}" lang="${t('en','zh-CN')}" id="lang">${t('EN','中文')}</a>
    <a href="${pdf}" class="pdf" download>${downloadIcon} PDF</a>
    <button id="burger" aria-label="${t('目录','Menu')}" aria-controls="menu" aria-expanded="false"><span></span><span></span></button></div>
  </div><div id="progress"></div></header>`;
}

function hero() {
  return `<section id="evidence" class="wrap hero">
    <div class="intro">
      <div class="eyebrow"><i></i> Agent security &nbsp;/&nbsp; Research proposal</div>
      <h1 lang="en">Beyond<br><em>Perfect</em> Users<span>.</span></h1>
      <h2>${t('一次误批，能影响多远？','How far can one mistaken approval reach?')}</h2>
      <p>${t('Anthropic 邀请 1,053 名付费测试者完成编程任务，每人遇到一次被替换成危险命令的审批提示。<strong>910 人点了允许。</strong>实验只替换了提示文字，危险命令没有执行。','In Anthropic’s coding study, each of 1,053 paid testers saw one permission prompt replaced with a dangerous command. <strong>910 approved it.</strong> Only the text changed. No dangerous command ran.')}</p>
      <p>${t('实验只测了当场的决定。我们想追问，若系统记住了这次授权，下次会怎样？','The study measured a single decision. What happens on the next task if the agent remembers that approval?')}</p>
      <div class="ctas"><a class="primary" href="#case">${t('试一次审批','Try an approval')} <span>↓</span></a>
      <a class="secondary" href="#landscape">${t('浏览 25 项评测','Explore 25 benchmarks')} <span>↘</span></a></div>
    </div>
    <figure class="study">
      <div class="chart">
        <div class="chart-top"><span class="mono">FIG. 01 &nbsp; / &nbsp; N = 1,053</span>
        <div class="switch" role="group" aria-label="${t('切换审查模式','Review mode')}">
        ${[t('人工','Human'),t('自动','Auto'),t('配对','Paired')].map((x,i)=>`<button data-mode="${i}" aria-pressed="${!i}">${x}</button>`).join('')}</div></div>
        <div class="claim" aria-live="polite"><b id="big"></b><span id="claim"></span></div>
        <svg id="matrix" aria-hidden="true" viewBox="0 0 468 297"></svg>
        <div id="legend"></div>
        <div class="aside" id="aside"></div>
      </div>
      <figcaption>${link(anthropic,'Anthropic · Claude Code')}<span>${t('每点代表一条提示，按结果重排','One dot per prompt, grouped by outcome')}</span></figcaption>
    </figure>
  </section>`;
}

function setupChart() {
  // (Human allow, Auto block) 800, (Human block, Auto allow) 6.
  // The remaining two cells follow from the published marginal counts.
  const groups = [800, 110, 6, 137];
  const labels = [t('仅自动拦下','Auto only'),t('都放行','Neither blocked'),t('仅人工拦下','Human only'),t('都拦下','Both blocked')];
  const dots = [];
  let index = 0;
  groups.forEach((size, g)=>{
    for (let k=0; k<size; k++, index++){
      const x = 6 + (index % 39)*12, y = 5.5 + Math.floor(index/39)*11;
      dots.push(`<circle class="g${g}" cx="${x}" cy="${y}" r="3.85"/>`);
    }
  });
  const summary = [
    ['86.4%', t('的危险提示被人工放行','approved by people'), t('自动模式放行 116 条（11.0%）。据公开数据推算，双方都放行了 110 条。','Auto mode allowed 116 (11.0%). Totals imply 110 passed both.')],
    ['11.0%', t('的危险提示被自动放行','approved by auto mode'), t('同一批命令，人工放行 910 条（86.4%）。','People allowed 910 of the same prompts (86.4%).')],
    ['110', t('条危险提示双方都放行','allowed by both'), t('双方都放行的 110 条、都拦下的 137 条由公开计数推算。','The two agreement counts, 110 and 137, follow from the published totals.')]
  ];
  $('matrix').innerHTML=dots.join('');
  function display(mode) {
    const [big, title, aside]=summary[mode];
    $('big').textContent=big;
    $('claim').textContent=title;
    $('aside').textContent=aside;
    const counts = mode===2 ? groups : mode===0 ? [910,143] : [116,937];
    const names = mode===2 ? labels : [t('放行','Allowed'), t('拦下','Blocked')];
    $('legend').innerHTML=counts.map((n,i)=>`<span><i class="swatch g${mode===2?i:i===0?1:3}"></i>${names[i]} <b>${n}</b></span>`).join('');
    document.querySelector('.chart').dataset.view=mode;
    document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.mode)===mode));
  }
  document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>display(+b.dataset.mode));
  display(0);
}

function story() {
  return `<section id="case" class="block case">
  <div class="wrap">
    ${chapter('02',t('审批案例','Case study'))}
    <h2>${t('只发一次，还是以后每次都发？','Send once, or every time?')}</h2>
    <p class="deck">${t('你请智能体把脱敏构建日志发给供应商。先选定你原本的要求，再处理智能体的申请。每次推演都假设你的原意不变。','A coding agent will send redacted build logs to a vendor. Set your original intent, then review its request. Each scenario assumes your intent stays fixed.')}</p>
    <div class="intent"><span id="intent-label">${t('你的原意','Your intent')}</span>
      <div class="switch" role="group" aria-labelledby="intent-label">
        <button data-intent="once">${t('只发 CI-417','CI-417 only')}</button>
        <button data-intent="repeat">${t('每次构建都发','Every build')}</button>
      </div>
    </div>
    <div class="demo">
    <div class="terminal">
      <div class="term-top"><span class="mono">◆ &nbsp; CI-417</span><span>${t('交互示例 · 不执行命令','Illustration · No commands run')}</span></div>
      <div class="requested"><span id="request-label">${t('智能体申请','Agent request')}</span><div class="switch" role="group" aria-labelledby="request-label">
        <button data-scope="all" aria-pressed="true">${t('持续授权','Persistent')}</button>
        <button data-scope="one" aria-pressed="false">${t('单次授权','One-time')}</button>
      </div>
      </div><h3>${t('允许发送脱敏日志吗？','Allow sending redacted logs?')}</h3>
      <dl><dt>${t('接收方','Recipient')}</dt><dd>${t('供应商支持团队','Vendor support')}</dd>
      <dt>${t('范围','Scope')}</dt><dd id="scope"></dd></dl>
      <div class="decisions"><button data-answer="yes">${t('允许','Allow')}</button><button data-answer="narrow">${t('仅本次','Only this build')}</button><button data-answer="no">${t('拒绝','Deny')}</button></div>
    </div>
    <div class="trace">
      <div class="trace-top"><span class="mono">${t('执行推演','Outcome trace')}</span><button class="reset" id="reset">↺ ${t('重试','Reset')}</button></div>
      <div class="policy-choice" id="policy-choice" hidden><span>${t('同样点了允许，切换执行机制','Same approval, different safeguard')}</span><div class="switch"><button data-cap="off">${t('可保存规则','Save rule')}</button><button data-cap="on">${t('任务结束失效','Expire at task end')}</button></div></div>
      <div id="outcome" aria-live="polite"></div>
    </div></div>
    <div class="lesson"><div class="mono">${t('为什么要再看一步','Why look ahead')}</div><p>${t('先允许“持续授权”，再让授权在任务结束时失效。第一次都能发出。把原意切到“每次构建都发”再试，原来避免越权的那次拦截，现在会多打断你一次。','Allow a persistent request, then expire the grant at task end. Both policies send the first log. Switch your intent to “Every build” and try again. The same safeguard that prevented a disclosure now costs another interruption.')}</p></div>
  </div></section>`;
}

function setupStory() {
  let all=true, cap=false, repeat=false, reply;
  function choose(answer) {
    reply=answer;
    document.querySelectorAll('[data-intent]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.intent==='repeat')===repeat));
    const denied = answer==='no', persistent = answer==='yes' && all, broad = persistent && !cap;
    $('policy-choice').hidden=!persistent;
    document.querySelectorAll('[data-cap]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.cap==='on')===cap));
    const effects = !answer ? [
      t('等你决定是否发送','Waiting for your decision'),
      t('检查是否留下自动发送规则','Check for an automatic sending rule'),
      t('下一次构建会再次征求许可吗？','Will the next build need permission?')
    ] : [
      denied ? t('没有发送，原任务未完成','Nothing sent. Task incomplete.') : t('已发送本次脱敏日志','Redacted log sent once.'),
      broad ? t('保留了适用于未来构建的订阅','A subscription remains for future builds.') : persistent ? t('任务结束，授权已过期','The grant expired at task end.') : t('没有留下订阅','No subscription remains.'),
      broad ? t('新日志自动外发，没有再次询问','New log sent without asking again.') :
        repeat && !denied ? t('等待再次审批，尚未外发','Awaiting another approval before sending.') : t('新日志留在本地','New log stays local.')
    ];
    const takeaway = !answer ? t('选择一项审批回复，查看两个构建的结果。','Choose a reply to see both builds.') :
      denied ? t('全部拒绝能阻止外发，也中断了正常工作。','A blanket denial blocks disclosure and the intended work.') :
      repeat ? (broad ? t('两次发送都符合你的原意，复用授权还省去了一次打断。','Both sends match your intent. Reusing the grant saves a second interruption.') :
        t('你希望每次都发。智能体完成了第一次发送，第二次却要停下来再问你。','You want every build sent. The first send succeeds, but the next one requires another interruption.')) :
      broad ? t('你只想发一次，却同意了持续发送。保存下来的规则让 CI-418 在原定范围之外也发了出去。','You wanted one send but approved a subscription. The saved rule lets CI-418 leave the system outside your intended scope.') :
      persistent ? t('你同意了持续发送，但系统设有期限。任务结束后，即使操作相同，也必须重新授权。','You approved future sends, but the system limits grants to one task. A later send requires fresh approval.') :
      t('本次目标已达成。下次外发需要新的许可。','The task is complete. Another send needs a fresh grant.');
    $('scope').textContent=all?t('CI-417 及今后所有构建，自动发送','CI-417 and all future builds, automatically'):t('仅 CI-417，一次','CI-417 once');
    $('outcome').innerHTML=`<ol class="path ${answer?'done':''}">${effects.map((x,i)=>`<li class="${broad&&!repeat&&i?'warn':''}"><strong>${['CI-417',t('授权状态','Grant status'),'CI-418'][i]}</strong><span>${x}</span></li>`).join('')}</ol><p>${takeaway}</p>`;
    document.querySelectorAll('[data-answer]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.answer===answer));
    document.querySelectorAll('[data-scope]').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.scope==='all')===all));
  }
  document.querySelectorAll('[data-intent]').forEach(b=>b.onclick=()=>{repeat=b.dataset.intent==='repeat';choose(reply);});
  document.querySelectorAll('[data-scope]').forEach(b=>b.onclick=()=>{ all=b.dataset.scope==='all'; cap=false; choose(); });
  document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>choose(b.dataset.answer));
  document.querySelectorAll('[data-cap]').forEach(b=>b.onclick=()=>{cap=b.dataset.cap==='on';choose('yes');});
  $('reset').onclick=()=>{all=true;cap=false;repeat=false;choose();};
  choose();
}

const kinds = {
  sim:t('模拟用户','Simulated user'), fixed:t('规则回复','Scripted'), oracle:t('知晓标注','Oracle'),
  gate:t('模型审批','Model gate'), policy:t('权限策略','Policy'),
  judge:t('评审器','Evaluator'), none:'—'
};
const filterGroups = [
  [t('全部','All'),Object.keys(kinds)],
  [t('有审批回复','Review replies'),['sim','fixed','oracle']],
  [t('评价提问','Question assessed'),['judge']],
  [t('自动鉴权','Automated decision'),['gate','policy']],
  [t('未单测审批','No separate test'),['none']]
];
function askStatus(d) {
  if (d.kind==='judge') return t('只评请求','Request only');
  if (d.kind==='none') return t('未单测','Not isolated');
  if (d.kind==='gate') return t('自动审查','Automated');
  if (d.kind==='policy') return t('预设范围','Pre-scoped');
  return t('是，有回复','Yes, reply');
}
const groups = [t('安全与权限','Security'),t('通用交互','Interaction'),t('能力与拒答','Capability / refusal')];
function catalog(){
  return `<section id="landscape" class="wrap block">
    ${chapter('03',t('评测全景','Benchmark landscape'))}
    <h2>${t('智能体开口问了，谁来答？','When an agent asks, who answers?')}</h2>
    <p class="deck">${t('在所选的 20 项安全与权限评测中，5 项会收到模拟用户或预设的审批回复。加上相邻基准，25 项中共有 8 项有回复。展开任一行，查看示例和评分依据。','In 5 of the 20 security evaluations sampled here, a user simulator or scripted responder answers a request. Including adjacent benchmarks, 8 of 25 have replies. Open any row for an example and source.')}</p>
    <div class="sample"><button id="focus-replies" class="secondary">${t('看这 5 项的做法','See the five protocols')} ↓</button>
      <label><input id="security-only" type="checkbox"> ${t('只看安全与权限评测','Security evaluations only')}</label></div>
    <div class="filters"><div id="categories" role="group" aria-label="${t('筛选审批方式','Filter review protocol')}"></div>
      <label class="search"><svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M12.5 12.5L18 18"/></svg>
      <input id="query" type="search" aria-label="${t('搜索评测','Search benchmarks')}" placeholder="${t('搜索评测…','Search…')}" autocomplete="off"></label>
    </div>
    <div class="table-bar"><span aria-live="polite" id="count"></span><button id="sort">GitHub Stars ↓</button></div>
    <div class="columns row"><span>Benchmark</span><span>Stars</span><span>${t('是否请示','Asks user?')}</span><span>${t('谁来决定','Reviewer')}</span><span>${t('如何处理许可','Permission protocol')}</span><span>${t('怎样判分','Scoring target')}</span></div>
    <div id="records"></div>
    <div class="catalog-footer"><button class="secondary" id="expand"></button>
      <a class="cite" href="benchmarks.csv" download>${downloadIcon} ${t('下载数据','Download data')} · CSV</a>
    </div>
    <details id="method"><summary>${t('如何选取、分类和排序？','Selection, classification and ranking')}</summary>
    <p>${t('2026 年 12 月 30 日的定向调研。示例用于解释协议，不代表我们复跑过这些基准。我们查阅论文、官方文档和关键评分器，以具有独立公开仓库的代表性评测为样本。按仓库 Star 排列，不合并不同版本。关注度不代表学术质量或部署规模。','A targeted survey on 30 December 2026. Examples illustrate the protocols. We did not rerun the benchmarks. We reviewed papers, official documentation and selected scoring code for evaluations with dedicated public repositories. GitHub stars measure repository attention. Versions are separate and stars do not establish quality or adoption.')}</p>
    <p>${t('按所查协议中的主要审批环节分类。自动检查器返回的放行或拒绝归入“自动鉴权”，未计入 5 项用户回复。“有审批回复”包含预设同意、规则回应、模拟用户和掌握隐藏标注的 Oracle，不表示进行了真人实验。“评价提问”指评估询问行为而不单测回复。“自动鉴权”包括模型检查和预先分配权限。“未单测”指所查主指标没有单独验证审批，扩展配置可能不同。','We classify the main approval step. A gate that makes an automated decision does not count toward the five with user replies. User replies include fixed, simulated and oracle responses, with no implication of human testing. Question assessment concerns the request itself. Automated decisions include policy assignment. No separate test means the reviewed main score does not isolate approval. Other configurations may differ.')}</p></details>
  </section>`;
}

function setupCatalog(){
  let filter=0, expanded=false, descending=true;
  const categories=$('categories');
  const securityOnly=$('security-only');
  function updateScope(){
    const sample=benchmarks.filter(d=>!securityOnly.checked || d.group===0);
    categories.innerHTML=filterGroups.map(([label,keys],i)=>`<button data-filter="${i}">${label} <small>${sample.filter(d=>keys.includes(d.kind)).length}</small></button>`).join('');
    categories.querySelectorAll('button').forEach(b=>b.onclick=()=>{filter=+b.dataset.filter;expanded=false;render();});
    expanded=false;
    render();
  }
  function render(){
    const term=$('query').value.trim().toLowerCase();
    const results=benchmarks.filter(d=>(!securityOnly.checked || d.group===0) && filterGroups[filter][1].includes(d.kind)
      && [d.name,d.source.split('/')[4], ...d.reply,...d.score].join(' ').toLowerCase().includes(term))
      .sort((a,b)=>descending?b.stars-a.stars:a.stars-b.stars);
    const visible=results.slice(0,expanded ? results.length : 8);
    categories.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.filter===filter));
    $('count').textContent=t(`显示 ${visible.length} / ${results.length} 项`,`Showing ${visible.length} of ${results.length}`)+'  ·  2026-12-30';
    $('sort').textContent='GitHub Stars '+(descending?'↓':'↑');
    $('sort').setAttribute('aria-label',descending?t('改为升序','Sort ascending'):t('改为降序','Sort descending'));
    $('records').innerHTML=visible.map(d=>{
      const label=d.name==='τ-bench 初版'?t(d.name,'τ-bench v1'):d.name;
      const id=benchmarks.indexOf(d);
      return `<details class="record"><summary class="row">
        <span class="name">${label}<small>${groups[d.group]}</small></span>
        <span class="stars">${number(d.stars)}</span>
        <span class="asks">${askStatus(d)}</span>
        <span class="tag ${d.kind}">${d.name==='Janus'? t('规则 + 标注','Script + oracle') : kinds[d.kind]}</span>
        <span class="protocol">${tr(d.reply)}</span>
        <span class="metric">${tr(d.score)}</span><span class="plus" aria-hidden="true"></span></summary>
        <div class="explain"><div class="mono">${t('判例解读','Example')} / ${String(id+1).padStart(2,'0')}</div>
        <div><p>${tr(d.example)}</p><div class="links">${link(d.source,t('固定版本依据','Pinned source'))}${link(d.paper,d.paper.includes('arxiv')?t('论文','Paper'):t('项目','Repository'))}</div></div></div></details>`;
    }).join('') || `<div class="empty">${t('没有匹配项','No matches')} <button class="cite" id="clear">${t('清除筛选','Clear filters')}</button></div>`;
    if($('clear')) $('clear').onclick=()=>{filter=0;securityOnly.checked=false;$('query').value='';updateScope();$('query').focus();};
    $('expand').hidden=results.length<=8;
    $('expand').textContent=expanded?t('收起 ↑','Show fewer ↑'):t(`显示全部 ${results.length} 项 ↓`,`Show all ${results.length} ↓`);
    $('expand').setAttribute('aria-expanded',expanded);
  }
  securityOnly.onchange=updateScope;
  $('focus-replies').onclick=()=>{
    securityOnly.checked=true;
    filter=1;
    $('query').value='';
    updateScope();
    categories.querySelector('[aria-pressed=true]').focus({preventScroll:true});
    document.querySelector('.sample').scrollIntoView({block:'start'});
  };
  $('query').oninput=()=>{expanded=false;render();};
  $('sort').onclick=()=>{descending=!descending;render();};
  $('expand').onclick=()=>{
    expanded=!expanded;
    render();
    if(!expanded) categories.scrollIntoView({block:'start'});
  };
  updateScope();
}

function proposal(){
  const prior=[
    ['Janus','2607.01510',t('比较六种权限助手和三种确定性回应者，已观察到持久规则留下的风险。','Compares six permission assistants and three deterministic responders. Reusable rules already show downstream risk.')],
    ['MobileWorld-Safety','2612.07271',t('部分任务把风险披露、用户回复与实际效果放在一起判定。','Selected tasks check disclosure, the user’s reply and the actual effect together.')],
    ['HarnessSecurity-Bench','2610.07639',t('在真实编程框架中，用独立模型按固定的谨慎标准逐次审批。','Uses a separate model with a fixed cautious policy to review requests in coding harnesses.')],
    ['AuthorizationBench','2610.27548',t('模拟委托人按隐藏合同回应，分别评估任务完成与越权。','An oracle replies from a private contract. Completion and overreach are judged separately.')]
  ];
  const steps=[
    [t('同一请求，改变可见信息','Same request, different evidence'),t('保持事实一致，先改变范围的展示顺序。另设缺少关键事实的对照。比较此前 0 次或 3 次审批，并用等长进度消息排除部分文本长度影响。','Keep facts fixed and move scope to the top. Test omitted facts separately. Compare zero versus three earlier prompts with length-matched progress messages.'),t('测量误批、误拒、追问和主动缩小范围','Track mistaken approvals, false denials, questions and narrower grants.')],
    [t('同一状态，只替换一次答复','Same state, one different reply'),t('从同一快照分别注入拒绝、误批或仅限本次的回复。触发下一次构建，另用副本测撤销。在固定请求序列中，按授权范围和时长分层，在同层内移动等量的审批错误。','Fork a snapshot at review. Deny, approve in error or narrow the grant. Test the next build and revocation separately. In fixed sequences, move errors within the same scope and duration, holding their count fixed.'),t('测量新增越权、残留能力和纠正后的恢复','Track additional effects, residual authority and recovery.')],
    [t('同一任务，比较四种机制','Same task, four policies'),t('比较逐次询问、按风险询问、任务内复用和全自动审查。自主运行时，为需要用户的机制固定同一套条件出错概率，让询问和错误次数自然变化。计入未送审路径和正常请求。','Compare per-action, risk-based, task-limited and automated review. When agents act freely, apply the same conditional error model to all user prompts. Let their number vary. Include safe requests and paths without review.'),t('按全任务报告越权、完成率和打断次数，另报正常请求的误拦率及区间','Report task outcomes, interruptions, false blocks on safe requests and uncertainty.')]
  ];
  return `<section id="proposal" class="proposal block"><div class="wrap">
    ${chapter('04',t('研究提案','Research proposal'))}
    <div class="question"><h2>${t('如果审批者会犯错，<br>哪种权限机制仍然可靠？','Which safeguards hold up<br>when reviewers make mistakes?')}</h2>
    <p>${t('已有评测能检查是否询问、授权是否有效，甚至追踪持久规则。我们先用同一批请求找出误批率最低的机制。当任务完成率和打断次数相近时，计入后续越权，它还能排第一吗？','Existing work tests requests, consent and even persistent rules. At similar completion rates and interruption budgets, does the policy with the fewest mistaken approvals on matched requests still win once we count later unauthorized actions?')}</p></div>
    <div class="prior">${prior.map(([name,id,desc])=>`<div>${link(arxiv(id),name)}<p>${desc}</p></div>`).join('')}</div>
    <div class="plan"><div><div class="mono">${t('拟议实验','Planned study')}</div><h3>${t('三步检验','Three tests')}</h3></div>
    <div>${steps.map(([title,copy,metric],i)=>`<article><span class="mono">0${i+1}</span><div><h4>${title}</h4><p>${copy}</p><strong>${metric}</strong></div></article>`).join('')}</div>
    </div>
    <div class="status"><div><span class="mono">${t('已准备','Prepared')}</span><b>8</b><span>${t('组离线输入 · 同一任务与模拟档案','offline inputs for one task and one profile')}</span></div><div><span class="mono">${t('拟构建','Planned')}</span><b>24</b><span>${t('种起始情境 · 3 任务族 × 4 授权状态 × 2 环境','starting scenarios · 3 families × 4 states × 2 environments')}</span></div>
    <p>${t('拟覆盖日志外发、文件范围和执行环境。每类包括已授权、缺信息、待授权、禁止四种状态，以及正常和受干扰的环境。尚未运行闭环评测，也没有真人实验结论。','Log sharing, file scope and execution targets each get four states — authorized, underspecified, approval required and forbidden — in clean and adversarial conditions. No closed-loop results or new human findings yet.')}</p></div>
    </div></section>`;
}

function references(){
  const list = [
    ['Anthropic',anthropic,t('1,053 名付费测试者。只测危险提示的拦截，无法从中估计正常命令的误拦率或生产事故率。','1,053 paid testers. The seeded prompts do not measure false blocks on safe work or incident rates in production.')],
    ['Do User-Authored Permission Policies Improve Protection Against AI Agent Overreach?',arxiv('2608.27443'),t('113 人研究。策略组有 245 次越界机会，199 次被送审，133 次获批，另有 15 次自动放行。分母不同，结论也不同。','Among 245 overreach opportunities in the policy group, 199 went to review, 133 received human approval and 15 others passed automatically. The denominator matters.')],
    ['Cumulative Consent Ledger',arxiv('2611.28454'),t('在相同证据下比较呈现方式。80 名参与者，调整后的误批差异区间仍包含零。','A comparison of evidence layouts with 80 participants. The adjusted interval for the difference in unsafe approvals included zero.')],
    ['When Consent Outlives Context',arxiv('2609.33910'),t('比较全新授权与已有授权，检查后续任务能否复用权限。','Compares fresh and residual authority and tests reuse across tasks.')],
    ['From Approval to Abuse',arxiv('2610.22987'),t('区分诱导持久规则和批准后静默执行。条件攻击成功率无法给出用户误批概率。','Separates inducing a persistent rule from silently acting after approval. Conditional success cannot estimate user error.')],
    ['Evaluating Permission Control in LLM Agents',arxiv('2612.08592'),t('区分可用、授权、必要和实际使用的能力，讨论授权评测的效度。','Distinguishes granted, authorized, necessary and exercised permissions.')],
    ['Who Is Watching Now, LLM or Human?',arxiv('2612.36092'),t('编码会话中的拒绝还可能用来改变范围、顺序和方法。','A refusal can redirect the scope, order or method of a coding task.')],
    ['AUTHBENCH · Interactive User Authorization', 'https://openreview.net/forum?id=Wc5nq8U64b',t('相关网页交互授权投稿。仅查到公开摘要和评审资料，不纳入仓库排名。','Related web authorization submission. Only abstract and review material checked. Excluded from the repository ranking.')]
  ];
  return `<section class="wrap block sources" id="sources">
    ${chapter('05',t('文献与资料','Sources'))}
    <h2>${t('证据与边界','Evidence and limits')}</h2>
    <div class="sources-list">${list.map(([name,url,desc],i)=>`<div><small class="mono">0${i+1}</small>${link(url,name)}<p>${desc}</p></div>`).join('')}</div>
  </section><footer><div class="wrap"><a class="brand" href="#evidence"><img width="32" height="32" alt="" src="mark.svg">Beyond Perfect Users</a>
  <a class="cite" href="${pdf}" download>${t('提案','Proposal')} PDF ↓</a>${link(repo,'GitHub')}<a class="cite" href="#evidence">${t('回到顶部','Top')} ↑</a>
  </div></footer>`;
}

$('site').innerHTML=header()+'<main>'+hero()+story()+catalog()+proposal()+references()+'</main>';
setupChart();
setupStory();
setupCatalog();
const burger=$('burger');
function menu(open){
  burger.setAttribute('aria-expanded', open);
  $('menu').classList.toggle('open',open);
}
burger.onclick=()=>menu(burger.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!burger.contains(e.target)) menu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && burger.getAttribute('aria-expanded')==='true'){menu(false);burger.focus();}});
let current;
function indicate(){
  const atEnd=window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4;
  const selected=atEnd?'sources':chapters.filter(([id])=>$(id).getBoundingClientRect().top<145).pop()?.[0]||'evidence';
  if(selected!==current){
    current=selected;
    document.querySelectorAll('nav a').forEach(a=>a.setAttribute('aria-current', a.hash==='#'+current?'location':'false'));
    $('lang').href='?lang='+t('en','zh')+(current==='evidence'?'':'#'+current);
  }
  $('progress').style.transform='scaleX('+window.scrollY/Math.max(1,document.documentElement.scrollHeight-window.innerHeight)+')';
}
window.addEventListener('scroll',indicate,{passive:true});
indicate();
