/* ==================================================================
   4. 视图
   ================================================================== */
let currentView = 'today';

/* ---------- 今日 ---------- */
function viewToday(){
  const steps = buildSteps();
  const k = dkey(new Date());
  const rec = state.checks[k] || { m:[], n:[], totM:0, totN:0, mask:0 };
  const total = steps.am.length + steps.pm.length;

  if (total === 0) return emptyToday();

  const amDone = steps.am.filter(s => rec.m.indexOf(s.id) >= 0).length;
  const pmDone = steps.pm.filter(s => rec.n.indexOf(s.id) >= 0).length;
  const done = amDone + pmDone;
  const left = total - done;
  const pct = Math.round(done / total * 100);
  const st = streak();
  const dn = Math.min(dayIndex() + 1, CYCLE_DAYS);
  const pmAll = pmDone === steps.pm.length;

  let sub;
  if (done === 0) sub = '今天还没开始，先完成一步就算数。';
  else if (left > 0) sub = '今天还差 ' + left + ' 步，做完就收工。';
  else sub = '今天全部完成，已经连着第 ' + st + ' 天。';

  let h = '';
  h += '<section class="hero">';
  h +=   '<div class="hero-top"><span class="brand">' + CONSUMER.store.split(' · ')[0] + ' · 肌肤陪伴</span><span class="hero-date">' + fmtDateCn(new Date()) + '</span></div>';
  h +=   '<div class="hero-main"><div class="hero-copy">';
  h +=     '<h1>' + greet() + '，' + CONSUMER.name + '</h1>';
  h +=     '<p>' + sub + '</p>';
  h +=     '<div class="hero-chips"><span class="chip">周期第 ' + dn + ' / ' + CYCLE_DAYS + ' 天</span><span class="chip">连续 ' + st + ' 天</span></div>';
  h +=   '</div>';
  h +=   '<div class="ring" style="--p:' + pct + '"><div class="ring-in"><b>' + done + '/' + total + '</b><span>今日</span></div></div>';
  h +=   '</div>';
  h += '</section>';

  h += '<div class="deck">';

  if (done < total){
    const title = (steps.pm.length && !pmAll) ? '晚间流程还没完成' : '今天还有 ' + left + ' 步没做';
    h += '<div class="notice"><span class="notice-dot"></span><div class="notice-tx"><b>' + title + '</b><span>' +
         (state.remind.pm.on ? state.remind.pm.time + ' 会提醒你' : '提醒已关闭，自己记着点') + '</span></div></div>';
  } else {
    h += '<div class="notice ok"><span class="notice-dot"></span><div class="notice-tx"><b>今天的流程已完成</b><span>明早照常，别断档</span></div></div>';
  }

  if (steps.am.length) h += stepCard('早间', steps.am, rec.m);
  if (steps.pm.length) h += stepCard('晚间', steps.pm, rec.n);

  const m = maskProduct();
  if (m){
    const wm = weekMask();
    const todayMasked = (rec.mask || 0) > 0;
    h += '<section class="card">';
    h +=   '<header class="card-hd"><span class="tag">面膜加餐</span><span class="hd-note">本周 ' + Math.min(wm, 3) + ' / 3 次</span></header>';
    h +=   '<div class="row-main" style="margin-bottom:12px"><span class="row-t">' + m.name + '</span><span class="row-d">' + m.pmDose + '</span></div>';
    h +=   '<button class="btn-line" data-act="mask" style="width:100%">' + (todayMasked ? '今天已记录，明天再来' : '今天敷了') + '</button>';
    h += '</section>';
  }

  h += tipCard();

  h += '<section class="card">';
  h +=   '<header class="card-hd"><span class="tag">每日提醒</span><span class="hd-note">点时间可调</span></header>';
  h +=   remindRow('am', '早间提醒', '开始早间的流程');
  h +=   remindRow('pm', '晚间提醒', '别忘晚间修护');
  h +=   '<button class="btn-line btn-wide" type="button" data-act="ics">导出日历提醒（.ics）</button>';
  h += '</section>';

  h += '<p class="foot-note">原型演示 · 打卡记录存在本机浏览器<br>产品信息来自门店清单</p>';
  h += '</div>';
  return h;
}

function remindRow(key, title, desc){
  const r = state.remind[key];
  let h = '<div class="remind-row">';
  h += '<div class="row-main"><span class="row-t">' + title +
       '<input class="time-input" type="time" value="' + r.time + '" data-time="' + key + '" aria-label="' + title + '时间">' +
       '</span><span class="row-d">' + (r.on ? desc : '已关闭，可继续调时间') + '</span></div>';
  h += '<button class="switch' + (r.on ? ' on' : '') + '" data-act="remind-' + key + '" aria-label="切换' + title + '"></button>';
  h += '</div>';
  return h;
}

