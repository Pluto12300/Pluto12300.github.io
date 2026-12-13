/* ==================================================================
   6. 称呼自定义（不写死“林女士”）
   ================================================================== */
const PENCIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20.5h3.6L20 8.1l-3.6-3.6L4 16.9v3.6z"/><path d="M14.8 6.1l3.6 3.6"/></svg>';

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

/* 每次渲染后：把写死的名字换成自定义称呼 */
function decorate(){
  const h1 = document.querySelector('.hero-copy h1');
  if (h1){
    h1.innerHTML = greet() + '，' + esc(state.user.name) +
      '<button class="pen" data-act="edit-user" aria-label="修改称呼">' + PENCIL + '</button>';
  }
  const bd = document.querySelector('.brand-d');
  if (bd) bd.textContent = state.user.store.split(' · ')[0];
  const br = document.querySelector('.brand');
  if (br) br.textContent = state.user.store.split(' · ')[0] + ' · 肌肤陪伴';
}

const renderBase = render;
render = function(){ renderBase(); decorate(); };

/* ---------- 弹层 ---------- */
function openSheet(){
  const root = document.getElementById('sheet-root');
  let h = '<div class="sheet" role="dialog" aria-label="修改称呼">';
  h += '<h3>改成你的称呼</h3>';
  h += '<p class="sheet-sub">首页问候会用这个称呼，方便自己认，也方便店员认。</p>';
  h += '<label for="in-name">称呼</label>';
  h += '<input id="in-name" maxlength="12" value="' + esc(state.user.name) + '" placeholder="比如 张姐 / 王女士">';
  h += '<label for="in-store">门店（可不改）</label>';
  h += '<input id="in-store" maxlength="20" value="' + esc(state.user.store) + '" placeholder="艾赛萝拉 · 泰安店">';
  h += '<div class="sheet-acts">';
  h += '<button class="btn-ghost" data-act="close-sheet">取消</button>';
  h += '<button class="btn-solid" data-act="save-user">保存</button>';
  h += '</div></div>';
  root.innerHTML = h;
  root.classList.add('on');
  setTimeout(function(){
    const i = document.getElementById('in-name');
    if (i){ i.focus(); i.select(); }
  }, 280);
}

function closeSheet(){
  const root = document.getElementById('sheet-root');
  root.classList.remove('on');
}

document.addEventListener('click', function(e){
  const act = e.target.closest('[data-act]');
  if (act){
    const a = act.dataset.act;
    if (a === 'edit-user'){ openSheet(); return; }
    if (a === 'close-sheet'){ closeSheet(); return; }
    if (a === 'save-user'){
      const n = (document.getElementById('in-name').value || '').trim().slice(0, 12);
      const s = (document.getElementById('in-store').value || '').trim().slice(0, 20);
      if (!n){ toast('称呼不能为空'); return; }
      state.user.name = n;
      state.user.store = s || CONSUMER.store;
      save(); closeSheet(); render();
      toast('称呼已改为「' + state.user.name + '」');
      return;
    }
  }
  if (e.target.id === 'sheet-root') closeSheet();
});

/* 首屏补一次装饰（part2 已 render 过，这里覆盖写死的名字） */
decorate();
