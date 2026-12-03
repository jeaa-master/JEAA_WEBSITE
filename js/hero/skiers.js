/* sciatori animati nella scena hero */
(function(){
var $=JEAA.$;

/* ---------- sciatori ---------- */
// dir 1 = scende verso destra, -1 = scende verso sinistra
function run(d,dir,begin,jk,dur,scale){
  dur=dur||16;scale=scale||1;
  var tm=' dur="'+dur+'s" begin="'+begin+'s" repeatCount="indefinite"';
  var sk='<use href="#skier" transform="scale('+(dir*scale)+','+scale+')"/>';
  if(RM){return '';}
  return '<path class="trail" d="'+d+'" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1">'+
    '<animate attributeName="stroke-dashoffset" values="1;0;0" keyTimes="0;.46;1"'+tm+'/>'+
    '<animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.52;.8;1"'+tm+'/></path>'+
    '<g opacity="0" style="color:#083C63;--jk:'+jk+'">'+
    '<animateMotion path="'+d+'" keyPoints="0;1;1" keyTimes="0;.46;1" calcMode="linear" rotate="'+(dir>0?'auto':'auto-reverse')+'"'+tm+'/>'+
    '<animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.03;.43;.46;1"'+tm+'/>'+sk+'</g>';
}
var A='M352 392C380 400 392 440 425 455C458 470 462 505 500 520C540 536 548 572 590 590C632 608 650 636 692 644C712 648 724 651 738 655';
var B='M1246 396C1220 408 1210 448 1178 464C1146 480 1140 516 1104 532C1066 548 1058 582 1016 598C976 614 962 638 920 646C900 650 888 652 874 655';
var C='M1275 396C1300 404 1312 440 1345 456C1380 472 1388 504 1425 519C1465 536 1480 564 1520 576C1560 588 1580 604 1630 614';
var D='M326 396C300 406 290 444 258 458C226 472 220 506 186 520C150 536 140 566 100 580C60 594 40 612 -30 630';
$('#runs').innerHTML=run(A,1,3.6,'#FF8000')+run(A,1,5,'#FF9A33')+run(B,-1,7.4,'#FF8000')+run(B,-1,9,'#E86F00')+run(C,1,11,'#FF9A33')+run(D,-1,14,'#FF8000');
$('#runsAbout').innerHTML=run('M352 428C385 440 400 480 440 495C490 512 520 548 610 568',1,1,'#FF8000',9,.9);

})();