function stepCard(title, steps, doneIds){
  const d = steps.filter(s => doneIds.indexOf(s.id) >= 0).length;
  const note = d === 0 ? '未开始' : (d === steps.length ? '已完成' : d + ' / ' + steps.length);
  let h = '<section class="card">';
  h += '<header class="card-hd"><span class="tag">' + title + '</span><span class="hd-note">' + note + '</span></header>';
  steps.forEach(function(s){
    const on = doneIds.indexOf(s.id) >= 0;
    h += '<button class="step' + (on ? ' done' : '') + '" data-step="' + s.id + '">';
    h +=   '<span class="box"></span>';
    h +=   '<span class="step-main"><span class="step-t">' + s.title + '</span><span class="step-d">' + s.dose + '</span></span>';
    h += '</button>';
  });
  h += '</section>';
  return h;
}

function tipCard(){
  const sel = CATALOG.filter(p => state.pick[p.id]);
  if (!sel.length) return '';
  const idx = (new Date().getDate() + sel.length) % sel.length;
  const p = sel[idx];
  let h = '<section class="card">';
  h += '<header class="card-hd"><span class="tag">今日提示</span><span class="hd-note">' + p.step + '</span></header>';
  h += '<p style="margin:0;font-size:13px;line-height:1.75;color:#4C5851">' + p.tip + '</p>';
  h += '</section>';
  return h;
}

function emptyToday(){
  let h = '';
  h += '<section class="hero"><div class="hero-top"><span class="brand">' + CONSUMER.store + '</span><span class="hero-date">' + fmtDateCn(new Date()) + '</span></div>';
  h += '<div class="hero-main"><div class="hero-copy"><h1>' + greet() + '，' + CONSUMER.name + '</h1><p>先选一下你在用的产品，流程就出来了。</p></div></div></section>';
  h += '<div class="deck"><section class="card empty">';
  h += '<h3>还没有选择产品</h3>';
  h += '<p>去「方案」里勾选你手上有的产品，<br>早晚步骤会自动排好顺序。</p>';
  h += '<button class="btn-primary btn-wide" type="button" data-act="goto-plan">去选择产品</button>';
  h += '<button class="btn-line btn-wide" type="button" data-act="seed-demo">先看看示例数据</button>';
  h += '</section></div>';
  return h;
}

/* ---------- 方案 ---------- */
function viewPlan(){
  const steps = buildSteps();
  const n = pickedCount();

  let h = '';
  h += '<header class="topbar"><span class="brand-d">' + CONSUMER.store.split(' · ')[0] + '</span><span class="topbar-date">' + fmtDateCn(new Date()) + '</span></header>';
  h += '<div class="page-hd"><h2>我的方案</h2><p>勾选你手上在用的产品，今日流程自动生成</p></div>';
  h += '<div class="pad">';

  h += '<div class="selbar">';
  h +=   '<div class="selbar-l"><b>已选 ' + n + ' 件</b><span>早间 ' + steps.am.length + ' 步 · 晚间 ' + steps.pm.length + ' 步</span></div>';
  h +=   '<span class="selbar-r">' + (maskProduct() ? '含面膜' : '每日流程') + '</span>';
  h += '</div>';

  h += '<div class="cat">顾问常配组合</div>';
  h += '<div class="combos">';
  COMBOS.forEach(function(c){
    const same = c.ids.length === n && c.ids.every(id => !!state.pick[id]);
    h += '<button class="combo' + (same ? ' on' : '') + '" data-combo="' + c.key + '">' + c.name + '</button>';
  });
  h += '<button class="combo combo-clear" data-act="clear-pick">清空重选</button>';
  h += '</div>';

  GROUP_ORDER.forEach(function(g){
    const list = CATALOG.filter(p => p.group === g);
    if (!list.length) return;
    h += '<div class="cat">' + g + '</div>';
    list.forEach(function(p){
      const on = !!state.pick[p.id];
      const t = state.pick[p.id];
      h += '<div class="item' + (on ? ' on' : '') + '" data-pid="' + p.id + '">';
      h +=   '<button class="item-row" type="button" data-toggle="' + p.id + '" aria-pressed="' + (on ? 'true' : 'false') + '">';
      h +=     '<span class="thumb" style="--tone:' + p.tone + ';--ink2:' + p.ink + '">' + (BOTTLE[p.shape] || '') + '</span>';
      h +=     '<span class="item-main">';
      h +=       '<span class="item-top"><span class="item-name">' + p.name + '</span></span>';
      h +=       '<span class="item-spec">' + p.spec + '</span>';
      h +=       '<span class="item-desc">' + p.desc + '</span>';
      h +=     '</span>';
      h +=     '<span class="tick"></span>';
      h +=   '</button>';
      if (on){
        h += '<div class="slots">';
        if (p.slot === 'weekly'){
          h += '<span class="slot-lab">周期使用 · 每周 2–3 次，不占每日流程</span>';
        } else {
          h += '<span class="slot-lab">什么时候用</span>';
          h += '<button class="slot' + (t === 'am' ? ' on' : '') + '" data-slot="am">早</button>';
          h += '<button class="slot' + (t === 'pm' ? ' on' : '') + '" data-slot="pm">晚</button>';
          h += '<button class="slot' + (t === 'both' ? ' on' : '') + '" data-slot="both">早晚</button>';
        }
        h += '</div>';
      }
      h += '</div>';
    });
  });

  h += '<div class="cat">通用要点</div>';
  h += '<section class="card"><ul class="points">';
  h +=   '<li><span class="n">1</span><span>顺序不要调换：越轻薄的越靠前，霜永远在最后一步。</span></li>';
  h +=   '<li><span class="n">2</span><span>原液、安瓶开瓶当次用完，不留到第二天。</span></li>';
  h +=   '<li><span class="n">3</span><span>起皮泛红的时候，先停掉去角质和清洁面膜，别叠加。</span></li>';
  h +=   '<li><span class="n">4</span><span>同一步骤选了不止一件，按顺序叠涂，别混在一起抹。</span></li>';
  h += '</ul></section>';

  h += '<p class="foot-note">规格与功效描述来自门店清单<br>勾选后可单独设置早晚，面膜按周期算</p>';
  h += '</div>';
  return h;
}

