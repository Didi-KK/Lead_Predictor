const $=id=>document.getElementById(id);
const L={en:{Language:'Language',Cur:'Currency',Start:'Campaign Start',End:'Campaign End',Rev:'Total Revenue',Aov:'Avg. Order Value',Pros:'Prospects',Leads:'Leads',Cust:'Customers',Lrr:'Lead Response Rate',Prr:'Prospect Response Rate',months:'Months',people:'people',month:'Month'},
bg:{Language:'Език',Cur:'Валута',Start:'Начало на кампанията',End:'Край на кампанията',Rev:'Общ оборот',Aov:'Ср. стойност на поръчка',Pros:'Контакти',Leads:'Потенциални клиенти',Cust:'Клиенти',Lrr:'Отговори от потенциални клиенти',Prr:'Отговори от контакти',months:'Месеци',people:'души',month:'Месец'}};
const NS='http://www.w3.org/2000/svg';
let S=null;
function el(n,a,t){const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);if(t!=null)e.textContent=t;return e}
function flagSvg(code){
 const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 24 16');svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');
 if(code==='en'){
  svg.appendChild(el('rect',{width:24,height:16,fill:'#fff'}));
  for(let i=0;i<13;i+=2)svg.appendChild(el('rect',{y:i*16/13,width:24,height:16/13,fill:'#b22234'}));
  svg.appendChild(el('rect',{width:10.4,height:16*7/13,fill:'#3c3b6e'}));
  for(let row=0;row<9;row++){
   const count=row%2===0?6:5,start=row%2===0?.8:1.67;
   for(let col=0;col<count;col++)svg.appendChild(el('circle',{cx:start+col*1.75,cy:.48+row*.96,r:.29,fill:'#fff'}));
  }
 }else if(code==='bg'){
  svg.appendChild(el('rect',{width:24,height:16,fill:'#fff'}));
  svg.appendChild(el('rect',{y:16/3,width:24,height:16/3,fill:'#00966e'}));
  svg.appendChild(el('rect',{y:32/3,width:24,height:16/3,fill:'#d62612'}));
 }else throw new Error(`Unknown language flag: ${code}`);
 return svg;
}
function niceStep(max){const s=[1,2,5,10,20,25,50,100,200,500,1000,2000,5000,10000,20000,50000];const t=max/(innerWidth<=600?4:7);return s.find(x=>x>=t)||s[s.length-1]}
function calc(){
 const rev=Math.max(0,+$('rev').value||0),aov=Math.max(1,+$('aov').value||1);
 const lrr=+$('lrr').value,prr=+$('prr').value;
 const cust=Math.ceil(rev/aov-1e-9);
 const leads=Math.ceil(cust*100/lrr-1e-9);
 const pros=Math.ceil(leads*100/prr-1e-9);
 const d=(new Date($('end').value)-new Date($('start').value))/864e5;
 const months=Math.max(1,Math.round((isNaN(d)?0:d)/30.4375));
 S={cust,leads,pros,months};
}
function render(){
 calc();
 const t=L[$('lang').value],{cust,leads,pros,months}=S;
 $('lrr').style.setProperty('--p',($('lrr').value-1)/99*100+'%');
 $('prr').style.setProperty('--p',($('prr').value-1)/99*100+'%');
 $('vLrr').textContent=(+$('lrr').value).toFixed(2)+'%';
 $('vPrr').textContent=(+$('prr').value).toFixed(2)+'%';
 $('nPros').textContent=pros;$('nLeads').textContent=leads;$('nCust').textContent=cust;
 const pc=x=>pros?Math.round(x*100/pros):0;
 $('pPros').textContent=pros?'100%':'0%';$('pLeads').textContent=pc(leads)+'%';$('pCust').textContent=pc(cust)+'%';
 $('bPros').style.width=pros?'100%':'0';$('bLeads').style.width=pc(leads)+'%';$('bCust').style.width=pc(cust)+'%';
 // chart
 const svg=$('chart');svg.innerHTML='';
 const x0=336,W=436,sc=pros?W/pros:1,step=niceStep(pros||1);const narrow=innerWidth<=600;
 const rows=Math.min(months,12),rh=Math.min(52,312/rows),bh=rh*0.9,y0=71;
 svg.setAttribute('viewBox','310 55 480 '+(y0+rows*rh+34-55));
 for(let v=0;v*step<=pros*1.02+1e-9;v++){
  const x=x0+v*step*sc;
  svg.appendChild(el('line',{x1:x,x2:x,y1:65,y2:y0+rows*rh+4,stroke:'rgba(255,255,255,.09)','stroke-width':1}));
  svg.appendChild(el('text',{x,y:y0+rows*rh+(narrow?22:20),'text-anchor':x>x0+W-30?'end':'middle'},(v+1)*step>pros*1.02+1e-9?v*step+' '+t.people:v*step));
 }
 svg.appendChild(el('line',{x1:x0,x2:x0,y1:65,y2:y0+rows*rh+4,stroke:'rgba(255,255,255,.35)'}));
 svg.appendChild(el('text',{x:319,y:y0+rows*rh/2,transform:`rotate(-90 319 ${y0+rows*rh/2})`,'text-anchor':'middle'},t.months));
 for(let m=1;m<=rows;m++){
  const k=m/rows,P=Math.round(pros*k),Ld=Math.round(leads*k),C=Math.round(cust*k);
  const y=y0+(m-1)*rh,cy=y+bh/2;
  const g=el('g',{});
  g.appendChild(el('rect',{x:x0,y,width:P*sc,height:bh,fill:'#6c778a'}));
  g.appendChild(el('rect',{x:x0,y,width:Ld*sc,height:bh,fill:'#8a94a6'}));
  g.appendChild(el('rect',{x:x0,y,width:C*sc,height:bh,fill:'#c0c6d5'}));
  g.appendChild(el('line',{x1:x0-4,x2:x0,y1:cy,y2:cy,stroke:'#fff'}));
  g.appendChild(el('text',{x:x0-7,y:cy+3,'text-anchor':'end'},m));
  const hit=el('rect',{x:x0,y,width:Math.max(P*sc,2),height:bh,fill:'transparent'});
  ['pointermove','pointerdown'].forEach(ev=>hit.addEventListener(ev,e=>tip(e,m,P,Ld,C)));
  hit.addEventListener('pointerleave',()=>$('tip').style.display='none');
  g.appendChild(hit);svg.appendChild(g);
 }
}
function tip(e,m,P,Ld,C){
 const t=L[$('lang').value],tp=$('tip'),w=document.querySelector('.chartwrap').getBoundingClientRect();
 tp.innerHTML=`${t.month} #${m}<br>${t.Pros}: ${P}<br>${t.Leads}: ${Ld}<br>${t.Cust}: ${C}`;
 tp.style.display='block';
 tp.style.left=Math.min(e.clientX-w.left+12,w.width-tp.offsetWidth-2)+'px';tp.style.top=Math.max(0,e.clientY-w.top-tp.offsetHeight-8)+'px';
}
function updateLanguagePicker(){
 const value=$('lang').value;
 const options=Array.from(document.querySelectorAll('.lang-option'));
 const selected=options.find(option=>option.dataset.value===value);
 if(!selected)throw new Error(`Unknown language: ${value}`);
 options.forEach(option=>{
  option.setAttribute('aria-checked',String(option===selected));
  option.querySelector('.lang-flag').replaceChildren(flagSvg(option.dataset.value));
 });
 $('langFlag').replaceChildren(flagSvg(value));
 $('langLabel').textContent=selected.querySelector('.lang-name').textContent;
}
function lang(){
 const t=L[$('lang').value];
 const map={tLang:'Language',tCur:'Cur',tStart:'Start',tEnd:'End',tRev:'Rev',tAov:'Aov',tPros:'Pros',tLeads:'Leads',tCust:'Cust',tLrr:'Lrr',tPrr:'Prr'};
 for(const k in map)$(k).textContent=t[map[k]];
 document.documentElement.lang=$('lang').value;
 updateLanguagePicker();
 render();
}
function cs(){document.querySelectorAll('.cs').forEach(e=>e.textContent=$('cur').value)}
['lrr','prr','start','end'].forEach(i=>['input','change'].forEach(ev=>$(i).addEventListener(ev,render)));
['rev','aov'].forEach(i=>{['change','blur'].forEach(ev=>$(i).addEventListener(ev,render));$(i).addEventListener('keydown',e=>{if(e.key==='Enter')e.target.blur()})});
$('lang').addEventListener('change',lang);
$('cur').addEventListener('change',cs);
const langButton=$('langButton'),langOptions=$('langOptions');
const langChoices=Array.from(document.querySelectorAll('.lang-option'));
function setLangMenu(open,focusChoice){
 langOptions.hidden=!open;
 langButton.setAttribute('aria-expanded',String(open));
 if(open&&focusChoice){
  const choice=langChoices.find(option=>option.dataset.value===$('lang').value)||langChoices[0];
  choice.focus();
 }
}
langButton.addEventListener('click',()=>setLangMenu(langOptions.hidden,false));
langButton.addEventListener('keydown',e=>{
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault();setLangMenu(true,true);
 }
});
langChoices.forEach((choice,index)=>{
 choice.addEventListener('click',()=>{
  $('lang').value=choice.dataset.value;
  $('lang').dispatchEvent(new Event('change',{bubbles:true}));
  setLangMenu(false,false);langButton.focus();
 });
 choice.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
   e.preventDefault();setLangMenu(false,false);langButton.focus();
  }else if(e.key==='ArrowDown'||e.key==='ArrowUp'){
   e.preventDefault();
   const next=(index+(e.key==='ArrowDown'?1:-1)+langChoices.length)%langChoices.length;
   langChoices[next].focus();
  }
 });
});
lang();
addEventListener('resize',()=>{clearTimeout(window._r);window._r=setTimeout(render,100)});
document.addEventListener('pointerdown',e=>{
 if(!e.target.closest('.lang-picker'))setLangMenu(false,false);
 if(!e.target.closest('.chartwrap'))$('tip').style.display='none';
});
