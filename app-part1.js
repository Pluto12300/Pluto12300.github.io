/* ==================================================================
   1. 产品目录（按门店提供的清单）
   slot: both 早晚 / am 早 / pm 晚 / weekly 周期
   ================================================================== */
const CATALOG = [
  { id:'c01', group:'清洁', name:'清润洁颜乳', spec:'100g / 盒',
    desc:'温和清洁，泡沫细腻易冲洗', step:'洁颜乳', short:'洁颜',
    pos:1, slot:'both', shape:'tube', tone:'#E4EDE8', ink:'#4F6F60',
    amDose:'黄豆大小 · 30 秒', pmDose:'先卸除再洗 · 30 秒',
    tip:'水温接近体温，热水会把保护膜一起洗掉。' },

  { id:'c02', group:'水乳霜', name:'脐带赋活精华水', spec:'120ml / 盒',
    desc:'沁润肌底，莹润细腻', step:'精华水', short:'水',
    pos:2, slot:'both', shape:'bottle', tone:'#E7EEF2', ink:'#4E6377',
    amDose:'轻拍两层 · 吸收后再下一步', pmDose:'轻拍两层 · 至微润',
    tip:'水不要等完全干透就上乳，半湿状态吸收更好。' },

  { id:'c03', group:'水乳霜', name:'脐带赋活精华乳', spec:'100ml / 盒',
    desc:'滋润保湿，水润肌肤', step:'精华乳', short:'乳',
    pos:4, slot:'both', shape:'bottle', tone:'#EDE6EC', ink:'#7A5A74',
    amDose:'一颗黄豆 · 由内向外推开', pmDose:'一颗黄豆 · 轻按至吸收',
    tip:'乳液用按压不用搓，搓会拉扯皮肤。' },

  { id:'c04', group:'水乳霜', name:'脐带赋活精华霜', spec:'50g / 盒',
    desc:'改善粗糙，水润紧致', step:'精华霜', short:'霜',
    pos:5, slot:'both', shape:'jar', tone:'#F2E7D6', ink:'#8A6A46',
    amDose:'薄涂一层 · 掌心回温', pmDose:'薄涂，干处可叠一层',
    tip:'霜是锁水的最后一步，前面没涂水乳时别省。' },

  { id:'c05', group:'精华原液', name:'美白淡斑复活精华液', spec:'20+10ml / 盒',
    desc:'美白亮肤，滋养肌底', step:'美白精华', short:'美白',
    pos:3, slot:'pm', shape:'ampoule', tone:'#F6F0E2', ink:'#8A7440',
    amDose:'', pmDose:'3–4 滴 · 避开眼周',
    tip:'用完美白精华，白天防晒必须跟上，否则容易反黑。' },

  { id:'c06', group:'冻干粉', name:'脐带肌活冻干干粉', spec:'50mg×5 瓶 + 3ml×5 瓶',
    desc:'改善粗糙，抗皱紧致', step:'肌活冻干粉', short:'冻干',
    pos:2.5, slot:'pm', shape:'vial', tone:'#E9EFF4', ink:'#55708A',
    amDose:'', pmDose:'溶媒调匀 · 现配现用',
    tip:'冻干粉调好后当次用完，放久了活性会掉。' },

  { id:'c07', group:'精华原液', name:'脐带肌活安瓶原液', spec:'3ml×10 瓶',
    desc:'改善粗糙，抗皱紧致', step:'肌活安瓶', short:'安瓶',
    pos:3, slot:'pm', shape:'ampoule', tone:'#EDF1E6', ink:'#5F7A4E',
    amDose:'', pmDose:'整支 · 按压吸收',
    tip:'安瓶是整支的量，用一半效果会打折。' },

  { id:'c08', group:'冻干粉', name:'安肌修护冻干粉', spec:'50mg×5 瓶 + 3ml×5 瓶',
    desc:'修护屏障，缓解敏感', step:'修护冻干粉', short:'修护',
    pos:2.5, slot:'pm', shape:'vial', tone:'#EDF3EE', ink:'#4F7A64',
    amDose:'', pmDose:'溶媒调匀 · 现配现用',
    tip:'泛红起皮期用这支，别同时叠去角质。' },

  { id:'c09', group:'精华原液', name:'安肌修护精华液', spec:'3ml×10 瓶',
    desc:'修护屏障，缓解敏感', step:'修护精华', short:'修护',
    pos:3, slot:'pm', shape:'ampoule', tone:'#EAF2ED', ink:'#47725C',
    amDose:'', pmDose:'整支 · 轻按至吸收',
    tip:'刺、热感超过十分钟就停用，拍照问顾问。' },

  { id:'c10', group:'精华原液', name:'净颜祛痘精华液', spec:'2ml×10 瓶',
    desc:'温和祛痘，靶向抑菌', step:'祛痘精华', short:'祛痘',
    pos:3.5, slot:'pm', shape:'ampoule', tone:'#F1EFE4', ink:'#7E7A46',
    amDose:'', pmDose:'点涂患处 · 不整脸抹',
    tip:'只点痘痘，不要整脸涂，周围皮肤会被带干。' },

  { id:'c11', group:'面膜', name:'脐带水润面膜', spec:'25g×5 片 / 盒',
    desc:'舒缓修复，提拉紧致', step:'水润面膜', short:'面膜',
    pos:9, slot:'weekly', shape:'sachet', tone:'#EAF0F3', ink:'#57707F',
    amDose:'', pmDose:'15 分钟 · 每周 2–3 次',
    tip:'敷完不用洗，把余液按进去再上面霜。' },

  { id:'c12', group:'防晒隔离', name:'焕颜隔离霜', spec:'30ml / 盒',
    desc:'无硅油，隔绝防护', step:'隔离霜', short:'隔离',
    pos:6, slot:'am', shape:'tube', tone:'#F3ECE4', ink:'#8A6F55',
    amDose:'一元硬币大小 · 出门前 15 分钟', pmDose:'',
    tip:'隔离不替代卸妆，晚上照常清洁。' },

  { id:'c13', group:'精华原液', name:'净颜精华水', spec:'3ml×5 瓶 / 盒',
    desc:'营养传代，加速代谢', step:'净颜精华水', short:'净颜',
    pos:3, slot:'pm', shape:'ampoule', tone:'#EFF2E9', ink:'#657A4A',
    amDose:'', pmDose:'整支 · 轻拍至吸收',
    tip:'代谢期可能会有一两次小爆，别慌着停。' },

  { id:'c14', group:'精华原液', name:'脐带鲜活安瓶原液', spec:'1ml×5 瓶 / 盒',
    desc:'滋养肌底，淡化细纹', step:'鲜活安瓶', short:'鲜活',
    pos:3, slot:'pm', shape:'ampoule', tone:'#F5EFE3', ink:'#8B7340',
    amDose:'', pmDose:'整支 · 按压吸收',
    tip:'这支浓度高，屏障不稳时先隔天用。' }
];

