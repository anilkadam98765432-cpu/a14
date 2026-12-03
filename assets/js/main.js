(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function all(s){return [].slice.call(document.querySelectorAll(s));}
function dr(){var l=+$('dr-l').value,o=+$('dr-o').value,g=+$('dr-g').value,h=+$('dr-h').value,sp=$('dr-s').checked;$('dr-lv').textContent=l+' days';$('dr-ov').textContent=o;$('dr-gv').textContent=g;$('dr-hv').textContent=h;
 var f=l/7,every=Math.ceil(Math.max(o,1)*f+(7-o)*f*.6+(sp?2:1)),sport=g?Math.ceil(g*f+(sp?1:0)):0,hike=h?Math.ceil(h*f+(sp?1:0)):0,smart=o?2:1;
 var rows=[['Everyday ankle pairs',every,'#FF8A3D'],['Sports pairs',sport,'#7FD8BE'],['Thicker walking pairs',hike,'#4B2E83'],['No-show pairs for smart shoes',smart,'#FF6FA5']].filter(function(r){return r[1]>0;});
 var tot=rows.reduce(function(a,r){return a+r[1];},0);$('dr-t').textContent=tot;$('dr-out').innerHTML=rows.map(function(r){return '<li><span><i style="background:'+r[2]+'"></i>'+r[0]+'</span><b>'+r[1]+'</b></li>';}).join('');
 var box='';rows.forEach(function(r){for(var k=0;k<r[1]&&k<20;k++)box+='<i style="background:'+r[2]+';animation-delay:'+(k*0.03)+'s"></i>';});$('dr-box').innerHTML=box;
 $('dr-x').textContent=l>10?'Long gaps between washes need a big drawer. Washing more often means fewer pairs to buy and store.':'Buying several identical everyday pairs makes pairing after the wash almost effortless.';}
if($('dr-l')){['dr-l','dr-o','dr-g','dr-h'].forEach(function(i){$(i).addEventListener('input',dr);});$('dr-s').addEventListener('change',dr);dr();}
var T=['navy','#22325C'],SH=['brown','#6B4A30'],M='trousers';var POP={navy:[['mustard','#E3B23C'],['burgundy red','#8C2F39'],['orange','#FF8A3D']],charcoal:[['teal','#2E8B88'],['pink','#FF6FA5'],['yellow','#F2C94C']],black:[['red','#D7263D'],['cobalt','#2457C5'],['lime','#A4D65E']],grey:[['pink','#FF6FA5'],['purple','#4B2E83'],['orange','#FF8A3D']],beige:[['green','#4E8B5C'],['navy','#22325C'],['coral','#FF7F6A']],olive:[['rust','#B5562B'],['cream','#F3E9D2'],['mustard','#E3B23C']],brown:[['teal','#2E8B88'],['burgundy red','#8C2F39'],['mustard','#E3B23C']],white:[['red','#D7263D'],['navy','#22325C'],['mint','#7FD8BE']],'denim blue':[['orange','#FF8A3D'],['red','#D7263D'],['white','#F4F4F0']]};
function cm(){var pal,name,x;if(M==='trousers'){pal=[[T[0],T[1]],['a shade darker','shade'],['tonal stripe','stripe']];name='Blend with the trousers';x='Socks that match the trousers make the leg look longer and keep a smart outfit calm.';}
 else if(M==='shoes'){pal=[[SH[0],SH[1]],['a shade darker','shade2'],['tonal pattern','stripe2']];name='Blend with the shoes';x='Matching the shoes extends the shoe visually. It works best with darker shoes and trousers.';}
 else{pal=POP[T[0]];name='Make it pop';x='A contrasting sock works best when the rest of the outfit is simple. Echo the colour elsewhere, like a scarf or watch strap.';}
 function hx(p){if(p[1]==='shade')return dk(T[1]);if(p[1]==='shade2')return dk(SH[1]);if(p[1]==='stripe')return 'repeating-linear-gradient(90deg,'+T[1]+' 0 6px,'+dk(T[1])+' 6px 12px)';if(p[1]==='stripe2')return 'repeating-linear-gradient(90deg,'+SH[1]+' 0 6px,'+dk(SH[1])+' 6px 12px)';return p[1];}
 $('cm-n').textContent=name;$('cm-p').innerHTML=pal.map(function(p){return '<span><i style="background:'+hx(p)+'"></i>'+p[0]+'</span>';}).join('');$('cm-x').textContent=x;
 $('cm-pt').setAttribute('fill',T[1]);$('cm-sh').setAttribute('fill',SH[1]);var sc=pal[0][1].charAt(0)==='#'?pal[0][1]:(M==='shoes'?SH[1]:T[1]);$('cm-sk').setAttribute('fill',sc);}
function dk(h){var n=parseInt(h.slice(1),16),r=Math.max(0,(n>>16)-30),g=Math.max(0,((n>>8)&255)-30),b=Math.max(0,(n&255)-30);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);}
function sw(id,fn){all('#'+id+' button').forEach(function(b){b.addEventListener('click',function(){fn(b);all('#'+id+' button').forEach(function(x){x.classList.toggle('on',x===b);});cm();});});}
if($('cm-t')){sw('cm-t',function(b){T=[b.dataset.c,b.dataset.h];});sw('cm-s',function(b){SH=[b.dataset.c,b.dataset.h];});sw('cm-m',function(b){M=b.dataset.m;});cm();}
})();
