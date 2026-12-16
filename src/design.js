// ===== Schiffsentwurf =====
const CW=5,CDM=4,CA=20,DH=2.9,ZB=1.8; // Feld 5 x 4 m
const cols=d=>Math.round(d.L/CW),rows=d=>Math.max(4,Math.round(d.B/CDM));
function cellIn(d,di,c,r){const C=cols(d),R=rows(d),x=(c+.5)/C,y=Math.abs(r+.5-R/2)/(R/2);if(c<0||r<0||c>=C||r>=R)return false;
 if(di<d.hull){const s=di<2?.74:.79;if(x<(di<2?.04:0))return false;return x<=s||y<=Math.pow(Math.max(0,1-Math.pow((x-s)/(1-s),2)),di<2?.8:.6)}
 const k=di-d.hull;if(x>.93-.011*k||x<.006*k)return false;const s=.86-.011*k;return x<=s||y<=Math.pow(Math.max(0,1-Math.pow((x-s)/(.1),2)),.4)}
const _ext=new Map();
function ext(d,di){const key=d.L+'|'+d.B+'|'+d.hull+'|'+di;if(_ext.has(key))return _ext.get(key);const C=cols(d),R=rows(d),o={top:[],bot:[],c0:C,c1:-1};for(let c=0;c<C;c++){let t=-1,b=-1;for(let r=0;r<R;r++)if(cellIn(d,di,c,r)){if(t<0)t=r;b=r}o.top[c]=t;o.bot[c]=b;if(t>=0){o.c0=Math.min(o.c0,c);o.c1=Math.max(o.c1,c)}}if(_ext.size>400)_ext.clear();_ext.set(key,o);return o}
function isEdge(d,di,c,r){const e=ext(d,di);return r===e.top[c]||r===e.bot[c]||c===e.c0||c===e.c1}
function paint(d,di,fn){const C=cols(d),R=rows(d),x=ext(d,di),g=[];for(let r=0;r<R;r++)for(let c=0;c<C;c++){if(x.top[c]<0||r<x.top[c]||r>x.bot[c]){g.push(' ');continue}const e=Math.min(r-x.top[c],x.bot[c]-r);g.push(fn({c,r,e,f:(c-x.c0)/(x.c1-x.c0||1),me:Math.floor((x.bot[c]-x.top[c])/2),up:r<R/2,C,R,c0:x.c0,c1:x.c1})||'.')}return g}
function stairCols(d){const C=cols(d);return C>=58?[.2,.48,.74]:C>=34?[.24,.68]:[.28,.62]}
function stamp(d,di,g,cross){const C=cols(d),R=rows(d),x=ext(d,di);for(const f of stairCols(d)){const s=Math.round(f*C);const h=R>=9?1:.5;for(let c=s;c<s+2;c++)for(let r=0;r<R;r++){if(g[r*C+c]===' '||g[r*C+c]===undefined)continue;if(Math.abs(r+.5-R/2)<=h+.01||(R<=6&&Math.abs(r+.5-R/2)<=1))g[r*C+c]='t';else if(cross&&Math.min(r-x.top[c],x.bot[c]-r)>=1)g[r*C+c]='c'}}return g}
const cabPat=(e,me,o,inn)=>e===0?o:e===1?'c':me<=2?inn:me===3?(e===2?inn:'Y'):me===4?(e<4?inn:'c'):(e<4?inn:e===4?'c':e===5?inn:'Y');
const seg=list=>k=>{const l=list.find(s=>k.f>=s[0]&&k.f<s[1])||list[list.length-1];const mid=Math.abs(k.r+.5-k.R/2)<(k.R%2?.6:.4)||(k.R%2===0&&k.r===k.R/2);if(l[2]==='h')return 'h';if(mid)return 'c';return k.up?l[2]:(l[3]||l[2])};
const TPL={
technik:{n:'Maschinendeck',d:'Maschine, Tanks, Lager',low:1,f:(d,i)=>stamp(d,i,paint(d,i,k=>k.f<.1?'F':k.f>.84?'F':'T'),1)},
versorgung:{n:'Versorgungsdeck',d:'Lager, Wäscherei, Technik, etwas Crew',low:1,f:(d,i)=>stamp(d,i,paint(d,i,k=>k.e===1||k.e===4?'c':k.f<.3?'T':k.f<.52?'F':k.f<.68?'Y':'C'),1)},
crew:{n:'Crewdeck',d:'Crewkabinen mit Bordspital',low:1,f:(d,i)=>stamp(d,i,paint(d,i,k=>k.e===1||k.e===4?'c':k.f>.5&&k.f<.56?'M':k.f>.38&&k.f<.45?'Y':'C'),1)},
aussen:{n:'Kabinendeck mit Fenstern',d:'Aussen- und Innenkabinen',cab:1,f:(d,i)=>cabDeck(d,i,'o','i')},
balkon:{n:'Kabinendeck mit Balkonen',d:'Balkon- und Innenkabinen',cab:1,f:(d,i)=>cabDeck(d,i,'b','i')},
familie:{n:'Familien-Kabinendeck',d:'Balkone, Familienkabinen, Kinderclub in der Mitte',cab:1,f:(d,i)=>{const g=cabDeck(d,i,'b','i');const C=cols(d),R=rows(d);for(let r=0;r<R;r++)for(let c=0;c<C;c++){const q=r*C+c,f=c/C;if(g[q]==='b'&&f<.45)g[q]='f';if(g[q]==='i'&&f>.52&&f<.6)g[q]='K'}return g}},
junior:{n:'Junior-Suiten-Deck',d:'Grosszügige Junior-Suiten und Balkonkabinen',cab:1,f:(d,i)=>{const g=cabDeck(d,i,'j','i');const C=cols(d);return g.map((v,q)=>v==='j'&&(q%C)/C>.6?'b':v)}},
suiten:{n:'Suitenbereich',d:'Suiten, Owner-Suiten, eigene Lounge und Restaurant',cab:1,f:(d,i)=>{const C=cols(d);const g=stamp(d,i,paint(d,i,k=>{if(k.e===0)return k.f>.93||k.f<.04?'p':'s';if(k.e===1)return 'c';return k.f<.2?'Y':k.f<.36?'R':k.f<.42?'k':k.f<.62?'L':k.f<.8?'L':'Y'}),1);return g}},
bruecke:{n:'Brückendeck',d:'Balkonkabinen und ganz vorne die Kommandobrücke',cab:1,f:(d,i)=>{const g=cabDeck(d,i,'b','i'),x=ext(d,i),C=cols(d),R=rows(d);for(let r=0;r<R;r++)for(let c=x.c1-2;c<=x.c1;c++)if(g[r*C+c]!==' ')g[r*C+c]=c===x.c1-2?'c':'B';return g}},
promenade:{n:'Unterhaltungsdeck',d:'Theater, Casino, Shops, Atrium, Bars',pub:1,f:(d,i)=>stamp(d,i,paint(d,i,seg([[0,.16,'r','q'],[.16,.28,'q','n'],[.28,.4,'x','x'],[.4,.56,'a','a'],[.56,.66,'y','x'],[.66,.8,'z','q'],[.8,1.01,'h']])))},
gastro:{n:'Restaurantdeck',d:'Hauptrestaurant, Küche, Spezialitäten, Theater unten',pub:1,f:(d,i)=>stamp(d,i,paint(d,i,seg([[0,.23,'m','m'],[.23,.38,'k','k'],[.38,.44,'r','m'],[.44,.54,'a','a'],[.54,.66,'r','q'],[.66,.8,'m','y'],[.8,1.01,'h']])))},
boote:{n:'Bootsdeck',d:'Rettungsboote, Aussenpromenade, Lounges innen',pub:1,f:(d,i)=>{const s=seg([[0,.14,'q','q'],[.14,.24,'n','q'],[.24,.4,'x','y'],[.4,.56,'a','a'],[.56,.68,'K','r'],[.68,.84,'q','q'],[.84,1.01,'q','q']]);return stamp(d,i,paint(d,i,k=>k.e===0?(k.f>.1&&k.f<.9?'N':'O'):k.e===1?'O':s(k)))}},
lido:{n:'Pooldeck (Lido)',d:'Pools unter freiem Himmel, Buffet, Spa und Fitness',pub:1,open:1,f:(d,i)=>stamp(d,i,paint(d,i,k=>{const mid=Math.abs(k.r+.5-k.R/2)<.6;if(k.f<.16)return mid?'c':'u';if(k.f<.25)return mid?'c':'k';if(k.f<.34)return mid?'c':'u';if(k.f<.7){if(k.e<=1)return k.e===0?(k.up?'q':'u'):'O';return (k.f>.39&&k.f<.46)||(k.f>.55&&k.f<.63)?(k.e>=2&&k.me>=2?'P':'S'):'S'}return mid?'c':k.f<.86?'w':'e'}))},
ring:{n:'Oberes Sonnendeck',d:'Umlaufendes Sonnendeck mit Öffnung über den Pools',pub:1,open:1,f:(d,i)=>stamp(d,i,paint(d,i,k=>k.f>.33&&k.f<.72&&k.e>=2?'.':k.f<.28?'V':k.f>.8?'q':'S')).map((v,q)=>{const C=cols(d),f=(q%C)/C;return v==='t'&&f>.36&&f<.66?'.':v})},
aqua:{n:'Wasserpark & Sport',d:'Rutschen, Sportplatz, Sonnendeck, Öffnung über den Pools',pub:1,open:1,f:(d,i)=>TPL.ring.f(d,i).map((v,q)=>{const C=cols(d),f=(q%C)/C;return v==='V'&&f<.17?'W':v==='q'?'K':v})},
suitensonne:{n:'Privates Suitendeck',d:'Exklusives Sonnendeck mit Pool und Lounge für Suitengäste, vorne',pub:1,open:1,f:(d,i)=>TPL.ring.f(d,i).map((v,q)=>{const C=cols(d),f=(q%C)/C;return v==='q'?'L':f>.7&&v==='S'?'D':v})},
park:{n:'Promenade mit Garten',d:'Park in der Mitte, rundum Suiten und Restaurants',pub:1,open:1,f:(d,i)=>stamp(d,i,paint(d,i,k=>k.e===0?'b':k.e===1?'c':k.f>.25&&k.f<.7&&k.e>=2?(k.e===2?'r':'G'):'i'),1)},
leer:{n:'Leeres Deck',d:'Alles selbst zeichnen',f:(d,i)=>stamp(d,i,paint(d,i,()=>'.'))}};
function cabDeck(d,i,o,inn){const g=stamp(d,i,paint(d,i,k=>{if(k.c===k.c0)return k.e===0?o:(o==='o'?'o':'j');if(k.c===k.c0+1&&k.e>=1)return 'c';if(k.f>.975)return o==='o'?'o':'s';if(k.f>.945)return k.e===0?o:'c';return cabPat(k.e,k.me,o,inn)}),1);return g}
const fitLow=d=>Math.ceil((9.6-ZB)/DH); // erstes Passagierdeck über der Wasserlinie
const HULLS={boutique:{n:'Boutique',L:170,B:24,nd:10,hull:4,kn:18,d:'Rund 300 Gäste. Kommt in fast jeden Hafen.'},klein:{n:'Mittelklein',L:215,B:28,nd:12,hull:4,kn:20,d:'Rund 900 Gäste. Flexibel und persönlich.'},mittel:{n:'Panamax',L:290,B:32.2,nd:14,hull:5,kn:21,d:'Rund 2300 Gäste. Der klassische Allrounder.'},gross:{n:'Post-Panamax',L:325,B:40,nd:17,hull:5,kn:21,d:'Rund 4200 Gäste. Wirtschaftlich, aber nicht überall erlaubt.'},mega:{n:'Megaschiff',L:355,B:48,nd:20,hull:6,kn:22,d:'Rund 6500 Gäste. Nur für die grössten Häfen.'}};
const STYLES={classic:{n:'Klassisch',lux:0},familie:{n:'Familie',lux:0},ruhe:{n:'Ruhe & Genuss',lux:1},luxus:{n:'Luxus-Suiten',lux:2}};
function deckPlan(nd,hull,style,small){const low=small?['technik','versorgung','crew']:hull>=5&&nd>=16?['technik','versorgung','crew','crew']:['technik','versorgung','crew'];const out=[...low];const top=style==='familie'?['lido','aqua']:style==='luxus'?['lido','suitensonne']:['lido','ring'];
 const mid=small?['gastro','boote']:['gastro','promenade','boote'];let pub=mid;if(nd>=19)pub=['gastro','promenade','boote','promenade'];
 const n=nd-low.length-pub.length-top.length;const cab=[];for(let k=0;k<n;k++){if(k===n-1)cab.push('bruecke');else if(style==='luxus')cab.push(k>=n-2?'suiten':k%2?'junior':'suiten');else if(k===n-2&&n>4)cab.push(style==='classic'&&nd<15?'junior':'suiten');else if(style==='ruhe')cab.push(k%3===2?'junior':'balkon');else if(style==='familie')cab.push(nd>=19&&k===2?'park':k%2?'familie':'balkon');else cab.push(k===0&&small?'aussen':'balkon')}
 return [...out,...pub,...cab,...top]}
