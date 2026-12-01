const KEY = "gta6guide:v1:";
function store(k, v){ try{ localStorage.setItem(KEY+k, v); }catch(e){} }
function load(k){ try{ return localStorage.getItem(KEY+k); }catch(e){ return null; } }
function esc(s){ return String(s==null?"":s).replace(/[&<>]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])); }

/* 勾選進度 */
document.querySelectorAll('input[type=checkbox][data-k]').forEach(cb=>{
  if(load(cb.dataset.k)==="1") cb.checked = true;
  cb.addEventListener('change', ()=>{
    store(cb.dataset.k, cb.checked ? "1":"0");
    refresh();
  });
});

function refresh(){
  document.querySelectorAll('[data-prog]').forEach(el=>{
    const scope = el.dataset.prog;
    const boxes = [...document.querySelectorAll(`input[type=checkbox][data-k^="${scope}:"]`)];
    const done = boxes.filter(b=>b.checked).length, total = boxes.length;
    const pct = total ? Math.round(done/total*100) : 0;
    el.innerHTML = `<div style="display:flex;align-items:center;gap:10px">
      <div style="flex:1;height:9px;background:#222839;border-radius:99px;overflow:hidden">
        <div style="width:${pct}%;height:100%;background:linear-gradient(90deg,#ff3d81,#ffc94d);transition:width .25s"></div>
      </div>
      <b style="font-size:13px;color:#b9c0cf;white-space:nowrap">${done}/${total}</b></div>`;
  });
  document.querySelectorAll('[data-count]').forEach(el=>{
    const scope = el.dataset.count;
    const boxes = [...document.querySelectorAll(`input[type=checkbox][data-k^="${scope}:"]`)];
    el.textContent = boxes.filter(b=>b.checked).length;
  });
}

/* 章節過濾：.chip[data-f] → [data-ch] */
function countFiltered(){
  const el = document.querySelector('[data-filtered-count]');
  if(!el) return;
  el.textContent = [...document.querySelectorAll('[data-ch]')].filter(i=>i.style.display!=="none").length;
}
document.querySelectorAll('.chip[data-f]').forEach(chip=>{
  chip.addEventListener('click', ()=>{
    const group = chip.closest('.chips') || chip.parentElement;
    group.querySelectorAll('.chip').forEach(c=>c.classList.remove('on'));
    chip.classList.add('on');
    const f = chip.dataset.f;
    document.querySelectorAll('[data-ch]').forEach(item=>{
      item.style.display = (f==="all" || item.dataset.ch.includes(f)) ? "" : "none";
    });
    countFiltered();
  });
});
countFiltered();

/* 優先級過濾：.chip[data-pf] → [data-p]（可空格分隔多個級別） */
document.querySelectorAll('.chip[data-pf]').forEach(chip=>{
  chip.addEventListener('click', ()=>{
    const group = chip.closest('.chips') || chip.parentElement;
    group.querySelectorAll('.chip').forEach(c=>c.classList.remove('on'));
    chip.classList.add('on');
    const p = chip.dataset.pf;
    document.querySelectorAll('[data-p]').forEach(item=>{
      const tiers = item.dataset.p.split(/\s+/);
      item.style.display = (p==="all" || tiers.includes(p)) ? "" : "none";
    });
    const cnt = document.querySelector('[data-pcount]');
    if(cnt) cnt.textContent = [...document.querySelectorAll('[data-p]')].filter(i=>i.style.display!=="none").length;
    refresh();
  });
});

/* 初始優先級計數 */
(function(){
  const pc = document.querySelector('[data-pcount]');
  if(pc) pc.textContent = document.querySelectorAll('[data-p]').length;
})();

/* 詳情頁：weapon.html?id= / vehicle.html?id= */
function renderDetail(){
  const host = document.getElementById('detail');
  if(!host) return;
  const isW = Array.isArray(window.WEAPONS);
  const list = isW ? window.WEAPONS : (window.VEHICLES||[]);
  const id = new URLSearchParams(location.search).get('id');
  const d = list.find(x=>x.id===id);
  if(!d){
    host.innerHTML = `<div class="card warn"><b>搵唔到呢件嘢。</b>
      <p class="small">可能係舊連結，返去列表再揀。</p>
      <a class="back" href="${isW?'weapons.html':'vehicles.html'}">← 返列表</a></div>`;
    return;
  }
  document.title = d.name + '｜GTA 6 懶人包';
  const chMap = {"第一章":"ch1.html","第二章":"ch2.html","第三章":"ch3.html","第四章":"ch4.html","第五章":"ch5.html"};
  const chHref = chMap[Object.keys(chMap).find(k=>String(d.ch).includes(k))] || "ch1.html";
  const priName = {S:"必做",A:"推薦",B:"有時間先做",C:"可以跳"}[d.pri] || "";
  const rows = [
    ["章節", d.ch],
    ["類型", d.cls],
    d.ammo ? ["彈藥", d.ammo] : null,
    ["位置", d.where],
    d.trigger ? ["觸發", d.trigger] : null,
    d.price ? ["價錢", d.price] : null,
    ["死線", d.miss ? '<span style="color:#ffb0ab">有，過咗補唔返</span>' : "冇，隨時返得去"],
    ["優先級", `<span class="pri p${d.pri}">${d.pri}</span> ${priName}`]
  ].filter(Boolean).map(r=>`<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join("");

  host.innerHTML = `
    <div class="hero2"><div class="big">${d.icon || (isW?'🔫':'🚗')}</div>
      <div><h1 style="margin:0 0 4px;font-size:26px">${esc(d.name)}</h1>
      <p class="sub" style="font-size:14px;margin:0">${esc(d.en||'')}</p></div></div>
    ${d.img?`<img class="shot" loading="lazy" src="img/${d.img}" alt="${esc(d.name)}">`:`<div class="noimg"><b>未有可信實機圖</b><span>呢架車／呢把槍網上未有可核實嘅官方圖，位置睇下面步驟同地圖。</span></div>`}
    <div class="card"><dl class="kv2">${rows}</dl>
      <p class="verdict">${esc(d.why)}</p></div>
    <h2><span class="bar"></span>點樣拎</h2>
    <div class="card"><ol class="steplist">${d.how.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>
      ${d.note?`<p class="note">${esc(d.note)}</p>`:''}</div>
    ${d.alt?`<div class="card"><b>替代品／點揀</b><p class="small" style="margin:6px 0 0">${esc(d.alt)}</p></div>`:''}
    ${d.map?`<h2><span class="bar"></span>地圖位置</h2><img class="shot" loading="lazy" src="img/${d.map}" alt="${esc(d.name)} 位置地圖">`:''}
    <div class="card tight"><b>跟住去邊</b>
      <p class="small" style="margin:6px 0 0">
        <a href="${isW?'weapons.html':'vehicles.html'}">← 返${isW?'金色武器圖鑑':'載具攻略'}</a>
        · <a href="${isW?'missables.html':'money.html'}">${isW?'易漏死線':'賺錢路線'}</a>
        · <a href="${chHref}">${String(d.ch).split('．')[0]}攻略</a></p></div>`;
}
renderDetail();
refresh();

/* 由易漏頁跳入：自動展開對應任務卡 */
(function(){
  function openHash(){
    if(!location.hash) return;
    var el=document.getElementById(location.hash.slice(1));
    if(!el) return;
    if(el.tagName==='DETAILS'){ el.open=true; }
    var p=el.closest('details');
    if(p) p.open=true;
    setTimeout(function(){ el.scrollIntoView({block:'center',behavior:'smooth'}); },60);
  }
  openHash();
  window.addEventListener('hashchange',openHash);
})();