const COMBOS = [
  { key:'basic', name:'基础保湿', ids:['c01','c02','c03','c04'] },
  { key:'repair', name:'屏障修护', ids:['c01','c02','c09','c04'] },
  { key:'lift', name:'抗老紧致', ids:['c01','c02','c07','c03','c04'] },
  { key:'bright', name:'提亮淡斑', ids:['c01','c02','c05','c03','c04'] }
];

const GROUP_ORDER = ['清洁','水乳霜','精华原液','冻干粉','面膜','防晒隔离'];
const CONSUMER = { name:'林女士', store:'艾赛萝拉 · 泰安店' };
const CYCLE_DAYS = 28;
const START_DATE = '2026-12-01';
const STORE_KEY = 'eslora_checkin_v4';

const BOTTLE = {
  tube: '<svg viewBox="0 0 40 56"><rect x="13" y="3" width="14" height="5" rx="2.5" fill="currentColor" opacity=".85"/><path d="M10 9h20l-1.4 38a5 5 0 0 1-5 4.6h-7.2a5 5 0 0 1-5-4.6z" fill="#fff" fill-opacity=".55" stroke="currentColor" stroke-width="1.3"/><rect x="15" y="26" width="10" height="8" rx="2" fill="currentColor" opacity=".15"/></svg>',
  ampoule: '<svg viewBox="0 0 40 56"><rect x="17" y="3" width="6" height="7" rx="1.5" fill="currentColor" opacity=".85"/><path d="M18 10h4v4l3 5v26a5 5 0 0 1-5 5h0a5 5 0 0 1-5-5V19l3-5z" fill="#fff" fill-opacity=".55" stroke="currentColor" stroke-width="1.3"/><rect x="16" y="27" width="8" height="7" rx="1.5" fill="currentColor" opacity=".15"/></svg>',
  jar: '<svg viewBox="0 0 40 56"><rect x="11" y="13" width="18" height="6" rx="2" fill="currentColor" opacity=".85"/><rect x="9" y="19" width="22" height="25" rx="5" fill="#fff" fill-opacity=".55" stroke="currentColor" stroke-width="1.3"/><rect x="14" y="28" width="12" height="7" rx="2" fill="currentColor" opacity=".15"/></svg>',
  bottle: '<svg viewBox="0 0 40 56"><rect x="18" y="2" width="4" height="6" rx="1" fill="currentColor" opacity=".85"/><path d="M14 8h12v4l3 5v29a5 5 0 0 1-5 5h-8a5 5 0 0 1-5-5V17l3-5z" fill="#fff" fill-opacity=".55" stroke="currentColor" stroke-width="1.3"/><rect x="15" y="27" width="10" height="8" rx="2" fill="currentColor" opacity=".15"/></svg>',
  vial: '<svg viewBox="0 0 40 56"><rect x="14" y="4" width="12" height="6" rx="2" fill="currentColor" opacity=".85"/><path d="M15 10h10v8l2 6v20a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6V24l2-6z" fill="#fff" fill-opacity=".55" stroke="currentColor" stroke-width="1.3"/><rect x="15" y="28" width="10" height="8" rx="2" fill="currentColor" opacity=".15"/></svg>',
  sachet: '<svg viewBox="0 0 40 56"><path d="M11 8h18v40H11z" fill="#fff" fill-opacity=".55" stroke="currentColor" stroke-width="1.3"/><path d="M11 8l4-4h10l4 4" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="15" y="24" width="10" height="9" rx="2" fill="currentColor" opacity=".16"/></svg>'
};