const LIV0=()=>({hull:'#ffffff',sup:'#ffffff',stripe:'#0e5a66',fun:'#0e5a66',anti:'#8f2f22',pat:'linie',name:'#0e5a66',font:'Barlow',big:true});
function newDesign(cls,style,opt={}){const h=HULLS[cls];const d={cls,style,L:opt.L||h.L,B:opt.B||h.B,hull:h.hull,kn:opt.kn||h.kn,eng:opt.eng||'mgo',shore:opt.shore??true,batt:false,pods:!!opt.pods,livery:opt.livery||LIV0(),decks:[]};deckPlan(opt.nd||h.nd,h.hull,style,h.nd<=12).forEach((t,i)=>d.decks.push({n:TPL[t].n,k:t,g:TPL[t].f(d,i).join('')}));autoFix(d);return d}
// Unerreichbare Kabinen, falsche Aussenfelder und Pools unter Decks korrigieren
function autoFix(d){for(let p=0;p<3;p++){const a=analyse(d);let ch=0;a.bad.forEach((b,di)=>{if(!b||!b.length)return;const g=[...d.decks[di].g];for(const q of b){const v=g[q];if(v==='.'||v===' ')continue;ch++;const t=ROOMS[v];if('objsp'.includes(v))g[q]='i';else if(v==='i'||v==='f')g[q]='Y';else if(t.open)g[q]=di>=d.hull?'q':'.';else g[q]='.'}d.decks[di].g=g.join('')});if(!ch)break}}
function refit(d,key,val){d[key]=val;_ext.clear();d.decks.forEach((k,i)=>{k.g=(k.k&&TPL[k.k]?TPL[k.k].f(d,i):TPL.leer.f(d,i)).join('')})}
const N4=[[1,0],[-1,0],[0,1],[0,-1]];
function analyse(d,full){const C=cols(d),R=rows(d),n=d.decks.length,G=d.decks.map(k=>k.g);const cnt={};let m=0,kg=0,roomCost=0,encl=0;const issues=[],cab={i:0,o:0,b:0,f:0,j:0,s:0,p:0};let noAcc=0,noisy=0,cabCells=0,walk=0,walkN=0,suiteEx=0,badEdge=0,badOpen=0;
 const openAt=new Uint8Array(C*R).fill(1);const bad=[];const regions={};const T0=performance.now();
 for(let di=n-1;di>=0;di--){const g=G[di],z=ZB+DH*di;
  // Gehwege von den Treppen aus
  const dist=new Int16Array(C*R).fill(-1);const Q=[];let stairs=0,paxArea=0;for(let q=0;q<C*R;q++)if(g[q]==='t'){dist[q]=0;Q.push(q);stairs++}
  for(let h=0;h<Q.length;h++){const q=Q[h],c=q%C,r=(q/C)|0;for(let dr=-1;dr<=1;dr++)for(let dc=-1;dc<=1;dc++){const c2=c+dc,r2=r+dr;if(c2<0||r2<0||c2>=C||r2>=R)continue;const q2=r2*C+c2;if(dist[q2]>=0)continue;const t=ROOMS[g[q2]];if(t&&t.pass){dist[q2]=dist[q]+1;Q.push(q2)}}}
  const near=(c,r)=>{let b=-1;for(const [a,e] of N4){const c2=c+a,r2=r+e;if(c2<0||r2<0||c2>=C||r2>=R)continue;const v=dist[r2*C+c2];if(v>=0&&(b<0||v<b))b=v}return b};
  // Räume (zusammenhängende Flächen)
  const seen=new Uint8Array(C*R);const bcells=[];
  for(let q=0;q<C*R;q++){const ch=g[q];if(ch===' ')continue;if(ch==='.'){continue}const t=ROOMS[ch];if(!t)continue;const c=q%C,r=(q/C)|0;cnt[ch]=(cnt[ch]||0)+1;
   const isOpen=openAt[q];if(t.open&&!isOpen){badOpen++;bcells.push(q)}
   const closed=!(t.open&&isOpen)&&ch!=='N';const w=(closed?.23:.11)+t.w;m+=w*CA;kg+=w*CA*(z+1.2);roomCost+=(closed?2200:1300)+t.cost;if(closed)encl++;
   if(CATS[ch]){cabCells++;const acc=near(c,r);const ed=isEdge(d,di,c,r);let cat=ch;if(acc<0){noAcc++;bcells.push(q);continue}
     if('objsp'.includes(ch)&&(!ed||z<9)||('bjsp'.includes(ch)&&di<d.hull&&z<12)){badEdge++;bcells.push(q);cat='i'}
     cab[cat]+=CATS[cat].per;walk+=acc;walkN++;
     let nz=0;for(const [a,e,s,wt] of [[0,0,1,1],[0,0,-1,1],[1,0,0,.6],[-1,0,0,.6],[0,1,0,.6],[0,-1,0,.6]]){const g2=G[di+s];if(!g2)continue;const c2=c+a,r2=r+e;if(c2<0||r2<0||c2>=C||r2>=R)continue;const v=NOISY[g2[r2*C+c2]];if(v)nz+=v*wt}
     if(nz>=1.5)noisy++}
   else if(!t.pass&&!seen[q]&&ch!=='N'){const st=[q];seen[q]=1;let a=0,ok=false;const cells=[];while(st.length){const p=st.pop();a++;cells.push(p);const pc=p%C,pr=(p/C)|0;if(near(pc,pr)>=0)ok=true;for(const [x,y] of N4){const c2=pc+x,r2=pr+y;if(c2<0||r2<0||c2>=C||r2>=R)continue;const p2=r2*C+c2;if(!seen[p2]&&g[p2]===ch){seen[p2]=1;st.push(p2)}}}
     (regions[ch]=regions[ch]||[]).push({di,a});if(!ok&&!'TFP'.includes(ch)){bcells.push(...cells);issues.push({l:'err',di,m:`${ROOMS[ch].n} auf Deck ${di+1} hat keinen Zugang zu einem Gang.`});cnt[ch]-=a}}
   if(ch==='N'&&!isEdge(d,di,c,r)){bcells.push(q);cnt.N--}
   if(!'TF'.includes(ch))paxArea++}
  if(paxArea>40&&stairs<4)issues.push({l:'err',di,m:`Deck ${di+1} (${d.decks[di].n}) braucht mindestens zwei Treppenhäuser als Fluchtweg.`});
  if(di>0&&stairs){let al=false;for(let q=0;q<C*R;q++)if(g[q]==='t'&&G[di-1][q]==='t'){al=true;break}if(!al)issues.push({l:'err',di,m:`Treppen von Deck ${di+1} liegen nicht über denen von Deck ${di}.`})}
  for(let q=0;q<C*R;q++)if(g[q]!=='.'&&g[q]!==' ')openAt[q]=0;
  bad[di]=bcells}
 const A=k=>(cnt[k]||0)*CA;const cabins={};let cabT=0,berths=0;for(const k of CATK){cabins[k]=Math.floor(cab[k]);cabT+=cabins[k];berths+=cabins[k]*(CATS[k].ber||2)}
 const maxPax=Math.round(berths*1.12);const gt=Math.round(encl*CA*DH*.305*1.08);
 // Antrieb
 const hullW=d.L*d.B*.13*1.9;m+=hullW;kg+=hullW*5;
 const Cb=.7;const disp=m*1.0;const draft=disp/(1.025*d.L*d.B*Cb);const kwProp=Math.pow(disp,2/3)*Math.pow(d.kn,3)/(d.pods?470:425);const hotel=berths*2.1+gt*.022;const kw=Math.round((kwProp+hotel)/.88/100)*100;
 const KB=draft*.53,BM=.056*Math.pow(d.B,2)/(Cb*draft)*1.0,KG=kg/m*.79;const gm=KB+BM-KG;
 let zTop=0;for(let di=n-1;di>=0;di--)if(/[^ .]/.test(G[di])){zTop=di;break}
 const air=ZB+DH*(zTop+1)+8+d.L*.012-draft;
 // Bedarf
 const crewSpace=Math.floor((cnt.C||0)*2.9);const crewNeed=Math.round(berths*.34+gt*.0009+12);
 const seats=A('m')*.58*1.75+A('u')*.5*1.6+A('r')*.45+A('R')*.5+A('y')*.25;const dine=A('m')+A('u')+A('r')+A('R');const boatCap=(cnt.N||0)*75;const techNeed=kw/13*ENGINES[d.eng].tech*(d.batt?1.06:1);
 const R1=(v,need)=>need<=0?1:Math.min(1.25,v/need);const s=v=>Math.round(Math.max(0,Math.min(100,v)));const px=Math.max(1,berths);
 const f={};f.essen=s(100*Math.min(1,R1(seats,px*1.15))*.6+22*Math.min(1,R1(A('k'),dine*.3))+18*Math.min(1,(regions.r||[]).length/Math.max(2,px/900)));
 const sunA=A('S')+A('V')*.5+A('D')+A('P')*1.2+A('W')+A('G');f.deck=s(62*Math.min(1,sunA/(px*1.7))+23*Math.min(1,A('P')/(px*.13))+15*Math.min(1,(A('O')+A('G'))/(px*.35)));
 f.unter=s(30*Math.min(1,A('h')/(px*.45))+30*Math.min(1,(A('q')+A('n'))/(px*.75))+14*Math.min(1,A('z')/(px*.2))+12*Math.min(1,A('x')/(px*.25))+14*Math.min(1,A('a')/(px*.25)));
 f.well=s(58*Math.min(1,A('w')/(px*.28))+27*Math.min(1,A('e')/(px*.16))+15*Math.min(1,A('H')/(px*.06)));
 f.fam=s(45*Math.min(1,A('K')/(px*.12))+35*Math.min(1,A('W')/(px*.1))+20*Math.min(1,A('V')/(px*.2)));
 f.ruhe=s(100-110*noisy/Math.max(1,cabCells));const aw=walkN?walk/walkN*4.5:0;f.wege=s(118-aw*1.35-Math.max(0,px/((cnt.t||0)*1)-34)*1.2);
 const sr=gt/px;f.platz=s((sr-22)*2.1+18);const sw=cabins.s+cabins.p+cabins.j*.5;f.suite=s(sw?(28*Math.min(1,A('L')/(sw*5))+36*Math.min(1,A('R')/(sw*4))+36*Math.min(1,A('D')/(sw*5))):0);
 const q=s(f.essen*.2+f.deck*.14+f.unter*.17+f.well*.08+f.fam*.05+f.ruhe*.12+f.wege*.07+f.platz*.17);
 // Prüfungen
 const I=(l,m2)=>issues.push({l,m:m2,di:null});if(!berths)I('err','Das Schiff hat keine Kabinen.');
 if(noAcc)I('err',`${noAcc} Kabinenfelder haben keinen Zugang zum Gang und zählen nicht.`);if(badEdge)I('warn',`${badEdge} Aussen-, Balkon- oder Suitenfelder liegen nicht an der Aussenwand oder zu tief. Sie zählen als Innenkabinen.`);if(badOpen)I('warn',`${badOpen} Aussenfelder (Pool, Sonnendeck, Park) haben ein Deck über sich. Lass das Deck darüber dort leer.`);
 if(boatCap<(maxPax+crewNeed)*.5)I('err',`Zu wenig Rettungsboote: ${boatCap} Plätze, nötig sind mindestens ${Math.ceil((maxPax+crewNeed)*.5)}. Der Rest kommt in Rettungsinseln.`);
 if(A('T')<techNeed)I('err',`Maschinenraum zu klein: ${A('T')} m², nötig rund ${Math.round(techNeed)} m².`);
 if(crewSpace<crewNeed)I('err',`Zu wenig Crewkabinen: Platz für ${crewSpace}, nötig mindestens ${crewNeed}.`);
 const bz=(regions.B||[]).some(x=>x.di>=d.hull+2);if(!cnt.B)I('err','Es fehlt die Kommandobrücke.');else if(!bz)I('warn','Die Brücke liegt zu tief für gute Sicht.');if(!cnt.M)I('err','Es fehlt das Bordspital.');else if(A('M')<px/1000*20)I('warn','Das Bordspital ist zu klein.');
 if(!cnt.k&&dine)I('err','Restaurants ohne Küche.');else if(A('k')<dine*.22)I('warn','Die Küche ist zu klein für die Restaurants.');if(!cnt.F||A('F')<px*.35)I('warn','Wenig Lagerfläche, Proviant reicht nur für kurze Reisen.');if(!cnt.Y)I('warn','Keine Wäscherei an Bord.');
 if(gm<.8)I('err',`Das Schiff ist instabil (GM ${gm.toFixed(1)} m). Breiter bauen, weniger Decks oder schwere Räume nach unten.`);else if(gm<1.6)I('warn',`Knappe Stabilität (GM ${gm.toFixed(1)} m).`);else if(gm>6.5)I('warn',`Sehr steif (GM ${gm.toFixed(1)} m), das Schiff rollt ruckartig.`);
 if(f.ruhe<60)I('warn',`${noisy} Kabinenfelder liegen neben lauten Räumen.`);
 const eng=ENGINES[d.eng];const size=1+9000/(gt+16000);const cost=Math.round((roomCost*CA*size*.98+kw*1250+eng.cost*1e6*(.35+kw/60000)+(d.shore?3.5e6:0)+(d.batt?38e6:0)+(d.pods?18e6:0)+12e6)/1e5)*1e5;
 return {gt,berths,maxPax,cabins,cabT,draft,air,gm,kw,disp,crewNeed,crewSpace,seats:Math.round(seats),boatCap,techNeed:Math.round(techNeed),cost,f,q,issues,bad,cnt,regions,months:Math.round(15+gt/11000+(d.eng==='lng'||d.eng==='meoh'?2:0)),sr,walk:aw,ms:performance.now()-T0}}