/* ---------- 记录 ---------- */
function viewLog(){
  const steps = buildSteps();
  const perDay = steps.am.length + steps.pm.length;
  const st = streak();
  const fc = fullCount();
  const elapsed = dayIndex() + 1;
  let denom = 0;
  for (const k in state.checks){
    const r = state.checks[k];
    denom += (r.totM || 0) + (r.totN || 0);
  }
  const rate = denom ? Math.min(100, Math.round(totDone() / denom * 100)) : 0;

  let h = '';
  h += '<header class="topbar"><span class="brand-d">' + CONSUMER.store.split(' · ')[0] + '</span><span class="topbar-date">' + fmtDateCn(new Date()) + '</span></header>';
  h += '<div class="page-hd"><h2>我的坚持</h2><p>不是每次都完美，别断太久就行</p></div>';
  h += '<div class="pad">';

  h += '<section class="card"><div class="stats">';
  h += '<div class="stat"><span><b>' + st + '</b><em>天</em></span><span>连续打卡</span></div>';
  h += '<div class="stat"><span><b>' + fc + '</b><em>天</em></span><span>完整完成</span></div>';
  h += '<div class="stat"><span><b>' + rate + '</b><em>%</em></span><span>步骤完成率</span></div>';
  h += '</div></section>';

  h += '<section class="card">';
  h += '<header class="card-hd"><span class="tag">近 7 天</span><span class="hd-note">右边是今天</span></header>';
  h += '<div class="week">';
  for (let i = 6; i >= 0; i--){
    const d = today0(); d.setDate(d.getDate() - i);
    const rec = state.checks[dkey(d)];
    let cls = 'none';
    if (rec && isFull(rec)) cls = 'full';
    else if (rec && (rec.m.length + rec.n.length) > 0) cls = 'part';
    if (i === 0) cls += ' today';
    h += '<div class="wk"><i class="' + cls + '"></i><b>' + d.getDate() + '</b><span>' + WD[d.getDay()].replace('周','') + '</span></div>';
  }
  h += '</div></section>';

  h += '<section class="card">';
  h += '<header class="card-hd"><span class="tag">整个周期</span><span class="hd-note">第 ' + Math.min(elapsed, CYCLE_DAYS) + ' / ' + CYCLE_DAYS + ' 天</span></header>';
  h += '<div class="grid28">';
  const start = new Date(START_DATE + 'T00:00:00');
  const t0 = today0();
  for (let i = 0; i < CYCLE_DAYS; i++){
    const d = new Date(start); d.setDate(d.getDate() + i);
    const rec = state.checks[dkey(d)];
    let cls = 'g';
    if (d > t0) cls += ' fut';
    else if (rec && isFull(rec)) cls += ' full';
    else if (rec && (rec.m.length + rec.n.length) > 0) cls += ' part';
    else cls += ' none';
    if (d.getTime() === t0.getTime()) cls += ' now';
    h += '<i class="' + cls + '"></i>';
  }
  h += '</div>';
  h += '<div class="legend"><span><i style="background:#1F3A32"></i>完整完成</span><span><i style="background:#A9C0B2"></i>只做了一部分</span><span><i style="background:#E7E1D7"></i>没打卡</span></div>';
  h += '</section>';

  h += '<section class="card">';
  h += '<header class="card-hd"><span class="tag">里程碑</span><span class="hd-note">' + (st >= CYCLE_DAYS ? '已走完一个周期' : '再坚持 ' + Math.max(0, CYCLE_DAYS - st) + ' 天走完周期') + '</span></header>';
  h += '<div class="miles">';
  [7, 14, 21, 28].forEach(function(m){
    const on = st >= m;
    h += '<div class="mile' + (on ? ' on' : '') + '"><b>' + m + ' 天</b><span>' + (on ? '已达成' : '未解锁') + '</span></div>';
  });
  h += '</div></section>';

  h += '<section class="card">';
  h += '<header class="card-hd"><span class="tag">数据</span><span class="hd-note">只存在这台设备</span></header>';
  h += '<div class="data-acts">';
  h += '<button class="btn-line" type="button" data-act="export">导出备份</button>';
  h += '<button class="btn-line" type="button" data-act="import">导入备份</button>';
  h += '<button class="btn-line" type="button" data-act="seed-demo">载入示例</button>';
  h += '</div>';
  h += '<p class="hint">换手机或清理浏览器会丢，建议每周导出一次；导入会覆盖当前记录。</p>';
  h += '</section>';

  h += '<p class="foot-note">打卡数据保存在本机浏览器<br>更换产品后，历史记录按当时步骤计算</p>';
  h += '</div>';
  return h;
}

