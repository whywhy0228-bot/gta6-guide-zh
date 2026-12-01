/* 進度：存 localStorage，全站共用 */
(function(){
  var KEY = 'gta6.progress.v1';
  function read(){
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch(e){ return {}; }
  }
  function write(o){
    try { localStorage.setItem(KEY, JSON.stringify(o)); } catch(e){}
    document.dispatchEvent(new CustomEvent('progresschange'));
  }
  window.GP = {
    get: read,
    done: function(){ return read().done || []; },
    setDone: function(id, on){
      var o = read(), d = o.done || [];
      var i = d.indexOf(id);
      if (on && i < 0) d.push(id);
      if (!on && i >= 0) d.splice(i, 1);
      o.done = d; write(o);
    },
    isDone: function(id){ return (read().done || []).indexOf(id) >= 0; },
    cur: function(){
      var o = read();
      if (o.cur) return o.cur;
      // 未設定：用最後完成任務嘅章節，否則第 1 章
      var ms = window.MISSIONS || [], d = o.done || [];
      for (var i = ms.length - 1; i >= 0; i--) if (d.indexOf(ms[i].id) >= 0) return ms[i].ch;
      return 1;
    },
    setCur: function(ch){ var o = read(); o.cur = ch; write(o); },
    reset: function(){ write({}); },
    pct: function(){ var ms = window.MISSIONS || []; return ms.length ? Math.round((read().done||[]).length / ms.length * 100) : 0; }
  };
})();
