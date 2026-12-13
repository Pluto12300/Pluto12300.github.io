/* ==================================================================
   6. 称呼自定义（不写死“林女士”）
   本文件自带样式与弹层节点，不依赖其他文件是否更新
   ================================================================== */

/* ---------- 样式（自注入，避免样式文件被缓存） ---------- */
(function injectStyle(){
  if (document.getElementById('user-edit-style')) return;
  const st = document.createElement('style');
  st.id = 'user-edit-style';
  st.textContent = [
    '.name-btn{display:inline-flex;align-items:center;gap:7px;background:none;border:0;padding:0;margin:0;',
    'font:inherit;color:inherit;line-height:1.16;cursor:pointer;border-bottom:1.5px dashed rgba(242,237,227,.5)}',
    '.name-tag{font-size:10px;font-weight:400;letter-spacing:.06em;padding:3px 7px;border-radius:999px;',
    'background:rgba(255,255,255,.18);color:#F2EDE3;flex:none;transform:translateY(-2px)}',
    '.sheet-root{position:fixed;top:0;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:430px;',
    'z-index:9999;background:rgba(20,32,27,.44);opacity:0;pointer-events:none;transition:opacity .22s}',
    '.sheet-root.on{opacity:1;pointer-events:auto}',
    '.sheet{position:absolute;left:0;right:0;bottom:0;background:#FFFDF9;border-radius:24px 24px 0 0;',
    'padding:22px 20px calc(22px + env(safe-area-inset-bottom));box-shadow:0 -12px 40px rgba(20,32,27,.2);',
    'transform:translateY(110%);transition:transform .28s cubic-bezier(.22,.8,.3,1)}',
    '.sheet-root.on .sheet{transform:translateY(0)}',
    '.sheet h3{margin:0;font-family:"Noto Serif SC",Georgia,serif;font-size:18px;font-weight:600;color:#1E2A25}',
    '.sheet-sub{margin:6px 0 0;font-size:12.5px;color:#8A918B;line-height:1.6}',
    '.sheet label{display:block;font-size:12px;color:#8A918B;margin:16px 0 6px}',
    '.sheet input{width:100%;padding:12px 14px;border-radius:13px;border:1px solid rgba(31,58,50,.16);',
    'background:#FBFAF5;font:inherit;font-size:16px;color:#1E2A25}',
    '.sheet input:focus{outline:none;border-color:rgba(31,58,50,.45);background:#fff}',
    '.sheet-acts{display:flex;gap:10px;margin-top:20px}',
    '.btn-solid,.btn-ghost{flex:1;padding:13px 0;border-radius:14px;border:0;font:inherit;font-size:15px;',
    'font-weight:500;cursor:pointer}',
    '.btn-solid{background:#1F3A32;color:#F2EDE3}',
    '.btn-ghost{background:#F1EDE4;color:#6C746E}',
    '.set-row{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;',
    'padding:13px 15px;margin-bottom:12px;border-radius:16px;border:1px solid rgba(31,58,50,.08);',
    'background:#FFFDF9;font:inherit;text-align:left;cursor:pointer}',
    '.set-l{display:flex;flex-direction:column;gap:2px;min-width:0}',
    '.set-t{font-size:14px;font-weight:500;color:#1E2A25}',
    '.set-d{font-size:12px;color:#8A918B}',
    '.set-arrow{font-size:12.5px;color:#1F3A32;flex:none}'
  ].join('');
  document.head.appendChild(st);
})();

function ensureUser(){
  if (!state.user || !state.user.name){
    state.user = { name: '林女士', store: CONSUMER.store };
    save();
  }
}
ensureUser();

function esc(s){
  return String(s).replace(/[&<>"]/g, function(c){
    return ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' })[c];
  });
}

/* ---------- 弹层节点（缺了就补） ---------- */
function sheetRoot(){
  let r = document.getElementById('sheet-root');
  if (!r){
    r = document.createElement('div');
    r.id = 'sheet-root';
    r.className = 'sheet-root';
    document.body.appendChild(r);
  }
  return r;
}

/* ---------- 渲染后加工：名字可点、方案页加入口 ---------- */
function decorate(){
  const h1 = document.querySelector('.hero-copy h1');
  if (h1){
    h1.innerHTML = greet() + '，' +
      '<button class="name-btn" type="button" data-act="edit-user">' + esc(state.user.name) +
      '<span class="name-tag">改称呼</span></button>';
  }
  const bd = document.querySelector('.brand-d');
  if (bd) bd.textContent = state.user.store.split(' · ')[0];
  const br = document.querySelector('.brand');
  if (br) br.textContent = state.user.store.split(' · ')[0] + ' · 肌肤陪伴';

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
function openSheet(){
  const root = sheetRoot();
  let h = '<div class="sheet" role="dialog" aria-label="修改称呼">';
  h += '<h3>改成你的称呼</h3>';
  h += '<p class="sheet-sub">首页问候会用这个称呼，方便自己认，也方便店员认。</p>';
  h += '<label for="in-name">称呼</label>';
  h += '<input id="in-name" maxlength="12" value="' + esc(state.user.name) + '" placeholder="比如 张姐 / 王女士">';
  h += '<label for="in-store">门店（可不改）</label>';
  h += '<input id="in-store" maxlength="20" value="' + esc(state.user.store) + '" placeholder="艾赛萝拉 · 泰安店">';
  h += '<div class="sheet-acts">';
  h += '<button class="btn-ghost" type="button" data-act="close-sheet">取消</button>';
  h += '<button class="btn-solid" type="button" data-act="save-user">保存</button>';
  h += '</div></div>';
  root.innerHTML = h;
  root.classList.add('on');
  setTimeout(function(){
    const i = document.getElementById('in-name');
    if (i){ i.focus(); i.select(); }
  }, 300);
}

function closeSheet(){
  const root = document.getElementById('sheet-root');
  if (root) root.classList.remove('on');
}

function saveUser(){
  const ni = document.getElementById('in-name');
  const si = document.getElementById('in-store');
  const n = ((ni && ni.value) || '').trim().slice(0, 12);
  const s = ((si && si.value) || '').trim().slice(0, 20);
  if (!n){ toast('称呼不能为空'); return; }
  state.user.name = n;
  state.user.store = s || CONSUMER.store;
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

/* 输入框回车 = 保存 */
document.addEventListener('keydown', function(e){
  if (e.key === 'Enter' && e.target && e.target.id === 'in-name'){ saveUser(); }
});

decorate();
