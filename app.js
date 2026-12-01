const KEY = "gta6guide:v1:";
function store(k, v){ try{ localStorage.setItem(KEY+k, v); }catch(e){} }
function load(k){ try{ return localStorage.getItem(KEY+k); }catch(e){ return null; } }

// checkbox persistence
document.querySelectorAll('input[type=checkbox][data-k]').forEach(cb=>{
  const v = load(cb.dataset.k);
  if(v==="1") cb.checked = true;
  cb.addEventListener('change', ()=>{
    store(cb.dataset.k, cb.checked ? "1":"0");
    refresh();
  });
});

// progress counters: <div class="prog" data-prog="ch1"></div>
function refresh(){
  document.querySelectorAll('[data-prog]').forEach(el=>{
    const scope = el.dataset.prog;
    const boxes = [...document.querySelectorAll(`input[type=checkbox][data-k^="${scope}:"]`)];
    const done = boxes.filter(b=>b.checked).length;
    const total = boxes.length;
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

// filter chips: .chip[data-f="ch1"], targets [data-ch]
document.querySelectorAll('.chip[data-f]').forEach(chip=>{
  chip.addEventListener('click', ()=>{
    const group = chip.parentElement;
    group.querySelectorAll('.chip').forEach(c=>c.classList.remove('on'));
    chip.classList.add('on');
    const f = chip.dataset.f;
    document.querySelectorAll('[data-ch]').forEach(item=>{
      item.style.display = (f==="all" || item.dataset.ch===f) ? "" : "none";
    });
    const cnt = document.querySelector('[data-filtered-count]');
    if(cnt){
      const n = [...document.querySelectorAll('[data-ch]')].filter(i=>i.style.display!=="none").length;
      cnt.textContent = n;
    }
  });
});

refresh();
