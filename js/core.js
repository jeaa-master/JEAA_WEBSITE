/* namespace condiviso + helper usati da tutti i moduli */
var JEAA=window.JEAA={
  body:document.body,
  $:function(s){return document.querySelector(s)},
  $$:function(s){return [].slice.call(document.querySelectorAll(s))},
  esc:function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
};
