/* partner: seggiovia */
(function(){
var $=JEAA.$;

/* ---------- seggiovia dei partner ---------- */
(function(){
  var lift=$('#lift'),svg=$('#liftSvg'),box=$('#cabins'),NS='http://www.w3.org/2000/svg';
  var partners=[['unibz','unibz'],['noi','NOI Techpark','#fff'],['ey','EY'],['loacker','Loacker','#D90812','0'],['rothschild','Rothschild & Co','#fff','4px 8px'],['coffychat','CoffyChat','#121826','0'],['innovalley','InnoValley','#51A999','0']];
  var cabs=partners.map(function(p,i){var c=document.createElement('div');c.className='cabin';c.style.setProperty('--i',i);
    c.innerHTML='<div class="sway"><i class="grip"></i><i class="hang"></i><div class="plate" style="'+(p[2]?'--bg:'+p[2]+';':'')+(p[3]?'--pad:'+p[3]+';':'')+'"><img src="assets/images/logos/'+p[0]+'.png" alt="'+p[1]+'"></div></div>';
    box.appendChild(c);return c;});
  var cable,L=0,Lv=0,off=0,on=false,lastT=0;
  function build(){var W=lift.clientWidth,H=lift.clientHeight;if(!W)return;
    svg.setAttribute('viewBox','0 0 '+W+' '+H);
    var yL=H*.34,yR=H*.09,yAt=function(x){return yL+(yR-yL)*x/W;},np=Math.max(2,Math.round(W/400)),xs=[-190],i;
    for(i=0;i<np;i++)xs.push(W*(i+.5)/np);xs.push(W+190);
    var d='M'+xs[0]+' '+yAt(xs[0]),masts='',mounds='';
    for(i=1;i<xs.length;i++){var a=xs[i-1],b=xs[i],sag=Math.min(24,(b-a)*.06);d+=' Q'+((a+b)/2)+' '+(yAt((a+b)/2)+sag*2)+' '+b+' '+yAt(b);
      if(i<xs.length-1){var y=yAt(b);mounds+='<ellipse cx="'+b+'" cy="'+(H*.905)+'" rx="26" ry="7" fill="#fff"/>';masts+='<path class="mast" stroke-width="7" d="M'+b+' '+(y-8)+'V'+H+'"/><path class="mast" stroke-width="5" d="M'+(b-24)+' '+(y-8)+'H'+(b+24)+'"/><circle cx="'+b+'" cy="'+y+'" r="5" fill="#083C63"/>';}}
    var h1='M0 '+H+'V'+(H*.86)+'C'+(W*.14)+' '+(H*.76)+' '+(W*.3)+' '+(H*.9)+' '+(W*.48)+' '+(H*.84)+'S'+(W*.82)+' '+(H*.74)+' '+W+' '+(H*.83)+'V'+H+'Z';
    var h2='M0 '+H+'V'+(H*.93)+'C'+(W*.2)+' '+(H*.84)+' '+(W*.36)+' '+(H*.97)+' '+(W*.55)+' '+(H*.9)+'S'+(W*.86)+' '+(H*.86)+' '+W+' '+(H*.92)+'V'+H+'Z';
    var pines='',pp=[.06,.09,.4,.63,.66,.93];
    for(i=0;i<pp.length;i++)pines+='<use href="#pine" transform="translate('+(W*pp[i])+' '+(H*.95)+') scale('+(1+(i%3)*.25)+')"/>';
    svg.innerHTML='<defs><linearGradient id="liftSnow" gradientUnits="userSpaceOnUse" x1="0" y1="'+(H*.84)+'" x2="0" y2="'+H+'"><stop offset="0" stop-color="#F3F8FD"/><stop offset=".6" stop-color="#EDF5FC"/><stop offset="1" stop-color="#D3E6F7"/></linearGradient><linearGradient id="liftBack" gradientUnits="userSpaceOnUse" x1="0" y1="'+(H*.74)+'" x2="0" y2="'+H+'"><stop offset="0" stop-color="#E1EEFA"/><stop offset="1" stop-color="#D3E6F7"/></linearGradient></defs>'
      +'<path fill="url(#liftBack)" d="'+h1+'"/>'+masts+'<path class="cable" id="liftCable" d="'+d+'"/><path fill="url(#liftSnow)" d="'+h2+'"/><g fill="#0E5A91">'+pines+'</g>';
    cable=svg.querySelector('#liftCable');L=cable.getTotalLength();
    var pw=parseFloat(getComputedStyle(lift).getPropertyValue('--pw'))||172;
    Lv=Math.max(L,cabs.length*(pw+64));place();}
  function place(){if(!cable)return;for(var i=0;i<cabs.length;i++){var s=(off+i*Lv/cabs.length)%Lv,c=cabs[i];
    if(s>L){c.style.visibility='hidden';continue;}
    var p=cable.getPointAtLength(s);c.style.visibility='visible';c.style.transform='translate('+p.x.toFixed(1)+'px,'+p.y.toFixed(1)+'px)';}}
  function loop(t){requestAnimationFrame(loop);var dt=Math.min(.05,(t-lastT)/1000);lastT=t;if(!on||document.hidden)return;off=(off+34*dt)%Lv;place();}
  build();window.addEventListener('resize',build);
  if(!RM){new IntersectionObserver(function(e){on=e[0].isIntersecting;}).observe(lift);
    requestAnimationFrame(loop);}
})();

})();
