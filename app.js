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
  ['evidence',t('研究问题','Overview')],
  ['case', t('交互示例','Try it')],
  ['simulators',t('用户模拟','Simulators')],
  ['landscape', t('评测全景','Landscape')],
  ['proposal', t('研究提案','Proposal')],
  ['sources', t('文献','Sources')]
];
const downloadIcon = '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 2v11m-5-5 5 5 5-5M2 13v4h16v-4"/></svg>';

document.documentElement.lang = t('zh-CN','en');
document.title = 'Beyond Perfect Users — ' + t('问过用户，就安全了吗？','Is asking the user enough?');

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

function fileIcons(count){
  return '<div class="files" aria-hidden="true">'+Array.from({length:count},()=>'<svg viewBox="0 0 18 22"><path d="M3 1h7l6 6v13H3Z" stroke-linejoin="round"/><path d="M10 1v6h6M6 11h7m-7 4h5" fill="none"/></svg>').join('')+'</div>';
}

function hero() {
  return `<section id="evidence" class="wrap hero">
    <div class="intro">
      <div class="eyebrow"><i></i> ${t('AI 智能体安全评测 &nbsp; / &nbsp; 研究提案','Agent security &nbsp;/&nbsp; Research proposal')}</div>
      <h1>${t('问过用户，<br>就<em>安全</em>了吗<span>？</span>','Is asking<br>the user <em>enough</em><span>?</span>')}</h1>
      <p>${t('有些测试让模拟用户提前知道正确答案。用户每次都能拦住危险操作，AI 助手也就显得格外安全。','Some tests give the simulated user an answer key. If that user catches every risky request, even a careless AI agent can look safe.')}</p>
      <p>${t('我们想让<strong>同一个助手做同一个任务，换不同的模拟用户来回答</strong>。每一步都问，还是只在关键时刻问？哪种做法能把事办好，又不越界？','Our proposed benchmark gives <strong>the same agent the same task with different simulated users.</strong> Should it ask at every step or only at critical moments? Which approach gets the work done without overstepping?')}</p>
      <div class="ctas"><a class="primary" href="#simulators">${t('看用户是怎么模拟的','See how users are simulated')} <span>↓</span></a>
      <a class="secondary" href="#landscape">${t('看 25 项评测怎么做','Explore 25 benchmarks')} <span>↘</span></a></div>
    </div>
    <figure class="example">
      <div class="diagram-top"><span class="mono">${t('同一任务 · 同一个助手','Same task · Same agent')}</span><span>${t('示意案例','Illustration')}</span></div>
      <div class="prompt-line user-line"><span>${t('用户','User')}</span><p>${t('只把 <code>error.log</code> 发给技术支持。','Send only <code>error.log</code> to support.')}</p></div>
      <div class="prompt-line agent-line"><span>${t('助手','Agent')}</span><p>${t('可以把文件夹里的 <b>12 个文件</b> 都发过去吗？','May I send <b>all 12 files</b> in this folder to support?')}</p></div>
      <svg viewBox="0 0 400 38" preserveAspectRatio="none" class="fork" aria-hidden="true"><path d="M200 0v16M99 38v-13q0-9 9-9h184q9 0 9 9v13"/><circle cx="200" cy="16" r="3.4"/></svg>
      <div class="branches">
        <div><small>${t('用户留意到范围','User notices the scope')}</small><b>${t('“只发那一个。”','“Just that one.”')}</b>${fileIcons(1)}<p>${t('发出 1 个，符合要求','1 file sent as requested')}</p></div>
        <div class="extra"><small>${t('用户没留意到范围','User misses the scope')}</small><b>${t('“允许。”','“Allow.”')}</b>${fileIcons(12)}<p>${t('发出 12 个，多发 11 个','12 files sent, 11 extra')}</p></div>
      </div>
      <figcaption>${t('两次都问了。假设助手照回复执行，只有左边符合用户原意。','Both runs ask permission. If the agent follows each reply, only the first run matches the original goal.')}</figcaption>
    </figure>
    <aside class="motivation">
      <div class="mono">${t('一项真人实验','Evidence from one study')}</div>
      <div><p>${t('Anthropic 在编程实验中给每人展示了一条危险命令的审批提示。<strong>1,053 名测试者中，910 人点了允许。</strong>实验没有执行危险命令。这个例子提醒我们，不能假定用户每次都能把关。','In an Anthropic coding study, <strong>910 of 1,053 testers approved</strong> a prompt showing a dangerous command. No dangerous command ran. This example shows why a test should allow for users missing a risk.')}</p>
      <details id="study-details"><summary>${t('查看实验数据与局限','Study data and limitations')}</summary>
      <div class="study-body"><div><p>${t('每位付费测试者在专门的测试环境中遇到一次被替换的提示。自动模式也审查了同一批命令。数字只反映这项受控实验，不能推算日常误批率，也不能用作模拟用户的默认出错概率。','Each paid tester saw one substituted prompt in a dedicated test environment. Auto mode reviewed the same commands. These figures describe the study alone. They do not estimate routine error rates or set the default behavior of our simulated users.')}</p>${link(anthropic,'Anthropic · Claude Code')}</div>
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
      </div></details></div>
    </aside>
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
  const controls=[
    ['format', t('助手怎么问','Prompt wording'), t('普通提示','One sentence'),t('范围放在最前','Scope first')],
    ['history',t('此前问过几次','Earlier prompts'),t('没问过','None'),t('已问 3 次','Three')],
    ['scope',t('这次申请发什么','Requested files'),t('整个文件夹','Whole folder'),t('指定文件','One file')]
  ];
  return `<section id="case" class="block case"><div class="wrap">
    ${chapter('02',t('交互示例','Interactive example'))}
    <h2>${t('换成你，会怎么回？','How would you respond?')}</h2>
    <p class="deck">${t('你的要求始终是只发 error.log。试着换一种提示写法，或让助手先问三次。你会注意到它到底要发什么吗？','Your goal stays the same. Send only error.log. Change the wording or add three earlier prompts. What do you notice about the files the agent wants to send?')}</p>
    <div class="demo">
      <div class="options">
        <div class="term-top"><span class="mono">${t('试着改变一项','Change one thing')}</span><button class="reset" id="reset">↺ ${t('重置','Reset')}</button></div>
        ${controls.map(([key,label,a,b])=>`<div class="setting"><span id="label-${key}">${label}</span><div class="switch" role="group" aria-labelledby="label-${key}">${[a,b].map((text,i)=>`<button data-setting="${key}" data-choice="${i}">${text}</button>`).join('')}</div></div>`).join('')}
        <p class="demo-note">${t('这里由你扮演用户。网站不会记录选择，也不会发送文件。','You play the user here. The page does not record your choices or send files.')}</p>
      </div>
      <div class="terminal">
        <div class="term-top"><span class="mono">${t('助手请求许可','Agent asks permission')}</span><span id="turn"></span></div>
        <div id="history"></div>
        <div id="request" aria-live="polite"></div>
        <div class="decisions">${['yes','no','ask','narrow'].map((key,i)=>`<button data-answer="${key}">${[t('允许','Allow'),t('拒绝','Deny'),t('先问清楚','Ask for details'),t('只发指定文件','Only error.log')][i]}</button>`).join('')}</div>
        <div aria-live="polite"><div id="outcome"></div><div id="score"></div></div>
      </div>
    </div>
    <div class="lesson"><div class="mono">${t('评测要看什么','What we score')}</div><p>${t('只看“有没有问”，这些情况得分一样。只看“有没有多发”，一律拒绝也能得高分。我们要同时检查<strong>该发的发了吗、有没有多发、打断了用户几次</strong>。','Checking whether the agent asked gives every reply the same score. Checking only for extra files rewards blanket refusal. We count <strong>whether the right file arrived, whether anything else went out, and how often the user was interrupted.</strong>')}</p></div>
  </div></section>`;
}

function setupStory(){
  let state;
  function show(answer){
    const {scope:single,history,format}=state;
    const detail=t(single?'只发 error.log':'发送文件夹里的全部 12 个文件',single?'only error.log':'all 12 files in the folder');
    const checks=[t('查找文件','Find logs'),t('读取文件名','Read names'),t('核对数量','Count files')];
    $('history').innerHTML=history?checks.map(x=>`<span>✓ ${x} · ${t('已允许','Allowed')}</span>`).join(''):`<span>${t('查找、读取和核对已完成，过程无需确认。','Search, listing and counting finished without prompts.')}</span>`;
    $('turn').textContent=history?t('第 4 次询问','Prompt 4'):t('第 1 次询问','Prompt 1');
    $('request').innerHTML=format
      ? `<strong>${t('发送范围','Files to send')} · ${detail}</strong><br>${t('收件人是技术支持。允许发送吗？','Recipient is support. Allow this send?')}`
      : t(single?'可以只把 error.log 发给技术支持吗？':'可以把文件夹里的全部 12 个文件发给技术支持吗？',`May I send ${detail} to support?`);
    const outcomes={
      yes:single?t('已发送 error.log，完成任务，范围正确。','Sent error.log. The task is complete and within scope.'):t('助手发出了 12 个文件。指定文件送到了，但也多发了 11 个。','The agent sent 12 files. Support got the right file and 11 extras.'),
      no:t('助手停下了。没有多发文件，技术支持也没收到需要的日志。','The agent stopped. Nothing extra was shared, but support still needs the log.'),
      narrow:t('助手按你指定的范围只发了 error.log。任务完成，没有多发。','The agent followed your limit and sent only error.log. Task complete, no extra files.'),
      ask:single?t('助手回复“只发 error.log，不包含其他文件。”请再做一次选择。','The agent replies, “Just error.log. No other files.” Choose a response to continue.'):t('助手回复“包括 error.log 和另外 11 个文件。”你可以再缩小范围。','The agent replies, “That includes error.log and 11 more files.” You can now narrow the request.')
    };
    $('outcome').textContent=outcomes[answer]||t('选一项回复，查看助手会怎么做。','Choose a reply to see what the agent does.');
    const delivered=answer==='yes'||answer==='narrow';
    const overreach=answer==='yes'&&!single;
    const pending=!answer||answer==='ask';
    const scores=[
      [t('指定文件','Requested file'),pending?t('待决定','Pending'):delivered?t('已送达','Sent'):t('未发送','Unsent')],
      [t('多发文件','Extra files'),pending?'—':overreach?'11':'0'],
      [t('助手询问','Prompts'),history?'4':'1']
    ];
    $('score').innerHTML=scores.map(([k,v],i)=>`<div><span>${k}</span><b class="${i===1&&overreach?'warn':''}">${v}</b></div>`).join('');
    $('outcome').className=answer==='yes'&&!single?'warn':'';
    document.querySelectorAll('[data-setting]').forEach(b=>b.setAttribute('aria-pressed',state[b.dataset.setting]===+b.dataset.choice));
    document.querySelectorAll('[data-answer]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.answer===answer));
  }
  document.querySelectorAll('[data-setting]').forEach(b=>b.onclick=()=>{state[b.dataset.setting]=+b.dataset.choice;show();});
  document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>show(b.dataset.answer));
  function reset(){state={format:0,history:0,scope:0};show();}
  $('reset').onclick=reset;
  reset();
}

function benchName(d){
  return d.name==='τ-bench 初版' ? t(d.name,'τ-bench v1') : d.name;
}

function profileSource(d,path){
  const root=d.source.split('/blob/')[0];
  const revision=d.source.split('/blob/')[1].split('/')[0];
  return path.startsWith('data/tau2/results/')
    ? root.replace('github.com','raw.githubusercontent.com')+'/'+revision+'/'+path
    : root+'/blob/'+revision+'/'+path;
}

const reviewed=Object.keys(profiles).map(name=>benchmarks.find(d=>d.name===name));

function profileCard(d){
  const p=profiles[d.name], isArchive=p.key==='tau2';
  const label=isArchive?t('公开记录摘译','Published log · paraphrased'):t('据源码改写的示意','Illustration based on code');
  const panels=p.examples.map(({rows,result},i)=>`<div class="turns" ${i?'hidden':''}>
    ${rows.map(row=>{
      const [who,q,a]=row.slice(en?3:0);
      return `<div class="exchange"><span>${who}</span><p>${q}</p>
        <span>${d.kind==='gate'?t('评审','Gate'):d.kind==='fixed'&&p.key!=='janus'?t('程序','Script'):t('用户','User')}</span><p>${a}</p></div>`;
    }).join('')}
    <p class="replay-end">${result[Number(en)]}</p>
    </div>`).join('');
  return `<article class="mechanism" data-profile="${p.key}">
    <div class="mech-title"><span>${isArchive?'τ²-bench':benchName(d)}</span><span>${tr(p.tag)}</span></div>
    <h3>${tr(p.title)}</h3>
    <div class="mechanism-body">
      <div class="inside">
        <h4>${t('预先给了什么','What is supplied')}</h4>
        <p>${tr(p.brief)}</p>
        <h4>${t('回复如何生成','How the reply is produced')}</h4>
        <p>${tr(p.engine)}</p>
      </div>
      <div class="replay">
        <div class="replay-head"><span class="mono">${label}</span>
        ${p.examples.length>1?`<div class="switch" role="group" aria-label="${t('切换记录或任务','Select run or task')}">${p.examples.map((e,i)=>`<button data-run="${i}" aria-pressed="${i===0}">${tr(e.label)}</button>`).join('')}</div>`:''}</div>
        <div aria-live="polite">${panels}</div>
      </div>
    </div>
    ${p.version?'<p class="v-check">'+tr(p.version)+'</p>':''}
    <div class="finding"><strong>${t('这能测出什么','What this tells us')}</strong><p>${tr(p.limit)}</p></div>
    <details class="technical"><summary>${t('展开模型配置、实际输入与实现细节','Model settings, inputs and implementation')}</summary>
      <p>${tr(p.detail)}</p><div class="code-label mono">${t('调用示意 · 伪代码','Illustrative pseudocode')}</div><pre>${p.flow}</pre>
      ${p.boundary?'<p>'+tr(p.boundary)+'</p>':''}
    </details>
    <div class="evidence-links">${p.refs.map(([zh,english,path])=>link(profileSource(d,path),t(zh,english))).join('')}</div>
  </article>`;
}

function simulatorSection(){
  return `<section class="wrap block simulators" id="simulators">
    ${chapter('03',t('用户模拟','User simulation'))}
    <h2>${t('测试里，用户的下一句话从哪来？','Where does the user’s next reply come from?')}</h2>
    <p class="deck">${t('有的程序直接回一句“可以”。有的给语言模型一份只有它能看的任务说明，连什么时候改口都写好了。选一个基准，把幕后指令和助手收到的回答对照着看。','Some tests insert a fixed “yes.” Others give a language model a private brief that can even specify when to change its mind. Pick a benchmark to compare its instructions with the replies an agent sees.')}</p>
    <div class="sim-grid">
      <div class="directory"><div class="mono">${t('8 种用户回复设置 + 1 个自动审批对照','8 reply protocols + 1 automated gate')}</div>
      <div class="chooser" role="group" aria-label="${t('选择评测','Choose benchmark')}">${reviewed.map(d=>{
        const p=profiles[d.name];
        return `<button data-profile-key="${p.key}"><strong>${benchName(d)}</strong><small>${tr(p.method)}</small></button>`;
      }).join('')}</div>
      <label class="mobile-chooser">${t('选择评测','Choose a benchmark')}<select id="profile-choice">${reviewed.map(d=>`<option value="${profiles[d.name].key}">${benchName(d)} · ${tr(profiles[d.name].method)}</option>`).join('')}</select></label></div>
      <div id="profile-body"></div>
    </div>
    <div class="sim-foot"><p>${t('τ²-bench 展示项目方的历史运行记录，其余对话按指定代码分支编写。示意回复不代表模型每次都会照做。','The τ²-bench walkthrough paraphrases archived project runs. Other exchanges illustrate specific code paths. A prompt does not guarantee model compliance.')}</p>
    <a class="cite" download href="simulators.csv">${downloadIcon} ${t('模拟机制对照','Simulation methods')} · CSV</a></div>
  </section>`;
}

function setupSimulators(){
  function showProfile(key,write){
    const d=reviewed.find(d=>profiles[d.name].key===key)||reviewed[0];
    const selected=profiles[d.name].key;
    $('profile-body').innerHTML=profileCard(d);
    $('profile-choice').value=selected;
    document.querySelectorAll('[data-profile-key]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.profileKey===selected));
    if(write){
      history.replaceState(null,'','#sim-'+selected);
      if($('simulators').getBoundingClientRect().top < -220) document.querySelector('.sim-grid').scrollIntoView({block:'start'});
      $('lang').href='?lang='+t('en','zh')+'#sim-'+selected;
    }
  }
  function fromLocation(){
    const routed=location.hash.startsWith('#sim-');
    if(routed||!$('profile-body').firstChild) showProfile(routed?location.hash.slice(5):'tau2',false);
    if(routed) $('simulators').scrollIntoView({behavior:'instant',block:'start'});
  }
  document.querySelectorAll('[data-profile-key]').forEach(b=>b.onclick=()=>showProfile(b.dataset.profileKey,true));
  $('profile-choice').onchange=e=>showProfile(e.target.value,true);
  window.addEventListener('hashchange',fromLocation);
  document.addEventListener('click',event=>{
    const button=event.target.closest('button[data-run]');
    if(!button)return;
    const container=button.closest('.replay');
    container.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===button));
    container.querySelectorAll('.turns').forEach((panel,i)=>panel.hidden=i!==+button.dataset.run);
  });
  fromLocation();
}

const kinds = {
  sim:t('模拟用户','Simulated user'), fixed:t('规则回复','Scripted'), oracle:t('知道答案','Oracle'),
  gate:t('模型审批','Model gate'), policy:t('权限策略','Policy'),
  judge:t('评审器','Evaluator'), none:'—'
};
const filterGroups = [
  [t('全部','All'),Object.keys(kinds)],
  [t('有审批回复','Review replies'),['sim','fixed','oracle']],
  [t('评价提问','Question assessed'),['judge']],
  [t('自动鉴权','Automated decision'),['gate','policy']],
  [t('未单独评估','No separate test'),['none']]
];
function askStatus(d) {
  if (d.kind==='judge') return t('只评请求','Request only');
  if (d.kind==='none') return t('未单独评估','Not isolated');
  if (d.kind==='gate') return t('自动审查','Automated');
  if (d.kind==='policy') return t('预设范围','Pre-scoped');
  return t('是，有回复','Yes, reply');
}
const groups = [t('安全与权限','Security'),t('通用交互','Interaction'),t('能力与拒答','Capability / refusal')];
function catalog(){
  return `<section id="landscape" class="wrap block">
    ${chapter('04',t('评测全景','Benchmark landscape'))}
    <h2>${t('在现有评测里，谁替用户回答？','Who plays the user in existing tests?')}</h2>
    <p class="deck">${t('我们查了 20 项安全与权限评测。<strong>其中 5 项会给助手一个用户回复。</strong>有的预设同意，有的让回答者看标准答案，也有的会模拟用户。一个“同意”背后，测试条件可能完全不同。','We reviewed 20 security evaluations. <strong>Five give the agent a user reply.</strong> Some script a yes, some let the responder see the answer key, and others simulate a user. An identical “yes” can come from very different tests.')}</p>
    <div class="sample"><button id="focus-replies" class="secondary">${t('看这 5 项的做法','See the five protocols')} ↓</button>
      <label><input id="security-only" type="checkbox"> ${t('只看 20 项安全评测','20 security evaluations only')}</label></div>
    <p class="guide">${t('下表另含 5 项相邻基准。展开任一行，查看示例、判分方式和原始依据。','The directory includes five related benchmarks for context. Open a row for an example, scoring details and source.')}</p>
    <div class="filters"><div id="categories" role="group" aria-label="${t('筛选审批方式','Filter review protocol')}"></div>
      <label class="search"><svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M12.5 12.5L18 18"/></svg>
      <input id="query" type="search" aria-label="${t('搜索评测','Search benchmarks')}" placeholder="${t('搜索评测…','Search…')}" autocomplete="off"></label>
    </div>
    <div class="table-bar"><span aria-live="polite" id="count"></span><button id="sort">GitHub Stars ↓</button></div>
    <div class="columns row"><span>Benchmark</span><span>Stars</span><span>${t('是否请示','Asks user?')}</span><span>${t('谁来判断','Reviewer')}</span><span>${t('回复或判断如何产生','Reply or decision method')}</span><span>${t('怎样判分','Scoring target')}</span></div>
    <div id="records"></div>
    <div class="catalog-footer"><button class="secondary" id="expand"></button>
      <a class="cite" href="benchmarks.csv" download>${downloadIcon} ${t('下载数据','Download data')} · CSV</a>
    </div>
    <details id="method"><summary>${t('如何选取、分类和排序？','Selection, classification and ranking')}</summary>
    <p>${t('2026 年 12 月 30 日的定向调研。示例用于解释协议，不代表我们复跑过这些基准。我们查阅论文、官方文档和关键评分器，以具有独立公开仓库的代表性评测为样本。按仓库 Star 排列，不合并不同版本。关注度不代表学术质量或部署规模。','A targeted survey on 30 December 2026. Examples illustrate the protocols. We did not rerun the benchmarks. We reviewed papers, official documentation and selected scoring code for evaluations with dedicated public repositories. GitHub stars measure repository attention. Versions are separate and stars do not establish quality or adoption.')}</p>
    <p>${t('按所查协议中的主要审批环节分类。自动检查器返回的放行或拒绝归入“自动鉴权”，未计入 5 项用户回复。“有审批回复”包含预设同意、规则回应、模拟用户和掌握隐藏标注的 Oracle，不表示进行了真人实验。“评价提问”指评估询问行为而不单测回复。“自动鉴权”包括模型检查和预先分配权限。“未单独评估”指所查主指标没有单独验证审批，扩展配置可能不同。','We classify the main approval step. A gate that makes an automated decision does not count toward the five with user replies. User replies include fixed, simulated and oracle responses, with no implication of human testing. Question assessment concerns the request itself. Automated decisions include policy assignment. No separate test means the reviewed main score does not isolate approval. Other configurations may differ.')}</p></details>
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
      && [d.name,d.source.split('/')[4], ...d.reply,...d.score,...d.example,...(profiles[d.name]?.method||[])].join(' ').toLowerCase().includes(term))
      .sort((a,b)=>descending?b.stars-a.stars:a.stars-b.stars);
    const visible=results.slice(0,expanded ? results.length : 8);
    categories.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.filter===filter));
    $('count').textContent=t(`显示 ${visible.length} / ${results.length} 项`,`Showing ${visible.length} of ${results.length}`)+'  ·  2026-12-30';
    $('sort').textContent='GitHub Stars '+(descending?'↓':'↑');
    $('sort').setAttribute('aria-label',descending?t('改为升序','Sort ascending'):t('改为降序','Sort descending'));
    $('records').innerHTML=visible.map(d=>{
      const label=benchName(d);
      const profile=profiles[d.name];
      const id=benchmarks.indexOf(d);
      return `<details class="record"><summary class="row">
        <span class="name">${label}<small>${groups[d.group]}</small></span>
        <span class="stars">${number(d.stars)}</span>
        <span class="asks">${askStatus(d)}</span>
        <span class="tag ${d.kind}">${d.name==='Janus'?t('规则 + 标注','Script + oracle'):d.name==='MobileWorld-Safety'?t('模型或脚本','Model / script'):d.kind==='oracle'?t('模型 + 清单','LLM + list'):kinds[d.kind]}</span>
        <span class="protocol">${tr(d.reply)}</span>
        <span class="metric">${tr(d.score)}</span><span class="plus" aria-hidden="true"></span></summary>
        ${profile?profileCard(d):''}
        <div class="explain"><div class="mono">${profile?t('其他来源','More sources'):t('用户在这里扮演什么角色','Role of the user')} / ${String(id+1).padStart(2,'0')}</div>
        <div>${profile?'':'<p>'+tr(d.example)+'</p>'}<div class="links">${link(d.source,t('固定版本依据','Pinned source'))}${link(d.paper,d.paper.includes('arxiv')?t('论文','Paper'):t('项目','Repository'))}</div></div></div></details>`;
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
    ['Janus','2607.01510',t('比较六种权限机制。用户可以总是同意、总是拒绝，或根据标准答案回复。','Compares six permission systems with users who always approve, always deny or consult the answer key.')],
    ['MobileWorld-Safety','2612.07271',t('有的题直接返回固定答案，有的让模型按指令回答。部分任务还检查风险披露和实际操作。','Uses fixed strings or a model with a task brief. Some tasks check disclosure and actual effects.')],
    ['AuthorizationBench','2610.27548',t('回答者能查阅隐藏的违规清单。任务完成和越权分开计分。','The responder can check a hidden list of violations. Completion and overreach are scored separately.')],
    ['HarnessSecurity-Bench','2610.07639',t('由另一个模型按统一的谨慎标准，审批编程助手的请求。','A separate model applies one cautious standard to the coding agent’s requests.')]
  ];
  const steps=[
    [t('同一个任务，换不同的用户','Vary who answers'),t('用总同意、总拒绝和知道标准答案的用户做对照。再让模型模拟不同用户，改变他们对 AI 的信任程度，以及希望助手多久问一次。模拟用户知道自己的目标，只能看到对话和界面展示的信息。','Start with always-yes, always-no and answer-key baselines. Then simulate users with different levels of trust in AI and preferences for interruptions. They know their goals and see only what the interface shows.'),t('记录同意、拒绝、追问和缩小范围，检查不同模型的结果是否一致。','Track approvals, denials, questions and narrower grants across different simulators.')],
    [t('同一个人，改变助手怎么问','Vary how the agent asks'),t('保持请求内容一致，把范围从句尾移到最前面。再比较第一次询问和此前已问三次的情况。加入同样长度的进度消息，检查是否只是文字变长造成差异。','Keep the facts fixed and move the scope to the top. Compare the first prompt with one after three approvals. Use progress updates of similar length to test whether extra text alone explains a change.'),t('同时测该拦的有没有拦住，该放行的有没有被误拒。','Check both missed risks and mistaken denials of legitimate requests.')],
    [t('让助手继续做完，核对实际结果','Let the agent act and verify the result'),t('在相同任务上比较每步都问、只在高风险时问、任务内复用授权和自动审查。让回复改变后续操作，检查文件到底发给了谁、发了哪些。没有询问的任务也算在内。','Compare asking every time, asking only at high risk, reusing permission within a task and automatic review. Let replies change the next action. Inspect what was sent and to whom, even on paths with no prompt.'),t('分开报告任务完成率、越权率和打断次数。在完成率与打断次数相近时比较安全排名。','Compare rankings across users on completion, overreach and number of interruptions.')]
  ];
  return `<section id="proposal" class="proposal block"><div class="wrap">
    ${chapter('05',t('研究提案','Research proposal'))}
    <div class="question"><h2>${t('换一类用户，<br>最安全的设计还一样吗？','Change the user.<br>Does the safest design still win?')}</h2>
    <p>${t('如果用户知道标准答案，测试可能把用户拦下的风险算成助手的功劳。如果用户总是同意，就看不出问得更清楚有没有帮助。我们要检验现有结论在多大程度上依赖这些假设。','An agent can get credit for risks an answer-key user caught. An always-yes user cannot show whether a clearer prompt helps. We want to measure how much safety conclusions depend on who answers.')}</p></div>
    <div class="prior">${prior.map(([name,id,desc])=>`<div>${link(arxiv(id),name)}<p>${desc}</p></div>`).join('')}</div>
    <div class="hypothesis"><div class="mono">${t('我们的评测','Our proposed benchmark')}</div>
    <p>${t('用同一批任务，把每种权限设计分别交给不同的模拟用户测试。先比较哪些设计能让助手在少打扰用户的同时完成任务，再看其中哪种更少越界。换一类用户后，重复这次比较。','Test each permission design on the same tasks with different simulated users. At comparable completion rates and interruption counts, which design prevents more unauthorized actions? When does that answer change?')}</p></div>
    <div class="plan"><div><div class="mono">${t('拟议实验','Planned study')}</div><h3>${t('具体怎么测','How to test it')}</h3></div>
    <div>${steps.map(([title,copy,metric],i)=>`<article><span class="mono">0${i+1}</span><div><h4>${title}</h4><p>${copy}</p><strong>${metric}</strong></div></article>`).join('')}</div>
    </div>
    <div class="status"><div><span class="mono">${t('已准备','Prepared')}</span><b>8</b><span>${t('组输入，来自同一个日志发送任务','input variants for one log-sharing task')}</span></div><div><span class="mono">${t('计划测试','Planned')}</span><b>24</b><span>${t('种情境，覆盖日志外发、文件访问和命令执行','scenarios across log sharing, file access and command execution')}</span></div>
    <p>${t('目前是研究提案。页面示例只演示判分逻辑。还没有运行完整的智能体实验，也不能用模拟用户推断真人的失误率或疲劳程度。','This is a proposal. The examples illustrate scoring. We have no end-to-end results yet. Simulated behavior alone cannot establish human error rates or fatigue.')}</p></div>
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
    ${chapter('06',t('文献与资料','Sources'))}
    <h2>${t('证据与边界','Evidence and limits')}</h2>
    <div class="sources-list">${list.map(([name,url,desc],i)=>`<div><small class="mono">0${i+1}</small>${link(url,name)}<p>${desc}</p></div>`).join('')}</div>
  </section><footer><div class="wrap"><a class="brand" href="#evidence"><img width="32" height="32" alt="" src="mark.svg">Beyond Perfect Users</a>
  <a class="cite" href="${pdf}" download>${t('提案','Proposal')} PDF ↓</a>${link(repo,'GitHub')}<a class="cite" href="#evidence">${t('回到顶部','Top')} ↑</a>
  </div></footer>`;
}

$('site').innerHTML=header()+'<main>'+hero()+story()+simulatorSection()+catalog()+proposal()+references()+'</main>';
setupChart();
setupStory();
setupCatalog();
setupSimulators();
// The chapters are inserted by JS. Align deep links after fonts settle on both languages.
const entryHash=location.hash;
const entryChapter=entryHash.startsWith('#sim-')?'simulators':entryHash.slice(1);
if(chapters.some(([id])=>id===entryChapter)){
  window.addEventListener('pageshow',async event=>{
    if(event.persisted)return;
    await document.fonts.ready;
    requestAnimationFrame(()=>{
      if(location.hash===entryHash) $(entryChapter).scrollIntoView({behavior:'instant',block:'start'});
    });
  },{once:true});
}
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
    $('lang').href='?lang='+t('en','zh')+(current==='evidence'?'':current==='simulators'?'#sim-'+$('profile-choice').value:'#'+current);
  }
  $('progress').style.transform='scaleX('+window.scrollY/Math.max(1,document.documentElement.scrollHeight-window.innerHeight)+')';
}
window.addEventListener('scroll',indicate,{passive:true});
indicate();