/* ==================================================================
   2. 工具
   ================================================================== */
const pad2 = n => (n < 10 ? '0' : '') + n;
const dkey = d => d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
const WD = ['周日','周一','周二','周三','周四','周五','周六'];
const fmtDateCn = d => (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + WD[d.getDay()];
function today0(){ const d = new Date(); d.setHours(0,0,0,0); return d; }
function cycleStart(){
  const raw = (state && state.start) || START_DATE;
  const d = new Date(raw + 'T00:00:00');
  return isNaN(d.getTime()) ? new Date(START_DATE + 'T00:00:00') : d;
}
function dayIndex(){
  const s = cycleStart();
  return Math.max(0, Math.round((today0() - s) / 86400000));
}
function greet(){
  const h = new Date().getHours();
  if (h < 11) return '早上好';
  if (h < 14) return '中午好';
  if (h < 18) return '下午好';
  return '晚上好';
}
const byId = id => CATALOG.filter(p => p.id === id)[0];

/* ==================================================================
   3. 状态
   ================================================================== */
function defaultState(){
  return {
    start: START_DATE,
    pick: {},
    checks: {},
    remind: { am:{ on:true, time:'08:00' }, pm:{ on:true, time:'21:00' } }
  };
}

/* 只给「载入示例」用，正常用户不会凭空多出历史 */
function demoState(){
  const s = defaultState();
  s.pick = { c01:'both', c02:'both', c03:'both', c04:'both' };
  s.checks = seedHistory();
  return s;
}

function normalize(s){
  if (!s || !s.pick || !s.checks) return null;
  if (!s.start) s.start = START_DATE;
  if (!s.remind || s.remind.am === undefined){
    const oldTime = (s.remind && s.remind.time) ? s.remind.time : '21:00';
    s.remind = { am:{ on:true, time:'08:00' }, pm:{ on:true, time:oldTime } };
  }
  if (!s.user || !s.user.name) s.user = { name: CONSUMER.name, store: CONSUMER.store };
  return s;
}
function seedHistory(){
  const checks = {};
  const start = new Date(START_DATE + 'T00:00:00');
  const t = today0();
  const total = Math.round((t - start) / 86400000);
  const amIds = ['a_c01','a_c02','a_c03','a_c04'];
  const pmIds = ['p_c01','p_c02','p_c03','p_c04'];
  for (let i = 0; i < total; i++){
    const d = new Date(start); d.setDate(d.getDate() + i);
    const k = dkey(d);
    const full = (i >= total - 6) ? true : (i % 5 !== 3);
    if (i === 0 || !full){
      checks[k] = { m: amIds.slice(0, 2), n: [], totM: 4, totN: 4, mask: 0 };
    } else {
      checks[k] = { m: amIds.slice(), n: pmIds.slice(), totM: 4, totN: 4, mask: (i % 3 === 0 ? 1 : 0) };
    }
  }
  return checks;
}
function load(){
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw){
      const s = normalize(JSON.parse(raw));
      if (s) return s;
    }
  } catch (e) {}
  return defaultState();
}
let state = load();
function save(){ try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {} }