// ===== Seitenansicht =====
const PATS={uni:'Einfarbig',linie:'Streifen',doppel:'Doppelstreifen',welle:'Welle am Bug',farbband:'Farbiges Unterschiff',keil:'Schräger Keil am Heck'};
const FONTS=['Barlow','Playfair Display','Pacifico','Cinzel','Montserrat','Lobster'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const HEX=/^#[0-9a-f]{6}$/i,hex=(v,f='#888888')=>HEX.test(v)?v:f;const num=(v,f=0,a=-1e4,b=1e4)=>{v=+v;return isFinite(v)?Math.max(a,Math.min(b,v)):f};
const okPath=p=>typeof p==='string'&&p.length<6000&&/^[MmLlHhVvCcSsQqTtAaZz0-9eE\s,.+-]+$/.test(p);
let _uid=0;
function logoInner(lg){if(!lg||!lg.layers)return '';return lg.layers.map(l=>{const tr=`translate(${num(l.x)} ${num(l.y)}) rotate(${num(l.r)}) scale(${num(l.s,1,.05,20)})`;const at=`fill="${l.fill==='none'?'none':hex(l.fill)}"${l.sw?` stroke="${hex(l.stroke)}" stroke-width="${num(l.sw,0,0,60)}" stroke-linejoin="round" stroke-linecap="round"`:''}${l.op!=null?` opacity="${num(l.op,1,0,1)}"`:''}`;
 if(l.t==='text')return `<g transform="${tr}"><text text-anchor="middle" dominant-baseline="central" font-size="${num(l.size,30,4,200)}" font-weight="700" font-family="'${FONTS.includes(l.font)?l.font:'Barlow'}',sans-serif" ${at}>${esc(String(l.str||'').slice(0,40))}</text></g>`;
 return okPath(l.d)?`<g transform="${tr}"><path d="${l.d}" ${at}/></g>`:''}).join('')}
const logoSVG=(lg,s=48,bg)=>`<svg class="logo" width="${s}" height="${s}" viewBox="-100 -100 200 200" aria-hidden="true">${bg?`<circle r="100" fill="${hex(bg)}"/>`:''}${logoInner(lg)}</svg>`;
function shipSVG(d,name,lg,o={}){const C=cols(d),R=rows(d),n=d.decks.length,L=d.L,v=d.livery,u='s'+(++_uid);const dr=o.draft||7.5;let top=n-1;while(top>0&&!/[^ .]/.test(d.decks[top].g))top--;
 const H=ZB+DH*(top+1);const pad=o.pad??12;const Y=z=>H+16-z;const hz=ZB+DH*d.hull;const wy=Y(dr);const W=L+pad*2;const h=wy+(o.sea?7:2);
 let walls='',inner='',dark='',glass='',win='',band='',boats='',rail='',park='',slides='',bridge='',port='';
 const cellAt=(g,di,c)=>{const x=ext(d,di);if(x.bot[c]<0)return[' ',0];for(let r=x.bot[c],k=0;r>=x.top[c];r--,k++){const ch=g[r*C+c];if(ch!=='.'&&ch!==' ')return[ch,k]}return[' ',0]};
 for(let di=0;di<=top;di++){const g=d.decks[di].g,y=Y(ZB+DH*(di+1));if(di<d.hull){if(ZB+DH*di>dr+.4)for(let c=1;c<C*.75;c++){const[ch]=cellAt(g,di,c);if(ch==='o'||ch==='C'||ch==='i')port+=`M${c*CW+1.2} ${y+1.1}h.9v.9h-.9zM${c*CW+3.4} ${y+1.1}h.9v.9h-.9z`;else if('mrqhayxzu'.includes(ch)&&ch!==' ')port+=`M${c*CW+.6} ${y+.8}h3.8v1.4h-3.8z`}continue}
  for(let c=0;c<C;c++){const[ch,k]=cellAt(g,di,c);if(ch===' ')continue;const x=c*CW,t=ROOMS[ch];
   if(t.open){rail+=`M${x} ${y+DH-1.1}h${CW}M${x} ${y+DH-1.1}v1.1`;if(ch==='W')slides+=x+',';if(ch==='V'&&c%4===0)park+=`M${x} ${y+DH}v-4h1v4z`;continue}
   if(ch==='N'){inner+=`M${x} ${y}h${CW+.05}v${DH}h-${CW+.05}z`;boats+=`M${x+.25} ${y+.9}q.2-.6 1-.6h2.5q.8 0 1 .6v.9q-.4 .9-1.2 .9h-2.1q-.8 0-1.2-.9z`;continue}
   if(ch==='O'){inner+=`M${x} ${y}h${CW+.05}v${DH}h-${CW+.05}z`;glass+=`M${x} ${y+DH-1}h${CW}v.9h-${CW}z`;continue}
   if(k>1)inner+=`M${x} ${y}h${CW+.05}v${DH}h-${CW+.05}z`;else walls+=`M${x} ${y}h${CW+.05}v${DH+.05}h-${CW+.05}z`;
   if(ch==='B')bridge+=`M${x-.5} ${y+.5}h${CW+1}v1.5h-${CW+1}z`;else if('bf'.includes(ch)){dark+=`M${x+.2} ${y+.45}h2.1v2h-2.1zM${x+2.7} ${y+.45}h2.1v2h-2.1z`;glass+=`M${x+.2} ${y+1.55}h2.1v.95h-2.1zM${x+2.7} ${y+1.55}h2.1v.95h-2.1z`}
   else if('jsp'.includes(ch)){dark+=`M${x+.2} ${y+.4}h4.6v2.1h-4.6z`;glass+=`M${x+.2} ${y+1.6}h4.6v.9h-4.6z`}else if(ch==='o')win+=`M${x+.8} ${y+.8}h1.2v1.2h-1.2zM${x+3} ${y+.8}h1.2v1.2h-1.2z`;else if('ctTFYkCiM'.includes(ch))win+=c%3?'':`M${x+1.6} ${y+1}h1v1h-1z`;else band+=`M${x+.15} ${y+.6}h${CW-.3}v1.6h-${CW-.3}z`}}
 const bow=L*.985,hy=Y(hz),by=hy-3.1;const hull=`M1.5 ${hy}H${L*.76}Q${L*.84} ${hy} ${L*.87} ${by}L${bow+3} ${by-.6}Q${L*.985} ${wy-5} ${L*.958} ${wy+1}V${wy+9}H${L*.02+4}Q3 ${wy-1} 1.5 ${hy}Z`;
 const hc=hex(v.hull,'#ffffff'),st=hex(v.stripe);let pat='';if(v.pat==='linie')pat=`<path d="M0 ${hy+2.2}H${L+9}v1.5H0z" fill="${st}"/>`;if(v.pat==='doppel')pat=`<path d="M0 ${hy+1.6}H${L+9}v1H0zM0 ${hy+3.4}H${L+9}v.6H0z" fill="${st}"/>`;if(v.pat==='welle')pat=`<path d="M${L*.6} ${wy+9}C${L*.72} ${wy-1} ${L*.76} ${by+6} ${L*.86} ${by+3}S${L*.95} ${by-4} ${L+8} ${by-4}V${wy+9}Z" fill="${st}"/><path d="M${L*.54} ${wy+9}C${L*.68} ${wy-3} ${L*.73} ${by+3} ${L*.85} ${by+1}S${L*.94} ${by-5} ${L+8} ${by-6}" fill="none" stroke="${st}" stroke-width=".8"/>`;if(v.pat==='farbband')pat=`<path d="M0 ${hy+4.2}H${L+9}V${wy+9}H0z" fill="${st}"/>`;if(v.pat==='keil')pat=`<path d="M0 ${hy-1}H${L*.2}L${L*.1} ${wy+9}H0zM${L*.215} ${hy-1}h${L*.02}L${L*.135} ${wy+9}h-${L*.02}z" fill="${st}"/>`;
 const fs=Math.max(2.4,Math.min(4.6,(wy-hy)*.42));const nm=esc((name||'').slice(0,24));const ny=hy+(wy-hy)*(v.pat==='farbband'?.28:.5);const fx=L*(d.cls==='mega'?.24:.27),fw=Math.max(11,L*.055),fh=Math.max(8,L*.038);let fb=Y(H)+0;const fy=fb-fh+ (top===n-1?DH*1:0);
 const sup=hex(v.sup,'#ffffff');const sl=slides?slides.split(',').filter(Boolean).map(Number):[];let slp='';if(sl.length){const a=Math.min(...sl),b=Math.max(...sl)+CW,yb=Y(H)+DH;slp=`<path d="M${a+2} ${yb}v-9M${a+2} ${yb-9}c6 0 4 5 ${(b-a)*.3} 4s4 5 ${(b-a)*.5} 4.4" fill="none" stroke="#f2b632" stroke-width="1.2"/><path d="M${a+5} ${yb}v-7.5c7 1 2 4 ${(b-a)*.35} 4.6" fill="none" stroke="#e2483d" stroke-width="1.1"/>`}
 const lz=lg&&lg.layers?.length;
 return `<svg class="ship" viewBox="${-pad} ${fy-5} ${W} ${h-fy+5}" ${o.attr||''} role="img" aria-label="Seitenansicht ${nm}"><defs><linearGradient id="${u}g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#001c24" stop-opacity=".32"/></linearGradient><clipPath id="${u}h"><path d="${hull}"/></clipPath><clipPath id="${u}w"><rect x="${-pad}" y="${fy-9}" width="${W}" height="${wy-fy+9}"/></clipPath></defs>
 <g clip-path="url(#${u}w)"><path d="M${fx-fw*.5} ${fb+DH}L${fx-fw*.38} ${fy+1.5}Q${fx-fw*.3} ${fy} ${fx-fw*.1} ${fy}H${fx+fw*.32}Q${fx+fw*.42} ${fy} ${fx+fw*.45} ${fy+2}L${fx+fw*.62} ${fb+DH}Z" fill="${hex(v.fun)}"/><path d="M${fx-fw*.3} ${fy}v-1.6h${fw*.55}v1.6z" fill="#26343a"/><path d="M${fx+fw*.2} ${fy}H${fx+fw*.32}Q${fx+fw*.42} ${fy} ${fx+fw*.45} ${fy+2}L${fx+fw*.62} ${fb+DH}H${fx+fw*.3}Z" fill="#000" opacity=".16"/>${lz?`<g transform="translate(${fx+fw*.02} ${(fy+fb+DH)/2-.5}) scale(${fh*.0042})">${logoInner(lg)}</g>`:''}
 <path d="M${L*.735} ${Y(H)+DH}l1.4-9h1l1.4 9zM${L*.725} ${Y(H)-2.5}h7v.6h-7zM${L*.73} ${Y(H)-4.6}h5v.5h-5z" fill="${sup}" stroke="#9aa6a8" stroke-width=".15"/><circle cx="${L*.665}" cy="${Y(H)+DH*.5}" r="2.3" fill="#f4f4ef"/><circle cx="${L*.69}" cy="${Y(H)+DH*.65}" r="1.7" fill="#f4f4ef"/>${slp}
 <path d="${inner||'M0 0'}" fill="#b9c3c2"/><path d="${walls||'M0 0'}" fill="${sup}"/><path d="${dark||'M0 0'}" fill="#33464e"/><path d="${band||'M0 0'}" fill="#27505c"/><path d="${win||'M0 0'}" fill="#2c4550"/><path d="${glass||'M0 0'}" fill="#9ed2d6" opacity=".85"/><path d="${bridge||'M0 0'}" fill="#122a33"/><path d="${boats||'M0 0'}" fill="#ff5a1f"/><path d="${rail||'M0 0'}" fill="none" stroke="#dfe9e8" stroke-width=".25"/><path d="${park||'M0 0'}" fill="#d98a45"/>
 ${v.big&&lz?`<g transform="translate(${L*.47} ${(hy+Y(H))/2+3}) scale(${Math.min(.1,DH*(top-d.hull)*.0034)})" opacity=".95">${logoInner(lg)}</g>`:''}
 <path d="${hull}" fill="${hc}"/><g clip-path="url(#${u}h)">${pat}<path d="M0 ${wy-1.1}H${L+9}V${wy+9}H0z" fill="${hex(v.anti,'#8f2f22')}"/></g><path d="${port||'M0 0'}" fill="#1d3640"/><path d="${hull}" fill="url(#${u}g)"/>
 <text x="${L*.955}" y="${by+ (wy-by)*.36}" text-anchor="end" font-family="'${FONTS.includes(v.font)?v.font:'Barlow'}',sans-serif" font-weight="700" font-size="${fs}" fill="${hex(v.name)}" ${v.pat==='welle'?`stroke="${hc}" stroke-width=".5" paint-order="stroke"`:''}>${nm}</text></g>
 ${o.sea?`<path d="M${-pad} ${wy}q${W/16}-1.4 ${W/8} 0t${W/8} 0t${W/8} 0t${W/8} 0t${W/8} 0t${W/8} 0t${W/8} 0t${W/8} 0V${h+9}H${-pad}z" fill="${o.sea}"/><path d="M-4000 ${wy}H${-pad+.2}V${h+90}H-4000zM${L+pad-.2} ${wy}H9000V${h+90}H${L+pad-.2}z" fill="${o.sea}"/>`:''}</svg>`}