/* ==================================================================
   5. 交互
   ================================================================== */
const ICONS = {
  today: '<path d="M12 3.6a8.4 8.4 0 1 0 0 16.8 8.4 8.4 0 0 0 0-16.8Z"/><path d="M8.4 12.2l2.4 2.4 4.8-4.9"/>',
  plan:  '<rect x="7" y="3" width="10" height="18" rx="3"/><path d="M10 8.5h4"/>',
  log:   '<path d="M4.5 6.5h15M4.5 12h15M4.5 17.5h9"/>'
};

function renderTabs(){
  const items = [ { v:'today', t:'今日' }, { v:'plan', t:'方案' }, { v:'log', t:'记录' } ];
  let h = '';
  items.forEach(function(it){
    h += '<button class="tab' + (currentView === it.v ? ' on' : '') + '" data-v="' + it.v + '">';
    h += '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + ICONS[it.v] + '</svg>';
    h += '<span>' + it.t + '</span></button>';
  });
  document.getElementById('tabbar').innerHTML = h;
}

function render(){
  const app = document.getElementById('app');
  if (currentView === 'plan') app.innerHTML = viewPlan();
  else if (currentView === 'log') app.innerHTML = viewLog();
  else app.innerHTML = viewToday();
  renderTabs();
}

let toastTimer = null;
function toast(msg){
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ el.classList.remove('on'); }, 2400);
}

function toggleStep(id){
  const k = dkey(new Date());
  const steps = buildSteps();
  const isAm = id.charAt(0) === 'a';
  const list = isAm ? steps.am : steps.pm;

  if (!state.checks[k]) state.checks[k] = { m:[], n:[], totM:steps.am.length, totN:steps.pm.length, mask:0 };
  const rec = state.checks[k];
  rec.mask = rec.mask || 0;

  /* 只保留当前方案里存在的步骤 id，避免换产品后残留 */
  const amIds = steps.am.map(function(s){ return s.id; });
  const pmIds = steps.pm.map(function(s){ return s.id; });
  rec.m = rec.m.filter(function(x){ return amIds.indexOf(x) >= 0; });
  rec.n = rec.n.filter(function(x){ return pmIds.indexOf(x) >= 0; });

  const arr = isAm ? rec.m : rec.n;
  const i = arr.indexOf(id);
  const wasFull = isFull(rec);
  if (i >= 0) arr.splice(i, 1); else arr.push(id);

  /* 快照当天的步骤总数，换产品后历史判定不会被改变 */
  rec.totM = steps.am.length;
  rec.totN = steps.pm.length;

  save();
  render();
  const again = document.querySelector('[data-step="' + id + '"]');
  if (again) again.focus({ preventScroll: true });
  if (!wasFull && isFull(state.checks[k])){
    toast('今天全部完成，连续第 ' + streak() + ' 天');
  }
}

