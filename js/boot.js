/* eseguito subito dopo <body>: prepara l'intro prima del primo paint */
var RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var INTRO=!RM&&window.scrollY<80;
if(INTRO)document.body.classList.add('intro');
