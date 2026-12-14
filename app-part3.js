/* ==================================================================
   6. 称呼自定义（不写死“林女士”）
   样式已归位到 style.css，这里只负责行为
   ================================================================== */

const DEFAULT_USER = { name: '林女士', store: '艾赛萝拉 · 泰安店' };

function ensureUser(){
  if (!state.user || !state.user.name || !state.user.store){
    const old = state.user || {};
    state.user = {
      name: old.name || DEFAULT_USER.name,
      store: old.store || DEFAULT_USER.store
    };
    save();
  }
}
ensureUser();

function esc(s){
  return String(s).replace(/[&<>"']/g, function(c){
    return ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c];
  });
}

function storeShort(){
  const st = (state.user && state.user.store) || DEFAULT_USER.store;
  return String(st).split(' · ')[0] || st;
}

/* ---------- 弹层节点（缺了就补） ---------- */
function sheetRoot(){
  let r = document.getElementById('sheet-root');
  if (!r){
    r = document.createElement('div');
    r.id = 'sheet-root';
    r.className = 'sheet-root';
    r.setAttribute('aria-hidden', 'true');
    document.body.appendChild(r);
  }
  return r;
}

/* ---------- 渲染后加工：名字可点、方案页加入口 ---------- */
function decorate(){
  ensureUser();   /* 载入示例/导入备份后 state 被整体换掉，这里兜一次 */
  const h1 = document.querySelector('.hero-copy h1');
  if (h1){
    const nm = String((state.user && state.user.name) || DEFAULT_USER.name);
    h1.innerHTML = greet() + '，' +
      '<button class="name-btn' + (nm.length > 6 ? ' long' : '') + '" type="button" data-act="edit-user" ' +
      'aria-label="当前称呼 ' + esc(nm) + '，点击修改"><span class="name-txt">' + esc(nm) + '</span>' +
      '<span class="name-tag" aria-hidden="true">改称呼</span></button>';
  }
  const bd = document.querySelector('.brand-d');
  if (bd) bd.textContent = storeShort();
  const br = document.querySelector('.brand');
  if (br) br.textContent = storeShort() + ' · 肌肤陪伴';

  if (currentView === 'plan'){
    const pad = document.querySelector('.pad');
    if (pad && !pad.querySelector('.set-row')){
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'set-row';
      b.setAttribute('data-act', 'edit-user');
      b.innerHTML = '<span class="set-l"><span class="set-t">我的称呼</span>' +
                    '<span class="set-d">' + esc(state.user.name) + ' · 点这里可修改</span></span>' +
                    '<span class="set-arrow">修改 ›</span>';
      pad.insertBefore(b, pad.firstChild);
    }
  }
}

const renderBase = render;
render = function(){ renderBase(); decorate(); };

/* ---------- 打开 / 关闭 ---------- */
let lastFocus = null;

function openSheet(){
  lastFocus = document.activeElement;
  const root = sheetRoot();
  let h = '<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sheet-title">';
  h += '<h3 id="sheet-title">改成你的称呼</h3>';
  h += '<p class="sheet-sub">首页问候会用这个称呼，方便自己认，也方便店员认。</p>';
  h += '<label for="in-name">称呼</label>';
  h += '<input id="in-name" name="name" maxlength="12" autocomplete="nickname" value="' + esc(state.user.name) + '" placeholder="比如 张姐 / 王女士">';
  h += '<label for="in-store">门店（可不改）</label>';
  h += '<input id="in-store" name="store" maxlength="20" value="' + esc(state.user.store) + '" placeholder="艾赛萝拉 · 泰安店">';
  h += '<div class="sheet-acts">';
  h += '<button class="btn-ghost" type="button" data-act="close-sheet">取消</button>';
  h += '<button class="btn-solid" type="button" data-act="save-user">保存</button>';
  h += '</div></div>';
  root.innerHTML = h;
  root.classList.add('on');
  root.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  setTimeout(function(){
    const i = document.getElementById('in-name');
    if (i){ i.focus(); i.select(); }
  }, 300);
}

function closeSheet(){
  const root = document.getElementById('sheet-root');
  if (!root) return;
  root.classList.remove('on');
  root.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  setTimeout(function(){ root.innerHTML = ''; }, 300);
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

function saveUser(){
  const ni = document.getElementById('in-name');
  const si = document.getElementById('in-store');
  const n = ((ni && ni.value) || '').trim().slice(0, 12);
  const s = ((si && si.value) || '').trim().slice(0, 20);
  if (!n){
    toast('称呼不能为空');
    if (ni) ni.focus();
    return;
  }
  state.user.name = n;
  state.user.store = s || DEFAULT_USER.store;
  save();
  closeSheet();
  render();
  toast('称呼已改为「' + state.user.name + '」');
}

document.addEventListener('click', function(e){
  const act = e.target.closest('[data-act]');
  if (act){
    const a = act.getAttribute('data-act');
    if (a === 'edit-user'){ openSheet(); return; }
    if (a === 'close-sheet'){ closeSheet(); return; }
    if (a === 'save-user'){ saveUser(); return; }
  }
  if (e.target.id === 'sheet-root') closeSheet();
});

document.addEventListener('keydown', function(e){
  if (e.key === 'Escape' && document.getElementById('sheet-root') && document.getElementById('sheet-root').classList.contains('on')){
    closeSheet();
    return;
  }
  if (e.key === 'Enter' && e.target && (e.target.id === 'in-name' || e.target.id === 'in-store')){
    saveUser();
  }
});

decorate();