function togglePick(id){
  if (state.pick[id]){ delete state.pick[id]; }
  else {
    const p = byId(id);
    state.pick[id] = (p && p.slot === 'weekly') ? 'weekly' : (p ? p.slot : 'both');
  }
  save();
  render();
  /* 重绘后把焦点还给刚点的那一行，键盘操作不会掉位置 */
  const again = document.querySelector('[data-toggle="' + id + '"]');
  if (again) again.focus({ preventScroll: true });
}

function setSlot(id, slot){
  if (!state.pick[id]) return;
  state.pick[id] = slot;
  save();
  render();
}

function applyCombo(key){
  const c = COMBOS.filter(function(x){ return x.key === key; })[0];
  if (!c) return;
  state.pick = {};
  c.ids.forEach(function(id){
    const p = byId(id);
    if (p) state.pick[id] = (p.slot === 'weekly') ? 'weekly' : p.slot;
  });
  save();
  render();
  toast('已套用「' + c.name + '」，去今日看流程');
}

function switchView(v){
  if (v === currentView) return;
  currentView = v;
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function pickImportFile(){
  const inp = document.createElement('input');
  inp.type = 'file';
  inp.accept = 'application/json,.json';
  inp.style.display = 'none';
  document.body.appendChild(inp);
  inp.addEventListener('change', function(){
    const file = inp.files && inp.files[0];
    if (!file){ inp.remove(); return; }
    const fr = new FileReader();
    fr.onload = function(){
      importData(String(fr.result), function(ok){
        inp.remove();
        if (ok){ render(); toast('备份已导入'); }
        else { toast('这个文件读不出来，换一个试试'); }
      });
    };
    fr.onerror = function(){ inp.remove(); toast('文件读取失败'); };
    fr.readAsText(file);
  });
  inp.click();
}

document.addEventListener('click', function(e){
  const tab = e.target.closest('.tab');
  if (tab){ switchView(tab.dataset.v); return; }

  const step = e.target.closest('.step');
  if (step){ toggleStep(step.dataset.step); return; }

  const slotBtn = e.target.closest('[data-slot]');
  if (slotBtn){
    const host = slotBtn.closest('.item');
    if (host) setSlot(host.dataset.pid, slotBtn.dataset.slot);
    return;
  }

  const item = e.target.closest('[data-toggle]');
  if (item){ togglePick(item.dataset.toggle); return; }

  const combo = e.target.closest('[data-combo]');
  if (combo){ applyCombo(combo.dataset.combo); return; }

  const act = e.target.closest('[data-act]');
  if (!act) return;
  const a = act.dataset.act;

  if (a === 'remind-am' || a === 'remind-pm'){
    const key = (a === 'remind-am') ? 'am' : 'pm';
    const r = state.remind[key];
    r.on = !r.on;
    save(); render();
    toast(r.on ? '已开启：每天 ' + r.time + ' 提醒（原型不真实推送）'
               : '已关闭' + (key === 'am' ? '早间' : '晚间') + '提醒');
  } else if (a === 'clear-pick'){
    state.pick = {};
    save(); render();
    toast('已清空，重新挑你在用的产品');
  } else if (a === 'mask'){
    const k = dkey(new Date());
    if (!state.checks[k]) state.checks[k] = { m:[], n:[], totM:0, totN:0, mask:0 };
    if (!state.checks[k].mask){
      state.checks[k].mask = 1;
      save(); render();
      toast('已记录，本周第 ' + weekMask() + ' 次');
    } else {
      toast('今天已经记录过了');
    }
  } else if (a === 'goto-plan'){
    switchView('plan');
  } else if (a === 'ics'){
    download('jifu-reminder-' + dkey(new Date()) + '.ics', buildICS(), 'text/calendar;charset=utf-8');
    toast('已导出日历文件，用手机打开就能加提醒');
  } else if (a === 'export'){
    exportData();
    toast('备份已下载');
  } else if (a === 'import'){
    pickImportFile();
  } else if (a === 'seed-demo'){
    loadDemo();
    render();
    toast('已载入 28 天示例数据');
  }
});

document.addEventListener('change', function(e){
  const ti = e.target;
  if (!ti || !ti.dataset || !ti.dataset.time) return;
  const key = ti.dataset.time;
  if (!state.remind[key] || !ti.value) return;
  state.remind[key].time = ti.value;
  save();
  render();
  toast((key === 'am' ? '早间' : '晚间') + '提醒已改为 ' + ti.value + '（原型不真实推送）');
});

render();