/* 当前选择 + 早晚安排 → 步骤 */
function buildSteps(){
  const sel = CATALOG.filter(p => state.pick[p.id] && p.slot !== 'weekly')
                     .sort((a, b) => a.pos - b.pos || a.name.localeCompare(b.name, 'zh'));
  const am = [], pm = [];
  sel.forEach(function(p){
    const t = state.pick[p.id];
    if (t === 'both' || t === 'am'){
      am.push({ id:'a_' + p.id, pid:p.id, title:p.step, dose:p.amDose || p.pmDose, tip:p.tip });
    }
    if (t === 'both' || t === 'pm'){
      pm.push({ id:'p_' + p.id, pid:p.id, title:p.step, dose:p.pmDose || p.amDose, tip:p.tip });
    }
  });
  return { am: am, pm: pm };
}
function maskProduct(){ return CATALOG.filter(p => p.slot === 'weekly' && state.pick[p.id])[0]; }
function pickedCount(){ return Object.keys(state.pick).length; }

function isFull(rec){
  return !!(rec && rec.totM && rec.totN && rec.m.length >= rec.totM && rec.n.length >= rec.totN);
}
function streak(){
  const d = today0();
  let n = 0, guard = 0;
  if (isFull(state.checks[dkey(d)])) n++;
  d.setDate(d.getDate() - 1);
  while (guard++ < 90 && isFull(state.checks[dkey(d)])){ n++; d.setDate(d.getDate() - 1); }
  return n;
}
function fullCount(){
  let n = 0;
  for (const k in state.checks) if (isFull(state.checks[k])) n++;
  return n;
}
function totDone(){
  let n = 0;
  for (const k in state.checks){ const r = state.checks[k]; n += r.m.length + r.n.length; }
  return n;
}
function weekMask(){
  let n = 0;
  for (let i = 0; i < 7; i++){
    const d = today0(); d.setDate(d.getDate() - i);
    const r = state.checks[dkey(d)];
    if (r && r.mask) n += r.mask;
  }
  return n;
}

/* ==================================================================
   3.5 数据进出：导出 / 导入 / 日历
   ================================================================== */
function download(filename, text, mime){
  const blob = new Blob([text], { type: mime || 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  setTimeout(function(){ URL.revokeObjectURL(url); a.remove(); }, 1500);
}

function exportData(){
  download('jifu-backup-' + dkey(new Date()) + '.json',
           JSON.stringify(state, null, 2), 'application/json;charset=utf-8');
}

function importData(text, done){
  let s = null;
  try { s = normalize(JSON.parse(text)); } catch (e) { s = null; }
  if (!s){ done(false); return; }
  state = s;
  save();
  done(true);
}

function pad4(n){ return ('000' + n).slice(-4); }
function icsStamp(d){
  return pad4(d.getUTCFullYear()) + pad2(d.getUTCMonth() + 1) + pad2(d.getUTCDate()) +
         'T' + pad2(d.getUTCHours()) + pad2(d.getUTCMinutes()) + pad2(d.getUTCSeconds()) + 'Z';
}

/* 生成每天两次的日历提醒，导进手机自带日历，比“假推送”靠谱 */
function buildICS(){
  const NL = String.fromCharCode(13, 10);
  const start = cycleStart();
  const ymd = pad4(start.getFullYear()) + pad2(start.getMonth() + 1) + pad2(start.getDate());
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Eslora//Jifu Peiban//CN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  const defs = [['am', '早间护肤'], ['pm', '晚间修护']];
  defs.forEach(function(d){
    const cfg = state.remind && state.remind[d[0]];
    if (!cfg || !cfg.on) return;
    const t = (cfg.time || '08:00').replace(':', '');
    if (!/^[0-9]{4}$/.test(t)) return;
    lines.push('BEGIN:VEVENT');
    lines.push('UID:' + d[0] + '-' + ymd + '@jifu-peiban');
    lines.push('DTSTAMP:' + icsStamp(new Date()));
    lines.push('DTSTART:' + ymd + 'T' + t + '00');
    lines.push('DURATION:PT15M');
    lines.push('RRULE:FREQ=DAILY;COUNT=' + CYCLE_DAYS);
    lines.push('SUMMARY:' + d[1] + ' · 肌肤陪伴');
    lines.push('DESCRIPTION:打开肌肤陪伴，勾掉今天的步骤。');
    lines.push('BEGIN:VALARM');
    lines.push('TRIGGER:-PT0M');
    lines.push('ACTION:DISPLAY');
    lines.push('DESCRIPTION:' + d[1]);
    lines.push('END:VALARM');
    lines.push('END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  return lines.join(NL) + NL;
}

/* ==================================================================
   3.6 示例数据（只有手动点「载入示例」才会出现）
   ================================================================== */
function loadDemo(){
  state = demoState();
  save();
}
