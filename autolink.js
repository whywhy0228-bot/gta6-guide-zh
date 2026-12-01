/* 自動 cross-link：將文中出現嘅地點／武器／載具／易漏物變成連結 */
(function(){
  var MAX_PER_TERM = 1;  // 每個區塊每款名詞只連一次
  var SKIP = /^(A|BUTTON|LABEL|SUMMARY|H1|H2|H3|H4|CODE|PRE|SCRIPT|STYLE|SVG|NAV|HEADER|TEXTAREA|INPUT)$/;

  function buildTerms(){
    var terms = [];
    (window.PLACES||[]).forEach(function(p){
      terms.push({t:p.name, h:'place.html?id='+p.id, k:'p', tip:p.type+'．'+p.zone});
      if (p.en && p.en.length > 3) terms.push({t:p.en, h:'place.html?id='+p.id, k:'p', tip:p.type+'．'+p.zone});
    });
    (window.WEAPONS||[]).forEach(function(w){
      terms.push({t:w.name, h:'weapon.html?id='+w.id, k:'w', tip:'武器．'+(w.pri||'')+' 級'});
    });
    (window.VEHICLES||[]).forEach(function(v){
      terms.push({t:v.name, h:'vehicle.html?id='+v.id, k:'v', tip:'載具'});
    });
    (window.PEOPLE||[]).forEach(function(p){
      terms.push({t:p.name, h:'person.html?id='+p.id, k:'p', min:2, tip:p.role});
    });
    (window.MISSABLES||[]).forEach(function(m){
      terms.push({t:m.name, h:'missable.html?id='+m.id, k:'m', tip:'易漏物品'});
    });
    // 長名優先，避免短名食咗長名
    terms.sort(function(a,b){ return b.t.length - a.t.length; });
    var seen = {}, out = [];
    terms.forEach(function(x){
      var minLen = x.min || 3;
      if (!seen[x.t] && x.t.length >= minLen) { seen[x.t] = 1; out.push(x); }
    });
    return out;
  }

  function escapeRe(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  window.autolink = function(root){
    var terms = buildTerms();
    if (!terms.length) return;
    root = root || document.querySelector('main') || document.querySelector('.wrap') || document.body;

    var map = {}, counts = {}, blocks = new WeakMap(), bid = 0;
    terms.forEach(function(x){ map[x.t] = x; });
    var re = new RegExp('(' + terms.map(function(x){ return escapeRe(x.t); }).join('|') + ')', 'g');

    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function(node){
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        var el = node.parentElement;
        if (!el) return NodeFilter.FILTER_REJECT;
        if (SKIP.test(el.tagName)) return NodeFilter.FILTER_REJECT;
        if (el.closest('a,button,label,summary,nav,header,footer,script,style,svg,.kicker,.hero2,.back,.top h1')) return NodeFilter.FILTER_REJECT;
        if (el.classList && (el.classList.contains('go') || el.classList.contains('en'))) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    var targets = [], n;
    while ((n = walker.nextNode())) targets.push(n);

    targets.forEach(function(node){
      var text = node.nodeValue;
      re.lastIndex = 0;
      if (!re.test(text)) return;
      re.lastIndex = 0;
      var frag = document.createDocumentFragment();
      var last = 0, m;
      while ((m = re.exec(text))){
        var term = m[1], info = map[term];
        if (!info) continue;
        var blk = node.parentElement.closest('.card,details,article,p,li,div') || root;
        if (!blocks.has(blk)) blocks.set(blk, ++bid);
        var ckey = blocks.get(blk) + '|' + term;
        counts[ckey] = counts[ckey] || 0;
        if (counts[ckey] >= MAX_PER_TERM) continue;
        counts[ckey]++;
        if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        var a = document.createElement('a');
        a.href = info.h;
        a.className = 'alink alink-' + info.k;
        a.textContent = term;
        if (info.tip) a.title = info.tip;
        frag.appendChild(a);
        last = m.index + term.length;
      }
      if (!last) return;
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function(){ window.autolink(); });
  } else {
    window.autolink();
  }
})();
