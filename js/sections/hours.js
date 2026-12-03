/* aperto ora + settimana */
(function(){

/* ---------- aperto ora + settimana ---------- */
(function(){var el=document.getElementById('hbLive'),wk=document.getElementById('week'),nx=document.getElementById('weekNext');if(!el||!wk)return;
var D={it:['L','M','M','G','V','S','D'],de:['M','D','M','D','F','S','S'],en:['M','T','W','T','F','S','S']},
    NXT={it:['Apre domani alle 09:00','Apre lunedì alle 09:00','Apre oggi alle 09:00','Chiude alle 18:00'],de:['Öffnet morgen um 09:00','Öffnet Montag um 09:00','Öffnet heute um 09:00','Schließt um 18:00'],en:['Opens tomorrow at 09:00','Opens Monday at 09:00','Opens today at 09:00','Closes at 18:00']};
function now(){try{var f=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Rome',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()),o={};f.forEach(function(x){o[x.type]=x.value;});return o;}catch(e){var n=new Date();return {weekday:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][n.getDay()],hour:String(n.getHours()),minute:String(n.getMinutes())};}}
function upd(){var d=now(),di=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(d.weekday),m=(+d.hour%24)*60+(+d.minute),open=di<5&&m>=540&&m<1080,l=(document.documentElement.lang||'it').slice(0,2);if(!D[l])l='it';
  el.classList.toggle('open',open);el.classList.toggle('shut',!open);
  var h='';for(var k=0;k<7;k++){h+='<span class="wkd'+(k<5?' on':'')+(k===di?' today':'')+'"'+(k===di?' style="--now:'+Math.max(0,Math.min(100,(m-420)/840*100)).toFixed(1)+'%"':'')+'><i></i>'+D[l][k]+'</span>';}wk.innerHTML=h;
  var t=NXT[l],msg=open?t[3]:(di<5&&m<540?t[2]:(di<4||di===6?t[0]:t[1]));nx.textContent=msg;}
upd();setInterval(upd,60000);[].forEach.call(document.querySelectorAll('#lang button'),function(b){b.addEventListener('click',function(){setTimeout(upd,20);});});})();

})();
